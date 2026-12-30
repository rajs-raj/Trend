# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 13.3 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 107 | 43 | 0.63 | -21.6 | -0.202 |
| S3 hard SL 3 ATR | 4h | 30 | 56.7 | 0.66 | -3.2 | -0.105 |
| S3 hard SL 3 ATR | all | 137 | 46 | 0.63 | -24.8 | -0.181 |
| S3 POC retest | 1h | 109 | 36.7 | 0.54 | -44.7 | -0.41 |
| S3 POC retest | 4h | 30 | 36.7 | 0.38 | -10.8 | -0.362 |
| S3 POC retest | all | 139 | 36.7 | 0.52 | -55.5 | -0.4 |
| S4 Sweep+reclaim | 1h | 71 | 18.3 | 0.42 | -33.7 | -0.475 |
| S4 Sweep+reclaim | 4h | 15 | 13.3 | 0.18 | -5.9 | -0.395 |
| S4 Sweep+reclaim | all | 86 | 17.4 | 0.4 | -39.6 | -0.461 |

Last closed trades:
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 hard SL 3 ATR SL -1.075R
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 POC retest SL -1.777R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 hard SL 3 ATR SL -1.039R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 POC retest SL -1.732R
- 2026-12-30T12:00Z OPUSDT 1h S4 Sweep+reclaim SL -1.194R
- 2026-12-30T09:00Z DASHUSDT 1h S4 Sweep+reclaim TRAIL -0.582R
- 2026-12-30T00:00Z NEARUSDT 4h S4 Sweep+reclaim SL -1.299R
- 2026-12-29T20:00Z PARTIUSDT 1h S3 POC retest SL -1.099R
- 2026-12-29T16:00Z ALGOUSDT 1h S3 hard SL 3 ATR TRAIL +0.275R
- 2026-12-29T15:00Z SPCXBUSDT 1h S3 hard SL 3 ATR TRAIL -0.115R
- 2026-12-29T15:00Z SPCXBUSDT 1h S3 POC retest TRAIL -0.832R
- 2026-12-29T14:00Z ARKUSDT 1h S4 Sweep+reclaim TRAIL -0.139R
- 2026-12-29T13:00Z EDENUSDT 1h S3 POC retest SL -1.057R
- 2026-12-29T13:00Z EDENUSDT 1h S3 hard SL 3 ATR SL -1.016R
- 2026-12-29T10:00Z EDENUSDT 1h S3 hard SL 3 ATR SL -1.018R
