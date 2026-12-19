# Daily trend-following test: do classic slow trend rules make money after costs on coins and times they were not tuned on?

Generated 2026-12-19T18:22:39.800Z. Data: up to 4 years of DAILY candles. Costs: 0.16% per round trip (funding NOT included). Each rule has ONE setting fixed in advance (nothing was tuned). 3 tests, so each needs p < 0.0167. A rule PASSES only if, on the LATER 40% of time, BOTH the first coins and FRESH coins show at least 150 trades, PF >= 1.2, average net R > 0.05 and p < 0.0167. Coins that died are missing, so real results would look worse.

- **T1**: Donchian: close beyond the 50-day high/low (long/short), SL 3 ATR, exit when close crosses the opposite 25-day channel
- **T2**: Moving-average cross: EMA20 crosses EMA100 (long/short), SL 3 ATR, exit on the opposite cross
- **T3**: Time-series momentum: sign of the 30-day return flips (long/short), SL 3 ATR, exit when the sign flips back

## Daily candles (coins loaded: 56 first group, 64 fresh)
For context, buy-and-hold over the LATER period: median coin -73% (first group), -77% (fresh group). Survivors only.
| Rule | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| T1 | 20 | 6.35 | 24 | 38% | 0.85 | -0.091 | 1.0000 | 9 | 44% | 5.39 | 2.483 | 1.0000 | NOT PROVEN |
| T2 | 11 | 8.79 | 10 | 10% | 0.00 | -0.621 | 1.0000 | 3 | 33% | 3.75 | 0.883 | 1.0000 | NOT PROVEN |
| T3 | 63 | 8.06 | 64 | 36% | 1.88 | 0.192 | 0.1560 | 24 | 38% | 2.18 | 0.154 | 0.2710 | NOT PROVEN |

## Verdict summary
- T1: **NOT PROVEN** (LATER PF 0.85, FRESH PF 5.39)
- T2: **NOT PROVEN** (LATER PF 0.00, FRESH PF 3.75)
- T3: **NOT PROVEN** (LATER PF 1.88, FRESH PF 2.18)

No rule passed. Honest result: none of these 3 classic daily trend rules has a proven edge after costs on these coins and times.
R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.
