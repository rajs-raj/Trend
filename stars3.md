# Stars v3 discovery test
Generated 2026-12-26T15:16:07.688Z. 4h POC-retest strategy, stop 3 ATR, fee+slippage 0.15% per side, 2 years, coins ranked 141 to 390 by volume today (never used for picking anything). Dead coins are missing and thin coins cost more slippage in real life, so real results can be worse.
Rules fixed before running. Selection = group A coins in the first half of time. Confirmation = group B coins in the second half. 15 real checks + 4 placebos.
Coins loaded: 249 of 250
Extra data failures (1d/1h): 0

All trades: 3056 tr, PF 1.24, avg 0.077R, win 52.5%
Selection data (A coins, first half): 327 tr, PF 0.65, avg -0.133R, win 43.4%
Confirmation data (B coins, second half): 1296 tr, PF 1.33, avg 0.102R, win 53.5%

## C1 channel width >= 4.9
- selection keeps: 195 tr, PF 0.51, avg -0.216R, win 39.5% | removes: 132 tr, PF 0.97, avg -0.01R, win 49.2% | gain lower bound (99.67%): -0.448R -> not selected
- confirmation keeps: 876 tr, PF 1.28, avg 0.085R, win 53.4% | removes: 420 tr, PF 1.45, avg 0.137R, win 53.8% -> n/a

## C2 ADX >= 15
- selection keeps: 295 tr, PF 0.6, avg -0.155R, win 41.7% | removes: 32 tr, PF 1.19, avg 0.069R, win 59.4% | gain lower bound (99.67%): -0.780R -> not selected
- confirmation keeps: 1152 tr, PF 1.33, avg 0.101R, win 53.5% | removes: 144 tr, PF 1.34, avg 0.109R, win 54.2% -> n/a

## C3 volume >= 1.5x average
- selection keeps: 183 tr, PF 0.72, avg -0.108R, win 42.1% | removes: 144 tr, PF 0.56, avg -0.164R, win 45.1% | gain lower bound (99.67%): -0.190R -> not selected
- confirmation keeps: 686 tr, PF 1.36, avg 0.106R, win 52.8% | removes: 610 tr, PF 1.31, avg 0.098R, win 54.4% -> n/a

## C4 BTC 4h trend on trade side
- selection keeps: 8 tr, PF 0.48, avg -0.263R, win 50% | removes: 0 tr, PF 0, avg 0R, win 0% | gain lower bound (99.67%): n/aR -> not selected
- confirmation keeps: 793 tr, PF 1.47, avg 0.139R, win 55.2% | removes: 503 tr, PF 1.13, avg 0.043R, win 50.9% -> n/a

## C5 1D+4H+1H all on trade side
- selection keeps: 104 tr, PF 0.68, avg -0.099R, win 40.4% | removes: 223 tr, PF 0.64, avg -0.149R, win 44.8% | gain lower bound (99.67%): -0.190R -> not selected
- confirmation keeps: 429 tr, PF 1.37, avg 0.107R, win 50.3% | removes: 867 tr, PF 1.32, avg 0.099R, win 55.1% -> n/a

## C6 at least 2 of 3 timeframes on trade side
- selection keeps: 270 tr, PF 0.63, avg -0.14R, win 41.9% | removes: 57 tr, PF 0.75, avg -0.097R, win 50.9% | gain lower bound (99.67%): -0.393R -> not selected
- confirmation keeps: 1128 tr, PF 1.39, avg 0.116R, win 54.3% | removes: 168 tr, PF 1.01, avg 0.005R, win 48.8% -> n/a

## C7 RSI not stretched (long <= 65, short >= 35)
- selection keeps: 269 tr, PF 0.63, avg -0.144R, win 45.7% | removes: 58 tr, PF 0.74, avg -0.079R, win 32.8% | gain lower bound (99.67%): -0.413R -> not selected
- confirmation keeps: 1126 tr, PF 1.38, avg 0.113R, win 55.4% | removes: 170 tr, PF 1.08, avg 0.027R, win 41.2% -> n/a

## C8 signal candle body >= 60% of its range
- selection keeps: 270 tr, PF 0.66, avg -0.13R, win 43.3% | removes: 57 tr, PF 0.62, avg -0.148R, win 43.9% | gain lower bound (99.67%): -0.292R -> not selected
- confirmation keeps: 1108 tr, PF 1.38, avg 0.117R, win 54.1% | removes: 188 tr, PF 1.04, avg 0.012R, win 50.5% -> n/a

## C9 coin volatility ATR >= 1.5% of price
- selection keeps: 314 tr, PF 0.63, avg -0.14R, win 43.3% | removes: 13 tr, PF 1.11, avg 0.038R, win 46.2% | gain lower bound (99.67%): n/aR -> not selected
- confirmation keeps: 1261 tr, PF 1.37, avg 0.111R, win 54.4% | removes: 35 tr, PF 0.64, avg -0.21R, win 22.9% -> n/a

