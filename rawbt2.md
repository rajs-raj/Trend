# RAW agents backtest, part 2: stop and target variants
Generated 2026-12-28T07:17:57.110Z. 138 of 150 coins loaded (top by volume today: small optimistic bias). 1h candles, 4h built from them, 365 days, 2025-12-28 to 2026-12-28.
Same agents, same signals, same entry (open of the next candle), same cost (0.3% round trip), time exit after 24 candles. ONLY the stop and target distance change. Exactly three variants were declared before running, so nothing is picked from a long list.
Still, 7 streams x 3 variants = 21 combinations. One passing by luck is possible: a pass is a lead, never proof.

## A. How often is a stop hit? (random entries, no target, 24 candles, information only)
| Stop distance | Trades | Stop hit % | Ended by time % | Avg R | Stop as % of price (median) |
|---|---|---|---|---|---|
| 0.33 ATR | 110400 | 91.3 | 8.7 | -1.032 | 0.60% |
| 1 ATR | 110400 | 74.0 | 26.0 | -0.351 | 1.81% |
| 1.5 ATR | 110400 | 62.1 | 37.9 | -0.235 | 2.72% |
| 2 ATR | 110400 | 51.6 | 48.4 | -0.181 | 3.62% |
| 3 ATR | 110400 | 34.7 | 65.3 | -0.119 | 5.44% |
| 4 ATR | 110400 | 23.4 | 76.6 | -0.090 | 7.25% |
A far stop is hit less often, but each loss is bigger. Costs of 0.3% weigh most on small stops (the 0.33 ATR row is shown only so you can see that).

## B1. V1 current: stop 1.5 ATR, target 2.25 ATR (1.5 : 1)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49165 | 41.2 | 0.75 | -0.167 | -8226.8 | 0.76 | 0.75 |
| Flow alone | 49845 | 40.7 | 0.72 | -0.186 | -9283.3 | 0.72 | 0.73 |
| Momentum alone | 157076 | 41.5 | 0.79 | -0.134 | -21002 | 0.8 | 0.78 |
| Liquidity alone | 73661 | 40.9 | 0.75 | -0.163 | -11980.7 | 0.73 | 0.77 |
| Rakshak (all 3 agree) | 16610 | 41.6 | 0.75 | -0.168 | -2788 | 0.73 | 0.77 |
| Arjun (Flow+Momentum, Liquidity not against) | 39104 | 41.4 | 0.75 | -0.167 | -6515 | 0.75 | 0.75 |
| Vikram (any 2 of 3) | 122391 | 41.2 | 0.76 | -0.16 | -19564.6 | 0.76 | 0.76 |

**Verdicts for this variant**

### V1 current · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49165)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.159 / -0.173)
FAIL · average R above 0 in both coin groups (-0.173 / -0.161)
FAIL · 2nd half lower 99.67% bound above 0 (-0.244)
FAIL · coin group B lower 99.67% bound above 0 (-0.214)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.167 vs -0.159)

### V1 current · Flow alone: NOT PROVEN
PASS · at least 300 trades (49845)
FAIL · profit factor at least 1.2 (0.72)
FAIL · average R above 0 in both time halves (-0.188 / -0.185)
FAIL · average R above 0 in both coin groups (-0.173 / -0.199)
FAIL · 2nd half lower 99.67% bound above 0 (-0.216)
FAIL · coin group B lower 99.67% bound above 0 (-0.227)
FAIL · beats random entries (PF, 95th percentile) (0.72 vs 0.75)
FAIL · beats random entries (avg R, 95th percentile) (-0.186 vs -0.162)

### V1 current · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157076)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.127 / -0.14)
FAIL · average R above 0 in both coin groups (-0.145 / -0.123)
FAIL · 2nd half lower 99.67% bound above 0 (-0.203)
FAIL · coin group B lower 99.67% bound above 0 (-0.177)
PASS · beats random entries (PF, 95th percentile) (0.79 vs 0.77)
PASS · beats random entries (avg R, 95th percentile) (-0.134 vs -0.151)

