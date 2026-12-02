from __future__ import annotations

import json
from dataclasses import dataclass
from html import escape
from importlib import metadata, resources
from pathlib import Path
from typing import Protocol, TextIO

from .benchx import VariantComparison
from .compare import Difference
from .model import Report
from .query import split_benchmark_id


class ReporterError(RuntimeError):
    """Raised when a report renderer cannot be loaded or written."""


@dataclass(frozen=True, slots=True)
class ReportArtifact:
    kind: str
    path: Path


@dataclass(frozen=True, slots=True)
class ReporterOptions:
    output: Path
    metric: str
    stream: TextIO


class Reporter(Protocol):
    name: str

    def write(self, report: Report, options: ReporterOptions) -> tuple[ReportArtifact, ...]: ...


def _json(report: Report) -> str:
    return json.dumps(report.to_dict(), indent=2, ensure_ascii=True) + "\n"


@dataclass(frozen=True, slots=True)
class BaselineTable:
    title: str
    headers: list[str]
    rows: list[list[str]]
    notes: list[str]


def difference_values(difference: Difference) -> tuple[str, str, str, str]:
    def number(value: float | None) -> str:
        return "-" if value is None else f"{value:.6g}"

    percent = "-" if difference.percent is None else f"{difference.percent:+.2f}%"
    return number(difference.base), number(difference.head), number(difference.delta), percent


def comparison_values(base: float | None, head: float | None, unit: str, ratio: float | None) -> list[str]:
    return [
        *(f"{value:.4g} {unit}" if value is not None else "—" for value in (base, head)),
        f"{ratio:.3g}×" if ratio is not None else "—",
    ]


def baseline_table(report: Report) -> BaselineTable:
    baseline = report.baseline
    assert baseline is not None
    expression, metric = baseline["expression"], baseline["metric"]
    key = expression.partition("=")[0]
    differences = baseline["differences"]
    by_id = {benchmark["benchmark_id"]: benchmark for benchmark in report.benchmarks}
    contenders = [by_id[difference["benchmark_id"]] for difference in differences]
    parameters = list(dict.fromkeys(name for contender in contenders for name in contender["parameters"] if name != key))
    headers = ["Benchmark", *parameters, key, f"{expression} ({metric})", f"Contender ({metric})", "Ratio"]
    has_reasons = any(difference["reason"] for difference in differences)
    if has_reasons:
        headers.append("Reason")
    rows = []
    for difference, contender in zip(differences, contenders, strict=True):
        workload, suffix = split_benchmark_id(contender["benchmark_id"])
        unit = "ops/s" if metric == "ops" else contender["unit"]
        row = [
            workload + suffix,
            *(str(contender["parameters"].get(name, "—")) for name in parameters),
            str(contender["parameters"][key]),
            *comparison_values(difference["base"], difference["head"], unit, difference["ratio"]),
        ]
        if has_reasons:
            row.append(difference["reason"] or "")
        rows.append(row)
    run = report.runs[0]
    notes = []
    if labels := run["machine"].get("labels"):
        notes.append(f"Machine {run['machine']['id']}: " + ", ".join(f"{key}={value}" for key, value in sorted(labels.items())))
    if packages := run["environment"].get("packages"):
        notes.append("Packages: " + ", ".join(f"{name} {version}" for name, version in sorted(packages.items())))
    if revision := run["suite"].get("revision"):
        notes.append(f"Suite revision: {revision}" + (" (dirty working tree)" if run["suite"].get("dirty") else ""))
    return BaselineTable(f"Run {run['run_id']} compared with {expression}", headers, rows, [*notes, *report.warnings])


def benchx_table(report: VariantComparison) -> BaselineTable:
    parameters = list(dict.fromkeys(key for row in report.rows for key in row.parameters))
    headers = [
        "Benchmark",
        *parameters,
        "Quantity",
        f"{report.baseline} (median)",
        f"{report.contender} (median)",
        "Ratio",
        "Paired effect",
        "Verdict",
    ]
    rows = []
    for row in report.rows:
        ratio = row.contender / row.baseline if row.contender is not None and row.baseline else None
        verdict = row.verdict + (f" ({row.reason})" if row.reason else "")
        if row.caveats:
            verdict += " [" + ", ".join(row.caveats) + "]"
        rows.append(
            [
                row.workload,
                *(str(row.parameters.get(key, "—")) for key in parameters),
                row.quantity,
                *comparison_values(row.baseline, row.contender, row.unit, ratio),
                f"{row.effect:+.2%}" if row.effect is not None else "—",
                verdict,
            ]
        )
    method = f"Method: {report.method}" + (" (local-only comparison)" if report.local_only else "")
    notes = [method]
    if differences := sorted({path for row in report.rows for path in row.unmatched_differences}):
        notes.append("Other recorded differences: " + ", ".join(differences))
    return BaselineTable(f"{report.contender} compared with {report.baseline}", headers, rows, notes)


