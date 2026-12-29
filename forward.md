# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 11.8 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 89 | 44.9 | 0.67 | -15.5 | -0.174 |
| S3 hard SL 3 ATR | 4h | 19 | 36.8 | 0.28 | -6.7 | -0.354 |
| S3 hard SL 3 ATR | all | 108 | 43.5 | 0.61 | -22.2 | -0.206 |
| S3 POC retest | 1h | 90 | 36.7 | 0.56 | -34.6 | -0.385 |
| S3 POC retest | 4h | 22 | 18.2 | 0.17 | -14.5 | -0.659 |
| S3 POC retest | all | 112 | 33 | 0.49 | -49.1 | -0.439 |
| S4 Sweep+reclaim | 1h | 62 | 17.7 | 0.39 | -33.4 | -0.538 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 70 | 18.6 | 0.39 | -34.8 | -0.497 |

Last closed trades:
- 2026-12-28T22:00Z FRAXUSDT 1h S3 hard SL 3 ATR SL -1.011R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 POC retest SL -1.363R
- 2026-12-28T13:00Z PREDICTUSDT 1h S4 Sweep+reclaim SL -1.219R
- 2026-12-28T12:00Z ALGOUSDT 1h S3 hard SL 3 ATR SL -1.041R
- 2026-12-28T12:00Z ALGOUSDT 1h S3 POC retest SL -1.322R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 hard SL 3 ATR TARGET +3.964R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 POC retest TARGET +5.946R
- 2026-12-28T09:00Z FRAXUSDT 1h S4 Sweep+reclaim TRAIL -0.857R
- 2026-12-28T07:00Z 币安人生USDT 1h S4 Sweep+reclaim TRAIL -0.161R
- 2026-12-28T01:00Z GOOGLBUSDT 1h S4 Sweep+reclaim TARGET +4.518R
- 2026-12-27T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR TRAIL +0.002R
- 2026-12-27T23:00Z DRAMBUSDT 1h S3 POC retest TRAIL +1.506R
- 2026-12-27T23:00Z MUBUSDT 1h S3 hard SL 3 ATR TRAIL +1.673R
- 2026-12-27T23:00Z MUBUSDT 1h S3 POC retest TARGET +5.752R
- 2026-12-27T20:00Z APTUSDT 1h S3 hard SL 3 ATR TRAIL -0.068R
