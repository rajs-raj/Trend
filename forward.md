# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 2.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 8 | 62.5 | 1.04 | 0.1 | 0.016 |
| S3 hard SL 3 ATR | 4h | 5 | 0 | 0 | -4.1 | -0.824 |
| S3 hard SL 3 ATR | all | 13 | 38.5 | 0.45 | -4 | -0.307 |
| S3 POC retest | 1h | 7 | 42.9 | 0.51 | -2.1 | -0.295 |
| S3 POC retest | 4h | 7 | 0 | 0 | -7.7 | -1.097 |
| S3 POC retest | all | 14 | 21.4 | 0.18 | -9.7 | -0.696 |
| S4 Sweep+reclaim | 1h | 14 | 0 | 0 | -7.6 | -0.546 |
| S4 Sweep+reclaim | 4h | 1 | 0 | 0 | -0.4 | -0.378 |
| S4 Sweep+reclaim | all | 15 | 0 | 0 | -8 | -0.534 |

Last closed trades:
- 2026-12-19T12:00Z WOOUSDT 1h S4 Sweep+reclaim TRAIL -0.686R
- 2026-12-19T04:00Z MMTUSDT 1h S3 hard SL 3 ATR TRAIL +0.808R
- 2026-12-19T04:00Z MMTUSDT 1h S3 POC retest TRAIL +0.666R
- 2026-12-19T00:00Z FFUSDT 4h S3 POC retest SL -1.118R
- 2026-12-19T00:00Z FFUSDT 4h S3 hard SL 3 ATR SL -1.011R
- 2026-12-18T19:00Z MMTUSDT 1h S4 Sweep+reclaim TRAIL -0.679R
- 2026-12-18T16:00Z FFUSDT 1h S4 Sweep+reclaim TRAIL -0.355R
- 2026-12-18T16:00Z EDENUSDT 1h S4 Sweep+reclaim TRAIL -0.126R
- 2026-12-18T14:00Z QNTUSDT 1h S3 hard SL 3 ATR TRAIL +0.878R
- 2026-12-18T14:00Z QNTUSDT 1h S3 POC retest TRAIL +1.321R
- 2026-12-18T14:00Z LTCUSDT 1h S3 hard SL 3 ATR TRAIL +1.148R
- 2026-12-18T11:00Z EDENUSDT 1h S4 Sweep+reclaim SL -1.681R
- 2026-12-18T11:00Z 币安人生USDT 1h S3 hard SL 3 ATR SL -1.046R
- 2026-12-18T11:00Z 币安人生USDT 1h S3 POC retest SL -1.504R
- 2026-12-18T08:00Z FLOKIUSDT 1h S4 Sweep+reclaim SL -1.036R
