# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 14.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 127 | 45.7 | 0.68 | -21.9 | -0.173 |
| S3 hard SL 3 ATR | 4h | 41 | 48.8 | 0.53 | -8.2 | -0.201 |
| S3 hard SL 3 ATR | all | 168 | 46.4 | 0.65 | -30.2 | -0.18 |
| S3 POC retest | 1h | 128 | 39.1 | 0.59 | -48.5 | -0.379 |
| S3 POC retest | 4h | 44 | 36.4 | 0.41 | -16.6 | -0.377 |
| S3 POC retest | all | 172 | 38.4 | 0.55 | -65 | -0.378 |
| S4 Sweep+reclaim | 1h | 80 | 17.5 | 0.35 | -46.1 | -0.576 |
| S4 Sweep+reclaim | 4h | 17 | 11.8 | 0.16 | -6.8 | -0.399 |
| S4 Sweep+reclaim | all | 97 | 16.5 | 0.33 | -52.9 | -0.545 |

Last closed trades:
- 2026-12-31T16:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL -0.393R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.054R
- 2026-12-31T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim TRAIL -2.144R
- 2026-12-31T09:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.99R
- 2026-12-31T01:00Z ASTERUSDT 1h S4 Sweep+reclaim SL -1.717R
- 2026-12-31T01:00Z SOLUSDT 1h S4 Sweep+reclaim TRAIL -0.515R
- 2026-12-30T23:00Z ENAUSDT 1h S3 hard SL 3 ATR TRAIL -0.037R
- 2026-12-30T23:00Z ENAUSDT 1h S3 POC retest TRAIL -0.056R
- 2026-12-30T22:00Z SOLUSDT 1h S3 hard SL 3 ATR TRAIL +0.502R
- 2026-12-30T22:00Z SOLUSDT 1h S3 POC retest TRAIL +0.672R
- 2026-12-30T22:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.674R
- 2026-12-30T22:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.607R
- 2026-12-30T21:00Z BTCUSDT 1h S3 hard SL 3 ATR TRAIL +1.509R
- 2026-12-30T21:00Z BTCUSDT 1h S3 POC retest TRAIL +2.276R
- 2026-12-30T21:00Z SUIUSDT 1h S4 Sweep+reclaim TRAIL +0.479R
