# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 10.3 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 70 | 40 | 0.43 | -24 | -0.343 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 86 | 38.4 | 0.39 | -31.2 | -0.363 |
| S3 POC retest | 1h | 73 | 30.1 | 0.31 | -48.8 | -0.668 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 92 | 27.2 | 0.28 | -63.4 | -0.689 |
| S4 Sweep+reclaim | 1h | 57 | 17.5 | 0.33 | -34.3 | -0.602 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 65 | 18.5 | 0.34 | -35.7 | -0.55 |

Last closed trades:
- 2026-12-27T13:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -1.678R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 POC retest SL -1.623R
- 2026-12-27T05:00Z LSKUSDT 1h S4 Sweep+reclaim SL -1.398R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 hard SL 3 ATR SL -1.029R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 POC retest SL -1.159R
- 2026-12-27T02:00Z CFXUSDT 1h S3 hard SL 3 ATR TRAIL -0.087R
- 2026-12-27T02:00Z CFXUSDT 1h S3 POC retest TRAIL -0.242R
- 2026-12-26T10:00Z PENGUUSDT 1h S4 Sweep+reclaim TRAIL -0.199R
- 2026-12-26T10:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.228R
- 2026-12-26T10:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.29R
- 2026-12-26T06:00Z LSKUSDT 1h S3 POC retest SL -1.328R
- 2026-12-26T06:00Z LSKUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-25T21:00Z BTCUSDT 1h S3 POC retest SL -1.135R
- 2026-12-25T21:00Z PEPEUSDT 1h S3 hard SL 3 ATR SL -1.055R
- 2026-12-25T21:00Z PEPEUSDT 1h S3 POC retest SL -1.146R
