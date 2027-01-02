# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 16.1 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 135 | 47.4 | 0.76 | -16.5 | -0.122 |
| S3 hard SL 3 ATR | 4h | 46 | 47.8 | 0.6 | -7.8 | -0.169 |
| S3 hard SL 3 ATR | all | 181 | 47.5 | 0.72 | -24.3 | -0.134 |
| S3 POC retest | 1h | 141 | 41.1 | 0.65 | -43.5 | -0.309 |
| S3 POC retest | 4h | 47 | 38.3 | 0.51 | -14.2 | -0.303 |
| S3 POC retest | all | 188 | 40.4 | 0.63 | -57.7 | -0.307 |
| S4 Sweep+reclaim | 1h | 88 | 19.3 | 0.49 | -38.5 | -0.438 |
| S4 Sweep+reclaim | 4h | 18 | 11.1 | 0.15 | -7.2 | -0.398 |
| S4 Sweep+reclaim | all | 106 | 17.9 | 0.45 | -45.7 | -0.431 |

Last closed trades:
- 2027-01-02T00:00Z 币安人生USDT 1h S4 Sweep+reclaim TRAIL -0.473R
- 2027-01-01T23:00Z VTHOUSDT 1h S3 hard SL 3 ATR TARGET +3.948R
- 2027-01-01T23:00Z VTHOUSDT 1h S3 POC retest TARGET +5.922R
- 2027-01-01T23:00Z SKHYBUSDT 1h S4 Sweep+reclaim SL -1.662R
- 2027-01-01T21:00Z PARTIUSDT 1h S3 hard SL 3 ATR TRAIL +0.577R
- 2027-01-01T21:00Z PARTIUSDT 1h S3 POC retest TRAIL +0.312R
- 2027-01-01T19:00Z PROMUSDT 1h S4 Sweep+reclaim SL -1.114R
- 2027-01-01T17:00Z RWUSDUSDT 1h S3 POC retest SL -5.966R
- 2027-01-01T08:00Z TRXUSDT 1h S3 hard SL 3 ATR TRAIL -0.384R
- 2027-01-01T08:00Z TRXUSDT 1h S3 POC retest TRAIL -0.275R
- 2027-01-01T08:00Z POLUSDT 1h S3 POC retest SL -1.172R
- 2027-01-01T08:00Z ENAUSDT 4h S3 hard SL 3 ATR SL -1.019R
- 2027-01-01T08:00Z ENAUSDT 4h S3 POC retest SL -1.269R
- 2027-01-01T02:00Z UNIUSDT 1h S3 hard SL 3 ATR TRAIL -0.055R
- 2027-01-01T02:00Z HYPEUSDT 1h S3 hard SL 3 ATR TRAIL +0.656R
