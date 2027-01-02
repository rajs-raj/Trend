# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 15.8 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 134 | 47 | 0.75 | -17.1 | -0.128 |
| S3 hard SL 3 ATR | 4h | 45 | 48.9 | 0.64 | -6.7 | -0.15 |
| S3 hard SL 3 ATR | all | 179 | 47.5 | 0.73 | -23.8 | -0.133 |
| S3 POC retest | 1h | 138 | 41.3 | 0.68 | -37.7 | -0.273 |
| S3 POC retest | 4h | 46 | 39.1 | 0.54 | -13 | -0.282 |
| S3 POC retest | all | 184 | 40.8 | 0.66 | -50.6 | -0.275 |
| S4 Sweep+reclaim | 1h | 87 | 19.5 | 0.49 | -38 | -0.437 |
| S4 Sweep+reclaim | 4h | 18 | 11.1 | 0.15 | -7.2 | -0.398 |
| S4 Sweep+reclaim | all | 105 | 18.1 | 0.45 | -45.2 | -0.43 |

Last closed trades:
- 2027-01-01T23:00Z VTHOUSDT 1h S3 hard SL 3 ATR TARGET +3.948R
- 2027-01-01T23:00Z VTHOUSDT 1h S3 POC retest TARGET +5.922R
- 2027-01-01T23:00Z SKHYBUSDT 1h S4 Sweep+reclaim SL -1.662R
- 2027-01-01T19:00Z PROMUSDT 1h S4 Sweep+reclaim SL -1.114R
- 2027-01-01T08:00Z TRXUSDT 1h S3 hard SL 3 ATR TRAIL -0.384R
- 2027-01-01T08:00Z TRXUSDT 1h S3 POC retest TRAIL -0.275R
- 2027-01-01T08:00Z POLUSDT 1h S3 POC retest SL -1.172R
- 2027-01-01T02:00Z UNIUSDT 1h S3 hard SL 3 ATR TRAIL -0.055R
- 2027-01-01T02:00Z HYPEUSDT 1h S3 hard SL 3 ATR TRAIL +0.656R
- 2027-01-01T02:00Z HYPEUSDT 1h S3 POC retest TRAIL +0.453R
- 2026-12-31T20:00Z OPGUSDT 4h S4 Sweep+reclaim TRAIL -0.384R
- 2026-12-31T16:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL -0.393R
- 2026-12-31T16:00Z PORTOUSDT 1h S3 hard SL 3 ATR TRAIL +0.307R
- 2026-12-31T16:00Z PORTOUSDT 1h S3 POC retest TRAIL +0.409R
- 2026-12-31T16:00Z TRUMPUSDT 1h S4 Sweep+reclaim TRAIL -0.137R
