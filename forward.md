# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 6.6 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 46 | 34.8 | 0.4 | -18 | -0.391 |
| S3 hard SL 3 ATR | 4h | 8 | 12.5 | 0.04 | -5 | -0.619 |
| S3 hard SL 3 ATR | all | 54 | 31.5 | 0.34 | -22.9 | -0.425 |
| S3 POC retest | 1h | 47 | 23.4 | 0.25 | -38.3 | -0.814 |
| S3 POC retest | 4h | 8 | 0 | 0 | -8.4 | -1.045 |
| S3 POC retest | all | 55 | 20 | 0.21 | -46.6 | -0.848 |
| S4 Sweep+reclaim | 1h | 43 | 9.3 | 0.3 | -32 | -0.745 |
| S4 Sweep+reclaim | 4h | 5 | 20 | 0.36 | -1.6 | -0.319 |
| S4 Sweep+reclaim | all | 48 | 10.4 | 0.3 | -33.6 | -0.7 |

Last closed trades:
- 2026-12-23T14:00Z LUMIAUSDT 1h S4 Sweep+reclaim SL -1.765R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 hard SL 3 ATR SL -1.072R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 POC retest SL -1.646R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.037R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 POC retest SL -1.206R
- 2026-12-23T10:00Z SENTUSDT 1h S4 Sweep+reclaim TRAIL -0.449R
- 2026-12-23T08:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL -0.045R
- 2026-12-23T08:00Z SENTUSDT 1h S3 POC retest TRAIL -1.109R
- 2026-12-23T06:00Z PREDICTUSDT 1h S3 hard SL 3 ATR SL -1.037R
- 2026-12-23T06:00Z PREDICTUSDT 1h S3 POC retest SL -1.476R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 hard SL 3 ATR TRAIL -0.032R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 POC retest TRAIL -0.196R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.657R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 POC retest TRAIL +0.819R
- 2026-12-22T18:00Z GOOGLBUSDT 1h S3 hard SL 3 ATR TRAIL -0.121R
