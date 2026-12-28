# RAW agents backtest
Generated 2026-12-28T06:26:50.661Z. 136 of 150 coins loaded (top by volume today, so coins that died are missing: a small optimistic bias). 1h candles, 4h built from them, 365 days, from 2025-12-28 to 2026-12-28.
This runs the same agent code as the app (raw_mod.js). Entry at the OPEN of the candle after the signal. Stop 1.5 ATR, target 2.25 ATR, time exit after 24 candles, stop checked first, gap exits at the open. Round-trip cost 0.3% (the same as the app). Same-side repeat signals are blocked for 6 candles.
Rules are the frozen v1 rules. Nothing was tuned on these results. Seven streams are tested, so one passing by luck is possible: a pass is only a lead, never proof.

## Results by stream (1h + 4h together)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49336 | 41.2 | 0.75 | -0.167 | -8226.5 | 0.76 | 0.75 |
| Flow alone | 49842 | 40.7 | 0.72 | -0.188 | -9365 | 0.72 | 0.72 |
| Momentum alone | 155647 | 41.4 | 0.79 | -0.135 | -20960.3 | 0.8 | 0.78 |
| Liquidity alone | 73117 | 40.8 | 0.75 | -0.163 | -11941.6 | 0.73 | 0.77 |
| Rakshak (all 3 agree) | 16619 | 41.5 | 0.75 | -0.171 | -2834.6 | 0.73 | 0.76 |
| Arjun (Flow+Momentum, Liquidity not against) | 39223 | 41.4 | 0.75 | -0.167 | -6567 | 0.75 | 0.75 |
| Vikram (any 2 of 3) | 121739 | 41.1 | 0.76 | -0.161 | -19569.6 | 0.76 | 0.76 |

## By timeframe
Flow + Momentum agree · 1h: 43958 trades · win 41% · PF 0.74 · avg -0.179R · total -7871.3R · max drawdown 7934.7R
Flow + Momentum agree · 4h: 5378 trades · win 42.7% · PF 0.89 · avg -0.066R · total -355.2R · max drawdown 490.6R
Flow alone · 1h: 44605 trades · win 40.3% · PF 0.7 · avg -0.206R · total -9171.6R · max drawdown 9176.2R
Flow alone · 4h: 5237 trades · win 43.8% · PF 0.94 · avg -0.037R · total -193.4R · max drawdown 290.9R
Momentum alone · 1h: 123288 trades · win 41.2% · PF 0.76 · avg -0.156R · total -19176.9R · max drawdown 19455.1R
Momentum alone · 4h: 32359 trades · win 42.3% · PF 0.91 · avg -0.055R · total -1783.4R · max drawdown 3065.4R
Liquidity alone · 1h: 57782 trades · win 41% · PF 0.73 · avg -0.175R · total -10110.5R · max drawdown 10119.1R
Liquidity alone · 4h: 15335 trades · win 40.1% · PF 0.81 · avg -0.119R · total -1831.1R · max drawdown 1879.1R
Rakshak (all 3 agree) · 1h: 14949 trades · win 41.5% · PF 0.74 · avg -0.175R · total -2617.8R · max drawdown 2636.8R
Rakshak (all 3 agree) · 4h: 1670 trades · win 41.2% · PF 0.8 · avg -0.13R · total -216.9R · max drawdown 257.6R
Arjun (Flow+Momentum, Liquidity not against) · 1h: 35092 trades · win 41.3% · PF 0.74 · avg -0.178R · total -6238.9R · max drawdown 6278.5R
Arjun (Flow+Momentum, Liquidity not against) · 4h: 4131 trades · win 42.5% · PF 0.87 · avg -0.079R · total -328R · max drawdown 429.3R
Vikram (any 2 of 3) · 1h: 102790 trades · win 41% · PF 0.74 · avg -0.176R · total -18124.3R · max drawdown 18196.1R
Vikram (any 2 of 3) · 4h: 18949 trades · win 41.9% · PF 0.88 · avg -0.076R · total -1445.3R · max drawdown 1934.1R

## Long vs short
Flow + Momentum agree: long 17959 trades · win 39.1% · PF 0.7 · avg -0.211R · total -3795.7R · max drawdown 3876.3R | short 31377 trades · win 42.4% · PF 0.79 · avg -0.141R · total -4430.9R · max drawdown 4657.6R
Flow alone: long 20540 trades · win 38.3% · PF 0.66 · avg -0.24R · total -4929.4R · max drawdown 5013.6R | short 29302 trades · win 42.3% · PF 0.77 · avg -0.151R · total -4435.6R · max drawdown 4641.2R
Momentum alone: long 68709 trades · win 39.1% · PF 0.73 · avg -0.18R · total -12360.2R · max drawdown 12750.3R | short 86938 trades · win 43.3% · PF 0.84 · avg -0.099R · total -8600.1R · max drawdown 11068.1R
Liquidity alone: long 34994 trades · win 37.8% · PF 0.67 · avg -0.228R · total -7972.1R · max drawdown 8158.3R | short 38123 trades · win 43.6% · PF 0.83 · avg -0.104R · total -3969.5R · max drawdown 4730.8R
Rakshak (all 3 agree): long 5780 trades · win 39.2% · PF 0.69 · avg -0.217R · total -1252.6R · max drawdown 1294.2R | short 10839 trades · win 42.7% · PF 0.78 · avg -0.146R · total -1582R · max drawdown 1584.7R
Arjun (Flow+Momentum, Liquidity not against): long 13895 trades · win 39% · PF 0.69 · avg -0.22R · total -3059.7R · max drawdown 3109.3R | short 25328 trades · win 42.7% · PF 0.79 · avg -0.138R · total -3507.2R · max drawdown 3600.1R
Vikram (any 2 of 3): long 50305 trades · win 38.8% · PF 0.7 · avg -0.211R · total -10635.1R · max drawdown 10807.5R | short 71434 trades · win 42.8% · PF 0.81 · avg -0.125R · total -8934.4R · max drawdown 9952.7R

