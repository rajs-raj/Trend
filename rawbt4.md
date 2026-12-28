# RAW agents backtest, part 4: what if costs were lower?
Generated 2026-12-28T08:00:41.982Z. 139 of 150 coins loaded. 1h candles, 4h built from them, 365 days, 2025-12-28 to 2026-12-28.
Same agents, same signals, same trades (entry at the next open, stop 1.5 ATR, target 2.25 ATR, time exit after 24 candles). ONLY the trading cost changes. Three cost levels, declared before running. Lower cost levels need maker (limit) orders that are actually filled, which real trading often does not give you, so C2 and C3 are optimistic.
7 streams x 3 cost levels. One passing by luck is possible: a pass is a lead, never proof.


## C1 the app cost: 0.30% round trip (taker fees both sides plus slippage)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49559 | 41.2 | 0.75 | -0.168 | -8309.3 | 0.76 | 0.74 |
| Flow alone | 50115 | 40.8 | 0.73 | -0.185 | -9288.3 | 0.72 | 0.73 |
| Momentum alone | 157862 | 41.5 | 0.79 | -0.134 | -21116.9 | 0.8 | 0.78 |
| Liquidity alone | 74037 | 40.8 | 0.75 | -0.162 | -12026.4 | 0.73 | 0.77 |
| Rakshak (all 3 agree) | 16715 | 41.5 | 0.75 | -0.171 | -2850.6 | 0.73 | 0.76 |
| Arjun (Flow+Momentum, Liquidity not against) | 39402 | 41.4 | 0.75 | -0.168 | -6606.3 | 0.75 | 0.75 |
| Vikram (any 2 of 3) | 123113 | 41.2 | 0.76 | -0.16 | -19669.6 | 0.76 | 0.76 |

**Random-entry control at this cost**
Flow + Momentum agree: random PF median 0.75, 95th percentile 0.76; random avg R median -0.166, 95th percentile -0.157
Flow alone: random PF median 0.75, 95th percentile 0.76; random avg R median -0.168, 95th percentile -0.155
Momentum alone: random PF median 0.76, 95th percentile 0.77; random avg R median -0.158, 95th percentile -0.153
Liquidity alone: random PF median 0.76, 95th percentile 0.77; random avg R median -0.16, 95th percentile -0.152
Rakshak (all 3 agree): random PF median 0.74, 95th percentile 0.76; random avg R median -0.172, 95th percentile -0.156
Arjun (Flow+Momentum, Liquidity not against): random PF median 0.74, 95th percentile 0.76; random avg R median -0.172, 95th percentile -0.16
Vikram (any 2 of 3): random PF median 0.75, 95th percentile 0.76; random avg R median -0.163, 95th percentile -0.159

**Verdicts at this cost**

### C1 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49559)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.158 / -0.174)
FAIL · average R above 0 in both coin groups (-0.144 / -0.191)
FAIL · 2nd half lower 99.67% bound above 0 (-0.241)
FAIL · coin group B lower 99.67% bound above 0 (-0.248)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.168 vs -0.157)

### C1 · Flow alone: NOT PROVEN
PASS · at least 300 trades (50115)
FAIL · profit factor at least 1.2 (0.73)
FAIL · average R above 0 in both time halves (-0.186 / -0.185)
FAIL · average R above 0 in both coin groups (-0.181 / -0.19)
FAIL · 2nd half lower 99.67% bound above 0 (-0.215)
FAIL · coin group B lower 99.67% bound above 0 (-0.219)
FAIL · beats random entries (PF, 95th percentile) (0.73 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.185 vs -0.155)

### C1 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157862)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.126 / -0.141)
FAIL · average R above 0 in both coin groups (-0.13 / -0.137)
FAIL · 2nd half lower 99.67% bound above 0 (-0.207)
FAIL · coin group B lower 99.67% bound above 0 (-0.183)
PASS · beats random entries (PF, 95th percentile) (0.79 vs 0.77)
PASS · beats random entries (avg R, 95th percentile) (-0.134 vs -0.153)

### C1 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (74037)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.176 / -0.15)
FAIL · average R above 0 in both coin groups (-0.161 / -0.164)
FAIL · 2nd half lower 99.67% bound above 0 (-0.187)
FAIL · coin group B lower 99.67% bound above 0 (-0.194)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.77)
FAIL · beats random entries (avg R, 95th percentile) (-0.162 vs -0.152)

