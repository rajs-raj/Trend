# Filter discovery: is there a filter that picks better trades and still works on new time and new coins?
Generated 2026-12-18T22:35:40.308Z. Strategy: 4h POC retest, stop 3 ATR, fee+slippage 0.15% per side, 3 years. Train coins: ranks 1-150. Fresh coins: ranks 151-300 (never used to pick). Dead coins are missing, so everything looks a bit better than real.
Rule fixed before looking: a filter PASSES only if (1) it beats the unfiltered average by 0.05R and has PF >= 1.15 on the LATER 40% of time, (2) the same on FRESH coins, (3) the chance test gives p < 0.10, (4) it keeps at least 100 train trades (8%+). Only then does it go to the Paper Lab for a live forward test.
Coins loaded: train 147, fresh 148
Trades: train 465, later-time holdout 1496, fresh coins 2219
Unfiltered: train avg -0.012R PF 0.97 | later 0.118R PF 1.36 | fresh 0.027R PF 1.08
Filters searched: about 2701. Valid (keep >= 100 trades): 1350.

## Chance test
Best train score found: 0.096. On 150 shuffled copies (no real link between filter and result) the best score was typically 0.095 (95th percentile 0.180). p = 0.477 (NOT better than chance: the best filter is probably luck)

## Top 10 filters from TRAIN, checked on new time and new coins
1. vol_ratio <= 1.66 AND rsi >= 57.175
   train: 105 tr (23% of trades), avg 0.186R, PF 1.80, win 55%
   later time: 236 tr, avg 0.072R, PF 1.20 (unfiltered 0.118R) no
   fresh coins: 421 tr, avg 0.081R, PF 1.27 (unfiltered 0.027R) OK
2. vol_ratio <= 1.66 AND run_10bars >= 0.354
   train: 109 tr (23% of trades), avg 0.183R, PF 1.75, win 59%
   later time: 309 tr, avg 0.160R, PF 1.52 (unfiltered 0.118R) no
   fresh coins: 511 tr, avg 0.059R, PF 1.19 (unfiltered 0.027R) no
3. vol_ratio <= 1.66 AND dist_ema200 <= 4.074
   train: 174 tr (37% of trades), avg 0.144R, PF 1.51, win 59%
   later time: 545 tr, avg 0.094R, PF 1.28 (unfiltered 0.118R) no
   fresh coins: 841 tr, avg 0.007R, PF 1.02 (unfiltered 0.027R) no
4. vol_ratio <= 1.66 AND breakout_size >= -2.401
   train: 169 tr (36% of trades), avg 0.142R, PF 1.53, win 56%
   later time: 442 tr, avg 0.049R, PF 1.14 (unfiltered 0.118R) no
   fresh coins: 718 tr, avg 0.047R, PF 1.15 (unfiltered 0.027R) no
5. vol_ratio <= 1.66 AND dist_ema50 >= 0.453
   train: 171 tr (37% of trades), avg 0.138R, PF 1.52, win 57%
   later time: 483 tr, avg 0.122R, PF 1.36 (unfiltered 0.118R) no
   fresh coins: 774 tr, avg 0.052R, PF 1.16 (unfiltered 0.027R) no
6. run_10bars >= -0.486 AND vol_trend <= 1.011
   train: 175 tr (38% of trades), avg 0.131R, PF 1.47, win 60%
   later time: 554 tr, avg 0.139R, PF 1.44 (unfiltered 0.118R) no
   fresh coins: 782 tr, avg 0.063R, PF 1.20 (unfiltered 0.027R) no
7. breakout_size <= -0.742 AND run_10bars >= 0.354
   train: 131 tr (28% of trades), avg 0.135R, PF 1.45, win 56%
   later time: 477 tr, avg 0.157R, PF 1.57 (unfiltered 0.118R) no
   fresh coins: 707 tr, avg 0.062R, PF 1.20 (unfiltered 0.027R) no
8. adx >= 22.114 AND vol_trend <= 1.011
   train: 105 tr (23% of trades), avg 0.136R, PF 1.52, win 55%
   later time: 350 tr, avg 0.017R, PF 1.05 (unfiltered 0.118R) no
   fresh coins: 537 tr, avg 0.043R, PF 1.14 (unfiltered 0.027R) no
9. vol_ratio <= 1.66 AND adx >= 17.322
   train: 179 tr (38% of trades), avg 0.118R, PF 1.40, win 54%
   later time: 574 tr, avg 0.105R, PF 1.34 (unfiltered 0.118R) no
   fresh coins: 880 tr, avg 0.019R, PF 1.06 (unfiltered 0.027R) no
10. dist_ema50 >= 0.453 AND vol_trend <= 1.303
   train: 274 tr (59% of trades), avg 0.099R, PF 1.34, win 56%
   later time: 759 tr, avg 0.130R, PF 1.40 (unfiltered 0.118R) no
   fresh coins: 1073 tr, avg 0.057R, PF 1.18 (unfiltered 0.027R) no

## Which single rules help the most on train (info only)
- vol_ratio <= 1.159: 117 tr, avg 0.114R
- vol_ratio <= 1.66: 233 tr, avg 0.069R
- vol_trend <= 0.78: 117 tr, avg 0.089R
- vol_ratio <= 2.237: 349 tr, avg 0.054R
- dist_ema50 >= 0.453: 349 tr, avg 0.034R
- run_10bars >= 0.354: 233 tr, avg 0.043R
- vol_trend <= 1.011: 233 tr, avg 0.031R
- breakout_size >= -2.401: 349 tr, avg 0.022R

## Verdict
NOT PROVEN: no filter passed all checks. The best filters were not better than what chance finds in shuffled data. The honest conclusion: with this data these filters do not reliably pick better trades. Keep the plain strategy, keep the Paper Lab running.
