# Big move early-warning test (SIZE of the next 24h move, not direction)

Generated 2026-12-20T08:20:52.371Z. Event: next 24h high-low range >= 2.5x the coin trailing 30-day normal. Flags = top 5% of model scores (threshold set on the training period only). PASS = LATER lift >= 2.0 on BOTH groups, >= 300 flags each, and the 5th percentile of the lift >= 1.5.

Coins loaded: 82 first group, 88 fresh. Training rows 34374, LATER rows 174978 (first group) and 142173 (fresh).

| Set | rows | base rate | flags | precision | lift | lift 5th pct | up% after a hit |
|---|---|---|---|---|---|---|---|
| training (not judged) | 34374 | 2.3% | 1719 | 14.3% | 6.12 | - | 63% |
| LATER, first 100 coins | 174978 | 3.2% | 9721 | 16.9% | 5.29 | 4.70 | 67% |
| LATER, FRESH coins | 142173 | 3.8% | 8569 | 17.9% | 4.76 | 4.32 | 61% |

Single features, top 5% only, LATER fresh coins (for information, not judged):

| Feature | lift | direction of weight |
|---|---|---|
| ATR14/ATR100 (compression) | 4.90 | high = danger |
| Bollinger width rank | 2.45 | high = danger |
| recent volume vs normal | 3.26 | high = danger |
| last 24h range vs normal | 4.68 | high = danger |
| distance to 7-day high/low | 1.97 | low = danger |
| BTC ATR ratio | 1.35 | low = danger |

## Verdict summary
- Early warning of a big 24h move: **PASS** (LATER lift 5.29 first group, 4.76 fresh; base rate 3.8%, hit rate after a flag 17.9%).
- Direction after a flagged big move: up in 61% of cases (fresh coins). Close to 50% means the warning says nothing about direction.

The size warning held on later time and fresh coins. It is a "pay attention" alert only. It does not say up or down and is not a trade signal. Forward-test it before trusting it.
Lift = hit rate after a flag divided by the normal hit rate. 1.0 means no skill. Up% near 50 means no direction skill.
