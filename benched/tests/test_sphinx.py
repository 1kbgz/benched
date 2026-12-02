import json
import re
import shutil
import subprocess
from dataclasses import replace
from pathlib import Path
from zipfile import ZipFile

import pytest
from sphinx.cmd.build import build_main
from yardang.cli import build as yardang_build

from benched.cli import main
from benched.compare import compare_baseline
from benched.demo import backfill_demo
from benched.model import load_run
from benched.query import encode_benchmark_id
from benched.storage import read_runs, save_run

FIXTURES = Path(__file__).with_name("fixtures")
PROJECT_ROOT = Path(__file__).parents[2]


def _configuration(source: Path) -> None:
    source.joinpath("conf.py").write_text(
        'extensions = ["benched.sphinx"]\nmaster_doc = "index"\nproject = "example"\n',
        encoding="utf-8",
    )


def _embedded_report_path(output: Path) -> Path:
    page = output.joinpath("index.html").read_text(encoding="utf-8")
    match = re.search(r'<benched-report src="([^"]+)"', page)
    assert match is not None
    return output / match.group(1)


def test_sphinx_embeds_multiple_prepared_reports_with_relative_assets(tmp_path):
    source = tmp_path / "docs"
    nested = source / "nested"
    output = tmp_path / "html"
    nested.mkdir(parents=True)
    _configuration(source)
    shutil.copyfile(FIXTURES / "canonical-report-v1.json", tmp_path / "report.json")
    source.joinpath("index.rst").write_text("Reports\n=======\n\n.. toctree::\n\n   nested/report\n", encoding="utf-8")
    nested.joinpath("report.rst").write_text(
        """Benchmarks
==========

.. benched:: ../../report.json
   :view: trend
   :metric: mean
   :x-axis: time
   :python: 3.11,3.12
   :memory: 16,32
   :benchmark: tests/test_parse.py::test_parse|size=100
   :hide-controls: view,metric,x-axis,benchmark,machine,python,memory,theme
   :theme: dark

.. benched:: ../../report.json
   :view: overview
""",
        encoding="utf-8",
    )

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    page = output.joinpath("nested/report.html").read_text(encoding="utf-8")
    reports = list(output.glob("_static/benched/reports/report-*.json"))
    assert page.count("<benched-report ") == 2
    assert 'view="trend" metric="mean" x-axis="time"' in page
    assert 'data-theme="dark"' in page
    assert 'benchmark="tests/test_parse.py::test_parse|size=100"' in page
    assert 'hide-controls="view,metric,x-axis,benchmark,machine,python,memory,theme"' in page
    assert 'python="3.11,3.12" memory="16,32"' in page
    assert 'data-theme="inherit"' in page
    assert 'src="../_static/benched/reports/report-' in page
    assert page.count("benched/benched.js") == 1
    assert len(reports) == 1
    assert output.joinpath("_static/benched/benched.js").is_file()
    assert output.joinpath("_static/benched/benched.css").is_file()


def test_sphinx_reads_pinned_git_results_from_configured_repository(tmp_path):
    pytest.importorskip("pygit2")
    repo = tmp_path / "history"
    source = tmp_path / "docs"
    output = tmp_path / "html"
    source.mkdir()
    _configuration(source)
    subprocess.run(["git", "init", "-q", str(repo)], check=True)

    def commit_run(run_id):
        run = replace(load_run(FIXTURES / "canonical-run-v1.json"), run_id=run_id)
        save_run(str(repo / "results"), run)
        subprocess.run(["git", "add", "results"], cwd=repo, check=True)
        subprocess.run(
            ["git", "-c", "user.name=Benched", "-c", "user.email=benched@example.invalid", "commit", "-qm", run_id],
            cwd=repo,
            check=True,
        )
        return subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=repo, text=True).strip()

    first = commit_run("first")
    commit_run("second")
    (source / "pyproject.toml").write_text(f"[tool.benched.storage_options]\npath = {json.dumps(str(repo))}\n", encoding="utf-8")
    (source / "index.rst").write_text(f"History\n=======\n\n.. benched:: git://{first}@results\n", encoding="utf-8")

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0
    report = json.loads(_embedded_report_path(output).read_bytes())
    assert report["source_run_ids"] == ["first"]


