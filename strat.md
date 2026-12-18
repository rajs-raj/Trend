# New strategy test: trend following and momentum on DAILY bars (portfolio level)
Generated 2026-12-18T23:12:16.475Z. 5 years of daily candles, fee 0.15% + slippage 0.1% per side on every trade. Long only (spot). No tuning: every setting is the textbook value (55/20-day breakout, 30-day momentum, 200-day BTC filter).
Universe at each date = coins ranked by their traded value in the previous 30 days (so a coin only counts when it was liquid THEN). Main universe = ranks 1-30. Fresh universe = ranks 31-80, never used to judge. Dead coins are missing, so all results look better than real (survivorship bias).
Signals use data up to the close of day t; the position earns the return of day t+1. Execution at the close is slightly optimistic; slippage is meant to cover it.
PASS rule (fixed before looking). A strategy passes only if ALL are true: (1) net return > 0 in BOTH halves of the time; (2) full-period Sharpe >= 0.8 and at least BTC buy-and-hold Sharpe; (3) max drawdown at most 60% of the equal-weight hold drawdown; (4) bootstrap 5th percentile of Sharpe > 0; (5) on the FRESH universe: return > 0 and Sharpe >= 0.5; (6) still positive with fees doubled.

Period: 2022-07-18 to 2026-12-17 (1613 days), 96 coins loaded. BTC above its 200-day average on 58% of days.

## Results (main universe, after costs)
| Strategy | Return % | Per year % | Sharpe | Max drawdown % | In market % | Trades | First half % | Second half % |
|---|---|---|---|---|---|---|---|---|
| A BTC only, in when above its 200-day average | +186.3 | +26.9 | 0.85 | 33 | 58 | 17 | +144.9 | +16.9 |
| B Breakout basket (55-day high in, 20-day low out), only when BTC above 200-day | +134.0 | +21.2 | 0.67 | 53 | 55 | 220 | +76.2 | +32.8 |
| B0 Breakout basket, no BTC filter | +63.9 | +11.8 | 0.47 | 62 | 91 | 284 | +105.5 | -20.3 |
| C Momentum rotation (top 5 by 30-day gain, weekly), only when BTC above 200-day | +359.2 | +41.2 | 0.84 | 63 | 56 | 248 | +170.1 | +70.0 |
| C0 Momentum rotation, no BTC filter | +288.5 | +35.9 | 0.78 | 76 | 97 | 394 | +305.8 | -4.3 |
| EW Benchmark: equal-weight hold of the universe | -35.0 | -9.3 | 0.22 | 84 | 100 | 431 | +78.3 | -63.5 |
| BH Benchmark: BTC buy and hold | +99.4 | +16.9 | 0.57 | 65 | 100 | 1 | +181.6 | -29.2 |

## Robustness
| Strategy | Sharpe 5th pct (bootstrap) | Fees doubled: return % | Fresh universe (31-80): return % | Fresh Sharpe |
|---|---|---|---|---|
| A | 0.04 | +162.9 | +186.3 | 0.85 |
| B | -0.09 | +109.8 | +482.5 | 1.15 |
| B0 | -0.30 | +42.2 | +292.8 | 0.90 |
| C | 0.09 | +257.8 | +376.5 | 0.86 |
| C0 | 0.01 | +161.8 | +11.6 | 0.41 |
| EW | -0.52 | -39.3 | -20.7 | 0.30 |
| BH | -0.17 | +98.9 | +99.4 | 0.57 |

## Verdict per strategy (pass rule above)
- A: PASS
- B: NOT PROVEN (Sharpe 0.67 below 0.8 or below BTC hold 0.57; drawdown 53% not low enough vs equal-weight 84%; bootstrap 5th pct Sharpe not above 0)
- B0: NOT PROVEN (lost money in one half; Sharpe 0.47 below 0.8 or below BTC hold 0.57; drawdown 62% not low enough vs equal-weight 84%; bootstrap 5th pct Sharpe not above 0)
- C: NOT PROVEN (drawdown 63% not low enough vs equal-weight 84%)
- C0: NOT PROVEN (lost money in one half; Sharpe 0.78 below 0.8 or below BTC hold 0.57; drawdown 76% not low enough vs equal-weight 84%; fresh universe weak)

## Conclusion
CANDIDATE FOUND: A. It passed every fixed check on past data. That is still NOT proof for the future (survivorship bias, one market era). Next step: run it as a separate forward test in the Paper Lab. Do not put real money on it.
