# Sideways check: does the 4h POC-retest strategy lose when the market is sideways?
Generated 2026-12-18T08:12:10.718Z. Fee+slippage 0.15% per side, 2 years, 4h, hard stop 3 ATR. Coins ranked 41 to 140 by volume today (never used for picking). Dead coins are missing, so results look a bit better than reality.
Question fixed in advance: are trades with a HIGH trend measure better than trades with a LOW one? 2 measures x 3 thresholds = 6 comparisons, so only a clear and steady difference counts.
A filter "helps" only if: kept trades >= 100, PF >= 1.15, avg R above the unfiltered avg R, PF > 1 in all 3 time periods, AND the removed trades are worse (avg R lower).
Coins loaded: 99

All trades (no filter): 1045 trades, win 53.9%, PF 1.33, avg 0.104R, net 109R, drawdown 44R

## ADX at entry
- below 15: 134 tr, PF 1.26, avg 0.096R, win 50% | periods PF 99 / 2.6 / 1.08
- 15 to 20: 274 tr, PF 1.62, avg 0.198R, win 56.2% | periods PF 0.25 / 1.6 / 1.65
- 20 to 25: 261 tr, PF 1.78, avg 0.196R, win 58.6% | periods PF 99 / 2.76 / 1.43
- 25 and above: 376 tr, PF 0.93, avg -0.024R, win 50.3% | periods PF 0.13 / 0.61 / 1.03
  filter "ADX at entry >= 15": keeps 911 tr, PF 1.34, avg 0.106R, win 54.4%; removes 134 tr, PF 1.26, avg 0.096R, win 50%; periods PF 1.7 / 1.43 / 1.31 => HELPS
  filter "ADX at entry >= 20": keeps 637 tr, PF 1.22, avg 0.066R, win 53.7%; removes 408 tr, PF 1.49, avg 0.164R, win 54.2%; periods PF 3.25 / 1.33 / 1.17 => no
  filter "ADX at entry >= 25": keeps 376 tr, PF 0.93, avg -0.024R, win 50.3%; removes 669 tr, PF 1.58, avg 0.177R, win 55.9%; periods PF 0.13 / 0.61 / 1.03 => no

## Channel width (40-bar high-low / ATR)
- below 4.9: 351 tr, PF 1.28, avg 0.092R, win 53.6% | periods PF 2.9 / 1.09 / 1.29
- 4.9 to 5.5: 182 tr, PF 1.28, avg 0.1R, win 50% | periods PF 0 / 4.01 / 0.87
- 5.5 to 6.1: 165 tr, PF 2.03, avg 0.251R, win 58.8% | periods PF 99 / 1.77 / 2.08
- 6.1 and above: 347 tr, PF 1.16, avg 0.049R, win 53.9% | periods PF 0.13 / 1.07 / 1.22
  filter "Channel width (40-bar high-low / ATR) >= 4.9": keeps 694 tr, PF 1.36, avg 0.11R, win 54%; removes 351 tr, PF 1.28, avg 0.092R, win 53.6%; periods PF 1.27 / 1.65 / 1.26 => HELPS
  filter "Channel width (40-bar high-low / ATR) >= 5.5": keeps 512 tr, PF 1.39, avg 0.114R, win 55.5%; removes 533 tr, PF 1.28, avg 0.095R, win 52.3%; periods PF 1.27 / 1.22 / 1.47 => HELPS
  filter "Channel width (40-bar high-low / ATR) >= 6.1": keeps 347 tr, PF 1.16, avg 0.049R, win 53.9%; removes 698 tr, PF 1.41, avg 0.132R, win 53.9%; periods PF 0.13 / 1.07 / 1.22 => no

## Verdict
Filters that passed: ADX at entry >= 15 ; Channel width (40-bar high-low / ATR) >= 4.9 ; Channel width (40-bar high-low / ATR) >= 5.5. This is a candidate only, not proof. It still needs a forward test before any real money.
