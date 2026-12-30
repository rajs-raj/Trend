# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 12.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 101 | 44.6 | 0.68 | -16.8 | -0.166 |
| S3 hard SL 3 ATR | 4h | 29 | 55.2 | 0.64 | -3.3 | -0.115 |
| S3 hard SL 3 ATR | all | 130 | 46.9 | 0.68 | -20.1 | -0.155 |
| S3 POC retest | 1h | 103 | 36.9 | 0.56 | -40.4 | -0.393 |
| S3 POC retest | 4h | 30 | 36.7 | 0.38 | -10.8 | -0.362 |
| S3 POC retest | all | 133 | 36.8 | 0.53 | -51.3 | -0.386 |
| S4 Sweep+reclaim | 1h | 68 | 17.6 | 0.41 | -33.3 | -0.49 |
| S4 Sweep+reclaim | 4h | 14 | 14.3 | 0.22 | -4.6 | -0.33 |
| S4 Sweep+reclaim | all | 82 | 17.1 | 0.39 | -38 | -0.463 |

Last closed trades:
- 2026-12-29T20:00Z PARTIUSDT 1h S3 POC retest SL -1.099R
- 2026-12-29T16:00Z ALGOUSDT 1h S3 hard SL 3 ATR TRAIL +0.275R
- 2026-12-29T15:00Z SPCXBUSDT 1h S3 hard SL 3 ATR TRAIL -0.115R
- 2026-12-29T15:00Z SPCXBUSDT 1h S3 POC retest TRAIL -0.832R
- 2026-12-29T14:00Z ARKUSDT 1h S4 Sweep+reclaim TRAIL -0.139R
- 2026-12-29T13:00Z EDENUSDT 1h S3 POC retest SL -1.057R
- 2026-12-29T13:00Z EDENUSDT 1h S3 hard SL 3 ATR SL -1.016R
- 2026-12-29T10:00Z EDENUSDT 1h S3 hard SL 3 ATR SL -1.018R
- 2026-12-29T10:00Z EDENUSDT 1h S3 POC retest SL -1.797R
- 2026-12-29T10:00Z RVNUSDT 1h S3 hard SL 3 ATR TRAIL +1.038R
- 2026-12-29T08:00Z MMTUSDT 1h S4 Sweep+reclaim SL -1.207R
- 2026-12-29T04:00Z BARDUSDT 1h S4 Sweep+reclaim TRAIL -0.137R
- 2026-12-29T04:00Z BARDUSDT 4h S4 Sweep+reclaim TRAIL -0.624R
- 2026-12-29T00:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.398R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 hard SL 3 ATR SL -1.011R
