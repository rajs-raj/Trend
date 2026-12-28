# RAW agents backtest, part 3: does a market-regime filter help?
Generated 2026-12-28T07:27:28.115Z. 138 of 150 coins loaded. 1h candles, 4h built from them, 365 days, 2025-12-28 to 2026-12-28.
Same agents, same signals, same entry (open of the next candle), stop 1.5 ATR, target 2.25 ATR, cost 0.3% round trip. The regime is read at the close of the signal candle (no look-ahead). Exactly two filters were declared before running.
The fair comparison is against RANDOM entries that obey the same filter (same side rule, same number of trades). A filter alone can look good just because it follows the trend.
7 streams x 2 filters = 14 combinations. One passing by luck is possible: a pass is a lead, never proof.

## How often is the market in each regime?
1h: breadth at least 70% for 22.8% of the time, at most 30% for 39.2%. BTC in an up stack 39.5%, down stack 44.6%.
4h: breadth at least 70% for 16.2% of the time, at most 30% for 47.5%. BTC in an up stack 34.4%, down stack 50.6%.

## F1 breadth: long only if at least 70% of coins are above their EMA50, short only if at most 30%
| Stream | Trades without filter | PF without filter | Trades with filter | Win % | PF with filter | Avg R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49165 | 0.75 | 29265 | 42 | 0.79 | -0.139 | 0.78 | 0.8 |
| Flow alone | 49845 | 0.72 | 11894 | 41.7 | 0.77 | -0.153 | 0.75 | 0.78 |
| Momentum alone | 157076 | 0.79 | 91944 | 42.6 | 0.84 | -0.103 | 0.82 | 0.85 |
| Liquidity alone | 73661 | 0.75 | 16964 | 42 | 0.8 | -0.127 | 0.76 | 0.84 |
| Rakshak (all 3 agree) | 16610 | 0.75 | 9238 | 42.5 | 0.8 | -0.132 | 0.75 | 0.84 |
| Arjun (Flow+Momentum, Liquidity not against) | 39104 | 0.75 | 22945 | 42.4 | 0.8 | -0.133 | 0.78 | 0.82 |
| Vikram (any 2 of 3) | 122391 | 0.76 | 60164 | 42.3 | 0.81 | -0.123 | 0.79 | 0.83 |

**Random-entry control (same filter)**
Flow + Momentum agree: random entries with the same filter: PF median 0.82, 95th percentile 0.83; avg R median -0.117, 95th percentile -0.106
Flow alone: random entries with the same filter: PF median 0.8, 95th percentile 0.82; avg R median -0.126, 95th percentile -0.117
Momentum alone: random entries with the same filter: PF median 0.84, 95th percentile 0.85; avg R median -0.103, 95th percentile -0.092
Liquidity alone: random entries with the same filter: PF median 0.83, 95th percentile 0.85; avg R median -0.104, 95th percentile -0.096
Rakshak (all 3 agree): random entries with the same filter: PF median 0.81, 95th percentile 0.85; avg R median -0.122, 95th percentile -0.095
Arjun (Flow+Momentum, Liquidity not against): random entries with the same filter: PF median 0.82, 95th percentile 0.84; avg R median -0.118, 95th percentile -0.1
Vikram (any 2 of 3): random entries with the same filter: PF median 0.82, 95th percentile 0.84; avg R median -0.111, 95th percentile -0.101

**Verdicts for this filter**

### F1 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (29265)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.144 / -0.135)
FAIL · average R above 0 in both coin groups (-0.14 / -0.139)
FAIL · 2nd half lower 99.67% bound above 0 (-0.246)
FAIL · coin group B lower 99.67% bound above 0 (-0.223)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.79 vs 0.83)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.139 vs -0.106)

### F1 · Flow alone: NOT PROVEN
PASS · at least 300 trades (11894)
FAIL · profit factor at least 1.2 (0.77)
FAIL · average R above 0 in both time halves (-0.163 / -0.145)
FAIL · average R above 0 in both coin groups (-0.148 / -0.159)
FAIL · 2nd half lower 99.67% bound above 0 (-0.243)
FAIL · coin group B lower 99.67% bound above 0 (-0.236)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.77 vs 0.82)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.153 vs -0.117)

### F1 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (91944)
FAIL · profit factor at least 1.2 (0.84)
FAIL · average R above 0 in both time halves (-0.113 / -0.093)
FAIL · average R above 0 in both coin groups (-0.108 / -0.099)
FAIL · 2nd half lower 99.67% bound above 0 (-0.200)
FAIL · coin group B lower 99.67% bound above 0 (-0.179)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.84 vs 0.85)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.103 vs -0.092)

### F1 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (16964)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.152 / -0.102)
FAIL · average R above 0 in both coin groups (-0.125 / -0.13)
FAIL · 2nd half lower 99.67% bound above 0 (-0.201)
FAIL · coin group B lower 99.67% bound above 0 (-0.197)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.8 vs 0.85)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.127 vs -0.096)

### F1 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (9238)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.167 / -0.104)
FAIL · average R above 0 in both coin groups (-0.138 / -0.126)
FAIL · 2nd half lower 99.67% bound above 0 (-0.231)
FAIL · coin group B lower 99.67% bound above 0 (-0.233)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.8 vs 0.85)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.132 vs -0.095)

### F1 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (22945)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.149 / -0.12)
FAIL · average R above 0 in both coin groups (-0.135 / -0.13)
FAIL · 2nd half lower 99.67% bound above 0 (-0.233)
FAIL · coin group B lower 99.67% bound above 0 (-0.210)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.8 vs 0.84)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.133 vs -0.1)

