# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 3.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 17 | 47.1 | 0.86 | -1 | -0.061 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 24 | 33.3 | 0.51 | -6.2 | -0.258 |
| S3 POC retest | 1h | 19 | 31.6 | 0.39 | -13.1 | -0.688 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 27 | 22.2 | 0.28 | -21.4 | -0.794 |
| S4 Sweep+reclaim | 1h | 21 | 4.8 | 0.03 | -29.8 | -1.421 |
| S4 Sweep+reclaim | 4h | 2 | 0 | 0 | -1.1 | -0.542 |
| S4 Sweep+reclaim | all | 23 | 4.3 | 0.03 | -30.9 | -1.344 |

Last closed trades:
- 2026-12-20T14:00Z UUSDT 1h S4 Sweep+reclaim TRAIL -14.822R
- 2026-12-20T13:00Z HYPEUSDT 1h S3 POC retest SL -1.145R
- 2026-12-20T13:00Z DRAMBUSDT 1h S4 Sweep+reclaim SL -2.584R
- 2026-12-20T13:00Z HBARUSDT 1h S3 hard SL 3 ATR SL -1.079R
- 2026-12-20T13:00Z HBARUSDT 1h S3 POC retest SL -1.232R
- 2026-12-20T13:00Z RVNUSDT 1h S4 Sweep+reclaim SL -1.573R
- 2026-12-20T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim SL -1.982R
- 2026-12-20T13:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.71R
- 2026-12-20T13:00Z ASTERUSDT 1h S3 hard SL 3 ATR SL -1.082R
- 2026-12-20T13:00Z ASTERUSDT 1h S3 POC retest SL -1.346R
- 2026-12-20T13:00Z HYPEUSDT 1h S3 hard SL 3 ATR TRAIL -0.073R
- 2026-12-20T13:00Z TIAUSDT 1h S3 hard SL 3 ATR SL -1.062R
- 2026-12-20T13:00Z TIAUSDT 1h S3 POC retest SL -1.512R
- 2026-12-19T17:00Z GRAMUSDT 1h S3 POC retest SL -1.122R
- 2026-12-19T15:00Z FRAXUSDT 1h S3 POC retest SL -1.138R
