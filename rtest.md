# Regime test: does dividing the market into 5 parts give each part a rule that makes money after costs?

Generated 2026-12-19T18:08:59.318Z. Data: 2 years. Costs: 0.16% per round trip. Each regime has ONE rule fixed in advance (nothing tuned). 10 tests (5 regimes x 2 timeframes), so each needs p < 0.005. A cell PASSES only if, on the LATER 40% of time, BOTH the first coins and FRESH coins show at least 200 trades, PF >= 1.2 after costs, average net R > 0.05 and p < 0.005.

- **SBULL** (Strong bull): Strong bull: long when close breaks the 20-bar high, SL 2 ATR, exit when close falls under the 10-bar low
- **WBULL** (Weak bull): Weak bull: long when RSI14 re-crosses 40 upward, SL 1.5 ATR, TP 3 ATR, max 48 bars
- **SIDE** (Sideways): Sideways: fade Bollinger(20,2) extremes with RSI14 beyond 30/70 (both sides), target = 20-bar mean, SL 2 ATR, max 24 bars
- **WBEAR** (Weak bear): Weak bear: short when RSI14 re-crosses 60 downward, SL 1.5 ATR, TP 3 ATR, max 48 bars
- **SBEAR** (Strong bear): Strong bear: short when close breaks the 20-bar low, SL 2 ATR, exit when close rises over the 10-bar high

## Timeframe 1h (coins loaded: 75 first group, 85 fresh)
Share of time in each regime: Strong bull 13%, Weak bull 13%, Sideways 39%, Weak bear 18%, Strong bear 16%
| Regime rule | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict | CONTROL (no regime gate) later PF / fresh PF |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Strong bull | 2713 | 1.13 | 2034 | 27% | 1.21 | 0.139 | 0.2785 | 1813 | 25% | 1.11 | 0.074 | 0.3510 | NOT PROVEN | 0.95 (n 7605) / 0.89 (n 6689) |
| Weak bull | 1181 | 0.73 | 775 | 34% | 0.84 | -0.111 | 0.8755 | 667 | 40% | 1.13 | 0.083 | 0.1810 | NOT PROVEN | 0.83 (n 15055) / 0.83 (n 13654) |
| Sideways | 3258 | 1.02 | 2716 | 44% | 0.93 | -0.041 | 0.8030 | 2498 | 44% | 0.91 | -0.049 | 0.8520 | NOT PROVEN | 0.88 (n 10066) / 0.91 (n 8823) |
| Weak bear | 1929 | 1.01 | 1488 | 33% | 0.83 | -0.125 | 0.9530 | 1306 | 34% | 0.84 | -0.109 | 0.9480 | NOT PROVEN | 0.92 (n 13309) / 0.89 (n 11767) |
| Strong bear | 3271 | 1.14 | 2165 | 26% | 0.67 | -0.211 | 0.9970 | 1889 | 27% | 0.73 | -0.167 | 0.9825 | NOT PROVEN | 0.81 (n 7935) / 0.82 (n 7085) |

## Timeframe 4h (coins loaded: 75 first group, 85 fresh)
Share of time in each regime: Strong bull 13%, Weak bull 10%, Sideways 38%, Weak bear 20%, Strong bear 18%
| Regime rule | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict | CONTROL (no regime gate) later PF / fresh PF |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Strong bull | 503 | 1.22 | 526 | 31% | 1.47 | 0.278 | 0.1065 | 439 | 27% | 1.12 | 0.079 | 0.3575 | NOT PROVEN | 1.07 (n 1829) / 1.00 (n 1500) |
| Weak bull | 202 | 0.47 | 219 | 34% | 0.89 | -0.077 | 0.6915 | 136 | 34% | 0.91 | -0.060 | 0.6505 | NOT PROVEN | 0.75 (n 3796) / 0.83 (n 3393) |
| Sideways | 838 | 0.95 | 612 | 45% | 0.96 | -0.021 | 0.5635 | 509 | 43% | 0.93 | -0.036 | 0.6810 | NOT PROVEN | 0.81 (n 2285) / 0.86 (n 1908) |
| Weak bear | 575 | 1.44 | 369 | 44% | 1.41 | 0.236 | 0.0405 | 340 | 38% | 1.10 | 0.064 | 0.3025 | NOT PROVEN | 1.02 (n 2963) / 0.85 (n 2634) |
| Strong bear | 717 | 0.76 | 523 | 28% | 0.93 | -0.040 | 0.6285 | 453 | 33% | 0.85 | -0.084 | 0.7870 | NOT PROVEN | 0.76 (n 2017) / 0.84 (n 1733) |

## Verdict summary
- Strong bull on 1h: **NOT PROVEN** (LATER PF 1.21, FRESH PF 1.11; same rule with no regime gate: 0.95 / 0.89)
- Weak bull on 1h: **NOT PROVEN** (LATER PF 0.84, FRESH PF 1.13; same rule with no regime gate: 0.83 / 0.83)
- Sideways on 1h: **NOT PROVEN** (LATER PF 0.93, FRESH PF 0.91; same rule with no regime gate: 0.88 / 0.91)
- Weak bear on 1h: **NOT PROVEN** (LATER PF 0.83, FRESH PF 0.84; same rule with no regime gate: 0.92 / 0.89)
- Strong bear on 1h: **NOT PROVEN** (LATER PF 0.67, FRESH PF 0.73; same rule with no regime gate: 0.81 / 0.82)
- Strong bull on 4h: **NOT PROVEN** (LATER PF 1.47, FRESH PF 1.12; same rule with no regime gate: 1.07 / 1.00)
- Weak bull on 4h: **NOT PROVEN** (LATER PF 0.89, FRESH PF 0.91; same rule with no regime gate: 0.75 / 0.83)
- Sideways on 4h: **NOT PROVEN** (LATER PF 0.96, FRESH PF 0.93; same rule with no regime gate: 0.81 / 0.86)
- Weak bear on 4h: **NOT PROVEN** (LATER PF 1.41, FRESH PF 1.10; same rule with no regime gate: 1.02 / 0.85)
- Strong bear on 4h: **NOT PROVEN** (LATER PF 0.93, FRESH PF 0.85; same rule with no regime gate: 0.76 / 0.84)

No regime rule passed. Honest result: dividing the market into 5 parts did not give any part a proven edge. Nothing should go into the app as a signal.
R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs. CONTROL = the same rule with no regime filter: if the gated PF is not clearly better than the control PF, the division adds nothing.
