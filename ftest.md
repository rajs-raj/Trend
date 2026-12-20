# Funding test: does an extreme funding rate (a crowded market) predict a reversal? Free data only.

Generated 2026-12-20T06:58:47.713Z. Costs 0.16% per round trip. Signal: funding z-score vs the coin own previous 60 days, at least Z standard deviations. Crowded longs -> short, crowded shorts -> long, hold H days. Funding paid or received while holding is not counted. 6 tests, each must reach p < 0.0083 on BOTH the LATER 40% of time and 100 FRESH coins, with at least 150 trades each, PF >= 1.2 and avg > 0.05 (units: the coin daily volatility).

Funding data source used: **zip**. Coins loaded: 77 first group, 78 fresh.

| Test | LATER n | win | PF | avg | p | FRESH n | win | PF | avg | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Z2-H1 | 2486 | 48% | 1.07 | 0.016 | 0.2855 | 1880 | 47% | 1.07 | 0.016 | 0.2980 | NOT PROVEN |
| Z2-H3 | 2486 | 46% | 1.15 | 0.061 | 0.1150 | 1877 | 45% | 1.01 | 0.004 | 0.4900 | NOT PROVEN |
| Z2-H7 | 2486 | 43% | 1.05 | 0.033 | 0.3155 | 1866 | 39% | 0.75 | -0.186 | 0.9890 | NOT PROVEN |
| Z3-H1 | 1089 | 46% | 1.05 | 0.013 | 0.3730 | 1012 | 45% | 1.09 | 0.023 | 0.3065 | NOT PROVEN |
| Z3-H3 | 1089 | 45% | 1.19 | 0.079 | 0.1295 | 1010 | 43% | 0.93 | -0.035 | 0.6475 | NOT PROVEN |
| Z3-H7 | 1089 | 42% | 0.99 | -0.004 | 0.5165 | 1004 | 37% | 0.73 | -0.213 | 0.9765 | NOT PROVEN |

## Verdict summary
- Z2-H1: NOT PROVEN (LATER PF 1.07 n=2486, FRESH PF 1.07 n=1880)
- Z2-H3: NOT PROVEN (LATER PF 1.15 n=2486, FRESH PF 1.01 n=1877)
- Z2-H7: NOT PROVEN (LATER PF 1.05 n=2486, FRESH PF 0.75 n=1866)
- Z3-H1: NOT PROVEN (LATER PF 1.05 n=1089, FRESH PF 1.09 n=1012)
- Z3-H3: NOT PROVEN (LATER PF 1.19 n=1089, FRESH PF 0.93 n=1010)
- Z3-H7: NOT PROVEN (LATER PF 0.99 n=1089, FRESH PF 0.73 n=1004)

No rule passed. Honest result: extreme funding did not give a proven reversal edge here. Nothing should go into the app as a signal.
R here = profit in units of the coin daily volatility. PF = total wins / total losses after costs.
