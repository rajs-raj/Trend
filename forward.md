# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 4.0 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 23 | 39.1 | 0.39 | -10.3 | -0.447 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 30 | 30 | 0.3 | -15.4 | -0.515 |
| S3 POC retest | 1h | 24 | 29.2 | 0.31 | -19.1 | -0.795 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 32 | 21.9 | 0.24 | -27.4 | -0.857 |
| S4 Sweep+reclaim | 1h | 26 | 11.5 | 0.3 | -25.5 | -0.981 |
| S4 Sweep+reclaim | 4h | 2 | 0 | 0 | -1.1 | -0.542 |
| S4 Sweep+reclaim | all | 28 | 10.7 | 0.29 | -26.6 | -0.95 |

Last closed trades:
- 2026-12-21T01:00Z GOOGLBUSDT 1h S4 Sweep+reclaim TARGET +4.877R
- 2026-12-21T00:00Z RVNUSDT 1h S3 hard SL 3 ATR TRAIL +0.167R
- 2026-12-21T00:00Z RVNUSDT 1h S3 POC retest TRAIL +0.194R
- 2026-12-21T00:00Z SKHYBUSDT 1h S3 hard SL 3 ATR SL -1.112R
- 2026-12-21T00:00Z SKHYBUSDT 1h S3 POC retest SL -1.271R
- 2026-12-20T23:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -2.051R
- 2026-12-20T23:00Z SOXSBUSDT 1h S4 Sweep+reclaim SL -2.073R
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.143R
- 2026-12-20T23:00Z DRAMBUSDT 1h S3 POC retest SL -2.092R
- 2026-12-20T23:00Z INTCBUSDT 1h S4 Sweep+reclaim SL -1.493R
- 2026-12-20T23:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.059R
- 2026-12-20T23:00Z KORUBUSDT 1h S3 POC retest SL -1.398R
- 2026-12-20T23:00Z NBISBUSDT 1h S4 Sweep+reclaim TARGET +5.067R
- 2026-12-20T22:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.077R
- 2026-12-20T22:00Z KORUBUSDT 1h S3 POC retest SL -1.44R