class TerminalReporter:
    name = "terminal"

    def write(self, report: Report, options: ReporterOptions) -> tuple[ReportArtifact, ...]:
        if report.baseline is not None:
            table = baseline_table(report)
            print(table.title, file=options.stream)
            for row in [table.headers, *table.rows]:
                print(*row, sep="\t", file=options.stream)
            for note in table.notes:
                print(note, file=options.stream)
            return ()
        print(f"report {len(report.source_run_ids)} runs  {len(report.benchmarks)} benchmarks  metric {options.metric}", file=options.stream)
        for benchmark in report.benchmarks:
            series = benchmark["series"]
            latest = series[-1]["metrics"].get(options.metric) if series else None
            value = "-" if latest is None else f"{latest:.6g}"
            print(f"{value:>12}  {benchmark['unit']:<10}  {benchmark['benchmark_id']}", file=options.stream)
        return ()


class JsonReporter:
    name = "json"

    def write(self, report: Report, options: ReporterOptions) -> tuple[ReportArtifact, ...]:
        options.output.mkdir(parents=True, exist_ok=True)
        path = options.output / "report.json"
        path.write_text(_json(report), encoding="utf-8")
        return (ReportArtifact(kind="json", path=path),)


def write_comparison_html(index_path: Path, table: BaselineTable) -> None:
    headers = "".join(f'<th scope="col">{escape(label)}</th>' for label in table.headers)
    rows = "\n".join("<tr>" + "".join(f"<td>{escape(cell)}</td>" for cell in row) + "</tr>" for row in table.rows)
    notes = "\n".join(f"<p>{escape(note)}</p>" for note in table.notes)
    index_path.write_text(
        f"""<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(table.title)}</title>
<style>
:root {{color-scheme: light dark; font: 1rem/1.5 system-ui, sans-serif}}
body {{margin: 2rem}} main {{overflow-x: auto}}
table {{border-collapse: collapse; font-variant-numeric: tabular-nums}}
caption {{font-size: 1.2rem; font-weight: bold; margin-bottom: 1rem; text-align: start}}
td, th {{text-align: start; padding: .4rem .75rem; border-bottom: 1px solid GrayText}}
</style></head>
<body><main><table><caption>{escape(table.title)}</caption>
<thead><tr>{headers}</tr></thead><tbody>{rows}</tbody></table>
{notes}</main></body></html>
""",
        encoding="utf-8",
    )


class HtmlReporter:
    name = "html"

    def write(self, report: Report, options: ReporterOptions) -> tuple[ReportArtifact, ...]:
        data_directory = options.output / "data"
        assets_directory = options.output / "assets"
        data_directory.mkdir(parents=True, exist_ok=True)
        report_path = data_directory / "report.json"
        index_path = options.output / "index.html"
        report_path.write_text(_json(report), encoding="utf-8")
        if report.baseline is not None:
            table = baseline_table(report)
            write_comparison_html(index_path, table)
            return (ReportArtifact(kind="html", path=index_path), ReportArtifact(kind="json", path=report_path))
        assets_directory.mkdir(parents=True, exist_ok=True)
        script_path = assets_directory / "benched.js"
        style_path = assets_directory / "benched.css"
        extension = resources.files("benched").joinpath("extension")
        script_path.write_bytes(extension.joinpath("cdn/index.js").read_bytes())
        style_path.write_bytes(extension.joinpath("css/index.css").read_bytes())
        index_path.write_text(
            f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Benched report</title>
    <link rel="stylesheet" href="assets/benched.css">
    <script type="module" src="assets/benched.js"></script>
  </head>
  <body>
    <benched-report src="data/report.json" view="trend" metric="{options.metric}"></benched-report>
  </body>
</html>
""",
            encoding="utf-8",
        )
        return (
            ReportArtifact(kind="html", path=index_path),
            ReportArtifact(kind="json", path=report_path),
            ReportArtifact(kind="javascript", path=script_path),
            ReportArtifact(kind="css", path=style_path),
        )


def discover_reporters() -> dict[str, Reporter]:
    reporters: dict[str, Reporter] = {
        "terminal": TerminalReporter(),
        "json": JsonReporter(),
        "html": HtmlReporter(),
    }
    for entry_point in metadata.entry_points(group="benched.reporters"):
        if entry_point.name in reporters:
            raise ReporterError(f"reporter name {entry_point.name!r} is already registered")
        try:
            loaded = entry_point.load()
            reporter = loaded() if isinstance(loaded, type) else loaded
        except Exception as error:
            raise ReporterError(f"failed to load reporter {entry_point.name!r}: {error}") from error
        if not callable(getattr(reporter, "write", None)):
            raise ReporterError(f"reporter {entry_point.name!r} does not provide write(report, options)")
        reporters[entry_point.name] = reporter
    return reporters


def run_reporters(
    report: Report,
    names: tuple[str, ...],
    *,
    output: Path,
    metric: str,
    stream: TextIO,
    reporters: dict[str, Reporter] | None = None,
) -> tuple[ReportArtifact, ...]:
    available = reporters or discover_reporters()
    artifacts: list[ReportArtifact] = []
    options = ReporterOptions(output=output, metric=metric, stream=stream)
    for name in names:
        reporter = available.get(name)
        if reporter is None:
            raise ReporterError(f"unknown reporter {name!r}; available: {', '.join(sorted(available))}")
        try:
            artifacts.extend(reporter.write(report, options))
        except Exception as error:
            raise ReporterError(f"reporter {name!r} failed: {error}") from error
    return tuple(artifacts)