### F1 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (60164)
FAIL · profit factor at least 1.2 (0.81)
FAIL · average R above 0 in both time halves (-0.137 / -0.109)
FAIL · average R above 0 in both coin groups (-0.131 / -0.114)
FAIL · 2nd half lower 99.67% bound above 0 (-0.225)
FAIL · coin group B lower 99.67% bound above 0 (-0.192)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.81 vs 0.84)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.123 vs -0.101)


## F2 BTC trend: long only if BTC is above a rising stack (close > EMA50, EMA20 > EMA50), short only in the mirror
| Stream | Trades without filter | PF without filter | Trades with filter | Win % | PF with filter | Avg R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49165 | 0.75 | 29674 | 42.1 | 0.79 | -0.142 | 0.81 | 0.77 |
| Flow alone | 49845 | 0.72 | 19424 | 42.5 | 0.78 | -0.141 | 0.83 | 0.75 |
| Momentum alone | 157076 | 0.79 | 97680 | 42.7 | 0.84 | -0.104 | 0.86 | 0.81 |
| Liquidity alone | 73661 | 0.75 | 26299 | 42.7 | 0.81 | -0.12 | 0.84 | 0.78 |
| Rakshak (all 3 agree) | 16610 | 0.75 | 9103 | 43.1 | 0.81 | -0.128 | 0.81 | 0.8 |
| Arjun (Flow+Momentum, Liquidity not against) | 39104 | 0.75 | 23092 | 42.3 | 0.79 | -0.142 | 0.79 | 0.78 |
| Vikram (any 2 of 3) | 122391 | 0.76 | 64533 | 42.3 | 0.8 | -0.129 | 0.82 | 0.79 |

**Random-entry control (same filter)**
Flow + Momentum agree: random entries with the same filter: PF median 0.8, 95th percentile 0.82; avg R median -0.125, 95th percentile -0.112
Flow alone: random entries with the same filter: PF median 0.79, 95th percentile 0.81; avg R median -0.133, 95th percentile -0.12
Momentum alone: random entries with the same filter: PF median 0.83, 95th percentile 0.84; avg R median -0.105, 95th percentile -0.099
Liquidity alone: random entries with the same filter: PF median 0.83, 95th percentile 0.84; avg R median -0.108, 95th percentile -0.098
Rakshak (all 3 agree): random entries with the same filter: PF median 0.79, 95th percentile 0.82; avg R median -0.136, 95th percentile -0.116
Arjun (Flow+Momentum, Liquidity not against): random entries with the same filter: PF median 0.8, 95th percentile 0.83; avg R median -0.127, 95th percentile -0.109
Vikram (any 2 of 3): random entries with the same filter: PF median 0.81, 95th percentile 0.82; avg R median -0.118, 95th percentile -0.111

**Verdicts for this filter**

### F2 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (29674)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.124 / -0.154)
FAIL · average R above 0 in both coin groups (-0.139 / -0.144)
FAIL · 2nd half lower 99.67% bound above 0 (-0.266)
FAIL · coin group B lower 99.67% bound above 0 (-0.229)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.79 vs 0.82)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.142 vs -0.112)

### F2 · Flow alone: NOT PROVEN
PASS · at least 300 trades (19424)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.106 / -0.164)
FAIL · average R above 0 in both coin groups (-0.149 / -0.133)
FAIL · 2nd half lower 99.67% bound above 0 (-0.251)
FAIL · coin group B lower 99.67% bound above 0 (-0.206)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.78 vs 0.81)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.141 vs -0.12)

### F2 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (97680)
FAIL · profit factor at least 1.2 (0.84)
FAIL · average R above 0 in both time halves (-0.086 / -0.12)
FAIL · average R above 0 in both coin groups (-0.112 / -0.096)
FAIL · 2nd half lower 99.67% bound above 0 (-0.221)
FAIL · coin group B lower 99.67% bound above 0 (-0.166)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.84 vs 0.84)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.104 vs -0.099)

### F2 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (26299)
FAIL · profit factor at least 1.2 (0.81)
FAIL · average R above 0 in both time halves (-0.098 / -0.14)
FAIL · average R above 0 in both coin groups (-0.125 / -0.116)
FAIL · 2nd half lower 99.67% bound above 0 (-0.224)
FAIL · coin group B lower 99.67% bound above 0 (-0.184)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.81 vs 0.84)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.12 vs -0.098)

### F2 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (9103)
FAIL · profit factor at least 1.2 (0.81)
FAIL · average R above 0 in both time halves (-0.124 / -0.131)
FAIL · average R above 0 in both coin groups (-0.129 / -0.127)
FAIL · 2nd half lower 99.67% bound above 0 (-0.248)
FAIL · coin group B lower 99.67% bound above 0 (-0.216)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.81 vs 0.82)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.128 vs -0.116)

### F2 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (23092)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.138 / -0.145)
FAIL · average R above 0 in both coin groups (-0.141 / -0.143)
FAIL · 2nd half lower 99.67% bound above 0 (-0.253)
FAIL · coin group B lower 99.67% bound above 0 (-0.221)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.79 vs 0.83)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.142 vs -0.109)

### F2 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (64533)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.117 / -0.138)
FAIL · average R above 0 in both coin groups (-0.138 / -0.12)
FAIL · 2nd half lower 99.67% bound above 0 (-0.233)
FAIL · coin group B lower 99.67% bound above 0 (-0.188)
FAIL · beats random entries with the same filter (PF, 95th percentile) (0.8 vs 0.82)
FAIL · beats random entries with the same filter (avg R, 95th percentile) (-0.129 vs -0.111)


**NO stream passed with either filter. A market-regime filter did not create an edge on this data. Do not trade these with real money.**
