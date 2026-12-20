# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 3.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 15 | 53.3 | 1.02 | 0.1 | 0.007 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 22 | 36.4 | 0.56 | -5.1 | -0.23 |
| S3 POC retest | 1h | 18 | 33.3 | 0.42 | -11.6 | -0.642 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 26 | 23.1 | 0.3 | -19.9 | -0.766 |
| S4 Sweep+reclaim | 1h | 20 | 5 | 0.06 | -15 | -0.751 |
| S4 Sweep+reclaim | 4h | 2 | 0 | 0 | -1.1 | -0.542 |
| S4 Sweep+reclaim | all | 22 | 4.5 | 0.06 | -16.1 | -0.732 |

Last closed trades:
- 2026-12-20T13:00Z HYPEUSDT 1h S3 POC retest SL -1.145R
- 2026-12-20T13:00Z DRAMBUSDT 1h S4 Sweep+reclaim SL -2.584R
- 2026-12-20T13:00Z HBARUSDT 1h S3 hard SL 3 ATR SL -1.079R
- 2026-12-20T13:00Z HBARUSDT 1h S3 POC retest SL -1.232R
- 2026-12-20T13:00Z RVNUSDT 1h S4 Sweep+reclaim SL -1.573R
- 2026-12-20T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim SL -1.982R
- 2026-12-20T13:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.71R
- 2026-12-20T13:00Z ASTERUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-20T13:00Z ASTERUSDT 1h S3 POC retest SL -1.346R
- 2026-12-19T17:00Z GRAMUSDT 1h S3 POC retest SL -1.122R
- 2026-12-19T15:00Z FRAXUSDT 1h S3 POC retest SL -1.138R
- 2026-12-19T15:00Z FRAXUSDT 1h S3 hard SL 3 ATR TRAIL -0.014R
- 2026-12-19T13:00Z STRKUSDT 1h S4 Sweep+reclaim TRAIL -0.525R
- 2026-12-19T12:00Z WOOUSDT 1h S4 Sweep+reclaim TRAIL -0.686R
- 2026-12-19T12:00Z PROMUSDT 4h S4 Sweep+reclaim TRAIL -0.707R
