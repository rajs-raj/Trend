# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 9.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 65 | 40 | 0.42 | -23 | -0.354 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 81 | 38.3 | 0.39 | -30.2 | -0.373 |
| S3 POC retest | 1h | 67 | 29.9 | 0.3 | -46.6 | -0.695 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 86 | 26.7 | 0.27 | -61.2 | -0.711 |
| S4 Sweep+reclaim | 1h | 54 | 16.7 | 0.34 | -31.6 | -0.585 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 62 | 17.7 | 0.35 | -33 | -0.533 |

Last closed trades:
- 2026-12-26T10:00Z PENGUUSDT 1h S4 Sweep+reclaim TRAIL -0.199R
- 2026-12-26T06:00Z LSKUSDT 1h S3 POC retest SL -1.328R
- 2026-12-26T06:00Z LSKUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-25T21:00Z BTCUSDT 1h S3 POC retest SL -1.135R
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
