"""Replay the published comparison with the BenchX revision that recorded it."""

import subprocess
from pathlib import Path
from zipfile import ZipFile

from benched.benchx import load_comparison


def test_benchx_replays_documented_comparison(tmp_path):
    example = Path(__file__).resolve().parents[1] / "docs/examples/benchx"
    results = tmp_path / "results"
    with ZipFile(example / "measurements.zip") as archive:
        archive.extractall(results)

    replay = tmp_path / "comparison.json"
    with replay.open("wb") as output:
        subprocess.run(
            [
                "uvx",
                "--from",
                "git+https://github.com/benchx-dev/benchx.git@84595be887a814ac400a79814b26f0525040bbf8",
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
