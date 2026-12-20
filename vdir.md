# Direction test on flagged big-move moments

Generated 2026-12-20T07:13:58.699Z. Step 1: the same big-move warning as vtest picks flagged moments (top 5%). Step 2: a small model on 6 direction features (returns, trend, range position, BTC) is trained ONLY on early flagged moments to call up or down. Trade = enter at the flag, hold 24h, cost 0.16%. PASS needs, on the LATER 40% for BOTH first and FRESH coins: >= 300 trades, PF >= 1.2, avg net > 0, and the day-block bootstrap 5th percentile of avg net > 0. Compared with "always long" and "always short" on the same flags.

Flagged moments: training 1695, LATER first group 9439, LATER fresh 8727.

| Set | Rule | trades | win | PF | avg net % | avg 5th pct % |
|---|---|---|---|---|---|---|
| training (not judged) | model | 1695 | 62% | 1.70 | 1.53 | - |
| training (not judged) | long | 1695 | 62% | 1.96 | 1.90 | - |
| training (not judged) | short | 1695 | 35% | 0.46 | -2.22 | - |
| LATER first 100 | model | 9439 | 49% | 1.00 | -0.00 | -0.44 |
| LATER first 100 | long | 9439 | 46% | 1.11 | 0.30 | -0.11 |
| LATER first 100 | short | 9439 | 52% | 0.81 | -0.62 | -1.07 |
| LATER FRESH | model | 8727 | 48% | 0.92 | -0.28 | -0.78 |
| LATER FRESH | long | 8727 | 43% | 1.02 | 0.07 | -0.48 |
| LATER FRESH | short | 8727 | 54% | 0.89 | -0.39 | -0.87 |

Direction accuracy of the model on flagged LATER moments: 50.0% (first group), 48.8% (fresh). 50% = coin flip.

Direction model weights (scaled): last 24h return -0.01; last 7d return -0.27; price vs 200h average -0.07; position in 7d range -0.03; last 3h return -0.06; BTC last 24h return -0.34

## Verdict summary
- Direction after a big-move warning: **NOT PROVEN** (model rule LATER: first PF 1.00 n=9439, fresh PF 0.92 n=8727; accuracy 50% / 49%).
Honest result: direction could not be predicted well enough to trade after costs, even among flagged moments.
