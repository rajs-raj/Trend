# Big move early-warning test (SIZE of the next 24h move, not direction)

Generated 2026-12-20T07:04:58.301Z. Event: next 24h high-low range >= 2.5x the coin trailing 30-day normal. Flags = top 5% of model scores (threshold set on the training period only). PASS = LATER lift >= 2.0 on BOTH groups, >= 300 flags each, and the 5th percentile of the lift >= 1.5.

Coins loaded: 81 first group, 89 fresh. Training rows 33885, LATER rows 172681 (first group) and 145003 (fresh).

| Set | rows | base rate | flags | precision | lift | lift 5th pct | up% after a hit |
|---|---|---|---|---|---|---|---|
| training (not judged) | 33885 | 2.4% | 1695 | 14.3% | 6.00 | - | 72% |
| LATER, first 100 coins | 172681 | 3.2% | 9292 | 17.4% | 5.42 | 4.79 | 64% |
| LATER, FRESH coins | 145003 | 3.8% | 8611 | 18.5% | 4.84 | 4.39 | 59% |

Single features, top 5% only, LATER fresh coins (for information, not judged):

| Feature | lift | direction of weight |
|---|---|---|
| ATR14/ATR100 (compression) | 4.99 | high = danger |
| Bollinger width rank | 2.56 | high = danger |
| recent volume vs normal | 3.35 | high = danger |
| last 24h range vs normal | 4.70 | high = danger |
| distance to 7-day high/low | 1.73 | low = danger |
| BTC ATR ratio | 1.42 | low = danger |

## Verdict summary
- Early warning of a big 24h move: **PASS** (LATER lift 5.42 first group, 4.84 fresh; base rate 3.8%, hit rate after a flag 18.5%).
- Direction after a flagged big move: up in 59% of cases (fresh coins). Close to 50% means the warning says nothing about direction.

The size warning held on later time and fresh coins. It is a "pay attention" alert only. It does not say up or down and is not a trade signal. Forward-test it before trusting it.
Lift = hit rate after a flag divided by the normal hit rate. 1.0 means no skill. Up% near 50 means no direction skill.
