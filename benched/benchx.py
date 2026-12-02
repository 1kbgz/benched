"""Read saved BenchX measurements and comparisons for documentation tables."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from statistics import median
from typing import Any
from zipfile import ZipFile

from .model import SchemaError


@dataclass(frozen=True)
class ComparisonRow:
    workload: str
    parameters: dict[str, Any]
    quantity: str
    unit: str
    baseline: float | None
    contender: float | None
    effect: float | None
    verdict: str
    reason: str | None
    caveats: tuple[str, ...]
    unmatched_differences: tuple[str, ...] = ()


@dataclass(frozen=True)
class VariantComparison:
    baseline: str
    contender: str
    method: str
    local_only: bool
    rows: tuple[ComparisonRow, ...]


def _documents(path: Path):
    if path.is_dir():
        for file in sorted(path.glob("*.json")):
            yield json.loads(file.read_bytes())
    elif path.suffix.lower() == ".json":
        yield json.loads(path.read_bytes())
    else:
        with ZipFile(path) as archive:
            for name in archive.namelist():
                if name.endswith(".json") and "/" not in name:
                    yield json.loads(archive.read(name))


def _ref(ref: dict) -> tuple[str, str]:
    return ref["producer"], ref["ingest_key"]


def _references(unit):
    yield from unit["used"]
    yield from (entry["result"] for entry in unit["excluded"])


def _read_measurements(results: Path, wanted: set[tuple[str, str]] | None = None) -> dict:
    measurements = {}
    for result in _documents(results):
        schema = result.get("schema_version") if isinstance(result, dict) else None
        if schema != "benchx/measurement-result/0.1.0":
            if wanted is None and isinstance(schema, str) and schema.startswith("benchx/measurement-result/"):
                raise SchemaError(f"unsupported BenchX measurement schema {schema}")
            continue
        key = (result["producer"]["name"], result["ingest_key"])
        if wanted is None or key in wanted:
            if key in measurements and measurements[key] != result:
                raise SchemaError(f"conflicting BenchX measurements for {key}")
            measurements[key] = result
    if wanted and (absent := wanted - measurements.keys()):
        raise SchemaError(f"missing BenchX measurement {min(absent)}")
    return measurements


def load_measurements(path: Path, *, benchmark: str | None = None, run: str | None = None) -> list[dict]:
    documents = _read_measurements(path)
    selected = [
        doc
        for _, doc in sorted(documents.items())
        if (benchmark is None or doc["coordinates"]["workload"]["name"] == benchmark) and (run is None or doc["provenance"].get("run_key") == run)
    ]
    if not selected:
        raise SchemaError(f"no matching BenchX measurements in {path.name} (benchmark={benchmark!r}, run={run!r})")
    if len({doc["provenance"].get("run_key") for doc in selected}) > 1:
        raise SchemaError("multiple BenchX runs match; select one with :run:")
    return selected


def _observation_median(observations: list) -> float:
    return median(item["value"] if isinstance(item, dict) else item for item in observations)


def measurement_values(measurement: dict) -> list[tuple[str, str]]:
    """Return labeled values for one attempt, formatted in its recorded unit."""
    estimates = [
        (f"{summary['estimator']['name']} ({summary['estimator']['method_version']})", f"{summary['value']:.4g}")
        for summary in measurement.get("summaries", [])
        if summary["type"] == "estimate"
    ]
    if estimates:
        return estimates
    if observations := measurement.get("observations"):
        return [("Observation median", f"{_observation_median(observations):.4g}")]
    if bound := measurement.get("constraint"):
        limits = []
        if "lower" in bound:
            limits.append(f"{'≥' if bound['lower_inclusive'] else '>'} {bound['lower']:.4g}")
        if "upper" in bound:
            limits.append(f"{'≤' if bound['upper_inclusive'] else '<'} {bound['upper']:.4g}")
        return [("Bound", " and ".join(limits))]
    if measurement["status"] in ("success", "partial"):
        raise SchemaError("BenchX measurement has no observations or estimate")
    return [("—", "—")]


def load_comparison(path: Path, results: Path, benchmark: str | None = None) -> VariantComparison:
    doc = json.loads(path.read_bytes())
    if doc.get("schema_version") != "benchx/comparison-document/0.1.0" or doc["selector"]["params"].get("profile") not in ("variants", "revisions"):
        raise SchemaError("expected a BenchX 0.1.0 variants or revisions comparison")
    if doc["estimator"] != {"name": "median", "method_version": "benchx/median/v1", "input_level": "observations"}:
        raise SchemaError("the comparison table requires BenchX observation medians")
    for failed in doc["failed_invariants"]:
        if not benchmark or not failed.get("workload") or failed["workload"]["name"] == benchmark:
            raise SchemaError(f"BenchX comparison failed {failed['invariant']}: {failed.get('detail', '')}")
    for missing in doc["missing"]:
        if not benchmark or missing["workload"]["name"] == benchmark:
            raise SchemaError(f"BenchX comparison is missing {missing['side']} for {missing['workload']['name']}")

    units = [unit for unit in doc["units"] if not benchmark or unit["workload"]["name"] == benchmark]
    if not units:
        raise SchemaError(f"no matching workloads in {path.name}")
    selection = doc["selector"]["params"]
    param = selection["parameter"] if selection["profile"] == "variants" else None
    sides = (doc["sides"]["baseline"], doc["sides"]["contender"])
    # pyperf records string parameters using repr(). Keep the recorded values for matching.
    labels = [
        side[1:-1] if isinstance(side, str) and len(side) >= 2 and side[0] == side[-1] and side[0] in ("'", '"') else str(side) for side in sides
    ]
    versions: list[set[str]] = [set(), set()]
    measurements = _read_measurements(results, {_ref(ref) for unit in units for ref in _references(unit)})

    rows = []
    for unit in units:
        values: list[list[float]] = [[], []]
        symbols = set()
        used = {_ref(ref) for ref in unit["used"]}
        for ref in _references(unit):
            key = _ref(ref)
            result = measurements[key]
            coords = result["coordinates"]
            measurement = result["measurement"]
            workload = coords["workload"]
            parameters = workload.get("parameters", {})
            remaining = {k: v for k, v in parameters.items() if k != param}
            if workload["name"] != unit["workload"]["name"] or remaining != unit["workload"].get("parameters", {}):
                raise SchemaError(f"unexpected workload for {key}")
            side_value = parameters.get(param) if param is not None else result["provenance"].get("subject_tree")
            if side_value not in sides:
                raise SchemaError(f"unexpected comparison side {side_value!r} for {key}")
            side = sides.index(side_value)
            if result["provenance"]["run_key"] != selection["run_key"] or measurement["quantity"]["name"] != unit["quantity"]:
                raise SchemaError(f"unexpected run or quantity for {key}")
            symbols.add(measurement["quantity"]["unit"])
            if param is not None:
                packages = coords["environment"].get("system", {}).get("setup", {}).get("packages", {})
                if version := packages.get(labels[side]):
                    versions[side].add(version)
            if key in used:
                observations = measurement.get("observations", [])
                if not observations:
                    raise SchemaError(f"no observations for compared measurement {key}")
                values[side].append(_observation_median(observations))
        if len(symbols) > 1:
            raise SchemaError(f"mixed units for {unit['quantity']}")
        effect = unit.get("effect")
        if effect and effect["measure"] != "relative":
            raise SchemaError(f"unsupported BenchX effect {effect['measure']}")
        rows.append(
            ComparisonRow(
                workload=unit["workload"]["name"],
                parameters=unit["workload"].get("parameters", {}),
                quantity=unit["quantity"],
                unit=next(iter(symbols), ""),
                baseline=median(values[0]) if values[0] else None,
                contender=median(values[1]) if values[1] else None,
                effect=effect["value"] if effect else None,
                verdict=unit["verdict"],
                reason=unit.get("reason"),
                caveats=tuple(unit.get("caveats", [])),
                unmatched_differences=tuple(unit.get("unmatched_differences", [])),
            )
        )
    for index, recorded in enumerate(versions):
        if len(recorded) > 1:
            raise SchemaError(f"inconsistent package versions for {labels[index]}")
        if recorded:
            labels[index] += " " + next(iter(recorded))
    return VariantComparison(labels[0], labels[1], f"{doc['method']['name']}/{doc['method']['version']}", doc["local_only"], tuple(rows))
