from __future__ import annotations

import json
import os
from argparse import ArgumentTypeError
from importlib import metadata
from pathlib import Path
from typing import Any

from . import __version__


def _package_version(name: str) -> tuple[str, str]:
    try:
        return name, metadata.version(name)
    except metadata.PackageNotFoundError as error:
        raise ArgumentTypeError(f"distribution {name!r} is not installed") from error


def pytest_addoption(parser: Any) -> None:
    parser.addoption("--benched-package", action="append", default=[], type=_package_version, help="Record the installed distribution version")


def pytest_benchmark_update_json(config: Any, benchmarks: Any, output_json: dict[str, Any]) -> None:
    recorded: dict[str, Any] = {"version": __version__}
    if packages := config.getoption("benched_package"):
        recorded["packages"] = dict(packages)
    output_json["benched"] = recorded


def pytest_collection_finish(session: Any) -> None:
    output_path = os.environ.get("BENCHED_COLLECTION_PATH")
    if output_path:
        nodeids = [item.nodeid for item in session.items if "benchmark" in getattr(item, "fixturenames", ())]
        Path(output_path).write_text(json.dumps(nodeids), encoding="utf-8")
