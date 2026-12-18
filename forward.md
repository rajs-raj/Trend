# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 0.9 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 1 | 100 | 99 | 0.3 | 0.292 |
| S3 hard SL 3 ATR | 4h | 0 | 0 | 0 | 0 | 0 |
| S3 hard SL 3 ATR | all | 1 | 100 | 99 | 0.3 | 0.292 |
| S3 POC retest | 1h | 1 | 0 | 0 | -0.3 | -0.277 |
| S3 POC retest | 4h | 0 | 0 | 0 | 0 | 0 |
| S3 POC retest | all | 1 | 0 | 0 | -0.3 | -0.277 |
| S4 Sweep+reclaim | 1h | 7 | 0 | 0 | -2.6 | -0.371 |
| S4 Sweep+reclaim | 4h | 0 | 0 | 0 | 0 | 0 |
| S4 Sweep+reclaim | all | 7 | 0 | 0 | -2.6 | -0.371 |

Last closed trades:
- 2026-12-17T21:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.052R
- 2026-12-17T21:00Z SKHYBUSDT 1h S4 Sweep+reclaim TRAIL -0.511R
- 2026-12-17T15:00Z BNCBUSDT 1h S4 Sweep+reclaim TRAIL -0.262R
- 2026-12-17T15:00Z OPGUSDT 1h S4 Sweep+reclaim TRAIL -0.072R
- 2026-12-17T14:00Z STRKUSDT 1h S4 Sweep+reclaim SL -1.204R
- 2026-12-17T14:00Z GOOGLBUSDT 1h S3 hard SL 3 ATR TRAIL +0.292R
- 2026-12-17T14:00Z GOOGLBUSDT 1h S3 POC retest TRAIL -0.277R
- 2026-12-17T13:00Z SNDKBUSDT 1h S4 Sweep+reclaim TRAIL -0.26R
- 2026-12-17T13:00Z SNXXBUSDT 1h S4 Sweep+reclaim TRAIL -0.236R
