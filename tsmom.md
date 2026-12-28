# Daily trend following (time-series), 117 coins
Generated 2026-12-28T07:46:37.172Z. 117 of 150 coins with at least 320 days of history (top by volume today, so coins that died are missing: this flatters buy-and-hold and any long-biased rule). Daily candles, 2024-04-03 to 2026-12-27.
Rule: at the close of day t, if the close is above the N-day average the coin is held during day t+1 (open to next open); below it, flat (long/flat) or short (long/short). Equal weight across all coins that have data. Cost 0.3% round trip, charged on every change of position (a flip long to short pays a full round trip). Short funding is NOT counted (small optimistic bias for long/short).
Control that destroys timing: every coin's position series is shifted by a random number of days (same time in the market, same number of switches, same costs), 300 runs. A real trend signal must beat it clearly.
3 averages (50, 100, 200 days) x 2 styles = 6 combinations. One passing by luck is possible: a pass is a lead, never proof.


## 50-day average, long/flat
Days tested: 948. Average time in the market (long share minus short share): 34%. Average daily return 0.000% (t-stat 0.00), Sharpe 0.00, total 0.264% (sum of daily returns), worst drawdown 65.880%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.141%, Sharpe 0.63, total 134.033%, worst drawdown 88.303%.
First half 0.028% per day, second half -0.025%. Coin group A -0.009%, group B 0.012%.
Timing-destroyed control: average daily return median 0.016%, 95th percentile 0.082%; Sharpe median 0.18, 95th percentile 0.71.

**NOT PROVEN**
PASS · at least 600 days (948)
PASS · average daily return above 0 after costs (0.000%)
FAIL · positive in both time halves (0.028% / -0.025%)
FAIL · positive in both coin groups (-0.009% / 0.012%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.149%)
FAIL · beats the 95th percentile of timing-destroyed (average return) (0.000% vs 0.082%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (0.00 vs 0.71)

## 50-day average, long/short
Days tested: 948. Average time in the market (long share minus short share): -31%. Average daily return 0.067% (t-stat 0.69), Sharpe 0.43, total 63.344% (sum of daily returns), worst drawdown 69.226%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.141%, Sharpe 0.63, total 134.033%, worst drawdown 88.303%.
First half 0.030% per day, second half 0.100%. Coin group A 0.062%, group B 0.073%.
Timing-destroyed control: average daily return median -0.056%, 95th percentile 0.064%; Sharpe median -0.41, 95th percentile 0.49.

**NOT PROVEN**
PASS · at least 600 days (948)
PASS · average daily return above 0 after costs (0.067%)
PASS · positive in both time halves (0.030% / 0.100%)
PASS · positive in both coin groups (0.062% / 0.073%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.155%)
PASS · beats the 95th percentile of timing-destroyed (average return) (0.067% vs 0.064%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (0.43 vs 0.49)

## 100-day average, long/flat
Days tested: 898. Average time in the market (long share minus short share): 32%. Average daily return -0.014% (t-stat -0.24), Sharpe -0.15, total -12.701% (sum of daily returns), worst drawdown 81.746%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.184%, Sharpe 0.81, total 164.958%, worst drawdown 88.303%.
First half 0.031% per day, second half -0.050%. Coin group A -0.023%, group B -0.002%.
Timing-destroyed control: average daily return median 0.017%, 95th percentile 0.075%; Sharpe median 0.22, 95th percentile 0.71.

**NOT PROVEN**
PASS · at least 600 days (898)
FAIL · average daily return above 0 after costs (-0.014%)
FAIL · positive in both time halves (0.031% / -0.050%)
FAIL · positive in both coin groups (-0.023% / -0.002%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.182%)
FAIL · beats the 95th percentile of timing-destroyed (average return) (-0.014% vs 0.075%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (-0.15 vs 0.71)

## 100-day average, long/short
Days tested: 898. Average time in the market (long share minus short share): -36%. Average daily return 0.002% (t-stat 0.02), Sharpe 0.01, total 1.923% (sum of daily returns), worst drawdown 92.903%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.184%, Sharpe 0.81, total 164.958%, worst drawdown 88.303%.
First half -0.058% per day, second half 0.050%. Coin group A -0.005%, group B 0.013%.
Timing-destroyed control: average daily return median -0.054%, 95th percentile 0.046%; Sharpe median -0.39, 95th percentile 0.42.

**NOT PROVEN**
PASS · at least 600 days (898)
PASS · average daily return above 0 after costs (0.002%)
FAIL · positive in both time halves (-0.058% / 0.050%)
FAIL · positive in both coin groups (-0.005% / 0.013%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.244%)
FAIL · beats the 95th percentile of timing-destroyed (average return) (0.002% vs 0.046%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (0.01 vs 0.42)

## 200-day average, long/flat
Days tested: 798. Average time in the market (long share minus short share): 27%. Average daily return -0.043% (t-stat -0.75), Sharpe -0.51, total -34.327% (sum of daily returns), worst drawdown 86.616%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.168%, Sharpe 0.73, total 133.923%, worst drawdown 88.303%.
First half -0.009% per day, second half -0.063%. Coin group A -0.059%, group B -0.023%.
Timing-destroyed control: average daily return median 0.018%, 95th percentile 0.075%; Sharpe median 0.28, 95th percentile 0.74.

**NOT PROVEN**
PASS · at least 600 days (798)
FAIL · average daily return above 0 after costs (-0.043%)
FAIL · positive in both time halves (-0.009% / -0.063%)
FAIL · positive in both coin groups (-0.059% / -0.023%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.194%)
FAIL · beats the 95th percentile of timing-destroyed (average return) (-0.043% vs 0.075%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (-0.51 vs 0.74)

## 200-day average, long/short
Days tested: 798. Average time in the market (long share minus short share): -45%. Average daily return -0.026% (t-stat -0.27), Sharpe -0.18, total -20.906% (sum of daily returns), worst drawdown 90.244%.
For comparison, buy-and-hold of the same coins (no costs): average daily 0.168%, Sharpe 0.73, total 133.923%, worst drawdown 88.303%.
First half -0.110% per day, second half 0.024%. Coin group A -0.046%, group B -0.003%.
Timing-destroyed control: average daily return median -0.035%, 95th percentile 0.072%; Sharpe median -0.24, 95th percentile 0.50.

**NOT PROVEN**
PASS · at least 600 days (798)
FAIL · average daily return above 0 after costs (-0.026%)
FAIL · positive in both time halves (-0.110% / 0.024%)
FAIL · positive in both coin groups (-0.046% / -0.003%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.276%)
FAIL · beats the 95th percentile of timing-destroyed (average return) (-0.026% vs 0.072%)
FAIL · beats the 95th percentile of timing-destroyed (Sharpe) (-0.18 vs 0.50)

**NO combination passed. Daily trend following did not show a real timing edge on this data. Do not trade it with real money.**
