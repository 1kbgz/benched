from dataclasses import replace
from pathlib import Path

import pytest

from benched.compare import (
    BenchmarkRunError,
    CompareError,
    CompatibilityError,
    ThresholdError,
    compare_baseline,
    compare_runs,
    parse_threshold,
    regression_gate,
)
from benched.identity import machine_fingerprint
from benched.model import MachineInfo, load_run
from benched.query import RunFilters, encode_benchmark_id

FIXTURES = Path(__file__).with_name("fixtures")


def _run(run_id: str, value: float, *, metric="median", status="success"):
    source = load_run(FIXTURES / "canonical-run-v1.json")
    measurement = replace(source.measurements[0], stats={metric: value})
    return replace(source, run_id=run_id, status=status, measurements=(measurement,))


@pytest.mark.parametrize(
    ("head", "status", "percent"),
    [(8.0, "improved", -20.0), (10.0, "unchanged", 0.0), (12.0, "regressed", 20.0)],
)
def test_classifies_timing_changes(head, status, percent):
    result = compare_runs(_run("base", 10.0), _run("head", head))

    assert result.differences[0].status == status
    assert result.differences[0].percent == percent


def test_operations_per_second_reverses_improvement_direction():
    result = compare_runs(_run("base", 10.0, metric="ops"), _run("head", 8.0, metric="ops"), metric="ops")

    assert result.differences[0].status == "regressed"
    assert result.differences[0].delta == -2.0


def test_peak_memory_is_lower_is_better_and_gateable():
    result = compare_runs(
        _run("base", 100.0, metric="peak_memory"),
        _run("head", 125.0, metric="peak_memory"),
        metric="peak_memory",
    )

    assert result.differences[0].status == "regressed"
    assert regression_gate(result, parse_threshold("peak_memory:20")) is True


def test_compare_selects_peak_memory_first_recorded_in_head():
    base = _run("base", 10)
    timing = base.measurements[0]
    memory = replace(timing, benchmark_id=timing.benchmark_id + ":peak-memory", unit="bytes", stats={"peak_memory": 100})
    head = replace(base, run_id="head", measurements=(timing, memory))

    (added,) = compare_runs(base, head, metric="peak_memory").differences
    assert (added.benchmark_id, added.status) == (memory.benchmark_id, "added")


def test_compare_keeps_missing_peak_memory_incompatible():
    base = _run("base", 100, metric="peak_memory")
    head = _run("head", 10)
    (difference,) = compare_runs(base, head, metric="peak_memory").differences

    assert difference.status == "incompatible"
    assert difference.reason == "metric 'peak_memory' is unavailable"


def test_gates_tracked_values_with_a_negative_baseline():
    result = compare_runs(_run("base", -10, metric="value"), _run("head", -8, metric="value"), metric="value")

    assert result.differences[0].percent == 20
    assert regression_gate(result, parse_threshold("value:10%"))


def test_marks_added_removed_and_unavailable_measurements():
    base = _run("base", 10.0)
    original = base.measurements[0]
    removed = replace(original, benchmark_id="removed")
    unavailable = replace(original, benchmark_id="shared", stats={})
    head = replace(_run("head", 10.0), measurements=(replace(original, benchmark_id="added"), unavailable))
    result = compare_runs(replace(base, measurements=(removed, replace(original, benchmark_id="shared"))), head)

    assert [difference.status for difference in result.differences] == ["added", "removed", "incompatible"]
    assert result.differences[-1].reason == "metric 'median' is unavailable"


def test_marks_unit_mismatch_incompatible():
    base = _run("base", 10.0)
    head_measurement = replace(_run("head", 11.0).measurements[0], unit="bytes")
    head = replace(_run("head", 11.0), measurements=(head_measurement,))

    result = compare_runs(base, head)

    assert result.differences[0].status == "incompatible"
    assert result.differences[0].reason == "unit differs"


def test_blocks_context_mismatch_unless_allowed():
    base = _run("base", 10.0)
    head = replace(_run("head", 11.0), machine=replace(base.machine, fingerprint="other"))

    with pytest.raises(CompatibilityError, match="machine fingerprint differs"):
        compare_runs(base, head)

    allowed = compare_runs(base, head, allow_mismatch=True)
    assert allowed.warnings[0].startswith("machine fingerprint differs")


