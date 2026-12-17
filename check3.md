# Stop-loss type check on NEW coins (never used when the settings were picked)
Generated 2026-12-17T11:43:00.293Z. Fee 0.1% per side, no slippage, 2 years. Coins ranked 41 to 140 by volume today. Coins that died are missing, so results are a bit flattering.
Rule: a setting only "holds" if PF is above 1.2 overall AND above 1 in all 3 time periods AND has at least 150 trades. Anything less is not proof.
Coins tested: 100

## Timeframe 4h
Data window: 2023-01-14 to 2026-12-17, 98 coins.
- S5 Liquidity sweep+FVG+BOS, hard SL 3 ATR: 4871 trades, win 51.1%, PF 1.05, net 80.3R, avg 0.016R, worst drawdown 101.6R
  periods: 47 trades PF 1.34/4.9R , 1401 trades PF 1.02/10.7R , 3423 trades PF 1.06/64.7R
  => does NOT hold
- S5 hard SL 2 ATR: 5502 trades, win 44.3%, PF 1.04, net 100.6R, avg 0.018R, worst drawdown 171R
  periods: 50 trades PF 1.11/2.5R , 1572 trades PF 1.14/95.2R , 3880 trades PF 1/2.9R
  => does NOT hold
- S5 hard SL 3 ATR + strong candle: 1881 trades, win 48.5%, PF 1.09, net 58.6R, avg 0.031R, worst drawdown 78.8R
  periods: 18 trades PF 1.44/2.3R , 535 trades PF 1/-0.7R , 1328 trades PF 1.13/57.1R
  => does NOT hold

## Timeframe 1h
Data window: 2023-01-14 to 2026-12-17, 99 coins.
- S5 Liquidity sweep+FVG+BOS, hard SL 3 ATR: 19245 trades, win 48.4%, PF 0.92, net -572.6R, avg -0.03R, worst drawdown 782.5R
  periods: 198 trades PF 1.01/0.3R , 5292 trades PF 1.07/129.6R , 13755 trades PF 0.86/-702.6R
  => does NOT hold
- S5 hard SL 2 ATR: 21622 trades, win 41.9%, PF 0.91, net -910.1R, avg -0.042R, worst drawdown 1168.8R
  periods: 222 trades PF 0.97/-3.1R , 5903 trades PF 1.07/177.1R , 15497 trades PF 0.86/-1084.1R
  => does NOT hold
- S5 hard SL 3 ATR + strong candle: 8018 trades, win 44.8%, PF 0.88, net -354.4R, avg -0.044R, worst drawdown 425.8R
  periods: 87 trades PF 0.66/-11.9R , 2202 trades PF 1.01/10.8R , 5729 trades PF 0.84/-353.3R
  => does NOT hold

## Summary
- S5 Liquidity sweep+FVG+BOS, hard SL 3 ATR 4h: no (PF 1.05, 4871 trades)
- S5 hard SL 2 ATR 4h: no (PF 1.04, 5502 trades)
- S5 hard SL 3 ATR + strong candle 4h: no (PF 1.09, 1881 trades)
- S5 Liquidity sweep+FVG+BOS, hard SL 3 ATR 1h: no (PF 0.92, 19245 trades)
- S5 hard SL 2 ATR 1h: no (PF 0.91, 21622 trades)
- S5 hard SL 3 ATR + strong candle 1h: no (PF 0.88, 8018 trades)
