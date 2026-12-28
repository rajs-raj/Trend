# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 11.0 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 79 | 41.8 | 0.48 | -23.8 | -0.301 |
| S3 hard SL 3 ATR | 4h | 16 | 31.3 | 0.22 | -7.2 | -0.449 |
| S3 hard SL 3 ATR | all | 95 | 40 | 0.44 | -31 | -0.326 |
| S3 POC retest | 1h | 79 | 32.9 | 0.37 | -46.9 | -0.594 |
| S3 POC retest | 4h | 19 | 15.8 | 0.15 | -14.6 | -0.768 |
| S3 POC retest | all | 98 | 29.6 | 0.33 | -61.5 | -0.628 |
| S4 Sweep+reclaim | 1h | 59 | 18.6 | 0.41 | -31.1 | -0.528 |
| S4 Sweep+reclaim | 4h | 8 | 25 | 0.47 | -1.4 | -0.181 |
| S4 Sweep+reclaim | all | 67 | 19.4 | 0.41 | -32.6 | -0.486 |

Last closed trades:
- 2026-12-28T01:00Z GOOGLBUSDT 1h S4 Sweep+reclaim TARGET +4.518R
- 2026-12-27T23:00Z DRAMBUSDT 1h S3 hard SL 3 ATR TRAIL +0.002R
- 2026-12-27T20:00Z APTUSDT 1h S3 hard SL 3 ATR TRAIL -0.068R
- 2026-12-27T20:00Z DRAMBUSDT 1h S3 POC retest SL -2.276R
- 2026-12-27T13:00Z SOXLBUSDT 1h S4 Sweep+reclaim SL -1.678R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 POC retest SL -1.623R
- 2026-12-27T13:00Z DRAMBUSDT 1h S3 hard SL 3 ATR SL -1.414R
- 2026-12-27T09:00Z BNCBUSDT 1h S4 Sweep+reclaim SL -1.371R
- 2026-12-27T06:00Z STRKUSDT 1h S3 hard SL 3 ATR SL -1.027R
- 2026-12-27T06:00Z STRKUSDT 1h S3 POC retest SL -1.1R
- 2026-12-27T06:00Z LSKUSDT 1h S3 hard SL 3 ATR TRAIL +0.997R
- 2026-12-27T06:00Z LSKUSDT 1h S3 POC retest TRAIL +1.186R
- 2026-12-27T05:00Z LSKUSDT 1h S4 Sweep+reclaim SL -1.398R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 hard SL 3 ATR SL -1.029R
- 2026-12-27T04:00Z MIRAUSDT 1h S3 POC retest SL -1.159R
