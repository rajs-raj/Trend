# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 7.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 53 | 35.8 | 0.38 | -22.7 | -0.428 |
| S3 hard SL 3 ATR | 4h | 10 | 20 | 0.08 | -5.7 | -0.571 |
| S3 hard SL 3 ATR | all | 63 | 33.3 | 0.34 | -28.4 | -0.451 |
| S3 POC retest | 1h | 53 | 24.5 | 0.25 | -45.3 | -0.854 |
| S3 POC retest | 4h | 10 | 10 | 0.03 | -9.5 | -0.948 |
| S3 POC retest | all | 63 | 22.2 | 0.22 | -54.8 | -0.869 |
| S4 Sweep+reclaim | 1h | 50 | 12 | 0.29 | -33.8 | -0.676 |
| S4 Sweep+reclaim | 4h | 7 | 14.3 | 0.33 | -1.8 | -0.262 |
| S4 Sweep+reclaim | all | 57 | 12.3 | 0.3 | -35.6 | -0.625 |

Last closed trades:
- 2026-12-24T14:00Z LTCUSDT 1h S4 Sweep+reclaim TRAIL -0.201R
- 2026-12-23T23:00Z UUSDT 1h S3 hard SL 3 ATR TRAIL -3.707R
- 2026-12-23T23:00Z UUSDT 1h S3 POC retest TRAIL -5.649R
- 2026-12-23T21:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL +1.068R
- 2026-12-23T21:00Z APTUSDT 1h S3 hard SL 3 ATR SL -1.054R
- 2026-12-23T21:00Z APTUSDT 1h S3 POC retest SL -1.094R
- 2026-12-23T20:00Z PUMPUSDT 1h S4 Sweep+reclaim TRAIL -0.309R
- 2026-12-23T18:00Z WLDUSDT 1h S4 Sweep+reclaim SL -1.325R
- 2026-12-23T15:00Z TSLABUSDT 1h S3 hard SL 3 ATR TRAIL +0.548R
- 2026-12-23T15:00Z TSLABUSDT 1h S3 POC retest TRAIL +0.813R
- 2026-12-23T15:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL +0.262R
- 2026-12-23T14:00Z LUMIAUSDT 1h S4 Sweep+reclaim SL -1.765R
- 2026-12-23T14:00Z RVNUSDT 1h S4 Sweep+reclaim TRAIL -0.132R
- 2026-12-23T14:00Z MUBUSDT 1h S4 Sweep+reclaim TRAIL -0.396R
- 2026-12-23T14:00Z INTCBUSDT 1h S4 Sweep+reclaim TRAIL +0.304R
