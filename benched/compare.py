from __future__ import annotations

from dataclasses import dataclass
from math import isfinite
from typing import Any, Literal

from .identity import machines_match
from .model import MachineInfo, Measurement, Run
from .query import PEAK_MEMORY_SUFFIX, RunFilters, encode_benchmark_id, filter_measurements, matches_parameter, split_benchmark_id

SUPPORTED_METRICS = ("median", "mean", "min", "max", "ops", "peak_memory", "value")

ComparisonStatus = Literal["improved", "regressed", "unchanged", "added", "removed", "incompatible"]


class CompareError(ValueError):
    """Raised when two runs cannot be compared as requested."""


class CompatibilityError(CompareError):
    """Raised when run contexts are incompatible."""


class BenchmarkRunError(CompareError):
    """Raised when an explicitly selected benchmark run failed."""


class ThresholdError(CompareError):
    """Raised when a regression threshold cannot be evaluated."""


class ThresholdEvaluationError(ThresholdError):
    """Raised when valid threshold syntax cannot be applied to comparison data."""


@dataclass(frozen=True, slots=True)
class Difference:
    benchmark_id: str
    nodeid: str
    name: str
    status: ComparisonStatus
    unit: str
    base: float | None
    head: float | None
    delta: float | None
    ratio: float | None
    percent: float | None
    reason: str | None = None


@dataclass(frozen=True, slots=True)
class RunComparison:
    base_run_id: str
    head_run_id: str
    metric: str
    differences: tuple[Difference, ...]
    warnings: tuple[str, ...] = ()


@dataclass(frozen=True, slots=True)
class RegressionThreshold:
    metric: str
    value: float
    percentage: bool


def _machine_mismatch(base: MachineInfo, head: MachineInfo) -> str:
    names = repr(base.id) if base.id == head.id else f"{base.id!r} vs {head.id!r}"
    differences = []
    for key in ("architecture", "processor", "cpu_count", "memory_gib", "system", "release"):
        if base.metadata.get(key) != head.metadata.get(key):
            before = repr(base.metadata[key]) if key in base.metadata else "<missing>"
            after = repr(head.metadata[key]) if key in head.metadata else "<missing>"
            differences.append(f"{key}: {before} vs {after}")
    detail = "recorded " + ", ".join(differences) if differences else f"stored fingerprints: {base.fingerprint!r} vs {head.fingerprint!r}"
    return f"machine fingerprint differs ({names}), {detail}"


def _context_mismatches(base: Run, head: Run) -> tuple[str, ...]:
    mismatches: list[str] = []
    if base.subject.name != head.subject.name:
        mismatches.append(f"subject differs ({base.subject.name!r} vs {head.subject.name!r})")
    if not machines_match(base.machine, head.machine):
        mismatches.append(_machine_mismatch(base.machine, head.machine))
    if base.environment.fingerprint != head.environment.fingerprint:
        mismatches.append(f"environment fingerprint differs ({base.environment.python_version!r} vs {head.environment.python_version!r})")
    return tuple(mismatches)


def _matches_metric(measurement: Measurement, metric: str) -> bool:
    if metric == "value" or "value" in measurement.stats:
        return metric in measurement.stats
    if measurement.benchmark_id.endswith(PEAK_MEMORY_SUFFIX):
        return metric == "peak_memory"
    if metric == "peak_memory":
        return metric in measurement.stats
    return measurement.stats.keys() != {"peak_memory"}


def metric_value(measurement: Measurement, metric: str) -> float | None:
    value = measurement.stats.get(metric)
    if isinstance(value, (int, float)) and not isinstance(value, bool) and isfinite(value):
        return float(value)
    return None


def _difference(benchmark_id: str, base: Measurement | None, head: Measurement | None, metric: str) -> Difference:
    measurement = head or base
    assert measurement is not None
    if base is None:
        return Difference(
            benchmark_id, measurement.nodeid, measurement.name, "added", measurement.unit, None, metric_value(measurement, metric), None, None, None
        )
    if head is None:
        return Difference(
            benchmark_id, measurement.nodeid, measurement.name, "removed", measurement.unit, metric_value(measurement, metric), None, None, None, None
        )
    if base.unit != head.unit:
        return Difference(benchmark_id, head.nodeid, head.name, "incompatible", head.unit, None, None, None, None, None, "unit differs")
    base_value = metric_value(base, metric)
    head_value = metric_value(head, metric)
    if base_value is None or head_value is None:
        return Difference(
            benchmark_id,
            head.nodeid,
            head.name,
            "incompatible",
            head.unit,
            base_value,
            head_value,
            None,
            None,
            None,
            f"metric {metric!r} is unavailable",
        )

    delta = head_value - base_value
    ratio = head_value / base_value if base_value != 0 else None
    percent = delta / abs(base_value) * 100 if base_value != 0 else None
    if head_value == base_value:
        status: ComparisonStatus = "unchanged"
    elif metric == "ops":
        status = "improved" if head_value > base_value else "regressed"
    else:
        status = "improved" if head_value < base_value else "regressed"
    return Difference(benchmark_id, head.nodeid, head.name, status, head.unit, base_value, head_value, delta, ratio, percent)


