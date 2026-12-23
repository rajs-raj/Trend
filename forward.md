# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 6.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 43 | 37.2 | 0.44 | -14.8 | -0.345 |
| S3 hard SL 3 ATR | 4h | 8 | 12.5 | 0.04 | -5 | -0.619 |
| S3 hard SL 3 ATR | all | 51 | 33.3 | 0.38 | -19.8 | -0.388 |
| S3 POC retest | 1h | 44 | 25 | 0.27 | -33.9 | -0.771 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 52 | 21.2 | 0.23 | -42.3 | -0.814 |
| S4 Sweep+reclaim | 1h | 41 | 9.8 | 0.31 | -29.8 | -0.727 |
| S4 Sweep+reclaim | 4h | 5 | 20 | 0.36 | -1.6 | -0.319 |
| S4 Sweep+reclaim | all | 46 | 10.9 | 0.31 | -31.4 | -0.682 |

Last closed trades:
- 2026-12-23T08:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL -0.045R
- 2026-12-23T08:00Z SENTUSDT 1h S3 POC retest TRAIL -1.109R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 hard SL 3 ATR TRAIL -0.032R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 POC retest TRAIL -0.196R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.657R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.819R
- 2026-12-22T18:00Z GOOGLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.121R
- 2026-12-22T18:00Z GOOGLBUSDT 1h S3 POC retest TRAIL -0.957R
- 2026-12-22T16:00Z ZECUSDT 4h S4 Sweep+reclaim TRAIL +0.91R
- 2026-12-22T14:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T14:00Z SNDKBUSDT 1h S4 Sweep+reclaim TRAIL -0.367R
- 2026-12-22T14:00Z SNXXBUSDT 1h S4 Sweep+reclaim TRAIL -0.276R
- 2026-12-22T14:00Z MUBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T11:00Z WLDUSDT 1h S4 Sweep+reclaim TRAIL -0.57R
- 2026-12-22T10:00Z LTCUSDT 1h S3 POC retest SL -1.357R
