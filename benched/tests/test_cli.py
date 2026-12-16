import json
import subprocess
import sys
from dataclasses import replace
from pathlib import Path

from jsonschema import Draft202012Validator

from benched.cli import main
from benched.compare import compare_baseline
from benched.model import Provenance, Report, load_run, schema_path
from benched.query import encode_benchmark_id
from benched.storage import save_run

FIXTURES = Path(__file__).with_name("fixtures")


def _pyproject(tmp_path: Path) -> Path:
    pyproject = tmp_path / "pyproject.toml"
    pyproject.write_text(
        f"""
[project]
name = "cli-suite"

[tool.benched]
results_dir = {str(tmp_path / "results")!r}
""".strip(),
        encoding="utf-8",
    )
    return pyproject


def _save_comparison_run(tmp_path: Path, run_id: str, ended_at: str, median: float, **changes):
    source = load_run(FIXTURES / "canonical-run-v1.json")
    measurement = replace(source.measurements[0], stats={"median": median})
    run = replace(source, run_id=run_id, ended_at=ended_at, measurements=(measurement,), **changes)
    save_run(str(tmp_path / "results"), run)
    return run


def test_history_and_show_saved_runs(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    run = replace(load_run(FIXTURES / "canonical-run-v1.json"), run_id="unique-run-id")
    save_run(str(tmp_path / "results"), run)

    assert main(["history", "--pyproject", str(pyproject)]) == 0
    assert "unique-run-id" in capsys.readouterr().out

    assert main(["show", "unique", "--pyproject", str(pyproject)]) == 0
    output = json.loads(capsys.readouterr().out)
    assert output["run_id"] == "unique-run-id"


def test_invalid_label_is_actionable(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)

    assert main(["run", "--pyproject", str(pyproject), "--subject-label", "invalid"]) == 2
    assert "label must use KEY=VALUE" in capsys.readouterr().err


def test_compare_latest_and_previous_with_regression_gate(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "base-run", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "head-run", "2026-01-02T00:00:00+00:00", 12.0)

    exit_code = main(["compare", "previous", "latest", "--fail-if", "median:10%", "--pyproject", str(pyproject)])

    output = capsys.readouterr().out
    assert exit_code == 1
    assert "base base-run  head head-run  metric median" in output
    assert "regressed" in output


def test_compare_separates_timing_and_peak_memory(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    run = load_run(FIXTURES / "canonical-run-v1.json")
    timing = run.measurements[0]
    memory = replace(timing, benchmark_id=timing.benchmark_id + ":peak-memory", unit="bytes", stats={"peak_memory": 100})
    results = str(tmp_path / "results")
    save_run(results, replace(run, run_id="base", measurements=(replace(timing, stats={"median": 10}), memory)))
    save_run(results, replace(run, run_id="head", measurements=(replace(timing, stats={"median": 9}), replace(memory, stats={"peak_memory": 120}))))

    args = ["compare", "previous", "latest", "--pyproject", str(pyproject)]
    assert main(args) == 0
    rows = capsys.readouterr().out.splitlines()[2:]
    assert len(rows) == 1 and rows[0].startswith("improved") and rows[0].endswith(timing.benchmark_id)
    assert main([*args, "--fail-if", "median:5%"]) == 0
    capsys.readouterr()
    assert main([*args, "--fail-if", "peak_memory:5%"]) == 1
    rows = capsys.readouterr().out.splitlines()[2:]
    assert len(rows) == 1 and rows[0].startswith("regressed") and rows[0].endswith(memory.benchmark_id)


def test_select_function_parameter_by_reported_name(tmp_path, capsys):
    project = str(_pyproject(tmp_path))
    run = load_run(FIXTURES / "canonical-run-v1.json")
    run = replace(run, provenance=replace(run.provenance, source_format="pytest-benchmark"))
    measurements = []
    for case, name, addr in [("math", "math", "0x10"), ("left", "format", "0x20"), ("right", "format", "0x30")]:
        params = {"op": f"UNSERIALIZABLE[<function {name} at {addr}>]"}
        case_id = encode_benchmark_id("test_op", params, pytest_case=case)
        measurements.append(replace(run.measurements[0], benchmark_id=case_id, parameters=params, parameter_id=case))
    save_run(str(tmp_path / "results"), replace(run, measurements=tuple(measurements)))

    assert main(["show", "latest", "--pyproject", project, "--parameter", "op=format"]) == 0
    assert len(json.loads(capsys.readouterr().out)["measurements"]) == 2
    compare = ["compare", "latest", "--pyproject", project, "--baseline"]
    assert main([*compare, "op=math"]) == 0
    assert len(capsys.readouterr().out.splitlines()[2:]) == 2
    assert main([*compare, "op=format"]) == 2
    assert "ambiguous baseline" in capsys.readouterr().err
    assert main([*compare, "op=" + measurements[1].parameters["op"]]) == 0


def test_compare_context_mismatch_has_distinct_exit_code(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    base = _save_comparison_run(tmp_path, "base-run", "2026-01-01T00:00:00+00:00", 10.0)
    machine = replace(base.machine, id="other", fingerprint="different")
    _save_comparison_run(tmp_path, "head-run", "2026-01-02T00:00:00+00:00", 9.0, machine=machine)

    assert main(["compare", "base", "head", "--pyproject", str(pyproject)]) == 3
    assert "machine fingerprint differs" in capsys.readouterr().err

    assert main(["compare", "base", "head", "--allow-mismatch", "--pyproject", str(pyproject)]) == 0
    assert "warning: machine fingerprint differs" in capsys.readouterr().err


def test_compare_failed_run_has_distinct_exit_code(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "base-run", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "failed-run", "2026-01-02T00:00:00+00:00", 12.0, status="failed", exit_code=1)

    assert main(["compare", "base", "failed", "--pyproject", str(pyproject)]) == 4
    assert "unsuccessful run: failed-run" in capsys.readouterr().err


def test_history_filters_runs_and_measurements(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    first = _save_comparison_run(tmp_path, "first-run", "2026-01-01T00:00:00+00:00", 10.0)
    machine = replace(first.machine, id="workstation")
    _save_comparison_run(tmp_path, "second-run", "2026-01-02T00:00:00+00:00", 12.0, machine=machine)

    assert main(["history", "--machine", "workstation", "--parameter", "size=100", "--pyproject", str(pyproject)]) == 0
    output = capsys.readouterr().out
    assert "second-run" in output
    assert "first-run" not in output


def test_cli_subprocess_preserves_compare_exit_codes(tmp_path):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "base-run", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "head-run", "2026-01-02T00:00:00+00:00", 12.0)
    _save_comparison_run(tmp_path, "failed-run", "2026-01-03T00:00:00+00:00", 12.0, status="failed", exit_code=1)
    command = [sys.executable, "-m", "benched", "compare"]
    config = ["--pyproject", str(pyproject)]

    regression = subprocess.run([*command, "base", "head", "--fail-if", "10%", *config], check=False)
    usage = subprocess.run([*command, "missing", "head", *config], check=False)
    benchmark_failure = subprocess.run([*command, "base", "failed", *config], check=False)

    assert regression.returncode == 1
    assert usage.returncode == 2
    assert benchmark_failure.returncode == 4


def test_report_writes_json_and_static_html_from_latest_success(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "base-run", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "head-run", "2026-01-02T00:00:00+00:00", 9.0)
    _save_comparison_run(tmp_path, "failed-run", "2026-01-03T00:00:00+00:00", 8.0, status="failed", exit_code=1)
    output = tmp_path / "site"

    exit_code = main(
        [
            "report",
            "--latest",
            "1",
            "--format",
            "json",
            "--format",
            "html",
            "--output",
            str(output),
            "--pyproject",
            str(pyproject),
        ]
    )

    assert exit_code == 0
    assert json.loads((output / "report.json").read_text(encoding="utf-8"))["source_run_ids"] == ["head-run"]
    assert json.loads((output / "data/report.json").read_text(encoding="utf-8"))["source_run_ids"] == ["head-run"]
    assert (output / "index.html").is_file()
    assert (output / "assets/benched.js").is_file()
    assert "wrote html" in capsys.readouterr().out


def test_report_coalesces_latest_measurement_per_benchmark(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    old = _save_comparison_run(tmp_path, "old-run", "2026-01-01T00:00:00+00:00", 10.0)
    second = replace(old.measurements[0], benchmark_id="second", name="second", stats={"median": 20.0})
    save_run(str(tmp_path / "results"), replace(old, run_id="old-complete", measurements=(*old.measurements, second)))
    _save_comparison_run(tmp_path, "new-partial", "2026-01-02T00:00:00+00:00", 9.0)
    output = tmp_path / "coalesced"

    exit_code = main(
        [
            "report",
            "--latest-per-benchmark",
            "--format",
            "json",
            "--output",
            str(output),
            "--pyproject",
            str(pyproject),
        ]
    )

    report = json.loads((output / "report.json").read_text(encoding="utf-8"))
    assert exit_code == 0
    assert report["source_run_ids"] == ["old-complete", "new-partial"]
    assert {benchmark["benchmark_id"] for benchmark in report["benchmarks"]} == {old.measurements[0].benchmark_id, "second"}
    assert all(len(benchmark["series"]) == 1 for benchmark in report["benchmarks"])

    assert main(["report", "--latest-per-benchmark", "--latest", "1", "--pyproject", str(pyproject)]) == 2
    assert "cannot be combined with --latest" in capsys.readouterr().err


def test_report_preset_supplies_benchmark_metric_and_selection(tmp_path, capsys):
    pyproject = tmp_path / "pyproject.toml"
    pyproject.write_text(
        f"""
[project]
name = "cli-suite"

[tool.benched]
results_dir = {str(tmp_path / "results")!r}

[tool.benched.reports.parse]
benchmark = "*test_parse*"
metric = "mean"
latest = 1
""".strip(),
        encoding="utf-8",
    )
    _save_comparison_run(tmp_path, "old-run", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "new-run", "2026-01-02T00:00:00+00:00", 9.0)
    output = tmp_path / "preset"

    exit_code = main(
        ["report", "--preset", "parse", "--format", "terminal", "--format", "json", "--output", str(output), "--pyproject", str(pyproject)]
    )

    report = json.loads((output / "report.json").read_text(encoding="utf-8"))
    assert exit_code == 0
    assert report["source_run_ids"] == ["new-run"]
    assert "metric mean" in capsys.readouterr().out

    assert main(["report", "--preset", "missing", "--pyproject", str(pyproject)]) == 2
    assert "unknown report preset 'missing'; available: parse" in capsys.readouterr().err


def test_compare_baseline_reports_within_run_ratios(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    source = load_run(FIXTURES / "canonical-run-v1.json")
    template = source.measurements[0]
    measurements = tuple(
        replace(
            template,
            benchmark_id=f"tests/test_solve.py::test_solve|size=10&solver=%22{solver}%22",
            parameters={"solver": solver, "size": 10},
            stats={"median": median},
        )
        for solver, median in (("mosek", 1.0), ("internal", 3.0))
    )
    save_run(str(tmp_path / "results"), replace(source, run_id="solver-run", measurements=measurements))

    exit_code = main(["compare", "latest", "--baseline", "solver=mosek", "--pyproject", str(pyproject)])

    output = capsys.readouterr().out
    assert exit_code == 0
    assert "run solver-run  baseline solver=mosek  metric median" in output
    assert "regressed" in output

    assert main(["compare", "latest", "previous", "--baseline", "solver=mosek", "--pyproject", str(pyproject)]) == 2
    assert "within a single run" in capsys.readouterr().err


def test_export_writes_csv_with_parameter_columns(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "run-a", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "run-b", "2026-01-02T00:00:00+00:00", 9.0)
    output = tmp_path / "history.csv"

    exit_code = main(["export", "--output", str(output), "--pyproject", str(pyproject)])

    lines = output.read_text(encoding="utf-8").splitlines()
    assert exit_code == 0
    assert "wrote csv" in capsys.readouterr().out
    assert lines[0].startswith("run_id,")
    assert ",size," in lines[0]
    assert len(lines) == 3


def test_compact_archives_history_and_keeps_it_queryable(tmp_path, capsys):
    pyproject = _pyproject(tmp_path)
    _save_comparison_run(tmp_path, "run-a", "2026-01-01T00:00:00+00:00", 10.0)
    _save_comparison_run(tmp_path, "run-b", "2026-01-02T00:00:00+00:00", 9.0)

    assert main(["compact", "--keep", "1", "--pyproject", str(pyproject)]) == 0
    assert "archived 1 runs into" in capsys.readouterr().out

    assert main(["history", "--pyproject", str(pyproject)]) == 0
    output = capsys.readouterr().out
    assert "run-a" in output
    assert "run-b" in output

    assert main(["compact", "--keep", "1", "--pyproject", str(pyproject)]) == 0
    assert "nothing to compact" in capsys.readouterr().out


def test_aliases_unify_renamed_benchmark_history(tmp_path):
    pyproject = tmp_path / "pyproject.toml"
    pyproject.write_text(
        f"""
[project]
name = "cli-suite"

[tool.benched]
results_dir = {str(tmp_path / "results")!r}

[tool.benched.aliases.benchmarks]
"suite.Old.time_parse" = "tests/test_parse.py::test_parse"

[tool.benched.aliases.parameters]
problem_size = "size"
""".strip(),
        encoding="utf-8",
    )
    latest = _save_comparison_run(tmp_path, "pytest-run", "2026-01-01T00:00:00+00:00", 10.0, provenance=Provenance(source_format="pytest-benchmark"))
    renamed = replace(
        latest.measurements[0],
        benchmark_id="suite.Old.time_parse|problem_size=100",
        nodeid="suite.Old.time_parse",
        name="suite.Old.time_parse",
        group="suite.Old",
        parameters={"problem_size": 100},
    )
    save_run(
        str(tmp_path / "results"),
        replace(
            latest,
            provenance=Provenance(source_format="asv"),
            run_id="asv-run",
            ended_at="2025-12-01T00:00:00+00:00",
            measurements=(renamed,),
        ),
    )
    output = tmp_path / "aliased"

    exit_code = main(["report", "--format", "json", "--output", str(output), "--pyproject", str(pyproject)])

    report = json.loads((output / "report.json").read_text(encoding="utf-8"))
    assert exit_code == 0
    assert [benchmark["benchmark_id"] for benchmark in report["benchmarks"]] == ["tests/test_parse.py::test_parse|size=100"]
    assert report["warnings"] == []
    benchmark = report["benchmarks"][0]
    assert benchmark["nodeid"] == "tests/test_parse.py::test_parse[100]"
    assert benchmark["name"] == "test_parse[100]"
    assert benchmark["group"] == "parse"
    assert [point["run_id"] for point in benchmark["series"]] == ["asv-run", "pytest-run"]


def test_report_publishes_baseline_for_one_run(tmp_path, capsys):
    results = Path(__file__).parents[2] / "docs/examples/pytest/benchmark-results"
    run = load_run(next(results.rglob("*.json")))
    output = tmp_path / "site"
    args = ["report", "--results-dir", str(results), "--baseline", "implementation=pandas", "--output", str(output)]
    assert main([*args, "--format", "terminal", "--format", "json", "--format", "html"]) == 0

    terminal = capsys.readouterr().out
    html = (output / "index.html").read_text(encoding="utf-8")
    data = json.loads((output / "report.json").read_bytes())
    assert data == json.loads((output / "data/report.json").read_bytes())
    Draft202012Validator(json.loads(schema_path("report").read_bytes())).validate(data)
    assert Report.from_dict(data).to_dict() == data
    assert data["source_run_ids"] == [run.run_id]
    assert data["baseline"]["expression"] == "implementation=pandas"
    assert data["baseline"]["metric"] == "median"
    expected = compare_baseline(run, key="implementation", value="pandas")
    assert len(expected.differences) == 3
    for row, difference in zip(data["baseline"]["differences"], expected.differences, strict=True):
        assert (row["benchmark_id"], row["base"], row["head"], row["ratio"]) == (
            difference.benchmark_id,
            difference.base,
            difference.head,
            difference.ratio,
        )
        assert row["reason"] is None
        for cell in (f"{row['base']:.4g} seconds", f"{row['head']:.4g} seconds", f"{row['ratio']:.3g}×"):
            assert cell in html and cell in terminal
    assert "Packages: pandas" in html and "Suite revision:" in html
    assert "<script" not in html

    assert main([*args, run.run_id, "--parameter", "size=1000", "--metric", "ops", "--format", "json"]) == 0
    filtered = json.loads((output / "report.json").read_bytes())["baseline"]
    assert filtered["metric"] == "ops"
    assert len(filtered["differences"]) == 1


def test_report_baseline_history_pairs_each_run_before_plotting(tmp_path, capsys):
    results = Path(__file__).parents[2] / "docs/examples/pytest/version-history"
    runs = [load_run(path) for path in sorted(results.rglob("*.json"))]
    args = ["report", "--results-dir", str(results), "--baseline-history", "implementation=pandas", "--output", str(tmp_path)]
    assert main([*args, "--format", "html", "--format", "terminal", "--parameter", "size=1000"]) == 0
    data = json.loads((tmp_path / "data/report.json").read_bytes())
    Draft202012Validator(json.loads(schema_path("report").read_bytes())).validate(data)
    terminal = capsys.readouterr().out
    html = (tmp_path / "index.html").read_text(encoding="utf-8")
    assert len(runs) == 4
    for run, row in zip(runs, data["baseline"]["differences"], strict=True):
        expected = compare_baseline(run, key="implementation", value="pandas")
        ratio = next(d.ratio for d in expected.differences if d.benchmark_id == row["benchmark_id"])
        assert row["run_id"] == run.run_id
        assert row["ratio"] == ratio
        label = ", ".join(f"{name} {version}" for name, version in sorted(run.environment.packages.items()))
        assert label in html and label in terminal
        assert f"{ratio:.3g}×" in html and f"{ratio:.3g}×" in terminal
    assert main([*args, "--latest-per-benchmark"]) == 2
    assert "complete runs" in capsys.readouterr().err


def test_report_baseline_rejects_multiple_runs_and_escapes_html(tmp_path, capsys):
    source = load_run(FIXTURES / "canonical-run-v1.json")
    tag = "<b>solver</b>"
    measurements = tuple(
        replace(source.measurements[0], benchmark_id=f"solve|solver={i}", parameters={"solver": name}, stats={"mean": i})
        for i, name in enumerate((tag, "contender"))
    )
    results, output = tmp_path / "results", tmp_path / "site"
    save_run(str(results), replace(source, measurements=measurements))
    args = ["report", "--results-dir", str(results), "--baseline", f"solver={tag}", "--metric", "mean", "--output", str(output)]
    for selection in (["--latest", "2"], ["--latest-per-benchmark"], ["latest", "previous"]):
        assert main([*args, *selection]) == 2
        assert "single run" in capsys.readouterr().err
    assert main([*args, "--latest", "1", "--format", "html"]) == 0
    html = (output / "index.html").read_text(encoding="utf-8")
    assert tag not in html
    assert "solver=&lt;b&gt;solver&lt;/b&gt; (mean)" in html
    assert "<td>—</td>" in html


def test_report_publishes_saved_benchx_comparison(tmp_path, capsys):
    example = Path(__file__).parents[2] / "docs/examples/benchx"
    output = tmp_path / "site"
    args = ["report", "--benchx-comparison", str(example / "comparison.json"), str(example / "measurements.zip"), "--output", str(output)]
    assert main([*args, "--benchmark", "bench_series_sum"]) == 0
    assert list(output.iterdir()) == [output / "index.html"]
    html = (output / "index.html").read_text(encoding="utf-8")
    assert "polars 2.2.0 compared with pandas 3.1.1" in html
    assert html.count("<td>bench_series_sum</td>") == 3
    assert "<td>0.0775×</td><td>-92.17%</td><td>improved [baseline: env-mismatch, contender: env-mismatch]</td>" in html
    assert "Method: benchx/paired-relative/v2" in html
    assert main([*args, "--benchmark", "missing"]) == 2
    assert "no matching workloads" in capsys.readouterr().err
    assert main([*args, "--format", "json"]) == 2
    assert "supports only --format html" in capsys.readouterr().err
    assert main([*args, "--latest", "0"]) == 2
    assert "cannot be combined with --latest" in capsys.readouterr().err
