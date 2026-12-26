# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 8.9 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 62 | 38.7 | 0.42 | -22.6 | -0.364 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 78 | 37.2 | 0.38 | -29.8 | -0.381 |
| S3 POC retest | 1h | 63 | 28.6 | 0.3 | -45 | -0.714 |
| S3 POC retest | 4h | 18 | 11.1 | 0.04 | -16.4 | -0.909 |
| S3 POC retest | all | 81 | 24.7 | 0.24 | -61.3 | -0.757 |
| S4 Sweep+reclaim | 1h | 52 | 15.4 | 0.34 | -31.6 | -0.608 |
| S4 Sweep+reclaim | 4h | 7 | 14.3 | 0.33 | -1.8 | -0.262 |
| S4 Sweep+reclaim | all | 59 | 15.3 | 0.34 | -33.5 | -0.567 |

Last closed trades:
- 2026-12-25T14:00Z PORTOUSDT 1h S3 hard SL 3 ATR TRAIL -0.051R
- 2026-12-25T14:00Z PORTOUSDT 1h S3 POC retest TRAIL -1.302R
- 2026-12-25T05:00Z BCHUSDT 1h S3 hard SL 3 ATR TRAIL +0.307R
- 2026-12-25T05:00Z BCHUSDT 1h S3 POC retest TRAIL +0.158R
- 2026-12-25T05:00Z FILUSDT 1h S3 hard SL 3 ATR TRAIL +0.076R
- 2026-12-25T05:00Z FILUSDT 1h S3 POC retest TRAIL +0.033R
- 2026-12-25T05:00Z TIAUSDT 1h S3 hard SL 3 ATR TRAIL +0.009R
- 2026-12-25T05:00Z TIAUSDT 1h S3 POC retest TRAIL -0.071R
- 2026-12-25T04:00Z BARDUSDT 1h S3 hard SL 3 ATR TRAIL +1.87R
- 2026-12-25T04:00Z BARDUSDT 1h S3 POC retest TRAIL +1.982R
- 2026-12-24T16:00Z REDUSDT 4h S3 hard SL 3 ATR SL -1.025R
- 2026-12-24T16:00Z REDUSDT 4h S3 POC retest SL -1.229R
- 2026-12-24T14:00Z LTCUSDT 1h S4 Sweep+reclaim TRAIL -0.201R
- 2026-12-24T13:00Z ALGOUSDT 1h S3 hard SL 3 ATR TRAIL +0.042R
- 2026-12-24T13:00Z ALGOUSDT 1h S3 POC retest TRAIL +0.024R
