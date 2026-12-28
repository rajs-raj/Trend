# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 10.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 76 | 40.8 | 0.47 | -23.7 | -0.312 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 92 | 39.1 | 0.43 | -30.9 | -0.336 |
| S3 POC retest | 1h | 77 | 32.5 | 0.36 | -45.8 | -0.595 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 96 | 29.2 | 0.32 | -60.4 | -0.629 |
| S4 Sweep+reclaim | 1h | 58 | 17.2 | 0.32 | -35.7 | -0.615 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 66 | 18.2 | 0.33 | -37.1 | -0.562 |

Last closed trades:
- 2026-12-27T20:00Z APTUSDT 1h S3 hard SL 3 ATR TRAIL -0.068R
- 2026-12-27T13:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -1.678R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 POC retest SL -1.623R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.414R
- 2026-12-27T09:00Z BNCBUSDT 1h S4 Sweep+reclaim SL -1.371R
- 2026-12-27T06:00Z STRKUSDT 1h S3 hard SL 3 ATR SL -1.027R
- 2026-12-27T06:00Z STRKUSDT 1h S3 POC retest SL -1.1R
- 2026-12-27T05:00Z LSKUSDT 1h S4 Sweep+reclaim SL -1.398R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 hard SL 3 ATR SL -1.029R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 POC retest SL -1.159R
- 2026-12-27T02:00Z CFXUSDT 1h S3 hard SL 3 ATR TRAIL -0.087R
- 2026-12-27T02:00Z CFXUSDT 1h S3 POC retest TRAIL -0.242R
- 2026-12-26T18:00Z PUMPUSDT 1h S3 hard SL 3 ATR TRAIL +2.235R
- 2026-12-26T18:00Z PUMPUSDT 1h S3 POC retest TRAIL +3.152R
- 2026-12-26T15:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL +0.361R
