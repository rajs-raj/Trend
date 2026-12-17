# Stop-loss type check on NEW coins (never used when the settings were picked)
Generated 2026-12-17T10:40:23.069Z. Fee 0.1% per side, no slippage, 2 years. Coins ranked 41 to 140 by volume today. Coins that died are missing, so results are a bit flattering.
Rule: a setting only "holds" if PF is above 1.2 overall AND above 1 in all 3 time periods AND has at least 150 trades. Anything less is not proof.
Coins tested: 100

## Timeframe 4h
Data window: 2024-12-16 to 2026-12-17, 98 coins.
- S3 close-SL (current): 961 trades, win 47.7%, PF 1.29, net 140.3R, avg 0.146R, worst drawdown 56.4R
  periods: 191 trades PF 1.27/23.4R , 277 trades PF 1.42/68.3R , 493 trades PF 1.2/48.6R
  => HOLDS on new coins
- S3 hard SL: 981 trades, win 45.3%, PF 1.21, net 88.1R, avg 0.09R, worst drawdown 49R
  periods: 195 trades PF 1.09/7.2R , 283 trades PF 1.31/41.6R , 503 trades PF 1.19/39.2R
  => HOLDS on new coins
- S3 hard SL wider (3 ATR): 946 trades, win 53.1%, PF 1.26, net 79.7R, avg 0.084R, worst drawdown 32.5R
  periods: 191 trades PF 1.16/9.6R , 275 trades PF 1.32/31.3R , 480 trades PF 1.27/38.8R
  => HOLDS on new coins

## Summary
- S3 close-SL (current) 4h: HOLDS (PF 1.29, 961 trades)
- S3 hard SL 4h: HOLDS (PF 1.21, 981 trades)
- S3 hard SL wider (3 ATR) 4h: HOLDS (PF 1.26, 946 trades)
