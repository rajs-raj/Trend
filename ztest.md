# Origin zones: do they stay untouched for months, and can they work as a stop-loss?

Generated 2026-12-21T08:33:14.212Z. Daily candles, about 5 years. Rules fixed in advance: push >= 3 ATR within 10 days, volume >= 1.5x normal, zone = base extreme up to the base candle body (max 1 ATR). Nothing is fitted. Control = ordinary days with the same zone distance and stop distance (real event geometry), same coins.

| Set | Side | events | untouched 30d (event / control) | untouched 90d (event / control) | untouched 180d (event / control) |
|---|---|---|---|---|---|
| first 100 | UP zones (below price) | 1549 | 51.5% / 61.8% | 25.0% / 35.4% | 13.6% / 20.2% |
| first 100 | DOWN zones (above price) | 1767 | 63.6% / 57.8% | 43.2% / 37.5% | 32.0% / 27.9% |
| first 100 | both | 3316 | 57.9% / 59.8% | 34.5% / 36.4% | 23.2% / 24.0% |
| FRESH | UP zones (below price) | 1470 | 52.5% / 63.3% | 25.7% / 36.8% | 12.7% / 20.9% |
| FRESH | DOWN zones (above price) | 1771 | 59.4% / 56.1% | 39.6% / 36.7% | 29.5% / 28.0% |
| FRESH | both | 3241 | 56.2% / 59.7% | 33.1% / 36.8% | 21.7% / 24.4% |

## Part 2: enter at the close of the push day, stop at the far edge of the origin, exit after 60 days or at the stop (cost 0.2%)

| Set | trades | win | avg R | PF | avg R lower bound (1.25%) | control avg R | difference lower bound (1.25%) |
|---|---|---|---|---|---|---|---|
| first 100 | 3191 | 43.5% | +0.22R | 1.43 | -0.01 | +0.07R | -0.02 |
| FRESH | 3153 | 41.6% | +0.14R | 1.27 | -0.05 | +0.03R | -0.05 |

## Verdict summary
- NOT PROVEN: first 100: zones are not clearly more protected than ordinary levels (90 days); first 100: using the origin as a stop-loss does not earn money after costs; FRESH: zones are not clearly more protected than ordinary levels (90 days); FRESH: using the origin as a stop-loss does not earn money after costs.
- Daily candles only. Events are found with data up to the push day, nothing from the future. This does not say anything about weekly zones or about stocks.
