# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 15.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 133 | 46.6 | 0.69 | -21 | -0.158 |
| S3 hard SL 3 ATR | 4h | 45 | 48.9 | 0.64 | -6.7 | -0.15 |
| S3 hard SL 3 ATR | all | 178 | 47.2 | 0.68 | -27.8 | -0.156 |
| S3 POC retest | 1h | 137 | 40.9 | 0.63 | -43.6 | -0.318 |
| S3 POC retest | 4h | 45 | 37.8 | 0.45 | -15.3 | -0.34 |
| S3 POC retest | all | 182 | 40.1 | 0.6 | -58.9 | -0.324 |
| S4 Sweep+reclaim | 1h | 85 | 18.8 | 0.43 | -41.6 | -0.489 |
| S4 Sweep+reclaim | 4h | 18 | 11.1 | 0.15 | -7.2 | -0.398 |
| S4 Sweep+reclaim | all | 103 | 17.5 | 0.4 | -48.8 | -0.473 |

Last closed trades:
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
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.054R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 POC retest TRAIL +0.102R
- 2026-12-31T14:00Z XLMUSDT 1h S3 hard SL 3 ATR TRAIL +0.303R
