# Pro Scalper test: does the rule make money after costs, on coins and times it was not tuned on?

Generated 2026-12-19T09:24:57.534Z. Data: 2 years. Costs: 0.16% per round trip (fees + slippage). ONE setting fixed in advance: ATR 10, multiplier 2.5, TP 1.5R, SL at the band. Rule fixed before looking: a timeframe PASSES only if on the LATER 40% of time, both the first 100 coins and 100 FRESH coins (ranks 101-200) have at least 300 trades, profit factor >= 1.2, average net R > 0.05, and a day-block bootstrap gives p < 0.05. Other settings are shown for information only. Coins ranked by today's volume (survivorship caveat: coins that died are missing).

## Timeframe 1h (coins loaded: 68 first group, 79 fresh)
| Setting | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ATR10 x2.5, TP 1.5R (the rule) | 15747 | 0.92 | 12971 | 35% | 0.87 | -0.062 | 0.989 | 12277 | 35% | 0.87 | -0.065 | 0.994 | no |
| ATR10 x2, TP 1.5R | 23833 | 0.90 | 18844 | 35% | 0.86 | -0.070 | 0.999 | 17907 | 35% | 0.86 | -0.070 | 1.000 | info only |
| ATR10 x3, TP 1.5R | 10488 | 0.93 | 9034 | 35% | 0.86 | -0.070 | 0.989 | 8349 | 36% | 0.94 | -0.030 | 0.859 | info only |
| ATR10 x2.5, TP 1R | 15747 | 0.90 | 12985 | 43% | 0.86 | -0.063 | 0.997 | 12287 | 43% | 0.86 | -0.067 | 0.999 | info only |
| ATR10 x2.5, TP 2R | 15747 | 0.95 | 12965 | 33% | 0.85 | -0.073 | 0.996 | 12273 | 33% | 0.88 | -0.061 | 0.987 | info only |

**1h verdict: NOT PROVEN.** R = profit in units of the risk taken (distance from entry to SL). PF = total wins / total losses after costs.

## Timeframe 4h (coins loaded: 68 first group, 79 fresh)
| Setting | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ATR10 x2.5, TP 1.5R (the rule) | 911 | 1.14 | 1024 | 34% | 0.82 | -0.094 | 0.917 | 708 | 36% | 0.97 | -0.013 | 0.571 | no |
| ATR10 x2, TP 1.5R | 2404 | 1.05 | 2294 | 34% | 0.86 | -0.070 | 0.898 | 1894 | 36% | 0.93 | -0.039 | 0.785 | info only |
| ATR10 x3, TP 1.5R | 373 | 1.18 | 468 | 35% | 0.86 | -0.070 | 0.806 | 283 | 36% | 0.99 | -0.007 | 0.556 | info only |
| ATR10 x2.5, TP 1R | 911 | 1.06 | 1024 | 42% | 0.83 | -0.085 | 0.940 | 709 | 45% | 0.94 | -0.028 | 0.695 | info only |
| ATR10 x2.5, TP 2R | 911 | 1.24 | 1024 | 33% | 0.90 | -0.055 | 0.770 | 708 | 34% | 1.04 | 0.021 | 0.425 | info only |

**4h verdict: NOT PROVEN.** R = profit in units of the risk taken (distance from entry to SL). PF = total wins / total losses after costs.

## Verdict summary
- 1h: **NOT PROVEN**
- 4h: **NOT PROVEN**
A PASS means the rule made money after costs on later time and on fresh coins in history. It is still history: it needs a forward test (Paper Lab) before any real trust. NOT PROVEN means this rule did not clear the bar.
