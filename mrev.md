# Market-wide crash rebound, 130 coins
Generated 2026-12-28T08:07:09.543Z. 130 of 150 coins (top by volume today: dead coins are missing, which flatters any buy-the-dip rule). Daily candles, 2024-04-03 to 2026-12-27.
Market return of a day = the average daily return of all coins with data (equal weight). Event: a day whose market return is at most -X%. Buy an equal-weight basket of all coins at the NEXT day's open and sell at the open H days later (no new event is counted while a trade is open). One basket trade per event, so every event counts once, not once per coin. X in {4, 6}, H in {1, 3, 7}, 2 cost levels (the whole basket pays the round-trip cost) = 12 combinations, declared before the run.
Control: the same number of basket trades on randomly chosen days (2000 runs). A pass needs at least 15 independent events: with fewer, nothing can be proven and the verdict says so.
One passing by luck is possible: a pass is a lead, never proof.

Unconditional average basket return over any 1/3/7 days (before cost): 0.17% / 0.00% / -0.42%. (This is the market drift of the period; it flatters buy-and-hold on surviving coins.)


## Market down at least 4% in a day, hold 1 day, cost 0.3% (whole basket)
Independent events 99, win 46%, average per event -0.11%, worst -12.38%, best 20.59%.
First half -0.87% (57 events), second half 0.92% (42).
Random days, same number of trades and same cost: median -0.16%, 95th percentile 0.51%.

**NOT PROVEN**
PASS · at least 15 independent events (99)
FAIL · average per event above 0 after costs (-0.11%)
FAIL · positive in both time halves (at least 5 events each) (57/42 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-1.41%)
FAIL · beats the 95th percentile of random days (-0.11% vs 0.51%)

## Market down at least 4% in a day, hold 1 day, cost 0.1% (whole basket)
Independent events 99, win 51%, average per event 0.09%, worst -12.18%, best 20.79%.
First half -0.67% (57 events), second half 1.12% (42).
Random days, same number of trades and same cost: median 0.05%, 95th percentile 0.79%.

**NOT PROVEN**
PASS · at least 15 independent events (99)
PASS · average per event above 0 after costs (0.09%)
FAIL · positive in both time halves (at least 5 events each) (57/42 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-1.19%)
FAIL · beats the 95th percentile of random days (0.09% vs 0.79%)

## Market down at least 4% in a day, hold 3 days, cost 0.3% (whole basket)
Independent events 80, win 53%, average per event -0.44%, worst -26.61%, best 20.15%.
First half -0.35% (46 events), second half -0.56% (34).
Random days, same number of trades and same cost: median -0.27%, 95th percentile 1.05%.

**NOT PROVEN**
PASS · at least 15 independent events (80)
FAIL · average per event above 0 after costs (-0.44%)
FAIL · positive in both time halves (at least 5 events each) (46/34 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-2.84%)
FAIL · beats the 95th percentile of random days (-0.44% vs 1.05%)

Event days (market return, then basket result after cost):
- 2024-05-19: market -4.04%, then 8.96%
- 2024-06-07: market -6.94%, then -4.68%
- 2024-06-11: market -5.21%, then -3.55%
- 2024-06-17: market -7.82%, then -3.95%
- 2024-07-03: market -5.38%, then -5.72%
- 2024-07-07: market -6.54%, then 9.24%
- 2024-07-22: market -4.79%, then -7.09%
- 2024-08-02: market -7.72%, then -17.32%
- 2024-08-11: market -6.08%, then 4.93%
- 2024-08-26: market -5.46%, then -7.35%
- 2024-09-01: market -4.81%, then 1.78%
- 2024-09-30: market -4.48%, then -11.76%
- 2024-10-25: market -7.63%, then 3.72%
- 2024-10-31: market -4.67%, then -7.71%
- 2024-11-12: market -4.70%, then 2.91%
- 2024-11-20: market -4.50%, then 20.15%
- 2024-12-09: market -16.67%, then 7.11%
- 2024-12-17: market -4.07%, then -13.20%
- 2024-12-21: market -4.86%, then 10.48%
- 2024-12-26: market -6.31%, then -0.97%
- 2025-01-07: market -10.22%, then -5.20%
- 2025-01-18: market -5.96%, then -4.06%
- 2025-01-28: market -6.83%, then 7.73%
- 2025-02-01: market -7.96%, then -15.18%
- 2025-02-06: market -5.32%, then 5.91%
- 2025-02-18: market -4.04%, then 2.09%
- 2025-02-24: market -12.67%, then 3.97%
- 2025-03-03: market -15.15%, then -1.45%
- 2025-03-09: market -9.69%, then 1.31%
- 2025-03-16: market -4.04%, then 7.39%
- 2025-03-28: market -7.23%, then -6.59%
- 2025-04-02: market -6.72%, then -1.30%
- 2025-04-06: market -11.11%, then 9.04%
- 2025-04-10: market -4.08%, then 3.01%
- 2025-04-27: market -4.07%, then 1.23%
- 2025-05-03: market -5.12%, then -3.68%
- 2025-05-14: market -4.54%, then -10.86%
- 2025-05-23: market -8.06%, then 0.33%
- 2025-05-30: market -10.19%, then 4.71%
- 2025-06-05: market -6.53%, then 5.33%