def compare_runs(
    base: Run,
    head: Run,
    *,
    metric: str = "median",
    filters: RunFilters | None = None,
    allow_mismatch: bool = False,
) -> RunComparison:
    if metric not in SUPPORTED_METRICS:
        raise CompareError(f"unsupported metric {metric!r}; choose from {', '.join(SUPPORTED_METRICS)}")
    failed = [run.run_id for run in (base, head) if run.status != "success"]
    if failed:
        raise BenchmarkRunError(f"cannot compare unsuccessful run{'s' if len(failed) != 1 else ''}: {', '.join(failed)}")
    mismatches = _context_mismatches(base, head)
    if mismatches and not allow_mismatch:
        raise CompatibilityError("incompatible runs: " + "; ".join(mismatches))

    active_filters = filters or RunFilters()
    base_measurements = {m.benchmark_id: m for m in filter_measurements(base, active_filters)}
    head_measurements = {m.benchmark_id: m for m in filter_measurements(head, active_filters)}
    # Select IDs before comparing so a missing statistic on one side is still reported.
    selected_ids = {m.benchmark_id for side in (base_measurements, head_measurements) for m in side.values() if _matches_metric(m, metric)}
    if not selected_ids:
        raise CompareError("no measurements match the current filters")
    differences = tuple(
        _difference(benchmark_id, base_measurements.get(benchmark_id), head_measurements.get(benchmark_id), metric)
        for benchmark_id in sorted(selected_ids)
    )
    return RunComparison(
        base_run_id=base.run_id,
        head_run_id=head.run_id,
        metric=metric,
        differences=differences,
        warnings=mismatches if allow_mismatch else (),
    )


def _pair_id(measurement: Measurement, key: str) -> str:
    base, suffix = split_benchmark_id(measurement.benchmark_id)
    remaining = {name: item for name, item in measurement.parameters.items() if name != key}
    return encode_benchmark_id(base, remaining) + suffix


def compare_baseline(
    run: Run,
    *,
    key: str,
    value: Any,
    metric: str = "median",
    filters: RunFilters | None = None,
) -> RunComparison:
    if metric not in SUPPORTED_METRICS:
        raise CompareError(f"unsupported metric {metric!r}; choose from {', '.join(SUPPORTED_METRICS)}")
    if run.status != "success":
        raise BenchmarkRunError(f"cannot compare unsuccessful run: {run.run_id}")

    baselines: dict[str, Measurement] = {}
    variants: dict[str, list[Measurement]] = {}
    # The runner records peak memory beside the timing from the same benchmark.
    memory_ids = {measurement.benchmark_id for measurement in run.measurements if measurement.benchmark_id.endswith(PEAK_MEMORY_SUFFIX)}
    skip_ids = {name.removesuffix(PEAK_MEMORY_SUFFIX) for name in memory_ids} if metric == "peak_memory" else memory_ids
    for measurement in filter_measurements(run, filters or RunFilters()):
        if measurement.benchmark_id in skip_ids or key not in measurement.parameters or not _matches_metric(measurement, metric):
            continue
        pair = _pair_id(measurement, key)
        if matches_parameter(run, measurement, key, value):
            if pair in baselines and baselines[pair].parameters[key] != measurement.parameters[key]:
                raise CompareError(
                    f"ambiguous baseline {key}={value!r}: {baselines[pair].benchmark_id} and {measurement.benchmark_id}; "
                    "select the exact recorded parameter value from benched show"
                )
            baselines[pair] = measurement
        else:
            variants.setdefault(pair, []).append(measurement)
    if not baselines:
        raise CompareError(f"no measurements match baseline {key}={value!r}")

    warnings: list[str] = []
    paired: list[tuple[Measurement, Measurement]] = []
    for pair, measurements in variants.items():
        baseline = baselines.get(pair)
        if baseline is None:
            warnings.extend(f"no baseline measurement for {measurement.benchmark_id}" for measurement in measurements)
            continue
        paired.extend((baseline, measurement) for measurement in measurements)
    if not paired:
        raise CompareError(f"no measurements to compare against baseline {key}={value!r}")
    paired.sort(key=lambda item: item[1].benchmark_id)
    differences = tuple(_difference(variant.benchmark_id, baseline, variant, metric) for baseline, variant in paired)
    return RunComparison(
        base_run_id=run.run_id,
        head_run_id=run.run_id,
        metric=metric,
        differences=differences,
        warnings=tuple(sorted(warnings)),
    )


def parse_threshold(value: str, *, default_metric: str = "median") -> RegressionThreshold:
    metric, separator, raw_threshold = value.partition(":")
    if not separator:
        metric, raw_threshold = default_metric, metric
    if metric not in SUPPORTED_METRICS:
        raise ThresholdError(f"unsupported threshold metric {metric!r}; choose from {', '.join(SUPPORTED_METRICS)}")
    percentage = raw_threshold.endswith("%")
    number = raw_threshold[:-1] if percentage else raw_threshold
    try:
        threshold = float(number)
    except ValueError as error:
        raise ThresholdError(f"invalid regression threshold {value!r}") from error
    if not isfinite(threshold) or threshold < 0:
        raise ThresholdError("regression threshold must be a finite non-negative number")
    return RegressionThreshold(metric=metric, value=threshold, percentage=percentage)


def regression_gate(comparison: RunComparison, threshold: RegressionThreshold) -> bool:
    if comparison.metric != threshold.metric:
        raise ThresholdError(f"threshold metric {threshold.metric!r} does not match comparison metric {comparison.metric!r}")
    for difference in comparison.differences:
        if difference.status != "regressed":
            continue
        if threshold.percentage:
            if difference.percent is None:
                raise ThresholdEvaluationError(f"percentage regression is undefined for zero baseline: {difference.benchmark_id}")
            slowdown = -difference.percent if comparison.metric == "ops" else difference.percent
        else:
            assert difference.delta is not None
            slowdown = -difference.delta if comparison.metric == "ops" else difference.delta
        if slowdown > threshold.value:
            return True
    return False