### C1 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16715)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.183 / -0.162)
FAIL · average R above 0 in both coin groups (-0.143 / -0.197)
FAIL · 2nd half lower 99.67% bound above 0 (-0.252)
FAIL · coin group B lower 99.67% bound above 0 (-0.278)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.171 vs -0.156)

### C1 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39402)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.166 / -0.169)
FAIL · average R above 0 in both coin groups (-0.137 / -0.198)
FAIL · 2nd half lower 99.67% bound above 0 (-0.245)
FAIL · coin group B lower 99.67% bound above 0 (-0.253)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.168 vs -0.16)

### C1 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (123113)
FAIL · profit factor at least 1.2 (0.76)
FAIL · average R above 0 in both time halves (-0.16 / -0.16)
FAIL · average R above 0 in both coin groups (-0.149 / -0.171)
FAIL · 2nd half lower 99.67% bound above 0 (-0.209)
FAIL · coin group B lower 99.67% bound above 0 (-0.209)
FAIL · beats random entries (PF, 95th percentile) (0.76 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.16 vs -0.159)


## C2 low cost: 0.10% round trip (about maker fees plus small slippage)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49559 | 41.6 | 0.93 | -0.044 | -2183.8 | 0.94 | 0.92 |
| Flow alone | 50115 | 41.3 | 0.9 | -0.058 | -2904.5 | 0.9 | 0.91 |
| Momentum alone | 157862 | 42 | 0.95 | -0.03 | -4700.8 | 0.96 | 0.94 |
| Liquidity alone | 74037 | 41.4 | 0.9 | -0.056 | -4171 | 0.88 | 0.93 |
| Rakshak (all 3 agree) | 16715 | 41.9 | 0.93 | -0.043 | -712.7 | 0.9 | 0.95 |
| Arjun (Flow+Momentum, Liquidity not against) | 39402 | 41.7 | 0.93 | -0.042 | -1637.3 | 0.93 | 0.93 |
| Vikram (any 2 of 3) | 123113 | 41.7 | 0.93 | -0.044 | -5398 | 0.92 | 0.93 |

**Random-entry control at this cost**
Flow + Momentum agree: random PF median 0.91, 95th percentile 0.93; random avg R median -0.053, 95th percentile -0.044
Flow alone: random PF median 0.91, 95th percentile 0.93; random avg R median -0.055, 95th percentile -0.043
Momentum alone: random PF median 0.91, 95th percentile 0.92; random avg R median -0.052, 95th percentile -0.048
Liquidity alone: random PF median 0.91, 95th percentile 0.92; random avg R median -0.055, 95th percentile -0.047
Rakshak (all 3 agree): random PF median 0.9, 95th percentile 0.93; random avg R median -0.057, 95th percentile -0.043
Arjun (Flow+Momentum, Liquidity not against): random PF median 0.9, 95th percentile 0.92; random avg R median -0.058, 95th percentile -0.046
Vikram (any 2 of 3): random PF median 0.91, 95th percentile 0.92; random avg R median -0.053, 95th percentile -0.049

**Verdicts at this cost**

### C2 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49559)
FAIL · profit factor at least 1.2 (0.93)
FAIL · average R above 0 in both time halves (-0.038 / -0.048)
FAIL · average R above 0 in both coin groups (-0.022 / -0.066)
FAIL · 2nd half lower 99.67% bound above 0 (-0.115)
FAIL · coin group B lower 99.67% bound above 0 (-0.120)
FAIL · beats random entries (PF, 95th percentile) (0.93 vs 0.93)
FAIL · beats random entries (avg R, 95th percentile) (-0.044 vs -0.044)

### C2 · Flow alone: NOT PROVEN
PASS · at least 300 trades (50115)
FAIL · profit factor at least 1.2 (0.9)
FAIL · average R above 0 in both time halves (-0.062 / -0.055)
FAIL · average R above 0 in both coin groups (-0.054 / -0.062)
FAIL · 2nd half lower 99.67% bound above 0 (-0.083)
FAIL · coin group B lower 99.67% bound above 0 (-0.089)
FAIL · beats random entries (PF, 95th percentile) (0.9 vs 0.93)
FAIL · beats random entries (avg R, 95th percentile) (-0.058 vs -0.043)

