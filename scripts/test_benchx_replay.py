"""Check the shared workload and replay the published BenchX comparison."""

import json
import subprocess
from pathlib import Path
from zipfile import ZipFile

from benched.benchx import load_comparison, load_measurements

BENCHX = "git+https://github.com/benchx-dev/benchx.git@84595be887a814ac400a79814b26f0525040bbf8"
EXAMPLES = Path(__file__).resolve().parents[1] / "docs/examples"


def test_benchx_replays_documented_comparison(tmp_path):
    example = EXAMPLES / "benchx"
    results = tmp_path / "results"
    with ZipFile(example / "measurements.zip") as archive:
        archive.extractall(results)

    replay = tmp_path / "comparison.json"
    with replay.open("wb") as output:
        subprocess.run(
            [
                "uvx",
                "--from",
                BENCHX,
                "bx",
                "compare",
                "--run",
                "series-sum",
                "--profile",
                "variants",
                "--vary",
                "implementation",
                "--baseline",
                "'pandas'",
                "--results",
                str(results),
                "--json",
            ],
            cwd=tmp_path,
            stdout=output,
            check=True,
        )

    published = load_comparison(example / "comparison.json", results)
    assert {row.parameters["size"] for row in published.rows} == {"1000", "100000", "1000000"}
    assert load_comparison(replay, results) == published


def test_pytest_and_benchx_measure_the_same_series(tmp_path):
    suite = EXAMPLES / "pytest"
    environment = ["uv", "run", "--no-project", "--isolated", "--with", "pytest-benchmark,pandas,polars", "--with", BENCHX]
    subprocess.run(
        [
            *environment,
            "pytest",
            str(suite / "test_series_sum.py"),
            "--benchmark-max-time=0.01",
            "--benchmark-min-rounds=1",
            "--benchmark-json=pytest.json",
        ],
        cwd=tmp_path,
        check=True,
    )
    subprocess.run(
        [
            *environment,
            "bx",
            "bench",
            str(suite / "series_sum.py"),
            "--processes",
            "1",
            "--values",
            "1",
            "--loops",
            "1",
            "--warmups",
            "0",
            "--no-ingest",
            "--out",
            "results",
        ],
        cwd=tmp_path,
        check=True,
    )

    benchmarks = json.loads((tmp_path / "pytest.json").read_bytes())["benchmarks"]
    # BenchX's pyperf adapter encodes each parameter value with repr().
    expected = {(repr(b["params"]["implementation"]), repr(b["params"]["size"])) for b in benchmarks}
    measurements = load_measurements(tmp_path / "results", benchmark="bench_series_sum")
    timings = [doc for doc in measurements if doc["measurement"]["quantity"]["name"] == "wall-time"]
    cases = [doc["coordinates"]["workload"]["parameters"] for doc in timings]
    assert len(benchmarks) == len(timings) == len(expected) == 6
    assert {(p["implementation"], p["size"]) for p in cases} == expected
    assert all(doc["measurement"]["status"] == "success" for doc in timings)
