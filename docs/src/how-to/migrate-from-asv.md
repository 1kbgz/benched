# How to migrate ASV history to Benched

This guide shows you how to convert an existing ASV results directory into canonical
Benched history. The conversion reads saved JSON only; it does not install or invoke
ASV.

## Preview the migration

Locate the ASV `results` directory and its `asv.conf.json`, then run a dry import:

```bash
benched import-asv path/to/results \
  --asv-config path/to/asv.conf.json \
  --results-dir .benched/results \
  --dry-run
```

Benched reads ASV v1 and v2 result documents, uses `benchmarks.json` for parameter
axes, and reports how many runs it would import. Resolve malformed or unsupported
documents before continuing.

## Choose suite and subject identity

If the ASV project is both benchmark suite and code under test, identity is inferred
from `asv.conf.json`:

```bash
benched import-asv path/to/results \
  --asv-config path/to/asv.conf.json
```

If the benchmark repository measures an installed dependency, identify them
separately. For example, CSP benchmark history stores the CSP release in ASV's `csp`
environment parameter:

```bash
benched import-asv path/to/results \
  --asv-config path/to/asv.conf.json \
  --suite-name csp-benchmarks \
  --subject-name csp \
  --subject-version-param csp
```

Use `--subject-version VERSION` when all imported files measure one fixed version.
Use `--suite-repository` or `--subject-repository` when repository URLs cannot be
inferred.

## Import the history

Remove `--dry-run` after checking identity and destination:

```bash
benched import-asv path/to/results \
  --asv-config path/to/asv.conf.json \
  --results-dir .benched/results
```

The destination accepts the same local paths and fsspec URLs as `benched run`.
Deterministic source-derived run IDs make the operation idempotent; repeating the
same command skips runs already present.

## Verify the result

Inspect imported identities and parameterized measurements before removing the ASV
history:

```bash
benched history
benched show latest
benched report --format html --output build/migrated-benchmarks
benched serve build/migrated-benchmarks --open
```

Keep the original ASV results as a backup until the generated report contains the
expected machines, revisions, subject versions, parameter axes, and benchmark values.
ASV samples and available v2 statistics are preserved; unavailable parameterized
results remain explicit null measurements, including cases ASV marked as skipped
with `NaN`. If a browser rejects an older report containing `NaN`, regenerate the
report from the saved Benched runs and rebuild any Sphinx pages that embed it.

## Convert a benchmark class to pytest

Replace ASV's `params` and `param_names` with one `pytest.mark.parametrize` per
axis. Keep the parameter names and values used in the saved history. A
session-scoped fixture can prepare the shared input that `setup_cache` used to
return. For ASV benchmarks with `number = 1` and mutable inputs, use
`benchmark.pedantic` with `iterations=1`. Its setup function supplies fresh
arguments before each round, outside the timed call.

```python
# benchmarks/test_sort.py
import pytest


@pytest.fixture(scope="session")
def source():
    return tuple(range(1024, 0, -1))


@pytest.mark.parametrize("size", [64, 1024])
def test_sort(benchmark, source, size):
    def setup():
        return (list(source[:size]),), {}

    benchmark.pedantic(list.sort, setup=setup, rounds=10, iterations=1)
    benchmark.extra_info["items"] = size
```

Use pytest-benchmark's `rounds` for the timed repetitions specified by ASV's
`repeat`. ASV normally runs each benchmark in its own process and can also use
`rounds` to repeat measurements in fresh processes. Run Benched
multiple times to collect that kind of history. Benched normally runs the selected
tests in one pytest subprocess. Module globals and session fixtures persist
between tests, and the recorded peak RSS covers the full subprocess.

- Call `pytest.skip("reason")` in a fixture when ASV setup would raise
  `SkipNotImplemented` or `NotImplementedError`.
- Install `pytest-timeout` and mark a test with `@pytest.mark.timeout(60)` for a
  60-second limit. On systems that support its signal method a timeout can fail
  the test and let pytest continue. The thread method can terminate the entire
  pytest process.
- Move a fixed `matrix.env_nobuild` setting to `[tool.benched.env]`, for example
  `OMP_NUM_THREADS = "1"`. Invoke Benched once per desired environment or matrix
  value.
- On Linux, to pin the pytest process to one allocated CPU, add
  `os.sched_setaffinity(0, {min(os.sched_getaffinity(0))})` in
  `pytest_sessionstart(session)` in the suite's `conftest.py` (import `os`).
- To debug one case in the prepared environment, run
  `pytest --pdb 'benchmarks/test_sort.py::test_sort[64]'`.