### V1 current · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (73661)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.176 / -0.151)
FAIL · average R above 0 in both coin groups (-0.159 / -0.166)
FAIL · 2nd half lower 99.67% bound above 0 (-0.186)
FAIL · coin group B lower 99.67% bound above 0 (-0.199)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.77)
FAIL · beats random entries (avg R, 95th percentile) (-0.163 vs -0.152)

### V1 current · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16610)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.184 / -0.157)
FAIL · average R above 0 in both coin groups (-0.187 / -0.149)
FAIL · 2nd half lower 99.67% bound above 0 (-0.250)
FAIL · coin group B lower 99.67% bound above 0 (-0.211)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.77)
FAIL · beats random entries (avg R, 95th percentile) (-0.168 vs -0.154)

### V1 current · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39104)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.167 / -0.167)
FAIL · average R above 0 in both coin groups (-0.176 / -0.157)
FAIL · 2nd half lower 99.67% bound above 0 (-0.236)
FAIL · coin group B lower 99.67% bound above 0 (-0.214)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.167 vs -0.158)

### V1 current · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (122391)
FAIL · profit factor at least 1.2 (0.76)
FAIL · average R above 0 in both time halves (-0.161 / -0.159)
FAIL · average R above 0 in both coin groups (-0.169 / -0.15)
FAIL · 2nd half lower 99.67% bound above 0 (-0.209)
FAIL · coin group B lower 99.67% bound above 0 (-0.189)
FAIL · beats random entries (PF, 95th percentile) (0.76 vs 0.76)
FAIL · beats random entries (avg R, 95th percentile) (-0.16 vs -0.16)

## B2. V2: stop 1.5 ATR, target 3.0 ATR (2 : 1)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49165 | 36.1 | 0.78 | -0.163 | -8005.5 | 0.79 | 0.77 |
| Flow alone | 49845 | 36.2 | 0.75 | -0.181 | -9044.2 | 0.75 | 0.75 |
| Momentum alone | 157076 | 36.7 | 0.81 | -0.13 | -20492 | 0.82 | 0.81 |
| Liquidity alone | 73661 | 36.6 | 0.77 | -0.161 | -11887.3 | 0.75 | 0.78 |
| Rakshak (all 3 agree) | 16610 | 36.5 | 0.78 | -0.161 | -2672.1 | 0.76 | 0.8 |
| Arjun (Flow+Momentum, Liquidity not against) | 39104 | 36.3 | 0.78 | -0.162 | -6328.5 | 0.78 | 0.78 |
| Vikram (any 2 of 3) | 122391 | 36.3 | 0.78 | -0.157 | -19258.7 | 0.78 | 0.78 |

**Verdicts for this variant**

### V2 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49165)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.152 / -0.17)
FAIL · average R above 0 in both coin groups (-0.168 / -0.158)
FAIL · 2nd half lower 99.67% bound above 0 (-0.253)
FAIL · coin group B lower 99.67% bound above 0 (-0.219)
FAIL · beats random entries (PF, 95th percentile) (0.78 vs 0.78)
FAIL · beats random entries (avg R, 95th percentile) (-0.163 vs -0.151)

### V2 · Flow alone: NOT PROVEN
PASS · at least 300 trades (49845)
FAIL · profit factor at least 1.2 (0.75)
FAIL · average R above 0 in both time halves (-0.184 / -0.18)
FAIL · average R above 0 in both coin groups (-0.169 / -0.194)
FAIL · 2nd half lower 99.67% bound above 0 (-0.215)
FAIL · coin group B lower 99.67% bound above 0 (-0.225)
FAIL · beats random entries (PF, 95th percentile) (0.75 vs 0.78)
FAIL · beats random entries (avg R, 95th percentile) (-0.181 vs -0.157)

