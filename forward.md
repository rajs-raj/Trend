# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 7.1 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 49 | 34.7 | 0.39 | -19.5 | -0.399 |
| S3 hard SL 3 ATR | 4h | 9 | 22.2 | 0.09 | -4.7 | -0.52 |
| S3 hard SL 3 ATR | all | 58 | 32.8 | 0.35 | -24.2 | -0.417 |
| S3 POC retest | 1h | 49 | 22.4 | 0.24 | -40.9 | -0.835 |
| S3 POC retest | 4h | 9 | 11.1 | 0.04 | -8 | -0.893 |
| S3 POC retest | all | 58 | 20.7 | 0.21 | -48.9 | -0.844 |
| S4 Sweep+reclaim | 1h | 46 | 8.7 | 0.29 | -33.8 | -0.734 |
| S4 Sweep+reclaim | 4h | 5 | 20 | 0.36 | -1.6 | -0.319 |
| S4 Sweep+reclaim | all | 51 | 9.8 | 0.29 | -35.4 | -0.694 |

Last closed trades:
- 2026-12-23T20:00Z PUMPUSDT 1h S4 Sweep+reclaim TRAIL -0.309R
- 2026-12-23T18:00Z WLDUSDT 1h S4 Sweep+reclaim SL -1.325R
- 2026-12-23T14:00Z LUMIAUSDT 1h S4 Sweep+reclaim SL -1.765R
- 2026-12-23T14:00Z RVNUSDT 1h S4 Sweep+reclaim TRAIL -0.132R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 hard SL 3 ATR SL -1.072R
- 2026-12-23T13:00Z NVDABUSDT 1h S3 POC retest SL -1.646R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 hard SL 3 ATR SL -1.037R
- 2026-12-23T13:00Z KORUBUSDT 1h S3 POC retest SL -1.206R
- 2026-12-23T13:00Z INJUSDT 1h S3 hard SL 3 ATR SL -1.042R
- 2026-12-23T13:00Z INJUSDT 1h S3 POC retest SL -1.467R
- 2026-12-23T10:00Z SENTUSDT 1h S4 Sweep+reclaim TRAIL -0.449R
- 2026-12-23T08:00Z SENTUSDT 1h S3 hard SL 3 ATR TRAIL -0.045R
- 2026-12-23T08:00Z SENTUSDT 1h S3 POC retest TRAIL -1.109R
- 2026-12-23T07:00Z TQQQBUSDT 1h S3 hard SL 3 ATR TRAIL +0.542R
- 2026-12-23T06:00Z PREDICTUSDT 1h S3 hard SL 3 ATR SL -1.037R
