# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 4.7 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 28 | 35.7 | 0.34 | -14 | -0.499 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 35 | 28.6 | 0.27 | -19.1 | -0.546 |
| S3 POC retest | 1h | 31 | 25.8 | 0.25 | -26.3 | -0.849 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 39 | 20.5 | 0.2 | -34.7 | -0.889 |
| S4 Sweep+reclaim | 1h | 30 | 10 | 0.28 | -28.3 | -0.944 |
| S4 Sweep+reclaim | 4h | 3 | 0 | 0 | -1.3 | -0.428 |
| S4 Sweep+reclaim | all | 33 | 9.1 | 0.27 | -29.6 | -0.897 |

Last closed trades:
- 2026-12-21T14:00Z SPCXBUSDT 1h S4 Sweep+reclaim TRAIL -0.374R
- 2026-12-21T14:00Z SKHYBUSDT 1h S3 POC retest SL -1.363R
- 2026-12-21T08:00Z SENTUSDT 4h S4 Sweep+reclaim TRAIL -0.2R
- 2026-12-21T02:00Z KORUBUSDT 1h S3 hard SL 3 ATR TRAIL +0.528R
- 2026-12-21T02:00Z KORUBUSDT 1h S3 POC retest TRAIL +0.188R
- 2026-12-21T01:00Z GOOGLBUSDT 1h S4 Sweep+reclaim TARGET +4.877R
- 2026-12-21T01:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.225R
- 2026-12-21T01:00Z GRAMUSDT 1h S3 POC retest SL -1.247R
- 2026-12-21T01:00Z SKHYBUSDT 1h S4 Sweep+reclaim TRAIL -1.071R
- 2026-12-21T00:00Z RVNUSDT 1h S3 hard SL 3 ATR TRAIL +0.167R
- 2026-12-21T00:00Z RVNUSDT 1h S3 POC retest TRAIL +0.194R
- 2026-12-21T00:00Z SKHYBUSDT 1h S3 hard SL 3 ATR SL -1.112R
- 2026-12-21T00:00Z SKHYBUSDT 1h S3 POC retest SL -1.271R
- 2026-12-20T23:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -2.051R
- 2026-12-20T23:00Z SOXSBUSDT 1h S4 Sweep+reclaim SL -2.073R
