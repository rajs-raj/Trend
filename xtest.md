# Strategy test 2: which of 10 more different strategies makes money after costs on coins and times it was not tuned on?

Generated 2026-12-19T19:42:03.309Z. Data: 2 years. Costs: 0.16% per round trip. Each strategy has ONE setting fixed in advance (nothing was tuned). Rule fixed before looking: a strategy PASSES on a timeframe only if on the LATER 40% of time, both the first 100 coins and 100 FRESH coins (ranks 101-200) have at least 300 trades, profit factor >= 1.2, average net R > 0.05, and a day-block bootstrap gives p < 0.00250 (0.05 divided by 20 tests, so luck among many tries is not rewarded). Long and short both. One trade at a time per coin. Coins ranked by today's volume (survivorship caveat: coins that died are missing).

- **X1**: Keltner breakout: close beyond EMA20 +/- 2 ATR14 (long/short), SL at the EMA20, exit when close crosses the EMA20
- **X2**: MACD(12,26,9) cross in the EMA200 direction, SL 2 ATR, exit on the opposite cross
- **X3**: RSI(2) pullback: long when RSI2 < 10 above the EMA200 (short when > 90 below it), SL 2.5 ATR, exit when close crosses the 5-bar average
- **X4**: BIG-candle CONTINUATION: after a BIG candle (range>=3x, volume>=3x, body>=60%) trade in its direction, SL at the candle extreme, TP 2R, max 24 bars
- **X5**: BIG-candle FADE: after the same BIG candle trade AGAINST it, SL at the candle extreme, TP 2R, max 24 bars
- **X6**: Inside-bar breakout: after an inside bar, close beyond its high/low (long/short), SL at the other side, TP 2R, max 24 bars
- **X7**: Bollinger squeeze breakout: close beyond the band after the bandwidth was in its lowest 20% of the last 100 bars, SL at the 20-bar mean, exit when close crosses the mean
- **X8**: Trend + new high: close above EMA200 AND above the 20-bar high (short: mirror), SL 3 ATR, exit when close crosses the EMA50
- **X9**: Capitulation fade: close 1 ATR beyond the 20-bar low (long) or high (short), target the EMA20, SL 2 ATR, max 24 bars
- **X10**: EMA9/21 cross only when ADX14 > 25 (long/short), SL 2 ATR, exit on the opposite cross

## Timeframe 1h (coins loaded: 76 first group, 86 fresh)
| Strategy | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| X1 | 13941 | 1.04 | 10628 | 31% | 0.91 | -0.046 | 0.7375 | 9252 | 30% | 0.85 | -0.075 | 0.8845 | no |
| X2 | 23790 | 0.95 | 19729 | 28% | 0.80 | -0.091 | 1.0000 | 17892 | 27% | 0.76 | -0.104 | 1.0000 | no |
| X3 | 27793 | 0.78 | 21810 | 59% | 0.73 | -0.054 | 1.0000 | 18596 | 61% | 0.79 | -0.042 | 1.0000 | no |
| X4 | 3835 | 1.19 | 3102 | 40% | 0.85 | -0.078 | 0.9285 | 2643 | 37% | 0.79 | -0.115 | 0.9935 | no |
| X5 | 4210 | 0.69 | 3471 | 34% | 0.76 | -0.182 | 0.9905 | 3057 | 36% | 0.88 | -0.087 | 0.8820 | no |
| X6 | 32543 | 0.82 | 25033 | 33% | 0.73 | -0.201 | 1.0000 | 20973 | 34% | 0.77 | -0.175 | 1.0000 | no |
| X7 | 14337 | 0.91 | 11422 | 27% | 0.82 | -0.118 | 0.9665 | 10123 | 26% | 0.76 | -0.163 | 0.9955 | no |
| X8 | 14480 | 1.04 | 11189 | 27% | 0.93 | -0.029 | 0.7070 | 9628 | 26% | 0.83 | -0.075 | 0.9440 | no |
| X9 | 8027 | 0.83 | 6180 | 43% | 0.87 | -0.074 | 0.9330 | 5275 | 43% | 0.89 | -0.062 | 0.9125 | no |
| X10 | 5240 | 0.81 | 3812 | 25% | 0.72 | -0.161 | 0.9965 | 4044 | 22% | 0.62 | -0.210 | 1.0000 | no |