### C2 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157862)
FAIL · profit factor at least 1.2 (0.95)
FAIL · average R above 0 in both time halves (-0.024 / -0.035)
FAIL · average R above 0 in both coin groups (-0.026 / -0.034)
FAIL · 2nd half lower 99.67% bound above 0 (-0.095)
FAIL · coin group B lower 99.67% bound above 0 (-0.079)
PASS · beats random entries (PF, 95th percentile) (0.95 vs 0.92)
PASS · beats random entries (avg R, 95th percentile) (-0.03 vs -0.048)

### C2 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (74037)
FAIL · profit factor at least 1.2 (0.9)
FAIL · average R above 0 in both time halves (-0.072 / -0.042)
FAIL · average R above 0 in both coin groups (-0.054 / -0.059)
FAIL · 2nd half lower 99.67% bound above 0 (-0.076)
FAIL · coin group B lower 99.67% bound above 0 (-0.087)
FAIL · beats random entries (PF, 95th percentile) (0.9 vs 0.92)
FAIL · beats random entries (avg R, 95th percentile) (-0.056 vs -0.047)

### C2 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16715)
FAIL · profit factor at least 1.2 (0.93)
FAIL · average R above 0 in both time halves (-0.06 / -0.031)
FAIL · average R above 0 in both coin groups (-0.017 / -0.067)
FAIL · 2nd half lower 99.67% bound above 0 (-0.115)
FAIL · coin group B lower 99.67% bound above 0 (-0.148)
FAIL · beats random entries (PF, 95th percentile) (0.93 vs 0.93)
FAIL · beats random entries (avg R, 95th percentile) (-0.043 vs -0.043)

### C2 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39402)
FAIL · profit factor at least 1.2 (0.93)
FAIL · average R above 0 in both time halves (-0.043 / -0.041)
FAIL · average R above 0 in both coin groups (-0.013 / -0.07)
FAIL · 2nd half lower 99.67% bound above 0 (-0.106)
FAIL · coin group B lower 99.67% bound above 0 (-0.129)
PASS · beats random entries (PF, 95th percentile) (0.93 vs 0.92)
PASS · beats random entries (avg R, 95th percentile) (-0.042 vs -0.046)

### C2 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (123113)
FAIL · profit factor at least 1.2 (0.93)
FAIL · average R above 0 in both time halves (-0.047 / -0.041)
FAIL · average R above 0 in both coin groups (-0.033 / -0.055)
FAIL · 2nd half lower 99.67% bound above 0 (-0.090)
FAIL · coin group B lower 99.67% bound above 0 (-0.093)
PASS · beats random entries (PF, 95th percentile) (0.93 vs 0.92)
PASS · beats random entries (avg R, 95th percentile) (-0.044 vs -0.049)


## C3 very low cost: 0.05% round trip (best case: maker orders or VIP tier, almost no slippage)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49559 | 41.7 | 0.98 | -0.013 | -652.4 | 0.99 | 0.97 |
| Flow alone | 50115 | 41.5 | 0.95 | -0.026 | -1308.5 | 0.95 | 0.96 |
| Momentum alone | 157862 | 42.1 | 0.99 | -0.004 | -596.8 | 1 | 0.99 |
| Liquidity alone | 74037 | 41.5 | 0.95 | -0.03 | -2207.1 | 0.92 | 0.97 |
| Rakshak (all 3 agree) | 16715 | 42 | 0.98 | -0.011 | -178.2 | 0.95 | 1 |
| Arjun (Flow+Momentum, Liquidity not against) | 39402 | 41.8 | 0.98 | -0.01 | -395 | 0.98 | 0.99 |
| Vikram (any 2 of 3) | 123113 | 41.8 | 0.97 | -0.015 | -1830.2 | 0.97 | 0.98 |

**Random-entry control at this cost**
Flow + Momentum agree: random PF median 0.96, 95th percentile 0.97; random avg R median -0.024, 95th percentile -0.016
Flow alone: random PF median 0.95, 95th percentile 0.97; random avg R median -0.027, 95th percentile -0.015
Momentum alone: random PF median 0.96, 95th percentile 0.96; random avg R median -0.026, 95th percentile -0.021
Liquidity alone: random PF median 0.95, 95th percentile 0.96; random avg R median -0.029, 95th percentile -0.021
Rakshak (all 3 agree): random PF median 0.95, 95th percentile 0.97; random avg R median -0.029, 95th percentile -0.014
Arjun (Flow+Momentum, Liquidity not against): random PF median 0.95, 95th percentile 0.97; random avg R median -0.029, 95th percentile -0.017
Vikram (any 2 of 3): random PF median 0.96, 95th percentile 0.96; random avg R median -0.026, 95th percentile -0.022

