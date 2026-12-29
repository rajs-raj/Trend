# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 12.4 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 97 | 44.3 | 0.67 | -17 | -0.175 |
| S3 hard SL 3 ATR | 4h | 27 | 51.9 | 0.58 | -3.9 | -0.146 |
| S3 hard SL 3 ATR | all | 124 | 46 | 0.66 | -20.9 | -0.169 |
| S3 POC retest | 1h | 101 | 37.6 | 0.57 | -38.5 | -0.381 |
| S3 POC retest | 4h | 28 | 32.1 | 0.34 | -11.6 | -0.414 |
| S3 POC retest | all | 129 | 36.4 | 0.53 | -50.1 | -0.388 |
| S4 Sweep+reclaim | 1h | 66 | 18.2 | 0.41 | -33.1 | -0.501 |
| S4 Sweep+reclaim | 4h | 10 | 20 | 0.29 | -3.2 | -0.317 |
| S4 Sweep+reclaim | all | 76 | 18.4 | 0.41 | -36.2 | -0.477 |

Last closed trades:
- 2026-12-29T13:00Z EDENUSDT 1h S3 POC retest SL -1.057R
- 2026-12-29T10:00Z EDENUSDT 1h S3 hard SL 3 ATR SL -1.018R
- 2026-12-29T10:00Z EDENUSDT 1h S3 POC retest SL -1.797R
- 2026-12-29T08:00Z MMTUSDT 1h S4 Sweep+reclaim SL -1.207R
- 2026-12-29T00:00Z KORUBUSDT 1h S4 Sweep+reclaim TRAIL -0.398R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 hard SL 3 ATR SL -1.011R
- 2026-12-28T22:00Z FRAXUSDT 1h S3 POC retest SL -1.363R
- 2026-12-28T22:00Z MORPHOUSDT 1h S4 Sweep+reclaim TRAIL -0.113R
- 2026-12-28T20:00Z UNIUSDT 4h S3 hard SL 3 ATR TRAIL -0.026R
- 2026-12-28T20:00Z UNIUSDT 4h S3 POC retest TRAIL -0.129R
- 2026-12-28T20:00Z MORPHOUSDT 4h S4 Sweep+reclaim SL -1.126R
- 2026-12-28T14:00Z SPCXBUSDT 1h S3 hard SL 3 ATR SL -1.099R
- 2026-12-28T14:00Z SPCXBUSDT 1h S3 POC retest SL -2.024R
- 2026-12-28T13:00Z PREDICTUSDT 1h S4 Sweep+reclaim SL -1.219R
- 2026-12-28T12:00Z ALGOUSDT 1h S3 hard SL 3 ATR SL -1.041R