## Market down at least 4% in a day, hold 3 days, cost 0.1% (whole basket)
Independent events 80, win 54%, average per event -0.24%, worst -26.41%, best 20.35%.
First half -0.15% (46 events), second half -0.36% (34).
Random days, same number of trades and same cost: median -0.06%, 95th percentile 1.27%.

**NOT PROVEN**
PASS · at least 15 independent events (80)
FAIL · average per event above 0 after costs (-0.24%)
FAIL · positive in both time halves (at least 5 events each) (46/34 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-2.61%)
FAIL · beats the 95th percentile of random days (-0.24% vs 1.27%)

## Market down at least 4% in a day, hold 7 days, cost 0.3% (whole basket)
Independent events 60, win 38%, average per event -1.33%, worst -26.89%, best 30.28%.
First half 0.09% (34 events), second half -3.19% (26).
Random days, same number of trades and same cost: median -0.57%, 95th percentile 1.65%.

**NOT PROVEN**
PASS · at least 15 independent events (60)
FAIL · average per event above 0 after costs (-1.33%)
FAIL · positive in both time halves (at least 5 events each) (34/26 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-4.97%)
FAIL · beats the 95th percentile of random days (-1.33% vs 1.65%)

## Market down at least 4% in a day, hold 7 days, cost 0.1% (whole basket)
Independent events 60, win 38%, average per event -1.13%, worst -26.69%, best 30.48%.
First half 0.29% (34 events), second half -2.99% (26).
Random days, same number of trades and same cost: median -0.39%, 95th percentile 1.75%.

**NOT PROVEN**
PASS · at least 15 independent events (60)
FAIL · average per event above 0 after costs (-1.13%)
FAIL · positive in both time halves (at least 5 events each) (34/26 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-4.69%)
FAIL · beats the 95th percentile of random days (-1.13% vs 1.75%)

## Market down at least 6% in a day, hold 1 day, cost 0.3% (whole basket)
Independent events 47, win 51%, average per event 0.26%, worst -12.38%, best 20.59%.
First half -1.45% (29 events), second half 3.03% (18).
Random days, same number of trades and same cost: median -0.16%, 95th percentile 0.91%.

**NOT PROVEN**
PASS · at least 15 independent events (47)
PASS · average per event above 0 after costs (0.26%)
FAIL · positive in both time halves (at least 5 events each) (29/18 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-1.70%)
FAIL · beats the 95th percentile of random days (0.26% vs 0.91%)

## Market down at least 6% in a day, hold 1 day, cost 0.1% (whole basket)
Independent events 47, win 53%, average per event 0.46%, worst -12.18%, best 20.79%.
First half -1.25% (29 events), second half 3.23% (18).
Random days, same number of trades and same cost: median 0.08%, 95th percentile 1.12%.

**NOT PROVEN**
PASS · at least 15 independent events (47)
PASS · average per event above 0 after costs (0.46%)
FAIL · positive in both time halves (at least 5 events each) (29/18 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-1.46%)
FAIL · beats the 95th percentile of random days (0.46% vs 1.12%)

## Market down at least 6% in a day, hold 3 days, cost 0.3% (whole basket)
Independent events 42, win 57%, average per event 0.14%, worst -17.32%, best 18.13%.
First half -0.69% (26 events), second half 1.48% (16).
Random days, same number of trades and same cost: median -0.35%, 95th percentile 1.54%.

**NOT PROVEN**
PASS · at least 15 independent events (42)
PASS · average per event above 0 after costs (0.14%)
FAIL · positive in both time halves (at least 5 events each) (26/16 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-2.66%)
FAIL · beats the 95th percentile of random days (0.14% vs 1.54%)

