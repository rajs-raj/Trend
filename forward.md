# Forward test (live paper trading, real Binance candles)
Started 2026-12-17T08:12Z, running 13.8 days. 100 coins (list fixed at start). Fee 0.1% per side included, no slippage. Only trades that OPENED after the start count.
Do NOT judge before ~50 closed trades per setting. Before that, any result is mostly luck.

| Setting | TF | Trades | Win % | PF | Net R | Avg R |
|---|---|---|---|---|---|---|
| S3 hard SL 3 ATR | 1h | 118 | 44.9 | 0.65 | -23.7 | -0.201 |
| S3 hard SL 3 ATR | 4h | 30 | 56.7 | 0.66 | -3.2 | -0.105 |
| S3 hard SL 3 ATR | all | 148 | 47.3 | 0.65 | -26.9 | -0.181 |
| S3 POC retest | 1h | 118 | 37.3 | 0.57 | -46 | -0.39 |
| S3 POC retest | 4h | 31 | 38.7 | 0.4 | -10.7 | -0.344 |
| S3 POC retest | all | 149 | 37.6 | 0.54 | -56.7 | -0.38 |
| S4 Sweep+reclaim | 1h | 73 | 17.8 | 0.38 | -40.8 | -0.558 |
| S4 Sweep+reclaim | 4h | 15 | 13.3 | 0.18 | -5.9 | -0.395 |
| S4 Sweep+reclaim | all | 88 | 17 | 0.36 | -46.7 | -0.53 |

Last closed trades:
- 2026-12-30T17:00Z UUSDT 1h S3 hard SL 3 ATR TRAIL -6.389R
- 2026-12-30T15:00Z XRPUSDT 1h S3 hard SL 3 ATR TRAIL -0.092R
- 2026-12-30T15:00Z XRPUSDT 1h S3 POC retest TRAIL -0.513R
- 2026-12-30T15:00Z RWUSDUSDT 1h S4 Sweep+reclaim SL -6.605R
- 2026-12-30T15:00Z FETUSDT 1h S3 hard SL 3 ATR TRAIL +0.112R
- 2026-12-30T15:00Z FETUSDT 1h S3 POC retest TRAIL +0.027R
- 2026-12-30T15:00Z PLUMEUSDT 1h S3 hard SL 3 ATR TRAIL +0.113R
- 2026-12-30T15:00Z PLUMEUSDT 1h S3 POC retest TRAIL +0.12R
- 2026-12-30T15:00Z MORPHOUSDT 1h S3 hard SL 3 ATR SL -1.057R
- 2026-12-30T15:00Z MORPHOUSDT 1h S3 POC retest SL -1.831R
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 hard SL 3 ATR SL -1.075R
- 2026-12-30T14:00Z SNDKBUSDT 1h S3 POC retest SL -1.777R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 hard SL 3 ATR SL -1.039R
- 2026-12-30T14:00Z SNXXBUSDT 1h S3 POC retest SL -1.732R
- 2026-12-30T14:00Z SOXLBUSDT 1h S3 hard SL 3 ATR TRAIL +0.817R