## Join tracked values to imported history

Declare the unit for each numeric `benchmark.extra_info` key you want to record.
The example above writes a separate measurement for `items` alongside wall time
and peak memory. An absent key produces no measurement. Set an alias for each
ASV benchmark whose Python name changed:

```toml
[tool.benched.tracked_values]
items = "items"

[tool.benched.aliases.benchmarks]
"suite.Sort.time_sort" = "benchmarks/test_sort.py::test_sort"
"suite.Sort.track_items" = "benchmarks/test_sort.py::test_sort:track:items"
```

Use the same units on both sides. Benched applies aliases when reading history.
The merged series uses the name, node ID, and group from the newest matching run.
Benched warns if the units or parameters differ across runs with the same
benchmark ID.
A case with `size=64` joins on
`benchmarks/test_sort.py::test_sort:track:items|size=64`. For keys containing
spaces or punctuation, copy the encoded ID from `benched show latest`.
Use `--metric value` for tracked scalars. An increase counts as a regression in
`--fail-if`, so record a miss rate if you want a gate on worsening cache performance.

```bash
benched run benchmarks/test_sort.py
benched report --metric value --benchmark '*:track:items*' --format html
benched compare previous latest --benchmark '*:track:items*' --fail-if 'value:5%'
```

To embed the tracked series on a Sphinx page, set the metric and filter in the
directive. Adjust the results path relative to the page.

```rst
.. benched:: ../.benched/results
   :metric: value
   :benchmark-filter: *:track:items*
```

For timing variability, use pytest-benchmark's IQR (the 75th percentile minus the
25th) from the timing row in `benched export`. It describes the middle half of
the observed timings. ASV's 99% confidence interval estimates uncertainty in the
timing statistic. Imported v2 rows retain available `ci99_low` and `ci99_high`
columns.

## Publish results from several machines

Give each runner a stable machine ID. Record hardware descriptions in its project
configuration, or override individual labels on the command line:

```toml
[tool.benched.machine.labels]
gpu = "A100 80GB"
```

```bash
benched run --results-dir benchmark-results --machine gpu-runner --machine-label 'gpu=H100 80GB' benchmarks/
benched report --latest-per-benchmark --results-dir benchmark-results --format html
```

Point all jobs at the same results directory (or collect their JSON there before
reporting). For disjoint weekly CPU and on-demand GPU suites,
`--latest-per-benchmark` selects the most recent successful measurement of each
benchmark ID. If two machines ran the same case, that selection keeps the newer
measurement. Omit it to plot both machines' histories. Machine labels appear in
the trend's recent-values table and in export columns such as `machine_label.gpu`.

To replace code that traversed ASV result arrays, read canonical runs and pass
them to `tabulate`. Each row contains the run ID, benchmark ID, parameters, unit
and available statistics. When a parameter and statistic share a name, the parameter
keeps its column and the statistic gets a `stats.` prefix (for example,
`iterations` and `stats.iterations`). Benched repeats the prefix if the column
name is already in use. The sorting example above has only a `size` parameter:

```python
from benched.export import tabulate
from benched.storage import read_runs

runs = [stored.run for stored in read_runs("benchmark-results")]
columns, rows = tabulate(runs)
for row in rows:
    if row.get("value") is not None:
        print(row["benchmark_id"], row["value"], row["unit"])
```

Use the CLI export to apply project aliases.

## Gate a pull request with paired BenchX measurements

Use `benched compare` to compare saved runs. For a paired A/B check, prepare
checkouts of the PR base and head on the same runner, with the same dependencies
and a BenchX-compatible suite in both revisions. For example, with BenchX and
pyperf installed, run the same pyperf benchmark module from each checkout:

```bash
bx compare ../wt-base ../wt-head --profile revisions --adapter pyperf \
    --suite benchmarks.py --rounds 6 --no-ingest --json > comparison.json
```

Each round measures both revisions. A successful command writes a comparison
document even if a workload regressed. In CI, check the command's exit status
and then evaluate the recorded verdicts. For example, this gate accepts only a
complete comparison with at least one workload and a conclusive, non-regressing
verdict for each one:

```bash
jq -e '(.failed_invariants | length == 0) and (.missing | length == 0)
       and (.units | length > 0)
       and all(.units[]; .verdict == "improved" or .verdict == "no-change-detected")' comparison.json
```

Keep the JSON with the CI artifacts to inspect the paired effects and caveats.
For a within-run comparison of libraries, see [the BenchX variants example](embed-benchx-comparison.md).
