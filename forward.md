# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 4.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 26 | 38.5 | 0.38 | -11.9 | -0.456 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 33 | 30.3 | 0.3 | -17 | -0.516 |
| S3 POC retest | 1h | 29 | 27.6 | 0.27 | -23.8 | -0.821 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 37 | 21.6 | 0.21 | -32.2 | -0.87 |
| S4 Sweep+reclaim | 1h | 29 | 10.3 | 0.28 | -28 | -0.964 |
| S4 Sweep+reclaim | 4h | 2 | 0 | 0 | -1.1 | -0.542 |
| S4 Sweep+reclaim | all | 31 | 9.7 | 0.27 | -29 | -0.937 |

Last closed trades:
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
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.143R
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 POC retest SL -2.092R
- 2026-12-20T23:00Z INTCBUSDT 1h S4 Sweep+reclaim SL -1.493R
