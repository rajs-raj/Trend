# Proof test on fresh coins
Generated 2026-12-18T09:47:27.130Z. 4h POC-retest, stop 3 ATR, fee+slippage 0.15% per side, 2 years. Coins ranked 141 to 260 by volume today. These coins were NEVER used for picking anything. Thin coins cost more slippage in real life, and dead coins are missing.
Two filters, thresholds fixed in advance. A filter is PROVEN only if: kept trades >= 150, kept PF >= 1.15, kept PF > 1 in all 3 periods, kept avg R > removed avg R, and a bootstrap (4000 resamples) says the gain is real with 97.5% confidence.
Coins loaded: 117

All trades: 1295 tr, PF 1.15, avg 0.051R, win 51.1%, drawdown 45.8R

## F1: channel width >= 4.9
- keeps: 906 tr, PF 1.06, avg 0.02R, win 49.8% | periods PF 0.84 / 0.83 / 1.23
- removes: 389 tr, PF 1.38, avg 0.122R, win 54.2%
- gain in avg R (kept minus removed): -0.102R, lowest plausible (97.5% bootstrap): -0.228R
- result: NOT proven

## F2: ADX >= 15
- keeps: 1158 tr, PF 1.11, avg 0.038R, win 50.3% | periods PF 0.77 / 0.94 / 1.26
- removes: 137 tr, PF 1.6, avg 0.16R, win 58.4%
- gain in avg R (kept minus removed): -0.122R, lowest plausible (97.5% bootstrap): -0.295R
- result: NOT proven

## Verdict
NOT proven: neither filter helped enough on fresh coins. Do not add them to the app. The plain strategy stays as it is.
