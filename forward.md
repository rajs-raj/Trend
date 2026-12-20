# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 2.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 9 | 55.6 | 0.78 | -0.9 | -0.103 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 16 | 31.3 | 0.35 | -6.1 | -0.38 |
| S3 POC retest | 1h | 10 | 30 | 0.27 | -5.7 | -0.568 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 18 | 16.7 | 0.13 | -14 | -0.78 |
| S4 Sweep+reclaim | 1h | 15 | 6.7 | 0.13 | -6.6 | -0.443 |
| S4 Sweep+reclaim | 4h | 1 | 0 | 0 | -0.4 | -0.378 |
| S4 Sweep+reclaim | all | 16 | 6.3 | 0.12 | -7 | -0.439 |

Last closed trades:
- 2026-12-19T17:00Z GRAMUSDT 1h S3 POC retest SL -1.122R
- 2026-12-19T15:00Z FRAXUSDT 1h S3 POC retest SL -1.138R
- 2026-12-19T12:00Z WOOUSDT 1h S4 Sweep+reclaim TRAIL -0.686R
- 2026-12-19T08:00Z MMTUSDT 4h S3 hard SL 3 ATR TRAIL -0.009R
- 2026-12-19T08:00Z MMTUSDT 4h S3 POC retest TRAIL -0.676R
- 2026-12-19T04:00Z MMTUSDT 1h S3 hard SL 3 ATR TRAIL +0.808R
- 2026-12-19T04:00Z MMTUSDT 1h S3 POC retest TRAIL +0.666R
- 2026-12-19T01:00Z OPUSDT 1h S3 hard SL 3 ATR SL -1.05R
- 2026-12-19T01:00Z OPUSDT 1h S3 POC retest SL -1.354R
- 2026-12-19T00:00Z FFUSDT 4h S3 POC retest SL -1.118R
- 2026-12-19T00:00Z FFUSDT 4h S3 hard SL 3 ATR SL -1.011R
- 2026-12-18T19:00Z MMTUSDT 1h S4 Sweep+reclaim TRAIL -0.679R
- 2026-12-18T16:00Z FFUSDT 1h S4 Sweep+reclaim TRAIL -0.355R
- 2026-12-18T16:00Z EDENUSDT 1h S4 Sweep+reclaim TRAIL -0.126R
- 2026-12-18T15:00Z SOXLBUSDT 1h S4 Sweep+reclaim TRAIL +1R
