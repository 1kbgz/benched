from __future__ import annotations

import hashlib
import json
import math
import os
import platform
import subprocess
from collections.abc import Mapping
from dataclasses import dataclass
from importlib import metadata
from pathlib import Path
from typing import Any

from .config import Config
from .model import EnvironmentInfo, Identity, MachineInfo


@dataclass(frozen=True, slots=True)
class GitInfo:
    revision: str | None
    branch: str | None
    dirty: bool | None


def _git(project_root: Path, *args: str) -> str | None:
    result = subprocess.run(
        ["git", *args],
        cwd=project_root,
        capture_output=True,
        text=True,
        check=False,
    )
    if result.returncode != 0:
        return None
    return result.stdout.strip() or None


def git_info(project_root: Path) -> GitInfo:
    revision = _git(project_root, "rev-parse", "HEAD")
    if revision is None:
        return GitInfo(revision=None, branch=None, dirty=None)
    branch = _git(project_root, "branch", "--show-current")
    dirty = bool(_git(project_root, "status", "--porcelain"))
    return GitInfo(revision=revision, branch=branch, dirty=dirty)


def _installed_version(distribution: str | None) -> str | None:
    if distribution is None:
        return None
    try:
        return metadata.version(distribution)
    except metadata.PackageNotFoundError:
        return None


def resolve_identities(
    config: Config,
    *,
    suite_revision: str | None = None,
    subject_version: str | None = None,
    subject_revision: str | None = None,
    suite_labels: Mapping[str, str] | None = None,
    subject_labels: Mapping[str, str] | None = None,
) -> tuple[Identity, Identity]:
    git = git_info(config.project_root)
    same_subject = config.subject.name == config.suite.name and config.subject.repository == config.suite.repository
    suite = Identity(
        name=config.suite.name,
        repository=config.suite.repository,
        version=config.project_version,
        revision=suite_revision or git.revision,
        branch=git.branch,
        dirty=git.dirty,
        labels=dict(suite_labels or {}),
    )
    subject = Identity(
        name=config.subject.name,
        repository=config.subject.repository,
        version=subject_version or _installed_version(config.subject.distribution) or (config.project_version if same_subject else None),
        revision=subject_revision or (git.revision if same_subject else None),
        branch=git.branch if same_subject else None,
        dirty=git.dirty if same_subject else None,
        labels=dict(subject_labels or {}),
    )
    return suite, subject


def _fingerprint(value: Mapping[str, Any]) -> str:
    payload = json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return hashlib.sha256(payload.encode()).hexdigest()


def _hardware_value(value: object) -> str | None:
    if value is None:
        return None
    normalized = " ".join(str(value).split()).casefold()
    return normalized or None


def machine_fingerprint(*, architecture: object = None, cpu: object = None, cpu_count: object = None) -> str:
    hardware: dict[str, str | int] = {}
    if (normalized := _hardware_value(architecture)) is not None:
        hardware["architecture"] = normalized
    if (normalized := _hardware_value(cpu)) is not None:
        hardware["cpu"] = normalized
    if (normalized := _hardware_value(cpu_count)) is not None:
        try:
            numeric_count = float(normalized)
        except ValueError:
            hardware["cpu_count"] = normalized
        else:
            hardware["cpu_count"] = int(numeric_count) if numeric_count.is_integer() else normalized
    return _fingerprint(hardware)


def _verified_hardware_fingerprint(machine: MachineInfo) -> str | None:
    metadata = machine.metadata
    architecture, cpu, count = metadata.get("architecture"), metadata.get("processor"), metadata.get("cpu_count")
    if not isinstance(architecture, str) or not architecture.strip() or not isinstance(cpu, str) or not cpu.strip():
        return None
    if type(count) is not int or count < 1:
        return None
    hardware = machine_fingerprint(architecture=architecture, cpu=cpu, cpu_count=count)
    # Older native runs hashed the full machine metadata, including the kernel release.
    if machine.fingerprint == hardware or machine.fingerprint == _fingerprint(metadata):
        return hardware
    return None


def machines_match(base: MachineInfo, head: MachineInfo) -> bool:
    if base.fingerprint == head.fingerprint:
        return True
    if base.id != head.id:
        return False
    hardware = _verified_hardware_fingerprint(base)
    return hardware is not None and hardware == _verified_hardware_fingerprint(head)


def _total_memory_bytes() -> int | None:
    try:
        pages = os.sysconf("SC_PHYS_PAGES")
        page_size = os.sysconf("SC_PAGE_SIZE")
    except (AttributeError, OSError, ValueError):
        return None
    if not isinstance(pages, int) or not isinstance(page_size, int) or pages <= 0 or page_size <= 0:
        return None
    return pages * page_size


def _memory_gib(total_bytes: int) -> float:
    return math.floor((total_bytes / 1024**3) * 2 + 0.5) / 2


def resolve_machine(machine_id: str | None = None, *, labels: Mapping[str, str] | None = None) -> MachineInfo:
    machine_metadata = {
        "system": platform.system(),
        "release": platform.release(),
        "architecture": platform.machine(),
        "processor": platform.processor(),
        "cpu_count": os.cpu_count(),
    }
    if (total_memory := _total_memory_bytes()) is not None:
        machine_metadata["memory_gib"] = _memory_gib(total_memory)
    return MachineInfo(
        id=machine_id or platform.node() or "local",
        fingerprint=machine_fingerprint(
            architecture=machine_metadata["architecture"],
            cpu=machine_metadata["processor"],
            cpu_count=machine_metadata["cpu_count"],
        ),
        metadata=machine_metadata,
        labels=dict(labels or {}),
    )


def resolve_environment(*, labels: Mapping[str, str] | None = None) -> EnvironmentInfo:
    environment_labels = dict(labels or {})
    python_implementation = platform.python_implementation()
    python_version = platform.python_version()
    system = platform.system()
    architecture = platform.machine()
    fingerprint_values = {
        "python_implementation": python_implementation,
        "python_version": python_version,
        "platform": system,
        "architecture": architecture,
        "labels": environment_labels,
    }
    return EnvironmentInfo(
        fingerprint=_fingerprint(fingerprint_values),
        python_implementation=python_implementation,
        python_version=python_version,
        platform=system,
        architecture=architecture,
        labels=environment_labels,
    )
