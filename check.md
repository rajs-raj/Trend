# Quick check on NEW coins (never used when the settings were picked)
Generated 2026-12-17T08:31:28.576Z. Fee 0.1% per side, no slippage, 2 years. Coins ranked 41 to 140 by volume today. Coins that died are missing, so results are a bit flattering.
Rule: a setting only "holds" if PF is above 1.2 overall AND above 1 in all 3 time periods AND has at least 150 trades. Anything less is not proof.
Coins tested: 100

## Timeframe 1h
Data window: 2024-12-16 to 2026-12-17, 99 coins.
- S3 POC retest: 4153 trades, win 39.3%, PF 0.87, net -325.3R, avg -0.078R, worst drawdown 363.9R
  periods: 998 trades PF 0.82/-110.6R , 1251 trades PF 0.93/-47.1R , 1904 trades PF 0.85/-167.6R
  => does NOT hold
- S4 Sweep+reclaim: 3717 trades, win 20.9%, PF 0.9, net -243.6R, avg -0.066R, worst drawdown 362.8R
  periods: 833 trades PF 0.85/-80.1R , 1145 trades PF 0.92/-52.6R , 1739 trades PF 0.9/-111R
  => does NOT hold

## Timeframe 4h
Data window: 2024-12-16 to 2026-12-17, 98 coins.
- S3 POC retest: 978 trades, win 47.8%, PF 1.3, net 147.1R, avg 0.15R, worst drawdown 43.5R
  periods: 196 trades PF 1.34/29.9R , 277 trades PF 1.41/64.6R , 505 trades PF 1.21/52.6R
  => HOLDS on new coins
- S4 Sweep+reclaim: 883 trades, win 25.6%, PF 1.08, net 41R, avg 0.046R, worst drawdown 65.8R
  periods: 178 trades PF 2.11/76R , 232 trades PF 0.85/-19.8R , 473 trades PF 0.95/-15.1R
  => does NOT hold

## Summary
- S3 POC retest 1h: no (PF 0.87, 4153 trades)
- S4 Sweep+reclaim 1h: no (PF 0.9, 3717 trades)
- S3 POC retest 4h: HOLDS (PF 1.3, 978 trades)
- S4 Sweep+reclaim 4h: no (PF 1.08, 883 trades)
