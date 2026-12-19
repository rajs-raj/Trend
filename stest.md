# Strategy test: which of 4 different strategies makes money after costs on coins and times it was not tuned on?

Generated 2026-12-19T09:48:07.469Z. Data: 2 years. Costs: 0.16% per round trip. Each strategy has ONE setting fixed in advance (nothing was tuned). Rule fixed before looking: a strategy PASSES on a timeframe only if on the LATER 40% of time, both the first 100 coins and 100 FRESH coins (ranks 101-200) have at least 300 trades, profit factor >= 1.2, average net R > 0.05, and a day-block bootstrap gives p < 0.00625 (0.05 divided by 8 tests, so luck among many tries is not rewarded). Long and short both. One trade at a time per coin. Coins ranked by today's volume (survivorship caveat: coins that died are missing).

- **A**: Donchian breakout: close beyond 55-bar high/low, SL 2 ATR, exit on 20-bar opposite channel (trend following)
- **B**: Trend pullback: EMA50 vs EMA200 trend, RSI14 re-crosses 40 (long) or 60 (short), SL 1.5 ATR, TP 3 ATR, max 48 bars
- **C**: Mean reversion: close outside Bollinger(20,2) and RSI14 beyond 30/70, target = 20-bar mean, SL 2 ATR, max 24 bars
- **D**: Supertrend flip (ATR10 x2.5) only with the EMA200 trend, SL at the band, NO fixed target, exit on opposite flip

## Timeframe 1h (coins loaded: 68 first group, 79 fresh)
| Strategy | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 9818 | 1.08 | 7045 | 24% | 0.95 | -0.036 | 0.6665 | 6626 | 24% | 0.84 | -0.115 | 0.9250 | no |
| B | 9367 | 0.92 | 6928 | 36% | 0.91 | -0.060 | 0.9235 | 6552 | 36% | 0.94 | -0.044 | 0.8735 | no |
| C | 12091 | 0.86 | 9192 | 44% | 0.88 | -0.067 | 0.9535 | 8501 | 43% | 0.90 | -0.059 | 0.9555 | no |
| D | 7130 | 0.88 | 5419 | 33% | 0.90 | -0.048 | 0.8225 | 5330 | 33% | 0.87 | -0.065 | 0.9240 | no |

## Timeframe 4h (coins loaded: 68 first group, 79 fresh)
| Strategy | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 2098 | 1.10 | 1694 | 28% | 1.09 | 0.060 | 0.3230 | 1527 | 25% | 0.84 | -0.115 | 0.9415 | no |
| B | 2271 | 1.12 | 1684 | 37% | 1.04 | 0.027 | 0.3375 | 1601 | 35% | 0.97 | -0.019 | 0.6190 | no |
| C | 2807 | 0.86 | 2095 | 40% | 0.79 | -0.120 | 0.9675 | 1846 | 42% | 0.87 | -0.070 | 0.9090 | no |
| D | 1196 | 0.97 | 1021 | 33% | 0.98 | -0.008 | 0.5555 | 948 | 36% | 1.01 | 0.007 | 0.4805 | no |

## Verdict summary
- A on 1h: **NOT PROVEN** (LATER PF 0.95, FRESH PF 0.84)
- B on 1h: **NOT PROVEN** (LATER PF 0.91, FRESH PF 0.94)
- C on 1h: **NOT PROVEN** (LATER PF 0.88, FRESH PF 0.90)
- D on 1h: **NOT PROVEN** (LATER PF 0.90, FRESH PF 0.87)
- A on 4h: **NOT PROVEN** (LATER PF 1.09, FRESH PF 0.84)
- B on 4h: **NOT PROVEN** (LATER PF 1.04, FRESH PF 0.97)
- C on 4h: **NOT PROVEN** (LATER PF 0.79, FRESH PF 0.87)
- D on 4h: **NOT PROVEN** (LATER PF 0.98, FRESH PF 1.01)

No strategy passed. Honest result: none of these 4 has a proven edge. Nothing should go into the app as a signal.
R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.
