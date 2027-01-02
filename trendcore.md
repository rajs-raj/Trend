# Trend Core (paper test, rules TC2)

**NOT PROVEN. Paper only.** Real money only after 100+ closed paper trades (better 200-300) that stay positive after costs, with the rules unchanged. Leverage 3x at most.

Last daily candle processed: **2027-01-01**

## Market filter
BTC close 47381.01 vs 100-day average 67022.56 → **CASH: no new trades**

## Progress
| Closed trades | Win rate | Avg R | Total R | Profit factor | Max drawdown (R) | Cum R | Peak R |
|---|---|---|---|---|---|---|---|
| 0 / 100 | 0% | 0 | 0 | 0 | 0 | 0 | 0 |

Paper account: 10000 USDT (start 10000). Risk now: normal.

## Open positions (0)
None.

## Last 20 closed trades
None yet.

## Coins watched today (14)
#1 BTC ($1738M/day) · #2 ETH ($662M/day) · #3 SOL ($224M/day) · #4 ZEC ($156M/day) · #5 XRP ($108M/day) · #6 FTM ($83M/day) · #7 BNB ($69M/day) · #8 NEAR ($61M/day) · #9 U ($40M/day) · #10 NVDAB ($37M/day) · #11 STRK ($36M/day) · #12 DOGE ($32M/day) · #13 ENA ($31M/day) · #14 PEPE ($31M/day)

## What this test assumes (read this)
- Prices are Binance spot daily candles (00:00 UTC close) as a stand-in for the perpetual futures. Futures prices and real funding are not used.
- Entry is filled at the daily close plus 0.15% slippage. A close-based exit (20-day low) is filled at the close minus 0.15%. Crypto trades 24/7, so the next open is almost the same price as the close.
- Costs: 0.1% fee plus 0.15% slippage each side (0.5% round trip). Funding is a fixed guess (0.03% per day held), not real data.
- Risk per trade: 0.5% when all 3 models agree, 0.33% for 2, 0.17% for 1. Max 4 positions, 2% open risk, 3x leverage. Risk halves when 5R below the peak.
- Up to the top 100 coins by 30-day volume are used, but only if their 30-day average daily volume is at least $30M. This number is a placeholder. (Version 1 used the top 15.)
- When BTC falls below its 100-day average: no new trades. Open trades follow their own exits (trailing stop or 20-day low).
- The stop is treated as a real stop order: if the day low touches it, the trade exits at the stop (or at the open if the price gapped below it), minus 0.15% slippage. The trailing stop is raised once a day after the close.
- Expect long losing streaks. Even a good trend system has 9 losses in a row about half of the time and 15 in a row in bad runs. Never risk more than 1% of your account per trade.
- TC2 replaced TC1 on 2026-12-31 (more realistic costs and stops). The trade counter started again at 0.
- Missed days are replayed in order when the scan runs again (up to 10 days).
