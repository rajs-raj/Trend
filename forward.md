# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 10.0 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 67 | 40.3 | 0.44 | -23.1 | -0.345 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 83 | 38.6 | 0.4 | -30.3 | -0.365 |
| S3 POC retest | 1h | 69 | 30.4 | 0.32 | -46 | -0.667 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 88 | 27.3 | 0.28 | -60.6 | -0.689 |
| S4 Sweep+reclaim | 1h | 55 | 18.2 | 0.35 | -31.2 | -0.567 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 63 | 19 | 0.36 | -32.7 | -0.518 |

Last closed trades:
- 2026-12-26T10:00Z PENGUUSDT 1h S4 Sweep+reclaim TRAIL -0.199R
- 2026-12-26T06:00Z LSKUSDT 1h S3 POC retest SL -1.328R
- 2026-12-26T06:00Z LSKUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-25T21:00Z BTCUSDT 1h S3 POC retest SL -1.135R
- 2026-12-25T21:00Z PEPEUSDT 1h S3 hard SL 3 ATR SL -1.055R
- 2026-12-25T21:00Z PEPEUSDT 1h S3 POC retest SL -1.146R
- 2026-12-25T19:00Z MONUSDT 1h S3 hard SL 3 ATR TRAIL +0.072R
- 2026-12-25T19:00Z MONUSDT 1h S3 POC retest TRAIL +0.057R
- 2026-12-25T14:00Z PORTOUSDT 1h S3 hard SL 3 ATR TRAIL -0.051R
- 2026-12-25T14:00Z PORTOUSDT 1h S3 POC retest TRAIL -1.302R
- 2026-12-25T07:00Z 币安人生USDT 1h S3 hard SL 3 ATR TRAIL +0.961R
- 2026-12-25T07:00Z 币安人生USDT 1h S3 POC retest TRAIL +1.686R
- 2026-12-25T05:00Z BCHUSDT 1h S3 hard SL 3 ATR TRAIL +0.307R
- 2026-12-25T05:00Z BCHUSDT 1h S3 POC retest TRAIL +0.158R
- 2026-12-25T05:00Z FILUSDT 1h S3 hard SL 3 ATR TRAIL +0.076R
