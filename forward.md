# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 13.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 113 | 45.1 | 0.74 | -15.4 | -0.137 |
| S3 hard SL 3 ATR | 4h | 30 | 56.7 | 0.66 | -3.2 | -0.105 |
| S3 hard SL 3 ATR | all | 143 | 47.6 | 0.73 | -18.6 | -0.13 |
| S3 POC retest | 1h | 112 | 37.5 | 0.62 | -37.5 | -0.335 |
| S3 POC retest | 4h | 30 | 36.7 | 0.38 | -10.8 | -0.362 |
| S3 POC retest | all | 142 | 37.3 | 0.58 | -48.3 | -0.34 |
| S4 Sweep+reclaim | 1h | 71 | 18.3 | 0.42 | -33.7 | -0.475 |
| S4 Sweep+reclaim | 4h | 15 | 13.3 | 0.18 | -5.9 | -0.395 |
| S4 Sweep+reclaim | all | 86 | 17.4 | 0.4 | -39.6 | -0.461 |

Last closed trades:
- 2026-12-30T15:00Z XRPUSDT 1h S3 hard SL 3 ATR TRAIL -0.092R
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 hard SL 3 ATR SL -1.075R
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 POC retest SL -1.777R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 hard SL 3 ATR SL -1.039R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 POC retest SL -1.732R
- 2026-12-30T14:00Z SOXLBUSDT 1h S3 hard SL 3 ATR TRAIL +0.817R
- 2026-12-30T14:00Z SOXSBUSDT 1h S3 hard SL 3 ATR TRAIL +0.845R
- 2026-12-30T12:00Z OPUSDT 1h S4 Sweep+reclaim SL -1.194R
- 2026-12-30T09:00Z DASHUSDT 1h S4 Sweep+reclaim TRAIL -0.582R
- 2026-12-30T08:00Z REDUSDT 1h S3 hard SL 3 ATR TARGET +3.98R
- 2026-12-30T08:00Z REDUSDT 1h S3 POC retest TARGET +5.97R
- 2026-12-30T05:00Z NEARUSDT 1h S3 hard SL 3 ATR TRAIL +0.64R
- 2026-12-30T00:00Z NEARUSDT 4h S4 Sweep+reclaim SL -1.299R
- 2026-12-29T20:00Z PARTIUSDT 1h S3 POC retest SL -1.099R
- 2026-12-29T16:00Z ALGOUSDT 1h S3 hard SL 3 ATR TRAIL +0.275R
