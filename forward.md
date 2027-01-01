# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 15.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 131 | 45.8 | 0.68 | -21.7 | -0.166 |
| S3 hard SL 3 ATR | 4h | 45 | 48.9 | 0.64 | -6.7 | -0.15 |
| S3 hard SL 3 ATR | all | 176 | 46.6 | 0.67 | -28.5 | -0.162 |
| S3 POC retest | 1h | 135 | 40.7 | 0.64 | -42.9 | -0.318 |
| S3 POC retest | 4h | 45 | 37.8 | 0.45 | -15.3 | -0.34 |
| S3 POC retest | all | 180 | 40 | 0.6 | -58.2 | -0.324 |
| S4 Sweep+reclaim | 1h | 82 | 18.3 | 0.36 | -45.6 | -0.556 |
| S4 Sweep+reclaim | 4h | 18 | 11.1 | 0.15 | -7.2 | -0.398 |
| S4 Sweep+reclaim | all | 100 | 17 | 0.34 | -52.8 | -0.528 |

Last closed trades:
- 2027-01-01T08:00Z TRXUSDT 1h S3 hard SL 3 ATR TRAIL -0.384R
- 2027-01-01T08:00Z TRXUSDT 1h S3 POC retest TRAIL -0.275R
- 2027-01-01T08:00Z POLUSDT 1h S3 POC retest SL -1.172R
- 2027-01-01T02:00Z UNIUSDT 1h S3 hard SL 3 ATR TRAIL -0.055R
- 2026-12-31T20:00Z OPGUSDT 4h S4 Sweep+reclaim TRAIL -0.384R
- 2026-12-31T16:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL -0.393R
- 2026-12-31T16:00Z PORTOUSDT 1h S3 hard SL 3 ATR TRAIL +0.307R
- 2026-12-31T16:00Z PORTOUSDT 1h S3 POC retest TRAIL +0.409R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.054R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 POC retest TRAIL +0.102R
- 2026-12-31T14:00Z XLMUSDT 1h S3 hard SL 3 ATR TRAIL +0.303R
- 2026-12-31T14:00Z XLMUSDT 1h S3 POC retest TRAIL +0.338R
- 2026-12-31T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim TRAIL -2.144R
- 2026-12-31T12:00Z MIRAUSDT 4h S3 hard SL 3 ATR SL -1.022R
- 2026-12-31T09:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.99R
