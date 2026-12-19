# Big-move warning research: does anything visible BEFORE a big move warn us, on coins we did not tune on?
Generated 2026-12-19T08:36:45.759Z. Data: 2 years of 1-hour candles. Event = within the next 24 hours price goes 8% or more away from the close (up or down). Coins ranked by today's volume (survivorship caveat: coins that died are missing).
Rule fixed before looking: a warning rule PASSES only if (1) on the LATER 40% of time its hit rate is at least 1.5 times the normal rate, with at least 300 cases, (2) the same on FRESH coins (ranks 101-200, never used to pick the rule), (3) the chance test gives p < 0.10. Thresholds and rule choice use only the EARLIER 60% of time on the first 100 coins.
Coins loaded: 97 train, 99 fresh.

# PART: WARNING BEFORE (calm market)
Only cases where the last 24 hours were calm (price moved less than 3%). This is the real "warn me before it starts" question.
Cases: early 66825, later 49358, fresh coins (later period) 42069. Normal rate of a big move in 24h: early 16.8%, later 14.0%, fresh 16.4%.
Rules tested: 181 (single and pairs of quarter-cut conditions).

Top 15 rules by lift on the EARLIER period (what the data suggested):
| Rule | early n | early lift | LATER n | LATER hit rate | LATER lift | FRESH n | FRESH hit rate | FRESH lift | chance p | PASS |
|---|---|---|---|---|---|---|---|---|---|---|
| bbw_pct <= 0.150 (bottom quarter)  AND  atr_ratio >= 1.02 (top quarter) | 709 | 1.50 | 399 | 21.6% | 1.54 | 284 | 21.8% | 1.33 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  tight12 <= 0.220 (bottom quarter) | 1615 | 1.42 | 1120 | 21.4% | 1.53 | 824 | 26.5% | 1.62 | 0.00 | YES |
| atr_ratio >= 1.02 (top quarter)  AND  vol_dry <= 0.524 (bottom quarter) | 972 | 1.37 | 1193 | 19.4% | 1.38 | 1175 | 24.3% | 1.48 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  vol_surge >= 1.22 (top quarter) | 4498 | 1.34 | 3296 | 18.1% | 1.29 | 2300 | 22.8% | 1.39 | 0.00 | no |
| bbw_pct >= 0.575 (top quarter)  AND  tight12 <= 0.220 (bottom quarter) | 1433 | 1.33 | 1301 | 14.8% | 1.06 | 1114 | 19.9% | 1.22 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  weekend | 2928 | 1.32 | 1633 | 19.2% | 1.37 | 1541 | 21.9% | 1.34 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  move24 >= 0.0205 (top quarter) | 4731 | 1.31 | 3413 | 21.0% | 1.50 | 2776 | 24.4% | 1.49 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  absorb12 <= 0.00 (bottom quarter) | 5972 | 1.30 | 4569 | 21.4% | 1.53 | 3446 | 25.1% | 1.53 | 0.00 | YES |
| atr_ratio >= 1.02 (top quarter) | 16707 | 1.28 | 12889 | 19.5% | 1.39 | 9802 | 23.0% | 1.41 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  vol_dry >= 1.06 (top quarter) | 8717 | 1.27 | 6803 | 19.1% | 1.36 | 4908 | 22.4% | 1.37 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  absorb12 >= 1.00 (top quarter) | 10735 | 1.27 | 8320 | 18.4% | 1.31 | 6356 | 21.9% | 1.34 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  vol_surge <= 0.522 (bottom quarter) | 4381 | 1.26 | 4364 | 18.7% | 1.34 | 3900 | 22.3% | 1.36 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  tight12 >= 0.417 (top quarter) | 7261 | 1.25 | 6601 | 18.0% | 1.29 | 4953 | 22.0% | 1.34 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  range_pos >= 0.661 (top quarter) | 4236 | 1.24 | 3131 | 19.8% | 1.42 | 2165 | 21.5% | 1.31 | 0.00 | no |
| atr_ratio >= 1.02 (top quarter)  AND  move24 <= 0.00601 (bottom quarter) | 3784 | 1.23 | 3167 | 15.8% | 1.13 | 2205 | 19.5% | 1.19 | 0.00 | no |

Chance test: the best lift among all rules on shuffled labels averages 1.12 (a lift near that is what luck alone gives).
**WARNING BEFORE (calm market) verdict: 2 rule(s) PASSED.** Best: atr_ratio >= 1.02 (top quarter)  AND  tight12 <= 0.220 (bottom quarter). Later hit rate 21.4% vs normal 14.0%; fresh coins 26.5% vs 16.4%. About 9.1 alerts per day across 100 coins.

