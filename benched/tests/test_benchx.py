import json
from pathlib import Path
from zipfile import ZipFile

import pytest

from benched.benchx import load_comparison, load_measurements, measurement_values
from benched.model import SchemaError
from benched.reporters import benchx_table

EXAMPLE = Path(__file__).parents[2] / "docs/examples/benchx"


def test_reads_saved_variants_with_separate_medians_and_paired_effects():
    report = load_comparison(EXAMPLE / "comparison.json", EXAMPLE / "measurements.zip")
    assert (report.baseline, report.contender) == ("pandas 3.1.1", "polars 2.2.0")
    assert report.method == "benchx/paired-relative/v2"
    assert [r.parameters["size"] for r in report.rows] == ["1000", "100000", "1000000"]
    first = report.rows[0]
    assert first.baseline == pytest.approx(2.2496160276830324e-6)
    assert first.contender == pytest.approx(1.74328811608504e-7)
    assert first.effect == pytest.approx(-0.9217383716263597)
    assert first.baseline is not None and first.contender is not None
    assert first.effect != pytest.approx(first.contender / first.baseline - 1)
    assert first.verdict == "improved"
    assert "baseline: env-mismatch" in first.caveats
    assert report.rows[-1].verdict == "no-change-detected"


def test_compares_subject_trees_with_shared_revision_and_workload(tmp_path):
    document = json.loads((EXAMPLE / "comparison.json").read_bytes())
    unit = document["units"][0]
    document["units"] = [unit]
    document["sides"] = {"varying": "provenance.subject_tree", "baseline": "base-tree", "contender": "head-tree"}
    params = document["selector"]["params"]
    params.update(profile="revisions", baseline="base-tree")
    del params["parameter"]
    workload = unit["workload"]
    workload["parameters"]["implementation"] = "pandas"
    used = unit["used"][:2]
    unit.update(used=used, excluded=[], unmatched_differences=["/benchmark/revision/key"])
    path = tmp_path / "comparison.json"
    path.write_text(json.dumps(document))
    with ZipFile(EXAMPLE / "measurements.zip") as archive:
        template = json.loads(archive.read(archive.namelist()[0]))
    for ref, tree, value in zip(used, ["head-tree", "base-tree"], [3, 5], strict=True):
        template["ingest_key"] = ref["ingest_key"]
        template["coordinates"]["workload"] = workload
        template["provenance"]["subject_tree"] = tree
        template["measurement"]["observations"] = [value]
        (tmp_path / f"{tree}.json").write_text(json.dumps(template))

    report = load_comparison(path, tmp_path)
    (row,) = report.rows
    assert (report.baseline, report.contender) == ("base-tree", "head-tree")
    assert (row.baseline, row.contender) == (5, 3)
    assert row.parameters == workload["parameters"]
    assert row.effect == unit["effect"]["value"]
    assert row.verdict == unit["verdict"]
    assert "Other recorded differences: /benchmark/revision/key" in benchx_table(report).notes

    template["provenance"]["subject_tree"] = "unexpected-tree"
    (tmp_path / "base-tree.json").write_text(json.dumps(template))
    with pytest.raises(SchemaError, match="unexpected comparison side"):
        load_comparison(path, tmp_path)


def test_directory_input_preserves_indeterminate_and_excludes_unused_measurements(tmp_path):
    data = json.loads((EXAMPLE / "comparison.json").read_text())
    unit = data["units"][0]
    data["units"] = [unit]
    unit["verdict"] = "indeterminate"
    unit["reason"] = "side-failed"
    unit.pop("effect")
    unit["excluded"] = [{"result": ref, "reason": "unpaired"} for ref in unit["used"]]
    unit["used"] = []
    comparison = tmp_path / "comparison.json"
    comparison.write_text(json.dumps(data))
    with ZipFile(EXAMPLE / "measurements.zip") as archive:
        archive.extractall(tmp_path)
    (row,) = load_comparison(comparison, tmp_path, "bench_series_sum").rows
    assert row.contender is row.baseline is row.effect is None
    assert (row.verdict, row.reason) == ("indeterminate", "side-failed")


def test_missing_measurement_names_its_ingest_key(tmp_path):
    with pytest.raises(SchemaError, match="missing BenchX measurement.*series-sum"):
        load_comparison(EXAMPLE / "comparison.json", tmp_path)


