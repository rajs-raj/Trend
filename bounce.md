# Crash, then a big volume bounce: what happens next?
Generated 2026-12-28T19:49:18.314Z. 288 of 300 coins with enough history (the biggest by volume today: coins that died are NOT here, which flatters any "buy the bottom" idea). Costs: 0.5% round trip. The 1M chart is not tested: there are far too few monthly candles to learn anything.
Signal, fixed before the run, same on every timeframe: (1) the lowest low of the last 20 candles is at least 70% below the highest high of the old window (180 candles for 12h and 1D, 52 for 1W); (2) the candle before the signal closed within 1.6x of that low; (3) the signal candle is green, at least +20% (12h), +25% (1D) or +30% (1W), with volume at least 3x the average of the last 20 candles. Entry at the NEXT candle open, exit at the close K candles later (K = 3, 7, 14). At most one signal per coin per 20 candles. 3 timeframes x 3 holds = 9 combinations (a multiple-testing warning applies).
Control: candles that meet (1) and (2) and are green, but are NOT the big volume candle. Random draws of the same count, 300 times. The question: is the big bounce candle better than any other green candle near the lows?


## 12h candles: 132 signals, 14124 control candles
Within the next 30 candles after entry (115 signals): price rose +50% at some point in 20.9%, +100% in 10.4%; it fell -30% at some point in 43.5%, -50% in 9.6%. (A high that is touched is not a profit you can reliably take.)

### 12h, hold 3 candles: NOT PROVEN
Signals 132, average -11.2%, median -10.6%, win 16.7%. Control (other green candles near lows): median -0.6%, 95th percentile 0.6%.
PASS · at least 30 signals (132)
FAIL · average after costs above 0 (-11.2%)
FAIL · median after costs above 0 (-10.6%)
FAIL · positive in both time halves (-8.9% / -13.5%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-16.7%)
FAIL · beats the 95th percentile of the control (-11.2% vs 0.6%)

### 12h, hold 7 candles: NOT PROVEN
Signals 129, average -11.1%, median -12.5%, win 22.5%. Control (other green candles near lows): median -1.0%, 95th percentile 1.2%.
PASS · at least 30 signals (129)
FAIL · average after costs above 0 (-11.1%)
FAIL · median after costs above 0 (-12.5%)
FAIL · positive in both time halves (-8.7% / -13.4%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-18.6%)
FAIL · beats the 95th percentile of the control (-11.1% vs 1.2%)

### 12h, hold 14 candles: NOT PROVEN
Signals 121, average -8.3%, median -14.9%, win 23.1%. Control (other green candles near lows): median -1.1%, 95th percentile 2.2%.
PASS · at least 30 signals (121)
FAIL · average after costs above 0 (-8.3%)
FAIL · median after costs above 0 (-14.9%)
FAIL · positive in both time halves (-6.1% / -10.5%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-17.4%)
FAIL · beats the 95th percentile of the control (-8.3% vs 2.2%)

## 1D candles: 272 signals, 37135 control candles
Within the next 30 candles after entry (246 signals): price rose +50% at some point in 26.4%, +100% in 11.4%; it fell -30% at some point in 52.4%, -50% in 11.8%. (A high that is touched is not a profit you can reliably take.)

### 1D, hold 3 candles: NOT PROVEN
Signals 272, average -2.5%, median -9.8%, win 32.0%. Control (other green candles near lows): median -0.4%, 95th percentile 0.9%.
PASS · at least 30 signals (272)
FAIL · average after costs above 0 (-2.5%)
FAIL · median after costs above 0 (-9.8%)
FAIL · positive in both time halves (-3.8% / -1.2%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-9.2%)
FAIL · beats the 95th percentile of the control (-2.5% vs 0.9%)

### 1D, hold 7 candles: NOT PROVEN
Signals 262, average -5.9%, median -13.8%, win 23.3%. Control (other green candles near lows): median -0.2%, 95th percentile 1.7%.
PASS · at least 30 signals (262)
FAIL · average after costs above 0 (-5.9%)
FAIL · median after costs above 0 (-13.8%)
FAIL · positive in both time halves (-3.9% / -7.9%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-12.0%)
FAIL · beats the 95th percentile of the control (-5.9% vs 1.7%)

### 1D, hold 14 candles: NOT PROVEN
Signals 255, average -8.6%, median -16.5%, win 26.7%. Control (other green candles near lows): median -0.2%, 95th percentile 2.6%.
PASS · at least 30 signals (255)
FAIL · average after costs above 0 (-8.6%)
FAIL · median after costs above 0 (-16.5%)
FAIL · positive in both time halves (-2.3% / -14.8%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-15.1%)
FAIL · beats the 95th percentile of the control (-8.6% vs 2.6%)

## 1W candles: 155 signals, 6804 control candles
Within the next 30 candles after entry (106 signals): price rose +50% at some point in 51.9%, +100% in 24.5%; it fell -30% at some point in 85.8%, -50% in 67.9%. (A high that is touched is not a profit you can reliably take.)

### 1W, hold 3 candles: NOT PROVEN
Signals 152, average -0.3%, median -9.7%, win 36.2%. Control (other green candles near lows): median 1.4%, 95th percentile 5.9%.
PASS · at least 30 signals (152)
FAIL · average after costs above 0 (-0.3%)
FAIL · median after costs above 0 (-9.7%)
FAIL · positive in both time halves (3.2% / -3.9%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-10.2%)
FAIL · beats the 95th percentile of the control (-0.3% vs 5.9%)

### 1W, hold 7 candles: NOT PROVEN
Signals 148, average -1.5%, median -16.1%, win 28.4%. Control (other green candles near lows): median 1.6%, 95th percentile 8.5%.
PASS · at least 30 signals (148)
FAIL · average after costs above 0 (-1.5%)
FAIL · median after costs above 0 (-16.1%)
FAIL · positive in both time halves (9.3% / -12.3%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-15.7%)
FAIL · beats the 95th percentile of the control (-1.5% vs 8.5%)

### 1W, hold 14 candles: NOT PROVEN
Signals 127, average -4.1%, median -26.8%, win 20.5%. Control (other green candles near lows): median 1.0%, 95th percentile 13.9%.
PASS · at least 30 signals (127)
FAIL · average after costs above 0 (-4.1%)
FAIL · median after costs above 0 (-26.8%)
FAIL · positive in both time halves (39.8% / -35.6%)
FAIL · lower 99.67% bound (whole weeks resampled) above 0 (-31.2%)
FAIL · beats the 95th percentile of the control (-4.1% vs 13.9%)

**NO combination passed. A big volume bounce from the lows did not show a reliable edge on this data. Treat such a candle as information only.**
