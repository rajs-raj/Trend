# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 5.8 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 39 | 38.5 | 0.41 | -15.5 | -0.397 |
| S3 hard SL 3 ATR | 4h | 8 | 12.5 | 0.04 | -5 | -0.619 |
| S3 hard SL 3 ATR | all | 47 | 34 | 0.35 | -20.4 | -0.434 |
| S3 POC retest | 1h | 41 | 26.8 | 0.29 | -31.7 | -0.773 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 49 | 22.4 | 0.24 | -40 | -0.817 |
| S4 Sweep+reclaim | 1h | 38 | 10.5 | 0.32 | -28.9 | -0.761 |
| S4 Sweep+reclaim | 4h | 4 | 0 | 0 | -2.5 | -0.626 |
| S4 Sweep+reclaim | all | 42 | 9.5 | 0.3 | -31.4 | -0.748 |

Last closed trades:
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.657R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.819R
- 2026-12-22T14:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T11:00Z WLDUSDT 1h S4 Sweep+reclaim TRAIL -0.57R
- 2026-12-22T10:00Z LTCUSDT 1h S3 POC retest SL -1.357R
- 2026-12-22T10:00Z LTCUSDT 1h S3 hard SL 3 ATR TRAIL +0.038R
- 2026-12-22T07:00Z TAOUSDT 1h S4 Sweep+reclaim TRAIL -0.347R
- 2026-12-22T06:00Z DASHUSDT 1h S4 Sweep+reclaim TRAIL -0.501R
- 2026-12-22T05:00Z BTCUSDT 1h S3 hard SL 3 ATR SL -1.073R
- 2026-12-22T05:00Z BTCUSDT 1h S3 POC retest SL -2.818R
- 2026-12-22T02:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.287R
- 2026-12-22T00:00Z ONDOUSDT 1h S4 Sweep+reclaim TRAIL -0.09R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 hard SL 3 ATR SL -1.027R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 POC retest SL -1.081R
- 2026-12-21T20:00Z SOXSBUSDT 1h S3 hard SL 3 ATR SL -1.03R