# PART: CATCH EARLY (move already started)
Only cases where the last 24 hours already moved 3% or more. This asks: once a move has started, can we tell it will become BIG (8%+ from here)? It is later than a true warning but can still be useful.
Cases: early 53821, later 31078, fresh coins (later period) 30054. Normal rate of a big move in 24h: early 28.7%, later 31.0%, fresh 31.1%.
Rules tested: 181 (single and pairs of quarter-cut conditions).

Top 15 rules by lift on the EARLIER period (what the data suggested):
| Rule | early n | early lift | LATER n | LATER hit rate | LATER lift | FRESH n | FRESH hit rate | FRESH lift | chance p | PASS |
|---|---|---|---|---|---|---|---|---|---|---|
| atr_ratio >= 1.16 (top quarter)  AND  move24 >= 0.0767 (top quarter) | 6409 | 1.71 | 4556 | 57.1% | 1.84 | 4265 | 57.5% | 1.85 | 0.00 | YES |
| absorb12 >= 2.00 (top quarter)  AND  move24 >= 0.0767 (top quarter) | 5040 | 1.70 | 3125 | 52.8% | 1.70 | 3006 | 52.4% | 1.68 | 0.00 | YES |
| vol_dry >= 1.47 (top quarter)  AND  move24 >= 0.0767 (top quarter) | 5908 | 1.69 | 3622 | 54.1% | 1.74 | 3345 | 54.8% | 1.76 | 0.00 | YES |
| atr_ratio <= 0.880 (bottom quarter)  AND  move24 >= 0.0767 (top quarter) | 1452 | 1.68 | 933 | 44.8% | 1.44 | 949 | 41.8% | 1.34 | 0.00 | no |
| move24 >= 0.0767 (top quarter)  AND  weekend | 3165 | 1.67 | 2101 | 47.7% | 1.54 | 2044 | 49.4% | 1.59 | 0.00 | YES |
| vol_dry >= 1.47 (top quarter)  AND  weekend | 2074 | 1.65 | 1495 | 40.1% | 1.29 | 1661 | 40.3% | 1.30 | 0.00 | no |
| move24 >= 0.0767 (top quarter)  AND  tight12 >= 0.494 (top quarter) | 4659 | 1.65 | 2802 | 53.4% | 1.72 | 2694 | 55.6% | 1.79 | 0.00 | YES |
| vol_surge >= 1.37 (top quarter)  AND  move24 >= 0.0767 (top quarter) | 3881 | 1.64 | 2272 | 52.8% | 1.70 | 2024 | 53.3% | 1.71 | 0.00 | YES |
| range_pos <= 0.142 (bottom quarter)  AND  move24 >= 0.0767 (top quarter) | 3930 | 1.62 | 2408 | 46.4% | 1.50 | 2388 | 41.0% | 1.32 | 0.00 | no |
| bbw_pct <= 0.429 (bottom quarter)  AND  move24 >= 0.0767 (top quarter) | 1118 | 1.58 | 694 | 47.6% | 1.53 | 627 | 42.6% | 1.37 | 0.00 | no |
| move24 >= 0.0767 (top quarter) | 13456 | 1.55 | 8047 | 50.7% | 1.64 | 7554 | 49.9% | 1.61 | 0.00 | YES |
| bbw_pct >= 0.879 (top quarter)  AND  move24 >= 0.0767 (top quarter) | 7119 | 1.53 | 4190 | 51.9% | 1.67 | 3851 | 51.5% | 1.66 | 0.00 | YES |
| atr_ratio >= 1.16 (top quarter)  AND  weekend | 2683 | 1.47 | 2203 | 42.5% | 1.37 | 2149 | 45.4% | 1.46 | 0.00 | no |
| taker_bias <= -0.0352 (bottom quarter)  AND  move24 >= 0.0767 (top quarter) | 2756 | 1.46 | 1982 | 47.5% | 1.53 | 2062 | 41.9% | 1.35 | 0.00 | no |
| vol_dry <= 0.680 (bottom quarter)  AND  move24 >= 0.0767 (top quarter) | 1798 | 1.44 | 1499 | 47.4% | 1.53 | 1615 | 45.4% | 1.46 | 0.00 | no |

Chance test: the best lift among all rules on shuffled labels averages 1.10 (a lift near that is what luck alone gives).
**CATCH EARLY (move already started) verdict: 8 rule(s) PASSED.** Best: atr_ratio >= 1.16 (top quarter)  AND  move24 >= 0.0767 (top quarter). Later hit rate 57.1% vs normal 31.0%; fresh coins 57.5% vs 31.1%. About 58.6 alerts per day across 100 coins.

## Verdict summary
- WARNING BEFORE (calm market): **PASS**
- CATCH EARLY (move already started): **PASS**
A PASS is only a statistical warning that a big move (direction unknown) is more likely in the next 24 hours. It is NOT a buy or sell signal, it is still only history, and it needs a forward test before any trust.
