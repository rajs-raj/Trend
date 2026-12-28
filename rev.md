# Daily crash rebound (short-term reversal), 130 coins
Generated 2026-12-28T07:57:30.221Z. 130 of 150 coins (top by volume today: dead coins are missing, which flatters a buy-the-dip rule because the coins that kept falling are gone). Daily candles, 2024-04-03 to 2026-12-27.
Signal at the close of day t: the day's return divided by the coin's own standard deviation of daily returns over the previous 30 days is at most -Z. Buy at the NEXT day's open, sell at the open H days later. No overlap on the same coin. Full round-trip cost on every trade (0.3% and 0.1%). Z in {2, 3}, H in {1, 3} days, 2 cost levels = 8 combinations, declared before the run.
Control: random entries with the same number of trades per coin and the same holding time, 300 runs. A crash bounce is partly just the whole market bouncing, so the control and the "excess over the market" line matter more than the raw average.
One passing by luck is possible: a pass is a lead, never proof.


## Z 2, hold 1 day, cost 0.3% round trip
Trades 2548, win 48.4%, PF 0.86, average per trade -0.32%, total -809.92% (sum of trades, not compounded).
First half -1.30% (986 trades), second half 0.30% (1562). Coin group A -0.21%, group B -0.43%.
Information only: average excess over the equal-weight market in the same days: -0.64% per trade (before cost).
Random entries, same costs: average median -0.28%, 95th percentile 0.74%; PF median 0.86, 95th percentile 1.37.

**NOT PROVEN**
PASS · at least 300 trades (2548)
FAIL · average per trade above 0 after costs (-0.32%)
FAIL · profit factor at least 1.2 (0.86)
FAIL · positive in both time halves (-1.30% / 0.30%)
FAIL · positive in both coin groups (-0.21% / -0.43%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.74%)
FAIL · beats the 95th percentile of random entries (average) (-0.32% vs 0.74%)
FAIL · beats the 95th percentile of random entries (PF) (0.86 vs 1.37)

## Z 2, hold 1 day, cost 0.1% round trip
Trades 2548, win 49.8%, PF 0.95, average per trade -0.12%, total -300.32% (sum of trades, not compounded).
First half -1.10% (986 trades), second half 0.50% (1562). Coin group A -0.01%, group B -0.23%.
Information only: average excess over the equal-weight market in the same days: -0.64% per trade (before cost).
Random entries, same costs: average median -0.14%, 95th percentile 0.87%; PF median 0.93, 95th percentile 1.42.

**NOT PROVEN**
PASS · at least 300 trades (2548)
FAIL · average per trade above 0 after costs (-0.12%)
FAIL · profit factor at least 1.2 (0.95)
FAIL · positive in both time halves (-1.10% / 0.50%)
FAIL · positive in both coin groups (-0.01% / -0.23%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.49%)
FAIL · beats the 95th percentile of random entries (average) (-0.12% vs 0.87%)
FAIL · beats the 95th percentile of random entries (PF) (0.95 vs 1.42)

## Z 2, hold 3 days, cost 0.3% round trip
Trades 2368, win 53.0%, PF 1.23, average per trade 0.75%, total 1781.88% (sum of trades, not compounded).
First half 0.59% (955 trades), second half 0.86% (1413). Coin group A 0.98%, group B 0.53%.
Information only: average excess over the equal-weight market in the same days: -0.13% per trade (before cost).
Random entries, same costs: average median -0.52%, 95th percentile 0.38%; PF median 0.86, 95th percentile 1.11.

**NOT PROVEN**
PASS · at least 300 trades (2368)
PASS · average per trade above 0 after costs (0.75%)
PASS · profit factor at least 1.2 (1.23)
PASS · positive in both time halves (0.59% / 0.86%)
PASS · positive in both coin groups (0.98% / 0.53%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.68%)
PASS · beats the 95th percentile of random entries (average) (0.75% vs 0.38%)
PASS · beats the 95th percentile of random entries (PF) (1.23 vs 1.11)

## Z 2, hold 3 days, cost 0.1% round trip
Trades 2368, win 54.1%, PF 1.30, average per trade 0.95%, total 2255.48% (sum of trades, not compounded).
First half 0.79% (955 trades), second half 1.06% (1413). Coin group A 1.18%, group B 0.73%.
Information only: average excess over the equal-weight market in the same days: -0.13% per trade (before cost).
Random entries, same costs: average median -0.28%, 95th percentile 0.56%; PF median 0.92, 95th percentile 1.16.

