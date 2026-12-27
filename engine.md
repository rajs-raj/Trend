# Signal Engine backtest
Generated 2026-12-27T09:17:05.834Z. 136 of 150 coins loaded (top by volume today, so coins that died are missing: a small optimistic bias). 15m candles, 365 days, from 2025-12-27 to 2026-12-27.
Entry at the open of the candle after the signal. Fee plus slippage 0.1% per side on every entry and every exit. Stop is checked first when a candle touches both. 3 equal parts leave at 1.5R / 2.5R / 3.5R, stop to entry after TP1 and to TP1 after TP2, forced exit after 96 candles. R = the risk of one trade. Open interest is NOT tested (no history for it on Binance spot).
Rules were fixed in engine_core.js before this run. Nothing was tuned on these results.

## Result of the full engine
1722 trades · win 43.7% · PF 0.86 · avg -0.09R · total -154.5R · max drawdown 209.5R · Sharpe -2.1
Long: 422 trades · win 42.2% · PF 0.92 · avg -0.054R · total -23R · max drawdown 56.2R · Sharpe -0.77
Short: 1300 trades · win 44.2% · PF 0.84 · avg -0.101R · total -131.5R · max drawdown 184.6R · Sharpe -2
First half of the period: 861 trades · win 46.9% · PF 0.95 · avg -0.03R · total -26R · max drawdown 83.9R · Sharpe -0.68
Second half: 861 trades · win 40.4% · PF 0.78 · avg -0.149R · total -128.5R · max drawdown 141.2R · Sharpe -3.64
Coin group A: 880 trades · win 44.8% · PF 0.89 · avg -0.07R · total -61.3R · max drawdown 106R · Sharpe -1.39
Coin group B: 842 trades · win 42.5% · PF 0.83 · avg -0.111R · total -93.2R · max drawdown 115.2R · Sharpe -2.07
Coin group B, second half (the strictest slice): 432 trades · win 38.9% · PF 0.77 · avg -0.16R · total -69.3R · max drawdown 77.5R · Sharpe -3.06

## Checklist score: does a higher score mean better trades?
Score 80 to 100: 507 trades · win 42.8% · PF 0.86 · avg -0.09R · total -45.6R · max drawdown 75.8R · Sharpe -1.22
Score 60 to 79: 1071 trades · win 44.4% · PF 0.88 · avg -0.077R · total -82.7R · max drawdown 131.3R · Sharpe -1.66
Score 50 to 59: 144 trades · win 41% · PF 0.73 · avg -0.182R · total -26.2R · max drawdown 34.4R · Sharpe -1.62

## Which rule helps? (each row removes ONE rule from the full engine)
| Variant | Trades | Win % | PF | Avg R | 2nd half PF | 2nd half avg R |
|---|---|---|---|---|---|---|
| FULL (all rules) | 1722 | 43.7 | 0.86 | -0.09 | 0.78 | -0.149 |
| without trend filter | 7035 | 40 | 0.73 | -0.187 | 0.74 | -0.183 |
| without liquidity sweep | 16457 | 40.6 | 0.75 | -0.182 | 0.79 | -0.152 |
| without order block / FVG touch | 2668 | 41.1 | 0.78 | -0.152 | 0.75 | -0.175 |
| without ADX | 4759 | 41.8 | 0.79 | -0.141 | 0.79 | -0.146 |
| without squeeze and ATR blocker | 1986 | 43.7 | 0.85 | -0.099 | 0.77 | -0.163 |
| without volume spike | 5167 | 41 | 0.76 | -0.168 | 0.71 | -0.203 |
| without taker delta | 2454 | 42.2 | 0.79 | -0.139 | 0.71 | -0.202 |
| trend filter only | 105765 | 39.1 | 0.6 | -0.359 | 0.6 | -0.36 |

## Random-entry control (30 runs, same stops, targets and number of trades per coin)
Profit factor of random entries: median 0.67, 95th percentile 0.75. Average R: median -0.254, 95th percentile -0.179.

## Verdict
PASS · at least 300 trades (1722)
FAIL · profit factor at least 1.2 overall (0.86)
FAIL · average R above 0 in both time halves (-0.03 / -0.149)
FAIL · average R above 0 in both coin groups (-0.07 / -0.111)
FAIL · second half: lower 99.67% bound (whole days resampled) above 0 (-0.306)
FAIL · coin group B: lower 99.67% bound above 0 (-0.257)
PASS · beats the 95th percentile of random entries (profit factor) (0.86 vs 0.75)
PASS · beats the 95th percentile of random entries (average R) (-0.09 vs -0.179)

**NOT PROVEN. At least one check failed. Do not trade this with real money.**
