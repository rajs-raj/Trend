# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 5.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 35 | 37.1 | 0.4 | -15 | -0.43 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 42 | 31 | 0.34 | -20.2 | -0.481 |
| S3 POC retest | 1h | 37 | 27 | 0.3 | -28.1 | -0.759 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 45 | 22.2 | 0.25 | -36.4 | -0.81 |
| S4 Sweep+reclaim | 1h | 33 | 9.1 | 0.27 | -30.1 | -0.911 |
| S4 Sweep+reclaim | 4h | 3 | 0 | 0 | -1.3 | -0.428 |
| S4 Sweep+reclaim | all | 36 | 8.3 | 0.26 | -31.4 | -0.871 |

Last closed trades:
- 2026-12-22T07:00Z TAOUSDT 1h S4 Sweep+reclaim TRAIL -0.347R
- 2026-12-22T02:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.287R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 hard SL 3 ATR SL -1.027R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 POC retest SL -1.081R
- 2026-12-21T20:00Z SOXSBUSDT 1h S3 hard SL 3 ATR SL -1.03R
- 2026-12-21T20:00Z SOXSBUSDT 1h S3 POC retest SL -1.143R
- 2026-12-21T20:00Z INTCBUSDT 1h S3 hard SL 3 ATR SL -1.07R
- 2026-12-21T20:00Z INTCBUSDT 1h S3 POC retest SL -1.449R
- 2026-12-21T15:00Z BNCBUSDT 1h S4 Sweep+reclaim TRAIL -0.108R
- 2026-12-21T14:00Z SPCXBUSDT 1h S4 Sweep+reclaim TRAIL -0.374R
- 2026-12-21T14:00Z SKHYBUSDT 1h S3 POC retest SL -1.363R
- 2026-12-21T14:00Z SKHYBUSDT 1h S3 hard SL 3 ATR TRAIL +1.149R
- 2026-12-21T08:00Z SENTUSDT 4h S4 Sweep+reclaim TRAIL -0.2R
- 2026-12-21T02:00Z KORUBUSDT 1h S3 hard SL 3 ATR TRAIL +0.528R
- 2026-12-21T02:00Z KORUBUSDT 1h S3 POC retest TRAIL +0.188R
