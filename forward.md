# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 6.8 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 47 | 36.2 | 0.41 | -17.4 | -0.371 |
| S3 hard SL 3 ATR | 4h | 9 | 22.2 | 0.09 | -4.7 | -0.52 |
| S3 hard SL 3 ATR | all | 56 | 33.9 | 0.37 | -22.1 | -0.395 |
| S3 POC retest | 1h | 47 | 23.4 | 0.25 | -38.3 | -0.814 |
| S3 POC retest | 4h | 9 | 11.1 | 0.04 | -8 | -0.893 |
| S3 POC retest | all | 56 | 21.4 | 0.22 | -46.3 | -0.827 |
| S4 Sweep+reclaim | 1h | 44 | 9.1 | 0.29 | -32.3 | -0.735 |
| S4 Sweep+reclaim | 4h | 5 | 20 | 0.36 | -1.6 | -0.319 |
| S4 Sweep+reclaim | all | 49 | 10.2 | 0.3 | -33.9 | -0.692 |

Last closed trades:
- 2026-12-23T20:00Z PUMPUSDT 1h S4 Sweep+reclaim TRAIL -0.309R
- 2026-12-23T14:00Z LUMIAUSDT 1h S4 Sweep+reclaim SL -1.765R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 hard SL 3 ATR SL -1.072R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 POC retest SL -1.646R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.037R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 POC retest SL -1.206R
- 2026-12-23T10:00Z SENTUSDT 1h S4 Sweep+reclaim TRAIL -0.449R
- 2026-12-23T08:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL -0.045R
- 2026-12-23T08:00Z SENTUSDT 1h S3 POC retest TRAIL -1.109R
- 2026-12-23T07:00Z TQQQBUSDT 1h S3 hard SL 3 ATR TRAIL +0.542R
- 2026-12-23T06:00Z PREDICTUSDT 1h S3 hard SL 3 ATR SL -1.037R
- 2026-12-23T06:00Z PREDICTUSDT 1h S3 POC retest SL -1.476R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 hard SL 3 ATR TRAIL -0.032R
- 2026-12-23T00:00Z PUMPUSDT 1h S3 POC retest TRAIL -0.196R
- 2026-12-22T20:00Z MSTRBUSDT 1h S3 hard SL 3 ATR TRAIL +0.657R
