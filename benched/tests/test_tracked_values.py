import csv
import json
from pathlib import Path

from sphinx.cmd.build import build_main

from benched.cli import main
from benched.storage import read_runs


def test_publish_tracked_history_from_asv_and_pytest(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    benchmark = "benchmarks/test_solver.py::test_solve:track:iterations"
    Path("pyproject.toml").write_text(
        f"""
[project]
name = "solver"
[tool.benched]
results_dir = "history"
[tool.benched.tracked_values]
iterations = "steps"
[tool.benched.machine.labels]
gpu = "A100"
rack = "east"
[tool.benched.aliases.benchmarks]
"old.Solver.track_iterations" = "{benchmark}"
"""
    )
    source = Path("asv")
    machine = source / "worker"
    machine.mkdir(parents=True)
    (source / "benchmarks.json").write_text(
        json.dumps(
            {
                "version": 2,
                "old.Solver.track_iterations": {"type": "track", "unit": "steps", "param_names": ["size"], "params": [["2"]]},
            }
        )
    )
    (machine / "old.json").write_text(
        json.dumps(
            {
                "version": 1,
                "date": 1700000000000,
                "commit_hash": "old",
                "params": {"machine": "worker"},
                "python": "3.12",
                "results": {"old.Solver.track_iterations": {"result": [10], "params": [["2"]]}},
            }
        )
    )
    assert main(["import-asv", "asv", "--suite-name", "solver"]) == 0
    Path("benchmarks").mkdir()
    Path("benchmarks/test_solver.py").write_text(
        "import pytest\n\n@pytest.mark.parametrize('size', [2])\n"
        "def test_solve(benchmark, size):\n"
        "    benchmark.extra_info['iterations'] = benchmark(sum, range(size)) + 11\n"
    )
    assert main(["run", "--quick", "--machine", "worker", "--machine-label", "gpu=H100", "--machine-label", "driver=12"]) == 0
    native = next(r.run for r in read_runs("history") if r.run.provenance.source_format == "pytest-benchmark")
    assert native.machine.labels == {"gpu": "H100", "driver": "12", "rack": "east"}
    benchmark_id = benchmark + "|size=2"
    assert [m.stats for m in native.measurements if m.benchmark_id == benchmark_id] == [{"value": 12}]
    assert main(["compare", "previous", "latest", "--allow-mismatch", "--fail-if", "value:10%"]) == 1
    assert main(["compare", "previous", "latest", "--allow-mismatch", "--fail-if", "value:25%"]) == 0
    assert main(["export", "--benchmark", benchmark_id, "--output", "values.csv"]) == 0
    with Path("values.csv").open() as stream:
        rows = list(csv.DictReader(stream))
    assert [(r["unit"], float(r["value"]), r["machine_label.gpu"]) for r in rows] == [("steps", 10, ""), ("steps", 12, "H100")]
    assert main(["report", "--metric", "value", "--benchmark", benchmark_id, "--format", "html", "--output", "report"]) == 0
    report = json.loads(Path("report/data/report.json").read_bytes())
    (series,) = report["benchmarks"]
    assert series["benchmark_id"] == benchmark_id
    assert [p["metrics"]["value"] for p in series["series"]] == [10, 12]

    docs = Path("docs")
    docs.mkdir()
    (docs / "conf.py").write_text('project = "solver"\nextensions = ["benched.sphinx"]\n')
    (docs / "index.rst").write_text(f"Solver\n======\n\n.. benched:: ../history\n   :metric: value\n   :benchmark-filter: {benchmark_id}\n")
    assert build_main(["-W", "-b", "html", "docs", "html"]) == 0
    embedded = next(Path("html/_static/benched/reports").glob("*.json"))
    assert json.loads(embedded.read_bytes())["benchmarks"] == report["benchmarks"]
