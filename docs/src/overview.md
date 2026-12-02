# Benched report examples

## Track a project's benchmark suite over time

Run the suite at each revision you want to track. From the project root:

```bash
benched run --results-dir benchmark-results benchmarks
git add benchmark-results/
git commit -m "Record benchmark results"
```

A Sphinx page under `docs/` can chart that history with
`.. benched:: ../benchmark-results` and `:view: trend`. Select a benchmark in
the chart to follow its median runtime. This example uses Benched's own suite.
The docs build measures it once and generates a synthetic history of 30 revisions
across five machines. See [how to publish results with Git](how-to/publish-results-with-git.md)
for the CI workflow.

```{benched} ../../build/docs-results
---
view: trend
metric: median
x-axis: version
---
```

## Compare pandas and Polars in one run

How long does each library take to sum the same Int64 series? The
{download}`standalone benchmark <../examples/pytest/test_series_sum.py>` calls
the same {download}`workload <../examples/pytest/series_sum.py>` for each library
at three sizes. It constructs the series before timing and checks the sum afterward.
From `docs/examples/pytest`, with Benched, pandas, and Polars installed:

```bash
benched run
benched report latest --baseline implementation=pandas --format html --output build/comparison
```

Open `build/comparison/index.html` to see the chart and both timings.
This embedded chart pins one saved run. Each bar shows Polars median time
divided by pandas median time for the same size. At 1× the times are equal.
At 0.5× Polars takes half as long.

```{benched-comparison} ../examples/pytest/version-history
---
baseline: implementation=pandas
selector: 6f4fe7ca539a46fc990fc42962d3422c
---
```

## Compare the same workload across library versions

Does the relative cost change when either library changes? These four runs cross
two pandas releases with two Polars releases. All use the same suite revision,
machine, Python 3.12, and NumPy 2.2.6. Each bar compares timings from one run.
Read down a group to compare version pairs at a fixed input size.

```{benched-comparison} ../examples/pytest/version-history
---
baseline-history: implementation=pandas
---
```

To repeat the matrix, run this from `docs/examples/pytest`. The
{download}`suite configuration <../examples/pytest/pyproject.toml>` lists
`packages = ["pandas", "polars"]`, so each run saves both installed versions.
Here uv prepares the environments and Benched records one run per pair.

```bash
for pandas in 2.2.3 2.3.3; do
  for polars in 1.32.3 1.35.2; do
    uv run --isolated --no-project --python 3.12 --with benched --with numpy==2.2.6 \
      --with "pandas==$pandas" --with "polars==$polars" \
      benched run --results-dir my-history
  done
done
benched report --results-dir my-history --baseline-history implementation=pandas \
  --format html --output build/version-comparison
```

Commit `my-history/` with the suite. To embed the chart in a Sphinx page beside
that directory, use:

```rst
.. benched-comparison:: my-history
   :baseline-history: implementation=pandas
```

For pandas versus your own library, substitute its distribution name in
`packages` and install the release or checkout you want to measure in each
environment. Keep the implementation parameter names stable across runs.