### V2 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157076)
FAIL · profit factor at least 1.2 (0.81)
FAIL · average R above 0 in both time halves (-0.126 / -0.134)
FAIL · average R above 0 in both coin groups (-0.143 / -0.119)
FAIL · 2nd half lower 99.67% bound above 0 (-0.218)
FAIL · coin group B lower 99.67% bound above 0 (-0.176)
PASS · beats random entries (PF, 95th percentile) (0.81 vs 0.79)
PASS · beats random entries (avg R, 95th percentile) (-0.13 vs -0.146)

### V2 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (73661)
FAIL · profit factor at least 1.2 (0.77)
FAIL · average R above 0 in both time halves (-0.176 / -0.149)
FAIL · average R above 0 in both coin groups (-0.159 / -0.164)
FAIL · 2nd half lower 99.67% bound above 0 (-0.198)
FAIL · coin group B lower 99.67% bound above 0 (-0.199)
FAIL · beats random entries (PF, 95th percentile) (0.77 vs 0.79)
FAIL · beats random entries (avg R, 95th percentile) (-0.161 vs -0.145)

### V2 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16610)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.178 / -0.149)
FAIL · average R above 0 in both coin groups (-0.179 / -0.143)
FAIL · 2nd half lower 99.67% bound above 0 (-0.248)
FAIL · coin group B lower 99.67% bound above 0 (-0.218)
FAIL · beats random entries (PF, 95th percentile) (0.78 vs 0.8)
FAIL · beats random entries (avg R, 95th percentile) (-0.161 vs -0.139)

### V2 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39104)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.162 / -0.162)
FAIL · average R above 0 in both coin groups (-0.168 / -0.155)
FAIL · 2nd half lower 99.67% bound above 0 (-0.250)
FAIL · coin group B lower 99.67% bound above 0 (-0.221)
FAIL · beats random entries (PF, 95th percentile) (0.78 vs 0.78)
FAIL · beats random entries (avg R, 95th percentile) (-0.162 vs -0.153)

### V2 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (122391)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.159 / -0.156)
FAIL · average R above 0 in both coin groups (-0.164 / -0.15)
FAIL · 2nd half lower 99.67% bound above 0 (-0.214)
FAIL · coin group B lower 99.67% bound above 0 (-0.197)
FAIL · beats random entries (PF, 95th percentile) (0.78 vs 0.78)
FAIL · beats random entries (avg R, 95th percentile) (-0.157 vs -0.157)

## B3. V3: stop 1.5 ATR, target 4.5 ATR (3 : 1)
| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |
|---|---|---|---|---|---|---|---|
| Flow + Momentum agree | 49165 | 31.9 | 0.8 | -0.156 | -7687.4 | 0.81 | 0.79 |
| Flow alone | 49845 | 32.7 | 0.77 | -0.174 | -8661.9 | 0.79 | 0.76 |
| Momentum alone | 157076 | 32.7 | 0.83 | -0.128 | -20096.1 | 0.84 | 0.82 |
| Liquidity alone | 73661 | 33.5 | 0.78 | -0.159 | -11719.5 | 0.77 | 0.79 |
| Rakshak (all 3 agree) | 16610 | 32.1 | 0.79 | -0.164 | -2726.5 | 0.77 | 0.8 |
| Arjun (Flow+Momentum, Liquidity not against) | 39104 | 32.1 | 0.8 | -0.156 | -6085.8 | 0.8 | 0.8 |
| Vikram (any 2 of 3) | 122391 | 32.4 | 0.8 | -0.154 | -18880.1 | 0.8 | 0.79 |

**Verdicts for this variant**

### V3 · Flow + Momentum agree: NOT PROVEN
PASS · at least 300 trades (49165)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.144 / -0.165)
FAIL · average R above 0 in both coin groups (-0.166 / -0.146)
FAIL · 2nd half lower 99.67% bound above 0 (-0.269)
FAIL · coin group B lower 99.67% bound above 0 (-0.233)
FAIL · beats random entries (PF, 95th percentile) (0.8 vs 0.8)
FAIL · beats random entries (avg R, 95th percentile) (-0.156 vs -0.148)

