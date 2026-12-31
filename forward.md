# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 14.1 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 125 | 45.6 | 0.67 | -22.5 | -0.18 |
| S3 hard SL 3 ATR | 4h | 33 | 54.5 | 0.61 | -4.4 | -0.134 |
| S3 hard SL 3 ATR | all | 158 | 47.5 | 0.66 | -26.9 | -0.171 |
| S3 POC retest | 1h | 125 | 37.6 | 0.54 | -54.1 | -0.433 |
| S3 POC retest | 4h | 38 | 36.8 | 0.38 | -13.8 | -0.364 |
| S3 POC retest | all | 163 | 37.4 | 0.51 | -67.9 | -0.417 |
| S4 Sweep+reclaim | 1h | 74 | 17.6 | 0.37 | -42.5 | -0.574 |
| S4 Sweep+reclaim | 4h | 15 | 13.3 | 0.18 | -5.9 | -0.395 |
| S4 Sweep+reclaim | all | 89 | 16.9 | 0.35 | -48.4 | -0.544 |

Last closed trades:
- 2026-12-31T01:00Z ASTERUSDT 1h S4 Sweep+reclaim SL -1.717R
- 2026-12-30T23:00Z ENAUSDT 1h S3 hard SL 3 ATR TRAIL -0.037R
- 2026-12-30T23:00Z ENAUSDT 1h S3 POC retest TRAIL -0.056R
- 2026-12-30T22:00Z SOLUSDT 1h S3 hard SL 3 ATR TRAIL +0.502R
- 2026-12-30T22:00Z SOLUSDT 1h S3 POC retest TRAIL +0.672R
- 2026-12-30T21:00Z BTCUSDT 1h S3 hard SL 3 ATR TRAIL +1.509R
- 2026-12-30T17:00Z UUSDT 1h S3 hard SL 3 ATR TRAIL -6.389R
- 2026-12-30T17:00Z UUSDT 1h S3 POC retest TRAIL -10.109R
- 2026-12-30T16:00Z SOLUSDT 4h S3 hard SL 3 ATR SL -1.038R
- 2026-12-30T16:00Z SOLUSDT 4h S3 POC retest SL -1.187R
- 2026-12-30T16:00Z AAVEUSDT 4h S3 hard SL 3 ATR SL -1.025R
- 2026-12-30T16:00Z AAVEUSDT 4h S3 POC retest SL -1.181R
- 2026-12-30T16:00Z TIAUSDT 4h S3 POC retest SL -1.08R
- 2026-12-30T15:00Z XRPUSDT 1h S3 hard SL 3 ATR TRAIL -0.092R
- 2026-12-30T15:00Z XRPUSDT 1h S3 POC retest TRAIL -0.513R
