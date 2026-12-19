# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 2.2 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 6 | 50 | 0.42 | -1.8 | -0.305 |
| S3 hard SL 3 ATR | 4h | 4 | 0 | 0 | -3.1 | -0.777 |
| S3 hard SL 3 ATR | all | 10 | 30 | 0.21 | -4.9 | -0.494 |
| S3 POC retest | 1h | 6 | 33.3 | 0.35 | -2.7 | -0.455 |
| S3 POC retest | 4h | 7 | 0 | 0 | -7.7 | -1.097 |
| S3 POC retest | all | 13 | 15.4 | 0.12 | -10.4 | -0.801 |
| S4 Sweep+reclaim | 1h | 13 | 0 | 0 | -7 | -0.535 |
| S4 Sweep+reclaim | 4h | 1 | 0 | 0 | -0.4 | -0.378 |
| S4 Sweep+reclaim | all | 14 | 0 | 0 | -7.3 | -0.524 |

Last closed trades:
- 2026-12-19T00:00Z FFUSDT 4h S3 POC retest SL -1.118R
- 2026-12-18T19:00Z MMTUSDT 1h S4 Sweep+reclaim TRAIL -0.679R
- 2026-12-18T16:00Z FFUSDT 1h S4 Sweep+reclaim TRAIL -0.355R
- 2026-12-18T16:00Z EDENUSDT 1h S4 Sweep+reclaim TRAIL -0.126R
- 2026-12-18T14:00Z QNTUSDT 1h S3 hard SL 3 ATR TRAIL +0.878R
- 2026-12-18T14:00Z QNTUSDT 1h S3 POC retest TRAIL +1.321R
- 2026-12-18T11:00Z EDENUSDT 1h S4 Sweep+reclaim SL -1.681R
- 2026-12-18T11:00Z 币安人生USDT 1h S3 hard SL 3 ATR SL -1.046R
- 2026-12-18T11:00Z 币安人生USDT 1h S3 POC retest SL -1.504R
- 2026-12-18T08:00Z FLOKIUSDT 1h S4 Sweep+reclaim SL -1.036R
- 2026-12-18T00:00Z XLMUSDT 1h S3 hard SL 3 ATR SL -1.045R
- 2026-12-18T00:00Z XLMUSDT 1h S3 POC retest SL -1.092R
- 2026-12-17T23:00Z GRAMUSDT 1h S3 hard SL 3 ATR TRAIL +0.129R
- 2026-12-17T23:00Z GRAMUSDT 1h S3 POC retest TRAIL +0.163R
- 2026-12-17T21:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.052R