## C10 price on trade side of EMA200
- selection keeps: 314 tr, PF 0.63, avg -0.142R, win 42.4% | removes: 0 tr, PF 0, avg 0R, win 0% | gain lower bound (99.67%): n/aR -> not selected
- confirmation keeps: 1254 tr, PF 1.34, avg 0.106R, win 53.3% | removes: 0 tr, PF 0, avg 0R, win 0% -> n/a

## C11 not extended: within 3 ATR of EMA50
- selection keeps: 298 tr, PF 0.64, avg -0.135R, win 44.6% | removes: 29 tr, PF 0.75, avg -0.108R, win 31% | gain lower bound (99.67%): -0.626R -> not selected
- confirmation keeps: 1205 tr, PF 1.39, avg 0.117R, win 54.9% | removes: 91 tr, PF 0.76, avg -0.099R, win 35.2% -> n/a

## C12 entry hour 12-20 UTC (US session)
- selection keeps: 135 tr, PF 0.61, avg -0.14R, win 44.4% | removes: 192 tr, PF 0.68, avg -0.128R, win 42.7% | gain lower bound (99.67%): -0.262R -> not selected
- confirmation keeps: 470 tr, PF 1.38, avg 0.115R, win 53.2% | removes: 826 tr, PF 1.31, avg 0.094R, win 53.8% -> n/a

## C13 20-bar momentum on trade side
- selection keeps: 220 tr, PF 0.68, avg -0.106R, win 41.8% | removes: 107 tr, PF 0.6, avg -0.187R, win 46.7% | gain lower bound (99.67%): -0.186R -> not selected
- confirmation keeps: 812 tr, PF 1.33, avg 0.103R, win 51.5% | removes: 484 tr, PF 1.33, avg 0.101R, win 57% -> n/a

## C14 weekday (not Sat/Sun UTC)
- selection keeps: 259 tr, PF 0.66, avg -0.131R, win 44.4% | removes: 68 tr, PF 0.63, avg -0.139R, win 39.7% | gain lower bound (99.67%): -0.331R -> not selected
- confirmation keeps: 991 tr, PF 1.48, avg 0.145R, win 53.6% | removes: 305 tr, PF 0.88, avg -0.039R, win 53.4% -> n/a

## C15 volume rising (5-bar avg > 20-bar avg)
- selection keeps: 217 tr, PF 0.67, avg -0.136R, win 43.3% | removes: 110 tr, PF 0.61, avg -0.127R, win 43.6% | gain lower bound (99.67%): -0.249R -> not selected
- confirmation keeps: 844 tr, PF 1.44, avg 0.128R, win 54.1% | removes: 452 tr, PF 1.16, avg 0.053R, win 52.4% -> n/a

## P1 placebo
- selection keeps: 159 tr, PF 0.78, avg -0.079R, win 45.9% | removes: 168 tr, PF 0.55, avg -0.184R, win 41.1% | gain lower bound (99.67%): -0.133R -> not selected
- confirmation keeps: 652 tr, PF 1.33, avg 0.106R, win 53.4% | removes: 644 tr, PF 1.33, avg 0.098R, win 53.7% -> n/a

## P2 placebo
- selection keeps: 156 tr, PF 0.58, avg -0.167R, win 41% | removes: 171 tr, PF 0.72, avg -0.102R, win 45.6% | gain lower bound (99.67%): -0.309R -> not selected
- confirmation keeps: 651 tr, PF 1.32, avg 0.101R, win 53.8% | removes: 645 tr, PF 1.35, avg 0.103R, win 53.3% -> n/a

## P3 placebo
- selection keeps: 159 tr, PF 0.82, avg -0.064R, win 51.6% | removes: 168 tr, PF 0.52, avg -0.198R, win 35.7% | gain lower bound (99.67%): -0.102R -> not selected
- confirmation keeps: 635 tr, PF 1.29, avg 0.091R, win 52.8% | removes: 661 tr, PF 1.37, avg 0.112R, win 54.3% -> n/a

## P4 placebo
- selection keeps: 161 tr, PF 0.67, avg -0.128R, win 42.2% | removes: 166 tr, PF 0.63, avg -0.137R, win 44.6% | gain lower bound (99.67%): -0.235R -> not selected
- confirmation keeps: 627 tr, PF 1.46, avg 0.136R, win 55.2% | removes: 669 tr, PF 1.22, avg 0.07R, win 52% -> n/a

## Placebo control
No placebo passed (good: the test is not handing out false passes).

## Stars v3 (1 + number of confirmed checks passed), confirmation data only
No real check was confirmed, so there is nothing to build stars from.

## Verdict
NOT proven: no real check passed both selection and confirmation. Stars stay a rough checklist only.
