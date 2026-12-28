# Funding carry (spot long + perpetual short), 60 coins
Generated 2026-12-28T08:19:27.549Z. 60 of 80 coins that have a perpetual (14 had none). Top by volume today: dead coins and delisted perps are missing, which flatters carry. Daily data, 2024-04-03 to 2026-12-27.
What this is: hold 1 unit of the coin on spot and short 1 unit on the perpetual, so the price move cancels. You earn the funding the shorts receive (and pay it when funding is negative). This is a yield, not a prediction. Daily profit = spot return - perpetual return + the day's funding (3 payments). Equal weight across coins. Costs: 0.15% of the notional on every open and every close (all legs, conservative), so 0.3% for a full cycle.
Capital: 1 unit of spot plus margin for the short, taken as 1.2 units in total, so "on capital" return is the notional return divided by 1.2. Funding data comes from the monthly files on data.binance.vision.
FILTER variant: hold a coin only on days when its average daily funding over the previous 7 days is at least 0.02% (about 7% a year). ALWAYS: hold every coin the whole time. Two variants declared before the run, nothing tuned.
There is no random control: a carry earns a known payment, it does not time anything. The checks ask whether the payment is large, steady and survives costs.


## ALWAYS
Days 964. Average funding received per coin-day (before costs and basis): -0.01% (-4.32% a year); coin-days with negative funding 26%.
Net result per 1 unit of notional: -3.33% a year after costs, so -2.77% a year on capital (1.2 units). Daily Sharpe-style ratio -3.40. Worst day -0.42%, worst drawdown 13.62% (sum of daily results).
First half 2.37% a year, second half -9.23%. Coin group A -1.37%, group B -5.18%.
Risk not in the numbers: coin-days where the perpetual rose more than 20% in a day: 301 of 49235. A short that is not topped up with margin can be liquidated on such a spike while the spot gain sits in another account. Exchange failure, transfer limits and delisting are also not modelled.

**NOT PROVEN**
PASS · at least 600 days (964)
FAIL · at least 5% a year on capital after costs (-2.77%)
FAIL · positive in both time halves (2.37% / -9.23%)
FAIL · positive in both coin groups (-1.37% / -5.18%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-6.90% a year)
FAIL · worst drawdown at most 5% (13.62%)

## FILTER
Days 964. Average funding received per coin-day (before costs and basis): -0.01% (-4.32% a year); coin-days with negative funding 26%.
Net result per 1 unit of notional: 0.99% a year after costs, so 0.83% a year on capital (1.2 units). Daily Sharpe-style ratio 2.29. Worst day -0.11%, worst drawdown 0.93% (sum of daily results).
First half 1.90% a year, second half 0.06%. Coin group A 1.40%, group B 0.61%.
Risk not in the numbers: coin-days where the perpetual rose more than 20% in a day: 301 of 49235. A short that is not topped up with margin can be liquidated on such a spike while the spot gain sits in another account. Exchange failure, transfer limits and delisting are also not modelled.

**NOT PROVEN**
PASS · at least 600 days (964)
FAIL · at least 5% a year on capital after costs (0.83%)
PASS · positive in both time halves (1.90% / 0.06%)
PASS · positive in both coin groups (1.40% / 0.61%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.21% a year)
PASS · worst drawdown at most 5% (0.93%)

**No variant passed every check. Carry did not clear the bar on this data. Do not rely on it.**
