# Funding carry (spot long + perpetual short), 6 coins
Generated 2026-12-28T18:43:40.566Z. Chosen coins only (BTCUSDT,ETHUSDT,BNBUSDT,SOLUSDT,XRPUSDT,DOGEUSDT). 6 of 6 coins that have a perpetual (0 had none). Top by volume today: dead coins and delisted perps are missing, which flatters carry. Daily data, 2024-04-03 to 2026-12-27.
What this is: hold 1 unit of the coin on spot and short 1 unit on the perpetual, so the price move cancels. You earn the funding the shorts receive (and pay it when funding is negative). This is a yield, not a prediction. Daily profit = spot return - perpetual return + the day's funding (3 payments). Equal weight across coins. Costs: 0.15% of the notional on every open and every close (all legs, conservative), so 0.3% for a full cycle.
Capital: 1 unit of spot plus margin for the short, taken as 1.2 units in total, so "on capital" return is the notional return divided by 1.2. Funding data comes from the monthly files on data.binance.vision.
FILTER variant: hold a coin only on days when its average daily funding over the previous 7 days is at least 0.02% (about 7% a year). ALWAYS: hold every coin the whole time. Two variants declared before the run, nothing tuned.
There is no random control: a carry earns a known payment, it does not time anything. The checks ask whether the payment is large, steady and survives costs.


## ALWAYS
Days 964. Average funding received per coin-day (before costs and basis): 0.01% (3.73% a year); coin-days with negative funding 21%.
Net result per 1 unit of notional: 3.58% a year after costs, so 2.99% a year on capital (1.2 units). Daily Sharpe-style ratio 7.68. Worst day -0.19%, worst drawdown 0.65% (sum of daily results).
First half 4.98% a year, second half 2.13%. Coin group A 3.01%, group B 4.15%.
Risk not in the numbers: coin-days where the perpetual rose more than 20% in a day: 8 of 5826. A short that is not topped up with margin can be liquidated on such a spike while the spot gain sits in another account. Exchange failure, transfer limits and delisting are also not modelled.

**NOT PROVEN**
PASS · at least 600 days (964)
FAIL · at least 5% a year on capital after costs (2.99%)
PASS · positive in both time halves (4.98% / 2.13%)
PASS · positive in both coin groups (3.01% / 4.15%)
PASS · lower 99.67% bound (10-day blocks) above 0 (2.22% a year)
PASS · worst drawdown at most 5% (0.65%)

## FILTER
Days 964. Average funding received per coin-day (before costs and basis): 0.01% (3.73% a year); coin-days with negative funding 21%.
Net result per 1 unit of notional: 0.42% a year after costs, so 0.35% a year on capital (1.2 units). Daily Sharpe-style ratio 1.05. Worst day -0.11%, worst drawdown 1.99% (sum of daily results).
First half 2.03% a year, second half -1.25%. Coin group A 0.52%, group B 0.32%.
Risk not in the numbers: coin-days where the perpetual rose more than 20% in a day: 8 of 5826. A short that is not topped up with margin can be liquidated on such a spike while the spot gain sits in another account. Exchange failure, transfer limits and delisting are also not modelled.

**NOT PROVEN**
PASS · at least 600 days (964)
FAIL · at least 5% a year on capital after costs (0.35%)
FAIL · positive in both time halves (2.03% / -1.25%)
PASS · positive in both coin groups (0.52% / 0.32%)
FAIL · lower 99.67% bound (10-day blocks) above 0 (-0.81% a year)
PASS · worst drawdown at most 5% (1.99%)

**No variant passed every check. Carry did not clear the bar on this data. Do not rely on it.**
