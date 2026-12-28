# ETH/BTC pair trade, 1499 days
Generated 2026-12-28T08:14:14.441Z. Daily candles 2022-11-20 to 2026-12-27. The pair is dollar-neutral: 1 unit long one coin and 1 unit short the other, so the market direction mostly cancels. Result is per 1 unit of notional on each side. Cost 0.4% for a full round trip of the pair (4 legs). Funding paid or received on the short leg is NOT counted.
Mean reversion: z-score of ln(ETH/BTC) vs its own previous 30 days at the close of day t. If z >= Z: short ETH / long BTC. If z <= -Z: long ETH / short BTC. Enter at the next open, exit at the open after z crosses back through 0, or after 10 days. Momentum: every 7 days, go long the coin that did better over the previous 30 days and short the other, for 7 days. Three variants declared before the run, nothing tuned.
Control: the same number of trades with the same holding times, on random days with a random direction, 2000 runs. Only 2 coins exist here, so the number of trades is small; with fewer than 30 the verdict says nothing can be proven.


## Mean reversion Z=2
Trades 62, win 48%, PF 0.88, average per trade -0.30%, total -18.34% (sum, not compounded).
First half 1.23% (29 trades), second half -1.64% (33).
Random entries, same costs: median -0.36%, 95th percentile 0.88%.

**NOT PROVEN**
PASS · at least 30 trades (62)
FAIL · average per trade above 0 after costs (-0.30%)
FAIL · positive in both time halves (29/33 trades)
FAIL · lower 99.67% bound above 0 (-2.54%)
FAIL · beats the 95th percentile of random entries (-0.30% vs 0.88%)

## Mean reversion Z=1.5
Trades 85, win 48%, PF 0.76, average per trade -0.59%, total -50.53% (sum, not compounded).
First half 0.50% (42 trades), second half -1.66% (43).
Random entries, same costs: median -0.45%, 95th percentile 0.67%.

**NOT PROVEN**
PASS · at least 30 trades (85)
FAIL · average per trade above 0 after costs (-0.59%)
FAIL · positive in both time halves (42/43 trades)
FAIL · lower 99.67% bound above 0 (-2.28%)
FAIL · beats the 95th percentile of random entries (-0.59% vs 0.67%)

## Momentum of the ratio, weekly
Trades 209, win 48%, PF 0.85, average per trade -0.31%, total -63.94% (sum, not compounded).
First half -0.75% (103 trades), second half 0.13% (106).
Random entries, same costs: median -0.39%, 95th percentile 0.21%.

**NOT PROVEN**
PASS · at least 30 trades (209)
FAIL · average per trade above 0 after costs (-0.31%)
FAIL · positive in both time halves (103/106 trades)
FAIL · lower 99.67% bound above 0 (-1.37%)
FAIL · beats the 95th percentile of random entries (-0.31% vs 0.21%)

**No variant passed every check. The ETH/BTC pair did not show a real edge on this data. Do not trade it with real money.**
