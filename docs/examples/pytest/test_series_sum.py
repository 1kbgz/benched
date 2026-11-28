"""Compare summing contiguous Int64 series at three sizes."""

import pandas as pd
import polars as pl
import pytest


@pytest.mark.parametrize("implementation", ["pandas", "polars"])
@pytest.mark.parametrize("size", [1_000, 100_000, 1_000_000])
def test_series_sum(benchmark, implementation, size):
    if implementation == "pandas":
        series = pd.Series(range(size), dtype="int64")
    else:
        series = pl.Series(range(size), dtype=pl.Int64)
    assert benchmark(series.sum) == size * (size - 1) // 2
