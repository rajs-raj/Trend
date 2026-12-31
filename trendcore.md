# Trend Core (paper test, rules TC1)

**NOT PROVEN. Paper only.** Real money only after 100+ closed paper trades (better 200-300) that stay positive after costs, with the rules unchanged. Leverage 3x at most.

Last daily candle processed: **2026-12-30**

## Market filter
BTC close 49999.98 vs 100-day average 67760.98 → **CASH: no new trades**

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
#1 BTC ($1748M/day) · #2 ETH ($670M/day) · #3 SOL ($222M/day) · #4 ZEC ($153M/day) · #5 XRP ($107M/day) · #6 FTM ($83M/day) · #7 BNB ($71M/day) · #8 NEAR ($62M/day) · #9 U ($40M/day) · #10 NVDAB ($39M/day) · #11 STRK ($33M/day) · #12 DOGE ($33M/day) · #13 PEPE ($31M/day) · #14 ENA ($30M/day)

## What this test assumes (read this)
- Prices are Binance spot daily candles (00:00 UTC close) as a stand-in for the perpetual futures. Futures prices and real funding are not used.
- Entry and exit are filled at the daily close. In real life you fill at the next open, so results can differ.
- Costs: 0.1% each side. Funding is a fixed guess (0.03% per day held), not real data.
- Risk per trade: 0.5% when all 3 models agree, 0.33% for 2, 0.17% for 1. Max 4 positions, 2% open risk, 3x leverage. Risk halves when 5R below the peak.
- Up to the top 100 coins by 30-day volume are used, but only if their 30-day average daily volume is at least $30M. This number is a placeholder. (Version 1 used the top 15.)
- When BTC falls below its 100-day average: no new trades. Open trades follow their own exits (trailing stop or 20-day low).
- Exits are checked only on the daily close, so a stop can be passed by a big move during the day. A real stop order would behave differently.
- Missed days are replayed in order when the scan runs again (up to 10 days).
