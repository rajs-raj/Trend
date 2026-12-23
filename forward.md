# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 6.1 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 41 | 39 | 0.44 | -14.7 | -0.358 |
| S3 hard SL 3 ATR | 4h | 8 | 12.5 | 0.04 | -5 | -0.619 |
| S3 hard SL 3 ATR | all | 49 | 34.7 | 0.38 | -19.6 | -0.4 |
| S3 POC retest | 1h | 42 | 26.2 | 0.28 | -31.9 | -0.759 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 50 | 22 | 0.24 | -40.2 | -0.805 |
| S4 Sweep+reclaim | 1h | 41 | 9.8 | 0.31 | -29.8 | -0.727 |
| S4 Sweep+reclaim | 4h | 4 | 0 | 0 | -2.5 | -0.626 |
| S4 Sweep+reclaim | all | 45 | 8.9 | 0.29 | -32.3 | -0.718 |

Last closed trades:
- 2026-12-23T00:00Z PUMPUSDT 1h S3 hard SL 3 ATR TRAIL -0.032R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 POC retest TRAIL -0.196R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.657R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.819R
- 2026-12-22T14:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T14:00Z SNDKBUSDT 1h S4 Sweep+reclaim TRAIL -0.367R
- 2026-12-22T14:00Z SNXXBUSDT 1h S4 Sweep+reclaim TRAIL -0.276R
- 2026-12-22T14:00Z MUBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T11:00Z WLDUSDT 1h S4 Sweep+reclaim TRAIL -0.57R
- 2026-12-22T10:00Z LTCUSDT 1h S3 POC retest SL -1.357R
- 2026-12-22T10:00Z LTCUSDT 1h S3 hard SL 3 ATR TRAIL +0.038R
- 2026-12-22T07:00Z TAOUSDT 1h S4 Sweep+reclaim TRAIL -0.347R
- 2026-12-22T06:00Z DASHUSDT 1h S4 Sweep+reclaim TRAIL -0.501R
- 2026-12-22T05:00Z BTCUSDT 1h S3 hard SL 3 ATR SL -1.073R
- 2026-12-22T05:00Z BTCUSDT 1h S3 POC retest SL -2.818R
