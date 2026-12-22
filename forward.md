# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 5.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 37 | 35.1 | 0.39 | -16.2 | -0.437 |
| S3 hard SL 3 ATR | 4h | 7 | 0 | 0 | -5.2 | -0.737 |
| S3 hard SL 3 ATR | all | 44 | 29.5 | 0.32 | -21.3 | -0.485 |
| S3 POC retest | 1h | 40 | 25 | 0.27 | -32.5 | -0.813 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 48 | 20.8 | 0.22 | -40.9 | -0.851 |
| S4 Sweep+reclaim | 1h | 35 | 8.6 | 0.26 | -30.8 | -0.88 |
| S4 Sweep+reclaim | 4h | 3 | 0 | 0 | -1.3 | -0.428 |
| S4 Sweep+reclaim | all | 38 | 7.9 | 0.25 | -32.1 | -0.845 |

Last closed trades:
- 2026-12-22T14:00Z DRAMBUSDT 1h S4 Sweep+reclaim TRAIL -0.233R
- 2026-12-22T10:00Z LTCUSDT 1h S3 POC retest SL -1.357R
- 2026-12-22T07:00Z TAOUSDT 1h S4 Sweep+reclaim TRAIL -0.347R
- 2026-12-22T06:00Z DASHUSDT 1h S4 Sweep+reclaim TRAIL -0.501R
- 2026-12-22T05:00Z BTCUSDT 1h S3 hard SL 3 ATR SL -1.073R
- 2026-12-22T05:00Z BTCUSDT 1h S3 POC retest SL -2.818R
- 2026-12-22T02:00Z PENGUUSDT 1h S4 Sweep+reclaim SL -1.287R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 hard SL 3 ATR SL -1.027R
- 2026-12-21T20:00Z SOXLBUSDT 1h S3 POC retest SL -1.081R
- 2026-12-21T20:00Z SOXSBUSDT 1h S3 hard SL 3 ATR SL -1.03R
- 2026-12-21T20:00Z SOXSBUSDT 1h S3 POC retest SL -1.143R
- 2026-12-21T20:00Z INTCBUSDT 1h S3 hard SL 3 ATR SL -1.07R
- 2026-12-21T20:00Z INTCBUSDT 1h S3 POC retest SL -1.449R
- 2026-12-21T15:00Z BNCBUSDT 1h S4 Sweep+reclaim TRAIL -0.108R
- 2026-12-21T14:00Z SPCXBUSDT 1h S4 Sweep+reclaim TRAIL -0.374R
