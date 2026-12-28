# Big-move pullback alerts: what the scanner suggests, tested
Generated 2026-12-28T19:08:31.854Z. 97 of 100 coins, 1h candles, 2025-12-28 to 2026-12-28. Top by volume today: dead coins are missing (flatters long ideas; shorts pay funding that is NOT counted).
The scanner rule, copied: a move is an alert when the coin moved at least 6% in 1h, 10% in 4h or 16% in 1d (the 1h/4h ones also need 1.5x normal volume). Move size = distance from the window open to its extreme. Pullback zone = 38.2% to 50% back from the extreme, SL at 70% back (move failed), target = the extreme. UP move: BUY the pullback. DOWN move: SELL the pullback.
Simulation: a limit order at the zone edge nearest to price, valid for 24 hours. Cancelled if the SL level or the target trades first (move failed, or missed). After a fill: SL, target or a 72 hour time exit; the stop wins a tie; on the fill candle only the stop is checked. Alerts where the move had already mostly reversed give no entry, as in the scanner. Alerts found: 7148; cancelled before fill 3651; never filled 173; filled trades 3324.
Levels by score (the size of the move vs the alert bar): LARGE = score 2.5 or more (the format you asked for), MEDIUM+ = 1.5 or more, ALL = 1 or more. 3 levels x 2 cost levels (0.3% and 0.1% round trip) = 6 combinations, declared before the run.
Control: the same coin, a random hour, the same direction, the same SL and target distances, the same 72 hour limit, 300 runs.


## LARGE moves, cost 0.3% round trip
Filled trades 307, win 38%, PF 0.89, average per trade -0.86% (-0.15 R), exits: target 112, stop 184, time 11.
First half -1.97%, second half -0.20%. Coin group A -1.70%, group B 0.15%. Information only: BUY (up moves) -1.56%, SELL (down moves) 4.88%.
Random entries with the same SL/target: median -0.25%, 95th percentile 0.68%.

**NOT PROVEN**
PASS · at least 100 filled trades (307)
FAIL · average per trade above 0 after costs (-0.86%)
FAIL · profit factor at least 1.2 (0.89)
FAIL · positive in both time halves (-1.97% / -0.20%)
FAIL · positive in both coin groups (-1.70% / 0.15%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-4.19%)
FAIL · beats the 95th percentile of random entries (-0.86% vs 0.68%)

## LARGE moves, cost 0.1% round trip
Filled trades 307, win 38%, PF 0.91, average per trade -0.66% (-0.13 R), exits: target 112, stop 184, time 11.
First half -1.77%, second half -0.00%. Coin group A -1.50%, group B 0.35%. Information only: BUY (up moves) -1.36%, SELL (down moves) 5.08%.
Random entries with the same SL/target: median 0.00%, 95th percentile 0.96%.

**NOT PROVEN**
PASS · at least 100 filled trades (307)
FAIL · average per trade above 0 after costs (-0.66%)
FAIL · profit factor at least 1.2 (0.91)
FAIL · positive in both time halves (-1.77% / -0.00%)
FAIL · positive in both coin groups (-1.50% / 0.35%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-4.35%)
FAIL · beats the 95th percentile of random entries (-0.66% vs 0.96%)

## MEDIUM+ moves, cost 0.3% round trip
Filled trades 1068, win 39%, PF 0.86, average per trade -0.78% (-0.15 R), exits: target 384, stop 627, time 57.
First half -1.05%, second half -0.61%. Coin group A -0.85%, group B -0.69%. Information only: BUY (up moves) -1.35%, SELL (down moves) 1.54%.
Random entries with the same SL/target: median -0.33%, 95th percentile 0.21%.

**NOT PROVEN**
PASS · at least 100 filled trades (1068)
FAIL · average per trade above 0 after costs (-0.78%)
FAIL · profit factor at least 1.2 (0.86)
FAIL · positive in both time halves (-1.05% / -0.61%)
FAIL · positive in both coin groups (-0.85% / -0.69%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-2.21%)
FAIL · beats the 95th percentile of random entries (-0.78% vs 0.21%)

## MEDIUM+ moves, cost 0.1% round trip
Filled trades 1068, win 39%, PF 0.89, average per trade -0.58% (-0.12 R), exits: target 384, stop 627, time 57.
First half -0.85%, second half -0.41%. Coin group A -0.65%, group B -0.49%. Information only: BUY (up moves) -1.15%, SELL (down moves) 1.74%.
Random entries with the same SL/target: median -0.11%, 95th percentile 0.33%.

**NOT PROVEN**
PASS · at least 100 filled trades (1068)
FAIL · average per trade above 0 after costs (-0.58%)
FAIL · profit factor at least 1.2 (0.89)
FAIL · positive in both time halves (-0.85% / -0.41%)
FAIL · positive in both coin groups (-0.65% / -0.49%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-2.20%)
FAIL · beats the 95th percentile of random entries (-0.58% vs 0.33%)

## ALL moves, cost 0.3% round trip
Filled trades 3324, win 39%, PF 0.80, average per trade -0.85% (-0.14 R), exits: target 1182, stop 1916, time 226.
First half -1.16%, second half -0.69%. Coin group A -1.17%, group B -0.55%. Information only: BUY (up moves) -0.84%, SELL (down moves) -0.87%.
Random entries with the same SL/target: median -0.30%, 95th percentile -0.04%.

**NOT PROVEN**
PASS · at least 100 filled trades (3324)
FAIL · average per trade above 0 after costs (-0.85%)
FAIL · profit factor at least 1.2 (0.80)
FAIL · positive in both time halves (-1.16% / -0.69%)
FAIL · positive in both coin groups (-1.17% / -0.55%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.55%)
FAIL · beats the 95th percentile of random entries (-0.85% vs -0.04%)

## ALL moves, cost 0.1% round trip
Filled trades 3324, win 40%, PF 0.84, average per trade -0.65% (-0.10 R), exits: target 1182, stop 1916, time 226.
First half -0.96%, second half -0.49%. Coin group A -0.97%, group B -0.35%. Information only: BUY (up moves) -0.64%, SELL (down moves) -0.67%.
Random entries with the same SL/target: median -0.09%, 95th percentile 0.13%.

**NOT PROVEN**
PASS · at least 100 filled trades (3324)
FAIL · average per trade above 0 after costs (-0.65%)
FAIL · profit factor at least 1.2 (0.84)
FAIL · positive in both time halves (-0.96% / -0.49%)
FAIL · positive in both coin groups (-0.97% / -0.35%)
FAIL · lower 99.67% bound (whole days resampled) above 0 (-1.34%)
FAIL · beats the 95th percentile of random entries (-0.65% vs 0.13%)

**NO combination passed. The pullback idea in the big-move alerts did not show a real edge on this data. Treat the alert as information only.**