## Timeframe 4h (coins loaded: 76 first group, 86 fresh)
| Strategy | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| X1 | 2941 | 1.07 | 2306 | 31% | 1.11 | 0.055 | 0.3050 | 1892 | 31% | 0.94 | -0.029 | 0.6670 | no |
| X2 | 5173 | 1.11 | 4756 | 32% | 1.02 | 0.007 | 0.4390 | 4203 | 31% | 1.04 | 0.017 | 0.3910 | no |
| X3 | 5659 | 0.84 | 4660 | 62% | 0.84 | -0.032 | 0.9465 | 3903 | 64% | 0.96 | -0.007 | 0.6560 | no |
| X4 | 618 | 0.93 | 517 | 39% | 0.96 | -0.023 | 0.6100 | 413 | 38% | 0.94 | -0.031 | 0.6800 | no |
| X5 | 842 | 0.71 | 750 | 34% | 0.87 | -0.094 | 0.8840 | 644 | 33% | 0.87 | -0.092 | 0.8965 | no |
| X6 | 8189 | 1.00 | 7030 | 34% | 0.85 | -0.108 | 0.9970 | 5851 | 32% | 0.78 | -0.154 | 1.0000 | no |
| X7 | 3324 | 1.19 | 2911 | 27% | 0.91 | -0.056 | 0.7220 | 2619 | 25% | 0.86 | -0.092 | 0.8450 | no |
| X8 | 2281 | 1.24 | 2245 | 28% | 1.07 | 0.031 | 0.3650 | 1751 | 29% | 1.11 | 0.048 | 0.2840 | no |
| X9 | 1702 | 0.87 | 1353 | 42% | 0.86 | -0.081 | 0.8945 | 1042 | 41% | 0.87 | -0.071 | 0.8765 | no |
| X10 | 1131 | 0.66 | 1005 | 25% | 1.01 | 0.004 | 0.5410 | 966 | 27% | 1.12 | 0.058 | 0.3750 | no |

## Verdict summary
- X1 on 1h: **NOT PROVEN** (LATER PF 0.91, FRESH PF 0.85)
- X2 on 1h: **NOT PROVEN** (LATER PF 0.80, FRESH PF 0.76)
- X3 on 1h: **NOT PROVEN** (LATER PF 0.73, FRESH PF 0.79)
- X4 on 1h: **NOT PROVEN** (LATER PF 0.85, FRESH PF 0.79)
- X5 on 1h: **NOT PROVEN** (LATER PF 0.76, FRESH PF 0.88)
- X6 on 1h: **NOT PROVEN** (LATER PF 0.73, FRESH PF 0.77)
- X7 on 1h: **NOT PROVEN** (LATER PF 0.82, FRESH PF 0.76)
- X8 on 1h: **NOT PROVEN** (LATER PF 0.93, FRESH PF 0.83)
- X9 on 1h: **NOT PROVEN** (LATER PF 0.87, FRESH PF 0.89)
- X10 on 1h: **NOT PROVEN** (LATER PF 0.72, FRESH PF 0.62)
- X1 on 4h: **NOT PROVEN** (LATER PF 1.11, FRESH PF 0.94)
- X2 on 4h: **NOT PROVEN** (LATER PF 1.02, FRESH PF 1.04)
- X3 on 4h: **NOT PROVEN** (LATER PF 0.84, FRESH PF 0.96)
- X4 on 4h: **NOT PROVEN** (LATER PF 0.96, FRESH PF 0.94)
- X5 on 4h: **NOT PROVEN** (LATER PF 0.87, FRESH PF 0.87)
- X6 on 4h: **NOT PROVEN** (LATER PF 0.85, FRESH PF 0.78)
- X7 on 4h: **NOT PROVEN** (LATER PF 0.91, FRESH PF 0.86)
- X8 on 4h: **NOT PROVEN** (LATER PF 1.07, FRESH PF 1.11)
- X9 on 4h: **NOT PROVEN** (LATER PF 0.86, FRESH PF 0.87)
- X10 on 4h: **NOT PROVEN** (LATER PF 1.01, FRESH PF 1.12)

No strategy passed. Honest result: none of these 10 has a proven edge. Nothing should go into the app as a signal.
R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.