### V3 · Flow alone: NOT PROVEN
PASS · at least 300 trades (49845)
FAIL · profit factor at least 1.2 (0.77)
FAIL · average R above 0 in both time halves (-0.16 / -0.183)
FAIL · average R above 0 in both coin groups (-0.168 / -0.18)
FAIL · 2nd half lower 99.67% bound above 0 (-0.230)
FAIL · coin group B lower 99.67% bound above 0 (-0.226)
FAIL · beats random entries (PF, 95th percentile) (0.77 vs 0.81)
FAIL · beats random entries (avg R, 95th percentile) (-0.174 vs -0.141)

### V3 · Momentum alone: NOT PROVEN
PASS · at least 300 trades (157076)
FAIL · profit factor at least 1.2 (0.83)
FAIL · average R above 0 in both time halves (-0.119 / -0.136)
FAIL · average R above 0 in both coin groups (-0.141 / -0.115)
FAIL · 2nd half lower 99.67% bound above 0 (-0.234)
FAIL · coin group B lower 99.67% bound above 0 (-0.189)
PASS · beats random entries (PF, 95th percentile) (0.83 vs 0.79)
PASS · beats random entries (avg R, 95th percentile) (-0.128 vs -0.15)

### V3 · Liquidity alone: NOT PROVEN
PASS · at least 300 trades (73661)
FAIL · profit factor at least 1.2 (0.78)
FAIL · average R above 0 in both time halves (-0.169 / -0.151)
FAIL · average R above 0 in both coin groups (-0.155 / -0.163)
FAIL · 2nd half lower 99.67% bound above 0 (-0.203)
FAIL · coin group B lower 99.67% bound above 0 (-0.208)
FAIL · beats random entries (PF, 95th percentile) (0.78 vs 0.8)
FAIL · beats random entries (avg R, 95th percentile) (-0.159 vs -0.149)

### V3 · Rakshak (all 3 agree): NOT PROVEN
PASS · at least 300 trades (16610)
FAIL · profit factor at least 1.2 (0.79)
FAIL · average R above 0 in both time halves (-0.177 / -0.156)
FAIL · average R above 0 in both coin groups (-0.196 / -0.131)
FAIL · 2nd half lower 99.67% bound above 0 (-0.280)
FAIL · coin group B lower 99.67% bound above 0 (-0.219)
FAIL · beats random entries (PF, 95th percentile) (0.79 vs 0.8)
FAIL · beats random entries (avg R, 95th percentile) (-0.164 vs -0.149)

### V3 · Arjun (Flow+Momentum, Liquidity not against): NOT PROVEN
PASS · at least 300 trades (39104)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.156 / -0.155)
FAIL · average R above 0 in both coin groups (-0.164 / -0.147)
FAIL · 2nd half lower 99.67% bound above 0 (-0.258)
FAIL · coin group B lower 99.67% bound above 0 (-0.233)
FAIL · beats random entries (PF, 95th percentile) (0.8 vs 0.8)
FAIL · beats random entries (avg R, 95th percentile) (-0.156 vs -0.148)

### V3 · Vikram (any 2 of 3): NOT PROVEN
PASS · at least 300 trades (122391)
FAIL · profit factor at least 1.2 (0.8)
FAIL · average R above 0 in both time halves (-0.153 / -0.155)
FAIL · average R above 0 in both coin groups (-0.162 / -0.146)
FAIL · 2nd half lower 99.67% bound above 0 (-0.231)
FAIL · coin group B lower 99.67% bound above 0 (-0.206)
PASS · beats random entries (PF, 95th percentile) (0.8 vs 0.79)
FAIL · beats random entries (avg R, 95th percentile) (-0.154 vs -0.153)


**NO stream passed in any variant. Changing stop and target did not create an edge on this data. Do not trade these with real money.**