def test_sphinx_compiles_existing_results_with_selectors(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    results = source / "results"
    source.mkdir()
    _configuration(source)
    run = load_run(FIXTURES / "canonical-run-v1.json")
    other = replace(
        run.measurements[0],
        benchmark_id="tests/test_render.py::test_render|size=100",
        nodeid="tests/test_render.py::test_render[100]",
        name="test_render[100]",
    )
    run = replace(run, measurements=(*run.measurements, other))
    save_run(str(results), replace(run, run_id="first", started_at="2026-01-01T00:00:00+00:00", ended_at="2026-01-01T00:00:01+00:00"))
    save_run(str(results), replace(run, run_id="second", started_at="2026-01-02T00:00:00+00:00", ended_at="2026-01-02T00:00:01+00:00"))
    source.joinpath("index.rst").write_text(
        """Report
======

.. benched:: results
   :selector: latest
   :benchmark-filter: *test_parse*
   :benchmark: tests/test_parse.py::test_parse|size=100
   :view: comparison
""",
        encoding="utf-8",
    )

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    report_path = next(output.glob("_static/benched/reports/results-*.json"))
    report = json.loads(report_path.read_text(encoding="utf-8"))
    assert report["source_run_ids"] == ["second"]
    assert [benchmark["benchmark_id"] for benchmark in report["benchmarks"]] == ["tests/test_parse.py::test_parse|size=100"]
    page = output.joinpath("index.html").read_text(encoding="utf-8")
    assert 'benchmark="tests/test_parse.py::test_parse|size=100"' in page


def test_sphinx_compiles_latest_measurement_per_benchmark(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    results = source / "results"
    source.mkdir()
    _configuration(source)
    run = load_run(FIXTURES / "canonical-run-v1.json")
    second = replace(run.measurements[0], benchmark_id="second", name="second")
    save_run(
        str(results),
        replace(run, run_id="old", ended_at="2026-01-01T00:00:01+00:00", measurements=(*run.measurements, second)),
    )
    save_run(str(results), replace(run, run_id="new", ended_at="2026-01-02T00:00:01+00:00"))
    source.joinpath("index.rst").write_text(
        "Report\n======\n\n.. benched:: results\n   :selector: latest-per-benchmark\n",
        encoding="utf-8",
    )

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    report_path = next(output.glob("_static/benched/reports/results-*.json"))
    report = json.loads(report_path.read_text(encoding="utf-8"))
    assert report["source_run_ids"] == ["old", "new"]
    assert {benchmark["benchmark_id"] for benchmark in report["benchmarks"]} == {run.measurements[0].benchmark_id, "second"}
    assert all(len(benchmark["series"]) == 1 for benchmark in report["benchmarks"])


def test_sphinx_report_preset_supplies_defaults(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    results = source / "results"
    source.mkdir()
    _configuration(source)
    source.joinpath("pyproject.toml").write_text(
        """
[tool.benched.reports.parse]
benchmark = "*test_parse*"
metric = "mean"
view = "trend"
latest = 1
""".strip(),
        encoding="utf-8",
    )
    run = load_run(FIXTURES / "canonical-run-v1.json")
    save_run(str(results), replace(run, run_id="old", ended_at="2026-01-01T00:00:01+00:00"))
    save_run(str(results), replace(run, run_id="new", ended_at="2026-01-02T00:00:01+00:00"))
    source.joinpath("index.rst").write_text(
        "Report\n======\n\n.. benched:: results\n   :preset: parse\n",
        encoding="utf-8",
    )

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    page = output.joinpath("index.html").read_text(encoding="utf-8")
    assert 'view="trend"' in page
    assert 'metric="mean"' in page
    report_path = next(output.glob("_static/benched/reports/results-*.json"))
    report = json.loads(report_path.read_text(encoding="utf-8"))
    assert report["source_run_ids"] == ["new"]

    source.joinpath("index.rst").write_text(
        "Report\n======\n\n.. benched:: results\n   :preset: missing\n",
        encoding="utf-8",
    )
    assert build_main(["-W", "-b", "html", str(source), str(output)]) != 0


def test_sphinx_rebuilds_when_prepared_report_changes(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    source.mkdir()
    _configuration(source)
    report_path = source / "report.json"
    shutil.copyfile(FIXTURES / "canonical-report-v1.json", report_path)
    source.joinpath("index.rst").write_text("Report\n======\n\n.. benched:: report.json\n", encoding="utf-8")

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0
    first_embedded = _embedded_report_path(output)

    report = json.loads(report_path.read_text(encoding="utf-8"))
    report["warnings"] = ["Report changed"]
    report_path.write_text(json.dumps(report), encoding="utf-8")
    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    second_embedded = _embedded_report_path(output)
    assert second_embedded != first_embedded
    assert json.loads(second_embedded.read_text(encoding="utf-8"))["warnings"] == ["Report changed"]


def test_sphinx_rebuilds_when_local_results_change(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    results = source / "results"
    source.mkdir()
    _configuration(source)
    run = load_run(FIXTURES / "canonical-run-v1.json")
    save_run(
        str(results),
        replace(
            run,
            run_id="first",
            started_at="2026-01-01T00:00:00+00:00",
            ended_at="2026-01-01T00:00:01+00:00",
        ),
    )
    source.joinpath("index.rst").write_text("Report\n======\n\n.. benched:: results\n", encoding="utf-8")

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0
    first_embedded = _embedded_report_path(output)
    assert json.loads(first_embedded.read_text(encoding="utf-8"))["source_run_ids"] == ["first"]

    save_run(
        str(results),
        replace(
            run,
            run_id="second",
            started_at="2026-01-02T00:00:00+00:00",
            ended_at="2026-01-02T00:00:01+00:00",
        ),
    )
    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    second_embedded = _embedded_report_path(output)
    assert second_embedded != first_embedded
    assert json.loads(second_embedded.read_text(encoding="utf-8"))["source_run_ids"] == ["first", "second"]


def test_sphinx_transforms_report_before_writing_static_data(tmp_path):
    source = tmp_path / "docs"
    output = tmp_path / "html"
    source.mkdir()
    shutil.copyfile(FIXTURES / "canonical-report-v1.json", source / "report.json")
    source.joinpath("conf.py").write_text(
        """extensions = ["benched.sphinx"]
master_doc = "index"
project = "example"

def transform_report(app, report, options):
    data = report.to_dict()
    data["benchmarks"][0]["name"] = "Published benchmark"
    data["warnings"].append(f"Prepared for {options.get('view', 'overview')}")
    return data

def setup(app):
    app.connect("benched-process-report", transform_report)
""",
        encoding="utf-8",
    )
    source.joinpath("index.rst").write_text(
        """Report
======

.. benched:: report.json
   :view: trend
""",
        encoding="utf-8",
    )

    assert build_main(["-W", "-b", "html", str(source), str(output)]) == 0

    report_path = next(output.glob("_static/benched/reports/report-*.json"))
    report = json.loads(report_path.read_text(encoding="utf-8"))
    assert report["benchmarks"][0]["name"] == "Published benchmark"
    assert report["warnings"] == ["Prepared for trend"]


def test_sphinx_baseline_matches_cli_and_tracks_latest_run(tmp_path, capsys):
    source, output = tmp_path / "docs", tmp_path / "html"
    source.mkdir()
    _configuration(source)
    source.joinpath("index.rst").write_text(
        "Solvers\n=======\n\n.. benched-comparison:: runs\n   :baseline: solver=1\n   :metric: ops\n   :benchmark: *test_solve*\n",
        encoding="utf-8",
    )
    run = load_run(FIXTURES / "canonical-run-v1.json")
    measurements = []
    for solver, size, ops in [(1, 10, 50), (2, 10, 75), (3, 10, None), (2, 20, 200)]:
        parameters = {"solver": solver, "size": size}
        measurements.append(
            replace(
                run.measurements[0],
                parameters=parameters,
                stats={"ops": ops},
                benchmark_id=encode_benchmark_id("test_solve", parameters),
            )
        )
    run = replace(run, measurements=tuple(measurements))
    results = str(source / "runs")
    save_run(results, run)
    assert main(["compare", "latest", "--results-dir", results, "--baseline", "solver=1", "--metric", "ops", "--benchmark", "*test_solve*"]) == 3
    cli = capsys.readouterr()
    assert re.search(r"improved\s+50\s+75\s+25\s+\+50.00%", cli.out)
    assert "no baseline measurement for test_solve" in cli.err

    args = ["-W", "-b", "html", str(source), str(output)]
    assert build_main(args) == 0
    page = output / "index.html"
    html = page.read_text(encoding="utf-8")
    for cell in ("Run run-001", "solver=1 (ops)", "50 ops/s", "75 ops/s", "1.5×", ">3<", "unavailable", "no baseline measurement for test_solve"):
        assert cell in html
    assert "Paired effect" not in html
    assert "Verdict" not in html

    assert "Packages:" not in html
    assert "Suite revision: abc123" in html
    save_run(
        results,
        replace(
            run,
            run_id="new-run",
            started_at="2026-09-01T00:00:00+00:00",
            ended_at="2026-09-01T00:00:01+00:00",
            environment=replace(run.environment, packages={"test-solver": "1.2"}),
            suite=replace(run.suite, revision="def456", dirty=True),
        ),
    )
    assert build_main(args) == 0
    html = page.read_text(encoding="utf-8")
    assert "Run new-run" in html
    assert "Packages: test-solver 1.2" in html
    assert "Suite revision: def456 (dirty working tree)" in html


def test_sphinx_compares_two_pinned_runs(tmp_path, capsys):
    source, output = tmp_path / "docs", tmp_path / "html"
    source.mkdir()
    _configuration(source)
    results = str(source / "runs")
    base = load_run(FIXTURES / "canonical-run-v1.json")
    original = replace(base.measurements[0], stats={"ops": 50})
    removed = replace(original, benchmark_id="legacy")
    added = replace(original, benchmark_id="new")
    base = replace(base, measurements=(original, removed))
    head = replace(base, run_id="run-002", measurements=(replace(original, stats={"ops": 75}), added))
    save_run(results, base)
    save_run(results, head)
    (source / "index.rst").write_text(
        "Benchmarks\n==========\n\n.. benched-comparison:: runs\n   :base: run-001\n   :head: run-002\n   :metric: ops\n"
    )
    assert main(["compare", base.run_id, head.run_id, "--results-dir", results, "--metric", "ops"]) == 0
    cli = capsys.readouterr().out
    assert re.search(r"improved\s+50\s+75\s+25\s+\+50.00%", cli)
    args = ["-W", "-b", "html", str(source), str(output)]
    assert build_main(args) == 0
    page = (output / "index.html").read_text()
    for cell in (original.benchmark_id, "improved", "50", "75", "25", "+50.00%", "ops/s", "added", "removed"):
        assert f">{cell}<" in page
    assert base.run_id in page and head.run_id in page

    save_run(results, replace(head, run_id="newer-run", ended_at="2026-12-01T05:05:00+00:00", measurements=(replace(original, stats={"ops": 100}),)))
    assert build_main(args) == 0
    assert ">+50.00%<" in (output / "index.html").read_text()


def test_sphinx_rejects_incompatible_run_pair(tmp_path, capsys):
    _configuration(tmp_path)
    run = load_run(FIXTURES / "canonical-run-v1.json")
    results = str(tmp_path / "runs")
    save_run(results, run)
    save_run(results, replace(run, run_id="other", subject=replace(run.subject, name="different-subject")))
    (tmp_path / "index.rst").write_text("Runs\n====\n\n.. benched-comparison:: runs\n   :base: run-001\n   :head: other\n")
    assert build_main(["-W", "-b", "html", str(tmp_path), str(tmp_path / "html")]) != 0
    assert "incompatible runs: subject differs" in capsys.readouterr().err


@pytest.mark.parametrize(
    ("options", "message"),
    [
        ("", "requires :results:"),
        ("   :base: old\n", "both :base: and :head:"),
        ("   :head: new\n", "both :base: and :head:"),
        ("   :base: old\n   :head: new\n   :baseline: size=1\n", "choose one comparison source"),
        ("   :base: old\n   :head: new\n   :results: results\n", "choose one comparison source"),
        ("   :base: old\n   :head: new\n   :selector: latest\n", ":selector: requires :baseline:"),
        ("   :results: missing.zip\n", "cannot read BenchX comparison"),
        ("   :results: results\n   :baseline: solver=x\n", "choose one comparison source"),
        ("   :results: results\n   :selector: latest\n", ":selector: requires :baseline:"),
        ("   :results: results\n   :metric: mean\n", ":metric: requires a native Benched comparison"),
        ("   :baseline: solver\n", "baseline must use KEY=VALUE"),
    ],
)
def test_sphinx_reports_invalid_comparison_options(tmp_path, options, message, capsys):
    source = tmp_path / "docs"
    source.mkdir()
    _configuration(source)
    (source / "index.rst").write_text(f"Benchmarks\n==========\n\n.. benched-comparison:: missing.json\n{options}", encoding="utf-8")
    assert build_main(["-W", "-b", "html", str(source), str(tmp_path / "html")]) != 0
    assert message in capsys.readouterr().err


def test_sphinx_rebuilds_benchx_table_from_changed_comparison(tmp_path):
    source, output = tmp_path / "docs", tmp_path / "html"
    source.mkdir()
    _configuration(source)
    example = PROJECT_ROOT / "docs/examples/benchx"
    comparison = source / "comparison.json"
    shutil.copyfile(example / comparison.name, comparison)
    shutil.unpack_archive(example / "measurements.zip", source / "results")
    source.joinpath("index.rst").write_text(
        "Benchmarks\n==========\n\n.. benched-comparison:: comparison.json\n   :results: results\n",
        encoding="utf-8",
    )
    args = ["-W", "-b", "html", str(source), str(output)]
    assert build_main(args) == 0
    page = output / "index.html"
    assert "-92.17%" in page.read_text(encoding="utf-8")

    document = json.loads(comparison.read_bytes())
    unit = document["units"][0]
    unit.update(verdict="indeterminate", reason="insufficient-rounds")
    unit.pop("effect")
    document["local_only"] = True
    comparison.write_text(json.dumps(document), encoding="utf-8")
    assert build_main(args) == 0
    html = page.read_text(encoding="utf-8")
    assert "indeterminate (insufficient-rounds)" in html
    assert "local-only comparison" in html
    assert "-92.17%" not in html


def test_sphinx_embeds_one_benchx_measurement_and_rebuilds_directory(tmp_path):
    source, output = tmp_path / "docs", tmp_path / "html"
    results = source / "results"
    results.mkdir(parents=True)
    _configuration(source)
    page = source / "index.rst"
    page.write_text("Measurements\n============\n\n.. benched-measurements:: results/one.json\n", encoding="utf-8")
    with ZipFile(PROJECT_ROOT / "docs/examples/benchx/measurements.zip") as archive:
        doc = json.loads(archive.read(archive.namelist()[0]))
    (results / "one.json").write_text(json.dumps(doc), encoding="utf-8")
    args = ["-W", "-b", "html", str(source), str(output)]
    assert build_main(args) == 0
    html = (output / "index.html").read_text(encoding="utf-8")
    for cell in ("series-sum", "'pandas'", doc["attempt_key"], "wall-time", "2.247e-06", ">s<", "success", "Observation median"):
        assert cell in html
    for column in ("Ratio", "Verdict", "Paired effect"):
        assert column not in html

    page.write_text("Measurements\n============\n\n.. benched-measurements:: results\n", encoding="utf-8")
    assert build_main(args) == 0
    doc["measurement"] = {"quantity": {"name": "wall-time", "unit": "s"}, "status": "error", "reason": "timeout"}
    doc["ingest_key"] = doc["attempt_key"] = "retry"
    (results / "two.json").write_text(json.dumps(doc), encoding="utf-8")
    assert build_main(args) == 0
    html = (output / "index.html").read_text(encoding="utf-8")
    assert "error (timeout)" in html
    assert "2.247e-06" in html
    page.write_text("Measurements\n============\n\n.. benched-measurements:: results\n   :run: missing\n", encoding="utf-8")
    assert build_main(args) != 0


def test_project_documentation_builds_with_embedded_report(tmp_path, monkeypatch):
    output = tmp_path / "html"
    seed = PROJECT_ROOT / "build" / "docs-seed-results"
    results = PROJECT_ROOT / "build" / "docs-results"
    shutil.rmtree(seed, ignore_errors=True)
    shutil.rmtree(results, ignore_errors=True)
    save_run(str(seed), load_run(FIXTURES / "canonical-run-v1.json"))
    backfill_demo(str(seed), output_dir=str(results), count=3, seed=7)
    monkeypatch.chdir(PROJECT_ROOT)

    yardang_build(output=str(output))

    example_page = output.joinpath("docs/src/overview.html").read_text(encoding="utf-8")
    assert "Benched report example" in example_page
    assert "<benched-report " in example_page
    assert 'view="trend" metric="median" x-axis="version"' in example_page
    charts = re.findall(r'<figure class="benched-ratio-chart">.*?</figure>', example_page, re.DOTALL)
    assert [chart.count("<svg ") for chart in charts] == [3, 12]
    for stored in read_runs(str(PROJECT_ROOT / "docs/examples/pytest/version-history")):
        run = stored.run
        versions = ", ".join(f"{name} {version}" for name, version in sorted(run.environment.packages.items()))
        assert versions in charts[1]
        for difference in compare_baseline(run, key="implementation", value="pandas").differences:
            assert f"{difference.ratio:.3g}×" in charts[1]
    comparison_page = output.joinpath("docs/src/how-to/embed-benchx-comparison.html").read_text(encoding="utf-8")
    for cell in ("pandas 3.1.1", "polars 2.2.0", "1000000", "improved", "-92.17%", "no-change-detected", "env-mismatch"):
        assert cell in comparison_page
    assert comparison_page.count("Observation median") == 36
    customize_page = output.joinpath("docs/src/how-to/customize-sphinx-report.html").read_text(encoding="utf-8")
    example_runs = read_runs(str(PROJECT_ROOT / "docs/examples/pytest/benchmark-results"))
    run = next(stored.run for stored in example_runs if stored.run.run_id == "dba5029bc6f64772bf62a5cf33d13cab")
    comparison = compare_baseline(run, key="implementation", value="pandas")
    assert run.suite.revision and run.suite.revision in customize_page
    assert set(run.environment.packages) == {"pandas", "polars"}
    for name, version in run.environment.packages.items():
        assert f"{name} {version}" in customize_page
    assert len(comparison.differences) == 3
    for difference in comparison.differences:
        assert difference.base is not None and difference.head is not None and difference.ratio is not None
        assert f"{difference.base:.4g} seconds" in customize_page
        assert f"{difference.head:.4g} seconds" in customize_page
        assert f"{difference.ratio:.3g}×" in customize_page
    assert "<benched-report " in customize_page
    assert 'view="trend" metric="median" x-axis="version"' in customize_page
    assert 'data-theme="inherit"' in customize_page
    assert 'hide-controls="view,metric,x-axis,benchmark,machine,python,memory"' in customize_page
    assert output.joinpath("docs/src/how-to/import-pytest-benchmark.html").is_file()
    assert output.joinpath("docs/src/how-to/migrate-from-asv.html").is_file()
    assert output.joinpath("docs/src/how-to/run-in-prepared-environments.html").is_file()
    assert output.joinpath("_static/benched/benched.js").is_file()
    assert output.joinpath("_static/benched/benched.css").is_file()
    report_path = next(output.glob("_static/benched/reports/docs-results-*.json"))
    report = json.loads(report_path.read_text(encoding="utf-8"))
    assert len(report["source_run_ids"]) == len(read_runs(str(results))) == 60
    assert {run["machine"]["id"] for run in report["runs"]} == {
        "ci",
        "demo-linux-arm",
        "demo-linux-x86",
        "demo-macos-arm",
        "demo-windows-x86",
    }
    assert {run["environment"]["python_version"] for run in report["runs"]} == {"3.10.0", "3.11.9", "3.12.0"}
