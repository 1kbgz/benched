"""Run the shared series sum workload with pytest-benchmark."""

import pytest
from series_sum import IMPLEMENTATIONS, SIZES, bench_series_sum


@pytest.mark.parametrize("implementation", IMPLEMENTATIONS)
@pytest.mark.parametrize("size", SIZES)
def test_series_sum(benchmark, implementation, size):
    assert benchmark(bench_series_sum, implementation, size) == size * (size - 1) // 2