**NOT PROVEN**
PASS · at least 300 trades (2368)
PASS · average per trade above 0 after costs (0.95%)
PASS · profit factor at least 1.2 (1.30)
PASS · positive in both time halves (0.79% / 1.06%)
PASS · positive in both coin groups (1.18% / 0.73%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.85%)
PASS · beats the 95th percentile of random entries (average) (0.95% vs 0.56%)
PASS · beats the 95th percentile of random entries (PF) (1.30 vs 1.16)

## Z 3, hold 1 day, cost 0.3% round trip
Trades 749, win 52.7%, PF 1.32, average per trade 0.71%, total 529.27% (sum of trades, not compounded).
First half -0.17% (180 trades), second half 0.98% (569). Coin group A 0.88%, group B 0.53%.
Information only: average excess over the equal-weight market in the same days: -0.50% per trade (before cost).
Random entries, same costs: average median -0.33%, 95th percentile 0.99%; PF median 0.83, 95th percentile 1.50.

**NOT PROVEN**
PASS · at least 300 trades (749)
PASS · average per trade above 0 after costs (0.71%)
PASS · profit factor at least 1.2 (1.32)
FAIL · positive in both time halves (-0.17% / 0.98%)
PASS · positive in both coin groups (0.88% / 0.53%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.48%)
FAIL · beats the 95th percentile of random entries (average) (0.71% vs 0.99%)
FAIL · beats the 95th percentile of random entries (PF) (1.32 vs 1.50)

## Z 3, hold 1 day, cost 0.1% round trip
Trades 749, win 53.7%, PF 1.43, average per trade 0.91%, total 679.07% (sum of trades, not compounded).
First half 0.03% (180 trades), second half 1.18% (569). Coin group A 1.08%, group B 0.73%.
Information only: average excess over the equal-weight market in the same days: -0.50% per trade (before cost).
Random entries, same costs: average median -0.15%, 95th percentile 1.35%; PF median 0.92, 95th percentile 1.73.

**NOT PROVEN**
PASS · at least 300 trades (749)
PASS · average per trade above 0 after costs (0.91%)
PASS · profit factor at least 1.2 (1.43)
PASS · positive in both time halves (0.03% / 1.18%)
PASS · positive in both coin groups (1.08% / 0.73%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.38%)
FAIL · beats the 95th percentile of random entries (average) (0.91% vs 1.35%)
FAIL · beats the 95th percentile of random entries (PF) (1.43 vs 1.73)

## Z 3, hold 3 days, cost 0.3% round trip
Trades 734, win 66.2%, PF 2.36, average per trade 3.53%, total 2592.38% (sum of trades, not compounded).
First half 2.12% (180 trades), second half 3.99% (554). Coin group A 3.91%, group B 3.13%.
Information only: average excess over the equal-weight market in the same days: -0.13% per trade (before cost).
Random entries, same costs: average median -0.53%, 95th percentile 1.40%; PF median 0.85, 95th percentile 1.39.

**NOT PROVEN**
PASS · at least 300 trades (734)
PASS · average per trade above 0 after costs (3.53%)
PASS · profit factor at least 1.2 (2.36)
PASS · positive in both time halves (2.12% / 3.99%)
PASS · positive in both coin groups (3.91% / 3.13%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.94%)
PASS · beats the 95th percentile of random entries (average) (3.53% vs 1.40%)
PASS · beats the 95th percentile of random entries (PF) (2.36 vs 1.39)

## Z 3, hold 3 days, cost 0.1% round trip
Trades 734, win 67.2%, PF 2.48, average per trade 3.73%, total 2739.18% (sum of trades, not compounded).
First half 2.32% (180 trades), second half 4.19% (554). Coin group A 4.11%, group B 3.33%.
Information only: average excess over the equal-weight market in the same days: -0.13% per trade (before cost).
Random entries, same costs: average median -0.31%, 95th percentile 0.90%; PF median 0.91, 95th percentile 1.28.

**NOT PROVEN**
PASS · at least 300 trades (734)
PASS · average per trade above 0 after costs (3.73%)
PASS · profit factor at least 1.2 (2.48)
PASS · positive in both time halves (2.32% / 4.19%)
PASS · positive in both coin groups (4.11% / 3.33%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.73%)
PASS · beats the 95th percentile of random entries (average) (3.73% vs 0.90%)
PASS · beats the 95th percentile of random entries (PF) (2.48 vs 1.28)

**NO combination passed. Buying daily crashes did not show a real edge on this data. Do not trade it with real money.**
