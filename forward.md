# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 7.9 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 55 | 34.5 | 0.37 | -23.8 | -0.432 |
| S3 hard SL 3 ATR | 4h | 10 | 20 | 0.08 | -5.7 | -0.571 |
| S3 hard SL 3 ATR | all | 65 | 32.3 | 0.33 | -29.5 | -0.454 |
| S3 POC retest | 1h | 56 | 25 | 0.27 | -44.7 | -0.799 |
| S3 POC retest | 4h | 11 | 9.1 | 0.03 | -10.6 | -0.963 |
| S3 POC retest | all | 67 | 22.4 | 0.24 | -55.3 | -0.826 |
| S4 Sweep+reclaim | 1h | 51 | 13.7 | 0.3 | -33.3 | -0.653 |
| S4 Sweep+reclaim | 4h | 7 | 14.3 | 0.33 | -1.8 | -0.262 |
| S4 Sweep+reclaim | all | 58 | 13.8 | 0.31 | -35.1 | -0.606 |

Last closed trades:
- 2026-12-24T14:00Z LTCUSDT 1h S4 Sweep+reclaim TRAIL -0.201R
- 2026-12-24T08:00Z OPGUSDT 4h S3 POC retest SL -1.115R
- 2026-12-24T00:00Z PROMUSDT 1h S3 hard SL 3 ATR SL -1.057R
- 2026-12-24T00:00Z PROMUSDT 1h S3 POC retest SL -1.115R
- 2026-12-23T23:00Z UUSDT 1h S3 hard SL 3 ATR TRAIL -3.707R
- 2026-12-23T23:00Z UUSDT 1h S3 POC retest TRAIL -5.649R
- 2026-12-23T21:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL +1.068R
- 2026-12-23T21:00Z APTUSDT 1h S3 hard SL 3 ATR SL -1.054R
- 2026-12-23T21:00Z APTUSDT 1h S3 POC retest SL -1.094R
- 2026-12-23T21:00Z SENTUSDT 1h S3 POC retest TRAIL +1.849R
- 2026-12-23T20:00Z PUMPUSDT 1h S4 Sweep+reclaim TRAIL -0.309R
- 2026-12-23T18:00Z WLDUSDT 1h S4 Sweep+reclaim SL -1.325R
- 2026-12-23T15:00Z TSLABUSDT 1h S3 hard SL 3 ATR TRAIL +0.548R
- 2026-12-23T15:00Z TSLABUSDT 1h S3 POC retest TRAIL +0.813R
- 2026-12-23T15:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL +0.262R