**Verdicts at this cost**

### C3 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49559)
FAIL · profit factor at least 1.2 (0.98)
FAIL · average R above 0 in both time halves (-0.008 / -0.017)
FAIL · average R above 0 in both coin groups (0.009 / -0.035)
FAIL · 2nd half lower 99.67% bound above 0 (-0.081)
FAIL · coin group B lower 99.67% bound above 0 (-0.092)
PASS · beats random entries (PF, 95th percentile) (0.98 vs 0.97)
PASS · beats random entries (avg R, 95th percentile) (-0.013 vs -0.016)

### C3 · Flow alone: NOT PROVEN
PASS · at least 300 trades (50115)
FAIL · profit factor at least 1.2 (0.95)
FAIL · average R above 0 in both time halves (-0.031 / -0.023)
FAIL · average R above 0 in both coin groups (-0.022 / -0.03)
FAIL · 2nd half lower 99.67% bound above 0 (-0.050)
FAIL · coin group B lower 99.67% bound above 0 (-0.058)
FAIL · beats random entries (PF, 95th percentile) (0.95 vs 0.97)
FAIL · beats random entries (avg R, 95th percentile) (-0.026 vs -0.015)

### C3 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157862)
FAIL · profit factor at least 1.2 (0.99)
FAIL · average R above 0 in both time halves (0.001 / -0.008)
FAIL · average R above 0 in both coin groups (0 / -0.008)
FAIL · 2nd half lower 99.67% bound above 0 (-0.072)
FAIL · coin group B lower 99.67% bound above 0 (-0.058)
PASS · beats random entries (PF, 95th percentile) (0.99 vs 0.96)
PASS · beats random entries (avg R, 95th percentile) (-0.004 vs -0.021)

### C3 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (74037)
FAIL · profit factor at least 1.2 (0.95)
FAIL · average R above 0 in both time halves (-0.046 / -0.015)
FAIL · average R above 0 in both coin groups (-0.027 / -0.032)
FAIL · 2nd half lower 99.67% bound above 0 (-0.051)
FAIL · coin group B lower 99.67% bound above 0 (-0.062)
FAIL · beats random entries (PF, 95th percentile) (0.95 vs 0.96)
FAIL · beats random entries (avg R, 95th percentile) (-0.03 vs -0.021)

### C3 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16715)
FAIL · profit factor at least 1.2 (0.98)
FAIL · average R above 0 in both time halves (-0.029 / 0.002)
FAIL · average R above 0 in both coin groups (0.015 / -0.035)
FAIL · 2nd half lower 99.67% bound above 0 (-0.083)
FAIL · coin group B lower 99.67% bound above 0 (-0.115)
PASS · beats random entries (PF, 95th percentile) (0.98 vs 0.97)
PASS · beats random entries (avg R, 95th percentile) (-0.011 vs -0.014)

### C3 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39402)
FAIL · profit factor at least 1.2 (0.98)
FAIL · average R above 0 in both time halves (-0.012 / -0.008)
FAIL · average R above 0 in both coin groups (0.018 / -0.038)
FAIL · 2nd half lower 99.67% bound above 0 (-0.073)
FAIL · coin group B lower 99.67% bound above 0 (-0.095)
PASS · beats random entries (PF, 95th percentile) (0.98 vs 0.97)
PASS · beats random entries (avg R, 95th percentile) (-0.01 vs -0.017)

### C3 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (123113)
FAIL · profit factor at least 1.2 (0.97)
FAIL · average R above 0 in both time halves (-0.019 / -0.012)
FAIL · average R above 0 in both coin groups (-0.004 / -0.026)
FAIL · 2nd half lower 99.67% bound above 0 (-0.060)
FAIL · coin group B lower 99.67% bound above 0 (-0.060)
PASS · beats random entries (PF, 95th percentile) (0.97 vs 0.96)
PASS · beats random entries (avg R, 95th percentile) (-0.015 vs -0.022)


**NO stream passed at any cost level, even the very low one. Lower costs alone do not create an edge here. Do not trade these with real money.**
