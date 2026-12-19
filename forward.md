# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 1.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 4 | 50 | 0.2 | -1.7 | -0.415 |
| S3 hard SL 3 ATR | 4h | 0 | 0 | 0 | 0 | 0 |
| S3 hard SL 3 ATR | all | 4 | 50 | 0.2 | -1.7 | -0.415 |
| S3 POC retest | 1h | 4 | 25 | 0.06 | -2.5 | -0.636 |
| S3 POC retest | 4h | 1 | 0 | 0 | -1.1 | -1.064 |
| S3 POC retest | all | 5 | 20 | 0.04 | -3.6 | -0.722 |
| S4 Sweep+reclaim | 1h | 10 | 0 | 0 | -5.1 | -0.511 |
| S4 Sweep+reclaim | 4h | 1 | 0 | 0 | -0.4 | -0.378 |
| S4 Sweep+reclaim | all | 11 | 0 | 0 | -5.5 | -0.499 |

Last closed trades:
- 2026-12-18T16:00Z FFUSDT 1h S4 Sweep+reclaim TRAIL -0.355R
- 2026-12-18T11:00Z EDENUSDT 1h S4 Sweep+reclaim SL -1.681R
- 2026-12-18T00:00Z XLMUSDT 1h S3 hard SL 3 ATR SL -1.045R
- 2026-12-18T00:00Z XLMUSDT 1h S3 POC retest SL -1.092R
- 2026-12-17T23:00Z GRAMUSDT 1h S3 hard SL 3 ATR TRAIL +0.129R
- 2026-12-17T23:00Z GRAMUSDT 1h S3 POC retest TRAIL +0.163R
- 2026-12-17T21:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.052R
- 2026-12-17T21:00Z SKHYBUSDT 1h S4 Sweep+reclaim TRAIL -0.511R
- 2026-12-17T20:00Z CRCLBUSDT 4h S3 POC retest SL -1.064R
- 2026-12-17T20:00Z MUBUSDT 4h S4 Sweep+reclaim TRAIL -0.378R
- 2026-12-17T15:00Z BNCBUSDT 1h S4 Sweep+reclaim TRAIL -0.262R
- 2026-12-17T15:00Z OPGUSDT 1h S4 Sweep+reclaim TRAIL -0.072R
- 2026-12-17T15:00Z 币安人生USDT 1h S3 hard SL 3 ATR SL -1.038R
- 2026-12-17T15:00Z 币安人生USDT 1h S3 POC retest SL -1.339R
- 2026-12-17T15:00Z ARBUSDT 1h S4 Sweep+reclaim TRAIL -0.479R