@pytest.mark.parametrize(
    ("base_metadata", "head_metadata", "detail"),
    [
        ({"release": "6.8.0-136", "cpu_count": 2}, {"release": "6.8.0-117", "cpu_count": 2}, "recorded release: '6.8.0-136' vs '6.8.0-117'"),
        ({}, {"cpu_count": 2}, "recorded cpu_count: <missing> vs 2"),
        ({}, {}, "stored fingerprints: 'machine-fingerprint' vs 'other'"),
    ],
)
def test_explains_machine_mismatch_for_same_machine_id(base_metadata, head_metadata, detail):
    base = _run("base", 10.0)
    head = _run("head", 12.0)
    base = replace(base, machine=replace(base.machine, metadata=base_metadata))
    head = replace(head, machine=replace(head.machine, metadata=head_metadata, fingerprint="other"))
    message = f"machine fingerprint differs ('ci'), {detail}"

    with pytest.raises(CompatibilityError) as exc:
        compare_runs(base, head)
    assert str(exc.value) == f"incompatible runs: {message}"
    assert compare_runs(base, head, allow_mismatch=True).warnings == (message,)


@pytest.fixture
def legacy_csp_runs():
    metadata = {"system": "Linux", "architecture": "x86_64", "processor": "x86_64", "cpu_count": 2, "memory_gib": 4.0}
    # Fingerprints and releases from two archived hetzner-cx23 runs.
    base = MachineInfo(
        "hetzner-cx23", "ef6f210ab7765db47e5a87e7e96124c3a5af3f2b70b6d787d2c60e42cda05c85", metadata | {"release": "6.8.0-136-generic"}
    )
    head = MachineInfo(
        "hetzner-cx23", "b608de289578aaa2075bafdfaa308c45740f0eed244bcf60f4f56b2b30d5674d", metadata | {"release": "6.8.0-117-generic"}
    )
    return replace(_run("base", 10), machine=base), replace(_run("head", 11), machine=head)


def test_compares_verified_legacy_and_current_machine_fingerprints(legacy_csp_runs):
    base, head = legacy_csp_runs
    current = replace(head, machine=replace(head.machine, fingerprint=machine_fingerprint(architecture="x86_64", cpu="x86_64", cpu_count=2)))
    for other in (head, current):
        assert compare_runs(base, other).warnings == ()
        assert compare_runs(other, base).warnings == ()


def test_legacy_comparison_still_requires_matching_context(legacy_csp_runs):
    base, head = legacy_csp_runs
    changed_cpu = replace(
        head.machine,
        metadata=head.machine.metadata | {"cpu_count": 4},
        fingerprint=machine_fingerprint(architecture="x86_64", cpu="x86_64", cpu_count=4),
    )
    for machine in (changed_cpu, replace(head.machine, id="other"), replace(head.machine, fingerprint="unknown")):
        with pytest.raises(CompatibilityError, match="machine fingerprint differs"):
            compare_runs(base, replace(head, machine=machine))
    with pytest.raises(CompatibilityError, match="environment fingerprint differs"):
        compare_runs(base, replace(head, environment=replace(head.environment, fingerprint="other")))
    with pytest.raises(CompatibilityError, match="subject differs"):
        compare_runs(base, replace(head, subject=replace(head.subject, name="other")))


def test_rejects_incomplete_hardware_even_with_valid_fingerprints():
    metadata = {"architecture": "x86_64", "cpu_count": 2, "release": "6.8.0"}
    base = MachineInfo("ci", "916ee87a3a5bb4a6447fbd21cbbd19aaea9769d83e1fbdd7495a8fa78ef4f18a", metadata)
    head = replace(base, fingerprint=machine_fingerprint(architecture="x86_64", cpu_count=2))
    with pytest.raises(CompatibilityError, match="machine fingerprint differs"):
        compare_runs(replace(_run("base", 10), machine=base), replace(_run("head", 11), machine=head))


