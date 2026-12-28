# Cross-sectional momentum on daily candles
Generated 2026-12-28T07:44:34.566Z. 144 of 150 coins loaded (top by volume today, so coins that died are missing: this biases results, mostly in favour of the long side and against the short side). Daily candles, 2024-07-12 to 2026-12-27.
Every 7 days: rank all coins that have enough history by their return over the last L days (up to the close of rebalance day). Long the strongest 20%, short the weakest 20%, equal weight, half of the capital on each side. Positions are entered at the NEXT day's open and held 7 days. Only names that change are charged (round-trip cost split evenly between entry and exit). Funding paid on shorts and borrowing are NOT counted (a small optimistic bias).
Three look-backs (7, 14 and 28 days) and two cost levels (0.3% and 0.1% round trip per position) were declared before the run. The fair comparison is against RANDOM rankings (same weeks, same universe, same costs), 300 runs.
3 look-backs x 2 costs = 6 combinations. One passing by luck is possible: a pass is a lead, never proof.


## Look-back 7 days, cost 0.3% round trip
Weeks tested: 127. Average weekly return of the long-short portfolio: 0.00% (t-stat 0.00). Winning weeks 51%. Total 0.17% (sum of weekly returns). Worst drawdown 32.89%. Sharpe 0.00.
First half: -0.03% per week (63 weeks). Second half: 0.03% per week (64 weeks). Coin group A: -0.30%, group B: 0.20%.
Information only: the long side alone beat the average coin by 0.14% per week.
Random rankings with the same costs: median -0.22% per week, 95th percentile 0.12%.

**NOT PROVEN**
PASS · at least 100 weeks (127)
PASS · average weekly return above 0 after costs (0.00%)
FAIL · t-stat at least 3 (0.00)
FAIL · positive in both time halves (-0.03% / 0.03%)
FAIL · positive in both coin groups (-0.30% / 0.20%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-0.89%)
FAIL · 2nd half lower 99.67% bound above 0 (-0.95%)
FAIL · beats the 95th percentile of random rankings (0.00% vs 0.12%)

## Look-back 7 days, cost 0.1% round trip
Weeks tested: 127. Average weekly return of the long-short portfolio: 0.15% (t-stat 0.49). Winning weeks 52%. Total 19.42% (sum of weekly returns). Worst drawdown 29.72%. Sharpe 0.31.
First half: 0.12% per week (63 weeks). Second half: 0.18% per week (64 weeks). Coin group A: -0.15%, group B: 0.35%.
Information only: the long side alone beat the average coin by 0.22% per week.
Random rankings with the same costs: median -0.06% per week, 95th percentile 0.31%.

**NOT PROVEN**
PASS · at least 100 weeks (127)
PASS · average weekly return above 0 after costs (0.15%)
FAIL · t-stat at least 3 (0.49)
PASS · positive in both time halves (0.12% / 0.18%)
FAIL · positive in both coin groups (-0.15% / 0.35%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-0.80%)
FAIL · 2nd half lower 99.67% bound above 0 (-0.77%)
FAIL · beats the 95th percentile of random rankings (0.15% vs 0.31%)

## Look-back 14 days, cost 0.3% round trip
Weeks tested: 126. Average weekly return of the long-short portfolio: 0.08% (t-stat 0.24). Winning weeks 50%. Total 10.43% (sum of weekly returns). Worst drawdown 31.49%. Sharpe 0.15.
First half: 0.22% per week (63 weeks). Second half: -0.05% per week (63 weeks). Coin group A: -0.07%, group B: 0.22%.
Information only: the long side alone beat the average coin by 0.17% per week.
Random rankings with the same costs: median -0.23% per week, 95th percentile 0.16%.

**NOT PROVEN**
PASS · at least 100 weeks (126)
PASS · average weekly return above 0 after costs (0.08%)
FAIL · t-stat at least 3 (0.24)
FAIL · positive in both time halves (0.22% / -0.05%)
FAIL · positive in both coin groups (-0.07% / 0.22%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-1.03%)
FAIL · 2nd half lower 99.67% bound above 0 (-1.18%)
FAIL · beats the 95th percentile of random rankings (0.08% vs 0.16%)

## Look-back 14 days, cost 0.1% round trip
Weeks tested: 126. Average weekly return of the long-short portfolio: 0.19% (t-stat 0.54). Winning weeks 52%. Total 24.06% (sum of weekly returns). Worst drawdown 29.91%. Sharpe 0.35.
First half: 0.33% per week (63 weeks). Second half: 0.06% per week (63 weeks). Coin group A: 0.05%, group B: 0.33%.
Information only: the long side alone beat the average coin by 0.22% per week.
Random rankings with the same costs: median -0.06% per week, 95th percentile 0.26%.

**NOT PROVEN**
PASS · at least 100 weeks (126)
PASS · average weekly return above 0 after costs (0.19%)
FAIL · t-stat at least 3 (0.54)
PASS · positive in both time halves (0.33% / 0.06%)
PASS · positive in both coin groups (0.05% / 0.33%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-0.82%)
FAIL · 2nd half lower 99.67% bound above 0 (-1.05%)
FAIL · beats the 95th percentile of random rankings (0.19% vs 0.26%)

## Look-back 28 days, cost 0.3% round trip
Weeks tested: 124. Average weekly return of the long-short portfolio: 0.11% (t-stat 0.30). Winning weeks 52%. Total 14.00% (sum of weekly returns). Worst drawdown 35.74%. Sharpe 0.20.
First half: 0.35% per week (62 weeks). Second half: -0.13% per week (62 weeks). Coin group A: 0.12%, group B: 0.02%.
Information only: the long side alone beat the average coin by 0.28% per week.
Random rankings with the same costs: median -0.23% per week, 95th percentile 0.13%.

**NOT PROVEN**
PASS · at least 100 weeks (124)
PASS · average weekly return above 0 after costs (0.11%)
FAIL · t-stat at least 3 (0.30)
FAIL · positive in both time halves (0.35% / -0.13%)
PASS · positive in both coin groups (0.12% / 0.02%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-0.92%)
FAIL · 2nd half lower 99.67% bound above 0 (-1.22%)
FAIL · beats the 95th percentile of random rankings (0.11% vs 0.13%)

## Look-back 28 days, cost 0.1% round trip
Weeks tested: 124. Average weekly return of the long-short portfolio: 0.19% (t-stat 0.51). Winning weeks 52%. Total 23.46% (sum of weekly returns). Worst drawdown 34.12%. Sharpe 0.33.
First half: 0.43% per week (62 weeks). Second half: -0.05% per week (62 weeks). Coin group A: 0.20%, group B: 0.10%.
Information only: the long side alone beat the average coin by 0.32% per week.
Random rankings with the same costs: median -0.06% per week, 95th percentile 0.29%.

**NOT PROVEN**
PASS · at least 100 weeks (124)
PASS · average weekly return above 0 after costs (0.19%)
FAIL · t-stat at least 3 (0.51)
FAIL · positive in both time halves (0.43% / -0.05%)
PASS · positive in both coin groups (0.20% / 0.10%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-0.97%)
FAIL · 2nd half lower 99.67% bound above 0 (-1.16%)
FAIL · beats the 95th percentile of random rankings (0.19% vs 0.29%)

**NO combination passed. Daily cross-sectional momentum did not show a real edge on this data. Do not trade it with real money.**