Event days (market return, then basket result after cost):
- 2024-06-07: market -6.94%, then -4.68%
- 2024-06-17: market -7.82%, then -3.95%
- 2024-07-04: market -10.06%, then -2.00%
- 2024-08-02: market -7.72%, then -17.32%
- 2024-08-11: market -6.08%, then 4.93%
- 2024-10-01: market -7.60%, then 0.24%
- 2024-10-25: market -7.63%, then 3.72%
- 2024-12-09: market -16.67%, then 7.11%
- 2024-12-18: market -9.29%, then -8.84%
- 2024-12-26: market -6.31%, then -0.97%
- 2025-01-07: market -10.22%, then -5.20%
- 2025-01-19: market -9.25%, then 1.86%
- 2025-01-28: market -6.83%, then 7.73%
- 2025-02-01: market -7.96%, then -15.18%
- 2025-02-24: market -12.67%, then 3.97%
- 2025-03-03: market -15.15%, then -1.45%
- 2025-03-09: market -9.69%, then 1.31%
- 2025-03-28: market -7.23%, then -6.59%
- 2025-04-02: market -6.72%, then -1.30%
- 2025-04-06: market -11.11%, then 9.04%
- 2025-05-23: market -8.06%, then 0.33%
- 2025-05-30: market -10.19%, then 4.71%
- 2025-06-05: market -6.53%, then 5.33%
- 2025-06-12: market -6.57%, then -3.35%
- 2025-07-23: market -6.98%, then 0.72%
- 2025-08-14: market -8.02%, then 1.90%
- 2025-08-25: market -8.17%, then 6.69%
- 2025-09-22: market -7.70%, then -6.86%
- 2025-10-10: market -25.83%, then 18.13%
- 2025-10-30: market -6.88%, then 5.46%
- 2025-11-03: market -10.78%, then 3.04%
- 2025-11-11: market -6.89%, then -8.46%
- 2025-12-01: market -6.67%, then 6.07%
- 2026-01-31: market -9.20%, then -2.94%
- 2026-02-05: market -14.45%, then 7.02%
- 2026-06-02: market -6.02%, then -12.16%
- 2026-10-12: market -6.50%, then -1.69%
- 2026-10-29: market -7.67%, then 2.21%
- 2026-11-05: market -7.61%, then -3.46%
- 2026-11-14: market -9.74%, then 3.64%

## Market down at least 6% in a day, hold 3 days, cost 0.1% (whole basket)
Independent events 42, win 57%, average per event 0.34%, worst -17.12%, best 18.33%.
First half -0.49% (26 events), second half 1.68% (16).
Random days, same number of trades and same cost: median -0.11%, 95th percentile 1.62%.

**NOT PROVEN**
PASS · at least 15 independent events (42)
PASS · average per event above 0 after costs (0.34%)
FAIL · positive in both time halves (at least 5 events each) (26/16 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-2.43%)
FAIL · beats the 95th percentile of random days (0.34% vs 1.62%)

## Market down at least 6% in a day, hold 7 days, cost 0.3% (whole basket)
Independent events 33, win 33%, average per event -3.10%, worst -16.18%, best 7.92%.
First half -2.63% (21 events), second half -3.91% (12).
Random days, same number of trades and same cost: median -0.63%, 95th percentile 2.39%.

**NOT PROVEN**
PASS · at least 15 independent events (33)
FAIL · average per event above 0 after costs (-3.10%)
FAIL · positive in both time halves (at least 5 events each) (21/12 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-6.06%)
FAIL · beats the 95th percentile of random days (-3.10% vs 2.39%)

## Market down at least 6% in a day, hold 7 days, cost 0.1% (whole basket)
Independent events 33, win 36%, average per event -2.90%, worst -15.98%, best 8.12%.
First half -2.43% (21 events), second half -3.71% (12).
Random days, same number of trades and same cost: median -0.51%, 95th percentile 2.50%.

**NOT PROVEN**
PASS · at least 15 independent events (33)
FAIL · average per event above 0 after costs (-2.90%)
FAIL · positive in both time halves (at least 5 events each) (21/12 events)
FAIL · lower 99.67% bound (events resampled) above 0 (-5.70%)
FAIL · beats the 95th percentile of random days (-2.90% vs 2.50%)

**NO combination passed. Either there are too few independent crash events to prove anything, or the rebound was not better than random days after costs. Do not trade it with real money.**
