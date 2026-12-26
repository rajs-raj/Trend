# Stars v2 test: which checks really help?
Generated 2026-12-26T13:16:47.887Z. 4h POC-retest strategy, stop 3 ATR, fee+slippage 0.15% per side, 2 years, coins ranked 141 to 240 by volume today (never used for picking anything). Dead coins are missing, thin coins cost more slippage in real life, so real results can be worse.
Rules were fixed before running. Selection on group A coins, confirmation on group B coins (different coins). All checks use closed candles only.
Coins loaded: 100 of 100
Extra data failures (1d/1h): 0

All trades: 1203 tr, PF 1.18, avg 0.059R, win 52.7% | group A: 613 tr, PF 1.01, avg 0.004R, win 51.9% | group B: 590 tr, PF 1.4, avg 0.117R, win 53.6%

## C1 channel width >= 4.9
- group A keeps: 392 tr, PF 0.85, avg -0.052R, win 52% | removes: 221 tr, PF 1.3, avg 0.103R, win 51.6% | gain lower bound (99.2%): -0.364R -> not selected
- group B keeps: 403 tr, PF 1.15, avg 0.048R, win 51.4% | removes: 187 tr, PF 2.22, avg 0.266R, win 58.3% | periods PF 0.74 / 1.19 / 1.21 -> n/a

## C2 ADX >= 15
- group A keeps: 545 tr, PF 0.92, avg -0.027R, win 50.3% | removes: 68 tr, PF 1.9, avg 0.251R, win 64.7% | gain lower bound (99.2%): -0.645R -> not selected
- group B keeps: 523 tr, PF 1.42, avg 0.121R, win 53.2% | removes: 67 tr, PF 1.28, avg 0.086R, win 56.7% | periods PF 0.78 / 1.35 / 1.6 -> n/a

## C3 volume >= 1.5x
- group A keeps: 331 tr, PF 0.9, avg -0.039R, win 48.9% | removes: 282 tr, PF 1.17, avg 0.054R, win 55.3% | gain lower bound (99.2%): -0.268R -> not selected
- group B keeps: 324 tr, PF 1.64, avg 0.173R, win 54.6% | removes: 266 tr, PF 1.15, avg 0.048R, win 52.3% | periods PF 0.63 / 1.9 / 1.8 -> n/a

## C4 BTC trend on trade side
- group A keeps: 311 tr, PF 1.11, avg 0.038R, win 53.4% | removes: 184 tr, PF 0.98, avg -0.006R, win 54.3% | gain lower bound (99.2%): -0.170R -> not selected
- group B keeps: 308 tr, PF 1.5, avg 0.141R, win 54.5% | removes: 170 tr, PF 1.39, avg 0.119R, win 52.4% | periods PF 0 / 1.17 / 1.66 -> n/a

## C5 1D+4H+1H all on trade side
- group A keeps: 192 tr, PF 0.93, avg -0.022R, win 50% | removes: 421 tr, PF 1.04, avg 0.015R, win 52.7% | gain lower bound (99.2%): -0.228R -> not selected
- group B keeps: 206 tr, PF 2.36, avg 0.288R, win 56.3% | removes: 384 tr, PF 1.07, avg 0.025R, win 52.1% | periods PF 1.11 / 2.63 / 2.48 -> n/a

## C6 at least 2 of 3 timeframes on trade side
- group A keeps: 537 tr, PF 1.02, avg 0.008R, win 52.7% | removes: 76 tr, PF 0.92, avg -0.029R, win 46.1% | gain lower bound (99.2%): -0.244R -> not selected
- group B keeps: 512 tr, PF 1.45, avg 0.13R, win 54.1% | removes: 78 tr, PF 1.09, avg 0.028R, win 50% | periods PF 0.67 / 1.38 / 1.67 -> n/a

## Stars v2 (1 + number of confirmed checks passed), group B only
No check was confirmed, so there is nothing to build stars from.

## Verdict
NOT proven: no check passed both selection and confirmation. Stars stay a rough checklist only.