def test_rejects_failed_run_with_distinct_error():
    with pytest.raises(BenchmarkRunError, match="unsuccessful run: head"):
        compare_runs(_run("base", 10.0), _run("head", 11.0, status="failed"))


def test_percentage_threshold_boundary_and_regression():
    boundary = compare_runs(_run("base", 10.0), _run("head", 11.0))
    over = compare_runs(_run("base", 10.0), _run("head", 11.01))
    threshold = parse_threshold("median:10%")

    assert regression_gate(boundary, threshold) is False
    assert regression_gate(over, threshold) is True


def test_absolute_threshold_and_ops_direction():
    result = compare_runs(_run("base", 10.0, metric="ops"), _run("head", 8.9, metric="ops"), metric="ops")

    assert regression_gate(result, parse_threshold("ops:1")) is True


def test_percentage_threshold_rejects_zero_baseline():
    result = compare_runs(_run("base", 0.0), _run("head", 1.0))

    with pytest.raises(ThresholdError, match="undefined for zero baseline"):
        regression_gate(result, parse_threshold("1%"))


def test_rejects_filters_with_no_measurements():
    with pytest.raises(CompareError, match="no measurements match"):
        compare_runs(_run("base", 10.0), _run("head", 11.0), filters=RunFilters(group="missing"))


@pytest.mark.parametrize("value", ["median:nope", "median:-1", "median:nan", "unknown:1%"])
def test_invalid_threshold_is_actionable(value):
    with pytest.raises(ThresholdError):
        parse_threshold(value)


def _solver_run(run_id="run", *, status="success"):
    source = load_run(FIXTURES / "canonical-run-v1.json")
    template = source.measurements[0]
    measurements = tuple(
        replace(
            template,
            benchmark_id=encode_benchmark_id("tests/test_solver.py::test_solve", parameters),
            parameters=parameters,
            stats={"median": median},
        )
        for parameters, median in (
            ({"solver": "mosek", "size": 10}, 1.0),
            ({"solver": "internal", "size": 10}, 2.0),
            ({"solver": "mosek", "size": 20}, 4.0),
            ({"solver": "internal", "size": 20}, 3.0),
            ({"solver": "internal", "size": 30}, 9.0),
        )
    )
    return replace(source, run_id=run_id, status=status, measurements=measurements)


def test_baseline_pairs_variants_by_remaining_parameters():
    result = compare_baseline(_solver_run(), key="solver", value="mosek")

    assert result.base_run_id == result.head_run_id == "run"
    assert [(difference.base, difference.head, difference.ratio, difference.status) for difference in result.differences] == [
        (1.0, 2.0, 2.0, "regressed"),
        (4.0, 3.0, 0.75, "improved"),
    ]
    assert result.warnings == ("no baseline measurement for tests/test_solver.py::test_solve|size=30&solver=%22internal%22",)


@pytest.mark.parametrize(("metric", "expected"), [("median", [2.0, 0.75]), ("peak_memory", [1.0, 1.0])])
def test_baseline_selects_timing_or_peak_memory_from_paired_measurements(metric, expected):
    run = _solver_run()
    memory = tuple(replace(m, benchmark_id=m.benchmark_id + ":peak-memory", unit="bytes", stats={"peak_memory": 1024}) for m in run.measurements)
    result = compare_baseline(replace(run, measurements=run.measurements + memory), key="solver", value="mosek", metric=metric)

    assert [difference.ratio for difference in result.differences] == expected
    assert len(result.warnings) == 1


def test_baseline_respects_measurement_filters():
    result = compare_baseline(_solver_run(), key="solver", value="mosek", filters=RunFilters(parameters={"size": 10}))

    assert len(result.differences) == 1
    assert result.differences[0].ratio == 2.0


def test_baseline_without_matching_measurements_is_actionable():
    with pytest.raises(CompareError, match="no measurements match baseline solver='cplex'"):
        compare_baseline(_solver_run(), key="solver", value="cplex")

    with pytest.raises(BenchmarkRunError, match="unsuccessful run"):
        compare_baseline(_solver_run(status="failed"), key="solver", value="mosek")