## Random-entry control (20 runs per stream, same stops, targets and number of trades per coin and timeframe)
Flow + Momentum agree: random PF median 0.75, 95th percentile 0.76; random avg R median -0.168, 95th percentile -0.159
Flow alone: random PF median 0.74, 95th percentile 0.75; random avg R median -0.168, 95th percentile -0.161
Momentum alone: random PF median 0.76, 95th percentile 0.77; random avg R median -0.158, 95th percentile -0.152
Liquidity alone: random PF median 0.76, 95th percentile 0.77; random avg R median -0.157, 95th percentile -0.149
Rakshak (all 3 agree): random PF median 0.74, 95th percentile 0.77; random avg R median -0.17, 95th percentile -0.148
Arjun (Flow+Momentum, Liquidity not against): random PF median 0.74, 95th percentile 0.76; random avg R median -0.172, 95th percentile -0.155
Vikram (any 2 of 3): random PF median 0.75, 95th percentile 0.76; random avg R median -0.163, 95th percentile -0.159

## Verdict per stream

### Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49336)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.16 / -0.172)
FAIL · average R above 0 in both coin groups (-0.162 / -0.172)
FAIL · 2nd half lower 99.67% bound above 0 (-0.237)
FAIL · coin group B lower 99.67% bound above 0 (-0.220)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.167 vs -0.159)

### Flow alone: NOT PROVEN
PASS · at least 300 trades (49842)
FAIL · profit factor at least 1.2 (0.72)
FAIL · average R above 0 in both time halves (-0.19 / -0.187)
FAIL · average R above 0 in both coin groups (-0.198 / -0.179)
FAIL · 2nd half lower 99.67% bound above 0 (-0.216)
FAIL · coin group B lower 99.67% bound above 0 (-0.207)
FAIL · beats random entries (PF, 95th percentile) (0.72 vs 0.75)
FAIL · beats random entries (avg R, 95th percentile) (-0.188 vs -0.161)

### Momentum alone: NOT PROVEN
PASS · at least 300 trades (155647)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.127 / -0.141)
FAIL · average R above 0 in both coin groups (-0.132 / -0.138)
FAIL · 2nd half lower 99.67% bound above 0 (-0.213)
FAIL · coin group B lower 99.67% bound above 0 (-0.183)
PASS · beats random entries (PF, 95th percentile) (0.79 vs 0.77)
PASS · beats random entries (avg R, 95th percentile) (-0.135 vs -0.152)

### Liquidity alone: NOT PROVEN
PASS · at least 300 trades (73117)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.177 / -0.151)
FAIL · average R above 0 in both coin groups (-0.169 / -0.158)
FAIL · 2nd half lower 99.67% bound above 0 (-0.184)
FAIL · coin group B lower 99.67% bound above 0 (-0.188)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.77)
FAIL · beats random entries (avg R, 95th percentile) (-0.163 vs -0.149)

### Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16619)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.184 / -0.161)
FAIL · average R above 0 in both coin groups (-0.16 / -0.181)
FAIL · 2nd half lower 99.67% bound above 0 (-0.250)
FAIL · coin group B lower 99.67% bound above 0 (-0.237)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.77)
FAIL · beats random entries (avg R, 95th percentile) (-0.171 vs -0.148)

### Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39223)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.168 / -0.167)
FAIL · average R above 0 in both coin groups (-0.156 / -0.179)
FAIL · 2nd half lower 99.67% bound above 0 (-0.237)
FAIL · coin group B lower 99.67% bound above 0 (-0.231)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.167 vs -0.155)

### Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (121739)
FAIL · profit factor at least 1.2 (0.76)
FAIL · average R above 0 in both time halves (-0.162 / -0.16)
FAIL · average R above 0 in both coin groups (-0.155 / -0.167)
FAIL · 2nd half lower 99.67% bound above 0 (-0.214)
FAIL · coin group B lower 99.67% bound above 0 (-0.204)
FAIL · beats random entries (PF, 95th percentile) (0.76 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.161 vs -0.159)

**NO stream passed. The agents do not show a real edge on this data. Do not trade them with real money.**
