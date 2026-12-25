# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 8.2 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 58 | 36.2 | 0.37 | -24.5 | -0.422 |
| S3 hard SL 3 ATR | 4h | 13 | 23.1 | 0.11 | -7.4 | -0.566 |
| S3 hard SL 3 ATR | all | 71 | 33.8 | 0.32 | -31.8 | -0.448 |
| S3 POC retest | 1h | 58 | 25.9 | 0.27 | -45.8 | -0.789 |
| S3 POC retest | 4h | 13 | 7.7 | 0.02 | -12.9 | -0.995 |
| S3 POC retest | all | 71 | 22.5 | 0.23 | -58.7 | -0.827 |
| S4 Sweep+reclaim | 1h | 51 | 13.7 | 0.3 | -33.3 | -0.653 |
| S4 Sweep+reclaim | 4h | 7 | 14.3 | 0.33 | -1.8 | -0.262 |
| S4 Sweep+reclaim | all | 58 | 13.8 | 0.31 | -35.1 | -0.606 |

Last closed trades:
- 2026-12-25T05:00Z BCHUSDT 1h S3 hard SL 3 ATR TRAIL +0.307R
- 2026-12-24T16:00Z REDUSDT 4h S3 hard SL 3 ATR SL -1.025R
- 2026-12-24T16:00Z REDUSDT 4h S3 POC retest SL -1.229R
- 2026-12-24T14:00Z LTCUSDT 1h S4 Sweep+reclaim TRAIL -0.201R
- 2026-12-24T13:00Z ALGOUSDT 1h S3 hard SL 3 ATR TRAIL +0.042R
- 2026-12-24T13:00Z ALGOUSDT 1h S3 POC retest TRAIL +0.024R
- 2026-12-24T08:00Z OPGUSDT 4h S3 POC retest SL -1.115R
- 2026-12-24T00:00Z PROMUSDT 1h S3 hard SL 3 ATR SL -1.057R
- 2026-12-24T00:00Z PROMUSDT 1h S3 POC retest SL -1.115R
- 2026-12-23T23:00Z UUSDT 1h S3 hard SL 3 ATR TRAIL -3.707R
- 2026-12-23T23:00Z UUSDT 1h S3 POC retest TRAIL -5.649R
- 2026-12-23T21:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL +1.068R
- 2026-12-23T21:00Z APTUSDT 1h S3 hard SL 3 ATR SL -1.054R
- 2026-12-23T21:00Z APTUSDT 1h S3 POC retest SL -1.094R
- 2026-12-23T21:00Z SENTUSDT 1h S3 POC retest TRAIL +1.849R
