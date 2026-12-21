# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 3.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 19 | 42.1 | 0.66 | -3.3 | -0.171 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 26 | 30.8 | 0.43 | -8.4 | -0.324 |
| S3 POC retest | 1h | 21 | 28.6 | 0.34 | -16.6 | -0.791 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 29 | 20.7 | 0.25 | -25 | -0.861 |
| S4 Sweep+reclaim | 1h | 24 | 4.2 | 0.03 | -35.5 | -1.477 |
| S4 Sweep+reclaim | 4h | 2 | 0 | 0 | -1.1 | -0.542 |
| S4 Sweep+reclaim | all | 26 | 3.8 | 0.03 | -36.5 | -1.405 |

Last closed trades:
- 2026-12-20T23:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -2.051R
- 2026-12-20T23:00Z SOXSBUSDT 1h S4 Sweep+reclaim SL -2.073R
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.143R
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 POC retest SL -2.092R
- 2026-12-20T23:00Z INTCBUSDT 1h S4 Sweep+reclaim SL -1.493R
- 2026-12-20T22:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.077R
- 2026-12-20T22:00Z KORUBUSDT 1h S3 POC retest SL -1.44R
- 2026-12-20T14:00Z UUSDT 1h S4 Sweep+reclaim TRAIL -14.822R
- 2026-12-20T13:00Z HYPEUSDT 1h S3 POC retest SL -1.145R
- 2026-12-20T13:00Z DRAMBUSDT 1h S4 Sweep+reclaim SL -2.584R
- 2026-12-20T13:00Z HBARUSDT 1h S3 hard SL 3 ATR SL -1.079R
- 2026-12-20T13:00Z HBARUSDT 1h S3 POC retest SL -1.232R
- 2026-12-20T13:00Z RVNUSDT 1h S4 Sweep+reclaim SL -1.573R
- 2026-12-20T13:00Z TQQQBUSDT 1h S4 Sweep+reclaim SL -1.982R
- 2026-12-20T13:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.71R
