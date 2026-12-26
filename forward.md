# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 9.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 65 | 40 | 0.42 | -23 | -0.354 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 81 | 38.3 | 0.39 | -30.2 | -0.373 |
| S3 POC retest | 1h | 66 | 30.3 | 0.31 | -45.4 | -0.689 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 85 | 27.1 | 0.27 | -60 | -0.706 |
| S4 Sweep+reclaim | 1h | 54 | 16.7 | 0.34 | -31.6 | -0.585 |
| S4 Sweep+reclaim | 4h | 7 | 14.3 | 0.33 | -1.8 | -0.262 |
| S4 Sweep+reclaim | all | 61 | 16.4 | 0.34 | -33.4 | -0.548 |

Last closed trades:
- 2026-12-26T10:00Z PENGUUSDT 1h S4 Sweep+reclaim TRAIL -0.199R
- 2026-12-26T06:00Z LSKUSDT 1h S3 POC retest SL -1.328R
- 2026-12-26T06:00Z LSKUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-25T19:00Z MONUSDT 1h S3 hard SL 3 ATR TRAIL +0.072R
- 2026-12-25T19:00Z MONUSDT 1h S3 POC retest TRAIL +0.057R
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