@pytest.mark.parametrize(
    ("change", "message"),
    [
        ({"schema_version": "benchx/comparison-document/0.2.0"}, "0.1.0 variants"),
        ({"estimator": {"name": "mean"}}, "observation medians"),
        ({"missing": [{"side": "contender", "workload": {"name": "bench_series_sum"}}]}, "missing contender"),
        ({"failed_invariants": [{"invariant": "one-run", "detail": "found two runs"}]}, "one-run: found two runs"),
    ],
)
def test_reports_incompatible_comparisons(tmp_path, change, message):
    path = tmp_path / "comparison.json"
    path.write_text(json.dumps(json.loads((EXAMPLE / path.name).read_text()) | change))
    with pytest.raises(SchemaError, match=message):
        load_comparison(path, EXAMPLE / "measurements.zip")


def test_reports_unmatched_workload():
    with pytest.raises(SchemaError, match="no matching workloads"):
        load_comparison(EXAMPLE / "comparison.json", EXAMPLE / "measurements.zip", "missing")


@pytest.mark.parametrize(
    ("field", "value", "message"),
    [
        ("provenance.run_key", "other-run", "unexpected run"),
        ("coordinates.workload.name", "other-workload", "unexpected workload"),
        ("measurement.quantity.unit", "ms", "mixed units"),
        ("measurement.observations", [], "no observations"),
        ("coordinates.environment.system.setup.packages.pandas", "other-version", "inconsistent package versions"),
    ],
)
def test_rejects_incompatible_referenced_measurement(tmp_path, field, value, message):
    with ZipFile(EXAMPLE / "measurements.zip") as archive:
        archive.extractall(tmp_path)
    first = min(tmp_path.glob("*.json"))
    document = json.loads(first.read_bytes())
    assert document["coordinates"]["workload"]["parameters"]["implementation"] == "'pandas'"
    parent = document
    *parents, key = field.split(".")
    for part in parents:
        parent = parent[part]
    parent[key] = value
    first.write_text(json.dumps(document))
    with pytest.raises(SchemaError, match=message):
        load_comparison(EXAMPLE / "comparison.json", tmp_path)


def test_duplicate_measurement_with_different_content_is_rejected(tmp_path):
    with ZipFile(EXAMPLE / "measurements.zip") as archive:
        archive.extractall(tmp_path)
    document = json.loads(min(tmp_path.glob("*.json")).read_bytes())
    document["measurement"]["observations"] = [1.0]
    (tmp_path / "duplicate.json").write_text(json.dumps(document))
    with pytest.raises(SchemaError, match="conflicting BenchX measurements"):
        load_comparison(EXAMPLE / "comparison.json", tmp_path)


def test_selects_measurements_by_run_and_workload_and_deduplicates(tmp_path):
    with ZipFile(EXAMPLE / "measurements.zip") as archive:
        raw = archive.read(archive.namelist()[0])
    doc = json.loads(raw)
    (tmp_path / "first.json").write_bytes(raw)
    (tmp_path / "copy.json").write_bytes(raw)
    (tmp_path / "comparison.json").write_bytes((EXAMPLE / "comparison.json").read_bytes())
    (tmp_path / "other-run.json").write_text(json.dumps(doc | {"ingest_key": "other-run", "provenance": {"run_key": "other"}}))
    (tmp_path / "other-workload.json").write_text(json.dumps(doc | {"ingest_key": "other-workload", "coordinates": {"workload": {"name": "other"}}}))

    with pytest.raises(SchemaError, match="multiple BenchX runs"):
        load_measurements(tmp_path)
    assert load_measurements(tmp_path, benchmark="bench_series_sum", run="series-sum") == [doc]
    with pytest.raises(SchemaError, match="no matching BenchX measurements.*absent"):
        load_measurements(tmp_path, benchmark="absent")


def test_rejects_unknown_measurement_schema(tmp_path):
    source = tmp_path / "measurement.json"
    source.write_text(json.dumps({"schema_version": "benchx/measurement-result/0.2.0"}))
    with pytest.raises(SchemaError, match="unsupported BenchX measurement schema"):
        load_measurements(source)


def test_measurement_table_uses_producer_estimates():
    summaries = [
        {"type": "estimate", "estimator": {"name": name, "method_version": "v1"}, "value": value} for name, value in [("min", 1), ("mean", 4)]
    ]
    assert measurement_values({"status": "success", "summaries": summaries, "observations": [1, 2, 9]}) == [("min (v1)", "1"), ("mean (v1)", "4")]
    assert measurement_values({"status": "partial", "observations": [1, {"value": 3}]}) == [("Observation median", "2")]
    assert measurement_values({"status": "skipped"}) == [("—", "—")]
    with pytest.raises(SchemaError, match="no observations or estimate"):
        measurement_values({"status": "success"})


def test_censored_measurements_keep_their_bounds():
    constraint = {"kind": "interval", "lower": 3.5, "lower_inclusive": True, "upper": 10, "upper_inclusive": False}
    assert measurement_values({"status": "censored", "constraint": constraint}) == [("Bound", "≥ 3.5 and < 10")]
