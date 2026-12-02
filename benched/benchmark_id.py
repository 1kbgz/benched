from __future__ import annotations

import json
import re
from collections.abc import Mapping
from typing import Any
from urllib.parse import quote

PEAK_MEMORY_SUFFIX = ":peak-memory"
_FUNCTION_REPR = re.compile(r"UNSERIALIZABLE\[<function (.+) at 0x[0-9a-fA-F]+>\]")


def pytest_parameter_value(value: Any) -> Any:
    """Display pytest-benchmark's serialized Python functions without process addresses."""
    if isinstance(value, str) and (match := _FUNCTION_REPR.fullmatch(value)):
        return match[1]
    if isinstance(value, list):
        return [pytest_parameter_value(item) for item in value]
    if isinstance(value, dict):
        return {key: pytest_parameter_value(item) for key, item in value.items()}
    return value


def pytest_parameters(parameters: Mapping[str, Any]) -> dict[str, Any]:
    return {name: pytest_parameter_value(value) for name, value in parameters.items()}


def encode_benchmark_id(base: str, parameters: Mapping[str, Any], *, pytest_case: str | None = None) -> str:
    if not parameters:
        return base
    suffix = ""
    if pytest_case:
        stable = pytest_parameters(parameters)
        if stable != parameters:
            parameters = stable
            suffix = f"|case:{quote(pytest_case, safe='')}"
    encoded = "&".join(
        f"{quote(str(name), safe='')}={quote(json.dumps(value, sort_keys=True, separators=(',', ':'), ensure_ascii=True), safe='')}"
        for name, value in sorted(parameters.items())
    )
    return f"{base}|{encoded}{suffix}"


def split_benchmark_id(benchmark_id: str) -> tuple[str, str]:
    base, suffix = benchmark_id, ""
    if base.endswith(PEAK_MEMORY_SUFFIX):
        base, suffix = base[: -len(PEAK_MEMORY_SUFFIX)], PEAK_MEMORY_SUFFIX
    return base.split("|", 1)[0], suffix


def restore_pytest_benchmark_id(benchmark_id: str, parameters: Mapping[str, Any], case: str | None) -> str:
    """Upgrade an address-based ID written by older versions, leaving custom IDs intact."""
    if case and pytest_parameters(parameters) != parameters:
        base, suffix = split_benchmark_id(benchmark_id)
        if benchmark_id == encode_benchmark_id(base, parameters) + suffix:
            return encode_benchmark_id(base, parameters, pytest_case=case) + suffix
    return benchmark_id
