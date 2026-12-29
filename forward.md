# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 12.1 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 95 | 45.3 | 0.7 | -14.9 | -0.156 |
| S3 hard SL 3 ATR | 4h | 26 | 50 | 0.54 | -4.3 | -0.165 |
| S3 hard SL 3 ATR | all | 121 | 46.3 | 0.68 | -19.1 | -0.158 |
| S3 POC retest | 1h | 97 | 38.1 | 0.59 | -35.1 | -0.362 |
| S3 POC retest | 4h | 25 | 28 | 0.25 | -13.2 | -0.526 |
| S3 POC retest | all | 122 | 36.1 | 0.53 | -48.3 | -0.396 |
| S4 Sweep+reclaim | 1h | 64 | 17.2 | 0.39 | -33.9 | -0.53 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 72 | 18.1 | 0.39 | -35.3 | -0.491 |

Last closed trades:
- 2026-12-29T00:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.398R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 hard SL 3 ATR SL -1.011R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 POC retest SL -1.363R
- 2026-12-28T22:00Z MORPHOUSDT 1h S4 Sweep+reclaim TRAIL -0.113R
- 2026-12-28T20:00Z UNIUSDT 4h S3 hard SL 3 ATR TRAIL -0.026R
- 2026-12-28T13:00Z PREDICTUSDT 1h S4 Sweep+reclaim SL -1.219R
- 2026-12-28T12:00Z ALGOUSDT 1h S3 hard SL 3 ATR SL -1.041R
- 2026-12-28T12:00Z ALGOUSDT 1h S3 POC retest SL -1.322R
- 2026-12-28T12:00Z SENTUSDT 1h S3 POC retest SL -1.063R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 hard SL 3 ATR TARGET +3.964R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 POC retest TARGET +5.946R
- 2026-12-28T10:00Z 币安人生USDT 1h S3 hard SL 3 ATR SL -1.046R
- 2026-12-28T10:00Z 币安人生USDT 1h S3 POC retest SL -1.462R
- 2026-12-28T09:00Z FRAXUSDT 1h S4 Sweep+reclaim TRAIL -0.857R
- 2026-12-28T07:00Z 币安人生USDT 1h S4 Sweep+reclaim TRAIL -0.161R
