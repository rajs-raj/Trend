# Inverse test: if each strategy is traded the OPPOSITE way (old stop = new target), does it make money after costs?

Generated 2026-12-19T18:23:14.268Z. Data: 2 years. Costs: 0.16% per round trip (paid on BOTH the normal and the inverted version). Same 4 strategies as stest, one fixed setting each. Inverted: opposite direction, old SL level = new target, old target level = new SL (no target before: 3 x old risk), 48-bar time stop. 8 tests, so each needs p < 0.00625.

- **A**: Donchian breakout: close beyond 55-bar high/low, SL 2 ATR, exit on 20-bar opposite channel (trend following)
- **B**: Trend pullback: EMA50 vs EMA200 trend, RSI14 re-crosses 40 (long) or 60 (short), SL 1.5 ATR, TP 3 ATR, max 48 bars
- **C**: Mean reversion: close outside Bollinger(20,2) and RSI14 beyond 30/70, target = 20-bar mean, SL 2 ATR, max 24 bars
- **D**: Supertrend flip (ATR10 x2.5) only with the EMA200 trend, SL at the band, NO fixed target, exit on opposite flip

## Timeframe 1h (coins loaded: 75 first group, 85 fresh)
| Strategy | NORMAL later PF / fresh PF | INVERSE LATER n | win | PF | avg R | p | FRESH n | win | PF | avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 0.94 / 0.85 | 7162 | 68% | 0.84 | -0.039 | 0.9735 | 6140 | 68% | 0.82 | -0.044 | 0.9905 | NOT PROVEN |
| B | 0.90 / 0.96 | 7477 | 64% | 0.81 | -0.067 | 0.9995 | 6627 | 63% | 0.79 | -0.077 | 1.0000 | NOT PROVEN |
| C | 0.88 / 0.91 | 9542 | 55% | 0.86 | -0.055 | 0.9860 | 8175 | 55% | 0.85 | -0.057 | 0.9925 | NOT PROVEN |
| D | 0.89 / 0.89 | 2604 | 62% | 0.80 | -0.045 | 0.9770 | 2167 | 60% | 0.73 | -0.067 | 0.9955 | NOT PROVEN |

## Timeframe 4h (coins loaded: 75 first group, 85 fresh)
| Strategy | NORMAL later PF / fresh PF | INVERSE LATER n | win | PF | avg R | p | FRESH n | win | PF | avg R | p | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 1.06 / 0.95 | 339 | 72% | 0.92 | -0.018 | 0.6055 | 163 | 72% | 0.96 | -0.009 | 0.5520 | NOT PROVEN |
| B | 1.04 / 0.98 | 1426 | 63% | 0.81 | -0.070 | 0.9570 | 1188 | 63% | 0.85 | -0.054 | 0.9110 | NOT PROVEN |
| C | 0.82 / 0.86 | 1634 | 57% | 1.00 | -0.002 | 0.5220 | 1344 | 56% | 1.01 | 0.004 | 0.4605 | NOT PROVEN |
| D | 1.00 / 1.07 | 62 | 63% | 0.79 | -0.047 | 0.7340 | 22 | 68% | 0.98 | -0.004 | 0.4925 | NOT PROVEN |

## Verdict summary
- A inverted on 1h: **NOT PROVEN** (LATER PF 0.84, FRESH PF 0.82; normal version 0.94 / 0.85)
- B inverted on 1h: **NOT PROVEN** (LATER PF 0.81, FRESH PF 0.79; normal version 0.90 / 0.96)
- C inverted on 1h: **NOT PROVEN** (LATER PF 0.86, FRESH PF 0.85; normal version 0.88 / 0.91)
- D inverted on 1h: **NOT PROVEN** (LATER PF 0.80, FRESH PF 0.73; normal version 0.89 / 0.89)
- A inverted on 4h: **NOT PROVEN** (LATER PF 0.92, FRESH PF 0.96; normal version 1.06 / 0.95)
- B inverted on 4h: **NOT PROVEN** (LATER PF 0.81, FRESH PF 0.85; normal version 1.04 / 0.98)
- C inverted on 4h: **NOT PROVEN** (LATER PF 1.00, FRESH PF 1.01; normal version 0.82 / 0.86)
- D inverted on 4h: **NOT PROVEN** (LATER PF 0.79, FRESH PF 0.98; normal version 1.00 / 1.07)

No inverted strategy passed. Honest result: trading the opposite way does not turn a losing strategy into a winner, mostly because costs are paid both ways.
R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.
