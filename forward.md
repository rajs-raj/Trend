# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 11.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 83 | 44.6 | 0.63 | -17 | -0.205 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 99 | 42.4 | 0.56 | -24.2 | -0.244 |
| S3 POC retest | 1h | 82 | 34.1 | 0.46 | -40.5 | -0.494 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 101 | 30.7 | 0.4 | -55.1 | -0.546 |
| S4 Sweep+reclaim | 1h | 62 | 17.7 | 0.39 | -33.4 | -0.538 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 70 | 18.6 | 0.39 | -34.8 | -0.497 |

Last closed trades:
- 2026-12-28T13:00Z PREDICTUSDT 1h S4 Sweep+reclaim SL -1.219R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 hard SL 3 ATR TARGET +3.964R
- 2026-12-28T11:00Z FRAXUSDT 1h S3 POC retest TARGET +5.946R
- 2026-12-28T09:00Z FRAXUSDT 1h S4 Sweep+reclaim TRAIL -0.857R
- 2026-12-28T07:00Z 币安人生USDT 1h S4 Sweep+reclaim TRAIL -0.161R
- 2026-12-28T01:00Z GOOGLBUSDT 1h S4 Sweep+reclaim TARGET +4.518R
- 2026-12-27T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR TRAIL +0.002R
- 2026-12-27T23:00Z DRAMBUSDT 1h S3 POC retest TRAIL +1.506R
- 2026-12-27T20:00Z APTUSDT 1h S3 hard SL 3 ATR TRAIL -0.068R
- 2026-12-27T20:00Z DRAMBUSDT 1h S3 POC retest SL -2.276R
- 2026-12-27T20:00Z QNTUSDT 1h S3 hard SL 3 ATR TRAIL +0.85R
- 2026-12-27T20:00Z ICPUSDT 1h S3 hard SL 3 ATR TRAIL +0.799R
- 2026-12-27T13:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -1.678R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 POC retest SL -1.623R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.414R
