# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 15.0 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 127 | 45.7 | 0.68 | -21.9 | -0.173 |
| S3 hard SL 3 ATR | 4h | 45 | 48.9 | 0.64 | -6.7 | -0.15 |
| S3 hard SL 3 ATR | all | 172 | 46.5 | 0.67 | -28.6 | -0.167 |
| S3 POC retest | 1h | 131 | 40.5 | 0.64 | -42.2 | -0.322 |
| S3 POC retest | 4h | 45 | 37.8 | 0.45 | -15.3 | -0.34 |
| S3 POC retest | all | 176 | 39.8 | 0.6 | -57.5 | -0.327 |
| S4 Sweep+reclaim | 1h | 80 | 17.5 | 0.35 | -46.1 | -0.576 |
| S4 Sweep+reclaim | 4h | 18 | 11.1 | 0.15 | -7.2 | -0.398 |
| S4 Sweep+reclaim | all | 98 | 16.3 | 0.33 | -53.3 | -0.544 |

Last closed trades:
- 2026-12-31T20:00Z OPGUSDT 4h S4 Sweep+reclaim TRAIL -0.384R
- 2026-12-31T16:00Z TSLABUSDT 1h S4 Sweep+reclaim TRAIL -0.393R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.054R
- 2026-12-31T15:00Z CRCLBUSDT 1h S3 POC retest TRAIL +0.102R
- 2026-12-31T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim TRAIL -2.144R
- 2026-12-31T12:00Z MIRAUSDT 4h S3 hard SL 3 ATR SL -1.022R
- 2026-12-31T09:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.99R
- 2026-12-31T01:00Z ASTERUSDT 1h S4 Sweep+reclaim SL -1.717R
- 2026-12-31T01:00Z SOLUSDT 1h S4 Sweep+reclaim TRAIL -0.515R
- 2026-12-30T23:00Z ENAUSDT 1h S3 hard SL 3 ATR TRAIL -0.037R
- 2026-12-30T23:00Z ENAUSDT 1h S3 POC retest TRAIL -0.056R
- 2026-12-30T22:00Z SOLUSDT 1h S3 hard SL 3 ATR TRAIL +0.502R
- 2026-12-30T22:00Z SOLUSDT 1h S3 POC retest TRAIL +0.672R
- 2026-12-30T22:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.674R
- 2026-12-30T22:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.607R
