# Trend strategy research (real Binance data)
Generated 2026-12-17T06:43:53.031Z. Fee 0.1% per side, no slippage. 2 years of candles, top 40 USDT coins by volume today (so coins that died are missing: results are a bit flattering).
How to read: coins are split in two groups (A and B). Settings are CHOSEN on group A only, across 3 time periods (P1 oldest, P3 newest). Group B is a test on coins never used for choosing. Trust a setting only if PF > 1 in all periods on A and also on B.
Coins: BTCUSDT, ETHUSDT, SOLUSDT, ZECUSDT, XRPUSDT, BNBUSDT, NEARUSDT, NVDABUSDT, HYPEUSDT, SOXLBUSDT, PEPEUSDT, ENAUSDT, TRXUSDT, DOGEUSDT, RWUSDUSDT, EDENUSDT, LTCUSDT, UUSDT, SOXSBUSDT, SPCXBUSDT, NOTUSDT, ADAUSDT, SUIUSDT, WLDUSDT, TRUMPUSDT, STRKUSDT, AAVEUSDT, ANTBUSDT, LINKUSDT, UNIUSDT, INITUSDT, PUMPUSDT, SNDKBUSDT, FFUSDT, BARDUSDT, CFXUSDT, TAOUSDT, MSTRBUSDT, FRAXUSDT, AVAXUSDT

## Timeframe 1h
Data window: 2024-12-17 to 2026-12-17, 40 coins.
Combos tested: 700 random + 13 presets. Combos with PF>1 in all 3 periods on group A: 15

### Presets (for comparison)
- Default (what the app uses now): 
  A: 4815 trades PF 0.95 win 28.5% DD 220.5R | periods PF 1.11/64.9R , PF 0.91/-71.5R , PF 0.89/-110.8R
  B: 5359 trades PF 0.86 win 29.2% DD 539.6R | periods PF 1.12/85.1R , PF 0.89/-93.2R , PF 0.68/-398.5R
- Higher win rate preset: vol=1.2 adx=25 tp1=1
  A: 3482 trades PF 0.95 win 22.5% DD 193R | periods PF 1.01/3.1R , PF 1.02/7R , PF 0.86/-81.5R
  B: 3909 trades PF 0.84 win 22.9% DD 381.1R | periods PF 1.13/56.6R , PF 0.92/-44.2R , PF 0.62/-287.5R
- Candle confirm preset (any book pattern): cfm=15
  A: 2914 trades PF 0.97 win 28.9% DD 142.4R | periods PF 1.06/24.2R , PF 0.97/-16.1R , PF 0.92/-44.4R
  B: 3264 trades PF 0.87 win 28.8% DD 327.5R | periods PF 1.16/71.1R , PF 0.92/-41.7R , PF 0.67/-242.4R
- Candle warning preset (skip opposite pattern): rev=15
  A: 4261 trades PF 0.94 win 28.1% DD 251.3R | periods PF 1.12/62.7R , PF 0.85/-109.8R , PF 0.9/-89.5R
  B: 4787 trades PF 0.88 win 29.5% DD 472R | periods PF 1.16/106.7R , PF 0.9/-82.5R , PF 0.69/-341.4R
- Strategy 1: 1-2-3 reversal: strat=1
  A: 3151 trades PF 0.83 win 28.6% DD 336.8R | periods PF 0.87/-57.3R , PF 0.79/-115.4R , PF 0.85/-93.5R
  B: 3521 trades PF 0.88 win 30.2% DD 290.3R | periods PF 0.93/-36.7R , PF 0.96/-25.8R , PF 0.79/-149.7R
- Strategy 2: EMA ribbon: strat=2
  A: 5776 trades PF 0.85 win 29% DD 451.8R | periods PF 0.87/-92.4R , PF 0.9/-92.4R , PF 0.79/-265.8R
  B: 6338 trades PF 0.65 win 29.3% DD 1448R | periods PF 0.83/-153.1R , PF 0.7/-366.6R , PF 0.53/-922.9R
- Strategy 3: POC retest: strat=3
  A: 3047 trades PF 0.86 win 29.9% DD 238.2R | periods PF 0.74/-99R , PF 1.1/41.8R , PF 0.78/-159.5R
  B: 3424 trades PF 0.68 win 29.6% DD 675.2R | periods PF 0.71/-150.1R , PF 0.87/-73.5R , PF 0.57/-447.8R
- Strategy 4: Sweep + reclaim: strat=4
  A: 6702 trades PF 0.82 win 30.4% DD 611.6R | periods PF 0.81/-180.8R , PF 0.9/-100.2R , PF 0.77/-326.5R
  B: 7595 trades PF 0.76 win 30.4% DD 1000.6R | periods PF 0.75/-309.7R , PF 0.8/-256.8R , PF 0.73/-428.2R
- Brain gate preset (hard rules + 3 of 4 soft checks): brain=3
  A: 2569 trades PF 0.96 win 28.2% DD 184.2R | periods PF 1.2/66.5R , PF 0.83/-75.8R , PF 0.91/-43.4R
  B: 2941 trades PF 1 win 28.9% DD 143.4R | periods PF 1.17/72R , PF 0.99/-4.3R , PF 0.88/-62.6R
- Brain gate strict (4 of 4): brain=4
  A: 1702 trades PF 0.96 win 27.7% DD 143.5R | periods PF 1.17/39.4R , PF 0.88/-34.5R , PF 0.87/-40.6R
  B: 1993 trades PF 1.02 win 29.5% DD 108R | periods PF 1.31/84.9R , PF 0.98/-6.8R , PF 0.83/-57.8R
- Chart-reading preset (no chasing, room to run, no rejection wick): ext=5 run=6 wick=0.35 sup=1.5
  A: 2639 trades PF 0.9 win 29% DD 210R | periods PF 1.06/20.2R , PF 0.84/-75.4R , PF 0.85/-81R
  B: 2930 trades PF 0.8 win 28.7% DD 396.2R | periods PF 1.06/27R , PF 0.88/-63.9R , PF 0.59/-292.6R
- Big-move preset: vol=1.5 body=0.8 adx=22 sl=3 tp1=2.5 trail=4 tp2=12
  A: 2324 trades PF 1.07 win 34.9% DD 109.1R | periods PF 1.38/95.3R , PF 1.11/35.9R , PF 0.89/-57.4R
  B: 2569 trades PF 0.94 win 34.8% DD 230.2R | periods PF 1.25/87R , PF 1.1/40.6R , PF 0.66/-202.3R
- Fewer stop-outs preset: sl=3.5 tp1=2 trail=4 tp2=8
  A: 3717 trades PF 0.96 win 32.7% DD 161.4R | periods PF 1.12/46.4R , PF 0.92/-38.4R , PF 0.89/-65.6R
  B: 4130 trades PF 0.9 win 33.2% DD 296.8R | periods PF 1.08/39.6R , PF 0.97/-16.6R , PF 0.72/-208.6R

### Best settings found (picked on group A, then checked on group B)
1. adx=15 don=20 ema=50 use4h=false sl=4 tp1=1 tp2=8 trail=4 vol=0 body=0.6 slc=true ext=8 run=0 wick=0 sup=0 cfm=1 rev=0 brain=2 strat=3
   A: 307 trades PF 1.62 win 32.2% avg 0.159R DD 6.9R | periods PF 1.65/11.9R , PF 1.88/24.5R , PF 1.38/12.5R
   B (unseen coins): 302 trades PF 0.74 win 24.5% avg -0.091R DD 33.1R | periods PF 0.67/-7.1R , PF 0.72/-11.3R , PF 0.8/-9.2R
2. adx=30 don=30 ema=200 use4h=false sl=2.5 tp1=3 tp2=12 trail=4 vol=1.2 body=0 slc=false ext=0 run=4 wick=0 sup=0 cfm=15 rev=2 brain=3 strat=1
   A: 173 trades PF 1.44 win 37% avg 0.25R DD 12.9R | periods PF 1.75/21.9R , PF 1.25/8.9R , PF 1.37/12.5R
   B (unseen coins): 179 trades PF 0.99 win 34.6% avg -0.008R DD 21.7R | periods PF 0.88/-4.3R , PF 1.39/10.8R , PF 0.81/-8R
3. adx=30 don=10 ema=50 use4h=true sl=4 tp1=3 tp2=4 trail=4 vol=1.5 body=0 slc=false ext=6 run=8 wick=0 sup=0 cfm=15 rev=4 brain=2 strat=0
   A: 346 trades PF 1.27 win 53.8% avg 0.1R DD 13.4R | periods PF 1.38/9.8R , PF 1.29/12R , PF 1.21/12.7R
   B (unseen coins): 403 trades PF 0.98 win 48.9% avg -0.01R DD 18.3R | periods PF 1.21/8.4R , PF 0.95/-3.4R , PF 0.87/-9.3R
4. adx=20 don=30 ema=50 use4h=true sl=3 tp1=1.5 tp2=12 trail=3 vol=1.2 body=0 slc=false ext=0 run=6 wick=0.35 sup=2 cfm=15 rev=8 brain=0 strat=1
   A: 606 trades PF 1.27 win 35.6% avg 0.095R DD 14.7R | periods PF 1.51/27.2R , PF 1.19/15.9R , PF 1.19/14.3R
   B (unseen coins): 612 trades PF 0.73 win 32.8% avg -0.101R DD 73.1R | periods PF 0.66/-23.1R , PF 0.78/-16.3R , PF 0.75/-22.2R
5. adx=20 don=30 ema=50 use4h=false sl=4 tp1=2 tp2=12 trail=4 vol=1.5 body=0 slc=false ext=6 run=0 wick=0 sup=0 cfm=0 rev=2 brain=2 strat=1
   A: 475 trades PF 1.23 win 33.3% avg 0.081R DD 16.2R | periods PF 1.58/19R , PF 1.15/9.9R , PF 1.14/9.6R
   B (unseen coins): 508 trades PF 0.9 win 34.8% avg -0.042R DD 41.3R | periods PF 1.37/16.2R , PF 0.91/-6.9R , PF 0.66/-30.8R
6. adx=30 don=10 ema=50 use4h=true sl=2.5 tp1=1 tp2=6 trail=5 vol=2 body=0 slc=true ext=6 run=6 wick=0.5 sup=2 cfm=1 rev=0 brain=3 strat=4
   A: 155 trades PF 1.24 win 26.5% avg 0.092R DD 6.3R | periods PF 1.13/1.4R , PF 1.43/7.8R , PF 1.17/5.1R
   B (unseen coins): 132 trades PF 0.7 win 22% avg -0.175R DD 32.5R | periods PF 1.11/2.2R , PF 0.67/-7R , PF 0.49/-18.3R
7. adx=25 don=20 ema=50 use4h=true sl=3 tp1=1.5 tp2=12 trail=3 vol=0 body=0.6 slc=false ext=6 run=6 wick=0.5 sup=0 cfm=15 rev=0 brain=3 strat=1
   A: 293 trades PF 1.38 win 34.8% avg 0.125R DD 9.9R | periods PF 1.72/17.6R , PF 1.12/5.2R , PF 1.46/13.8R
   B (unseen coins): 278 trades PF 0.79 win 30.9% avg -0.082R DD 30.1R | periods PF 0.77/-7.1R , PF 1.12/4.3R , PF 0.56/-20R
8. adx=30 don=40 ema=200 use4h=true sl=2 tp1=1.5 tp2=8 trail=5 vol=1.2 body=1 slc=false ext=0 run=6 wick=0.35 sup=0 cfm=1 rev=2 brain=0 strat=3
   A: 191 trades PF 1.46 win 22% avg 0.194R DD 21R | periods PF 1.74/14.8R , PF 1.79/18.4R , PF 1.1/3.8R
   B (unseen coins): 237 trades PF 0.81 win 20.3% avg -0.122R DD 39.4R | periods PF 0.61/-13R , PF 0.7/-16.7R , PF 1.01/0.8R
9. adx=30 don=30 ema=50 use4h=true sl=3 tp1=2 tp2=8 trail=4 vol=2 body=0 slc=true ext=0 run=6 wick=0 sup=1 cfm=0 rev=0 brain=2 strat=0
   A: 663 trades PF 1.4 win 36.8% avg 0.182R DD 22.8R | periods PF 2.11/61.6R , PF 1.56/47.1R , PF 1.08/12.1R
   B (unseen coins): 790 trades PF 1.11 win 32.9% avg 0.054R DD 61.8R | periods PF 1.94/77.5R , PF 0.9/-15.2R , PF 0.89/-19.4R
10. adx=20 don=30 ema=50 use4h=true sl=3 tp1=3 tp2=8 trail=3 vol=0 body=1 slc=false ext=4 run=6 wick=0 sup=0 cfm=15 rev=2 brain=3 strat=1
   A: 166 trades PF 1.15 win 48.8% avg 0.074R DD 11.3R | periods PF 1.15/2.5R , PF 1.07/2.5R , PF 1.26/7.4R
   B (unseen coins): 159 trades PF 0.78 win 42.8% avg -0.116R DD 23.8R | periods PF 0.94/-1.3R , PF 1.11/2.5R , PF 0.48/-19.6R
11. adx=25 don=30 ema=100 use4h=false sl=2.5 tp1=3 tp2=6 trail=3 vol=1.2 body=1 slc=false ext=4 run=0 wick=0.5 sup=1 cfm=0 rev=15 brain=0 strat=4
   A: 305 trades PF 1.24 win 47.5% avg 0.127R DD 17.1R | periods PF 1.28/8.2R , PF 1.54/25.9R , PF 1.05/4.5R
   B (unseen coins): 318 trades PF 1.01 win 45.6% avg 0.004R DD 30.6R | periods PF 1/0R , PF 0.93/-3.7R , PF 1.06/5R
12. adx=20 don=40 ema=50 use4h=true sl=3 tp1=3 tp2=4 trail=5 vol=0 body=0 slc=false ext=6 run=0 wick=0.5 sup=0 cfm=0 rev=0 brain=3 strat=4
   A: 464 trades PF 1.07 win 46.1% avg 0.033R DD 15.4R | periods PF 1.07/4.5R , PF 1.08/5.9R , PF 1.05/5.1R
   B (unseen coins): 485 trades PF 0.85 win 39.2% avg -0.086R DD 55R | periods PF 0.97/-2.2R , PF 0.82/-16.6R , PF 0.78/-22.7R

### Which setting values help on average (mean overall PF of all random combos that used that value)
- adx -> 15:0.90  20:0.89  25:0.95  30:0.95
- don -> 10:0.90  20:0.89  30:0.96  40:0.92
- ema -> 50:0.92  100:0.92  200:0.92
- use4h -> true:0.94  false:0.90
- sl -> 1.5:0.81  2:0.89  2.5:0.98  3:0.92  4:0.99
- tp1 -> 0.75:0.90  1:0.87  1.5:0.93  2:0.94  3:0.97
- tp2 -> 4:0.87  6:0.89  8:0.95  12:0.97
- trail -> 2:0.90  3:0.92  4:0.93  5:0.93
- vol -> 0:0.94  1.2:0.90  1.5:0.94  2:0.90
- body -> 0:0.88  0.6:0.92  1:0.97
- slc -> false:0.93  true:0.91
- ext -> 0:0.93  0:0.93  4:0.88  6:0.94  8:0.93
- run -> 0:0.93  0:0.93  4:0.88  6:0.91  8:0.94
- wick -> 0:0.96  0:0.96  0.35:0.89  0.5:0.89
- sup -> 0:0.91  0:0.91  1:0.90  2:0.97
- cfm -> 0:0.90  0:0.90  0:0.90  1:0.93  2:1.00  4:0.82  8:0.99  15:0.91
- rev -> 0:0.93  0:0.93  0:0.93  1:0.91  2:0.91  4:0.90  8:0.96  15:0.88
- brain -> 0:0.83  0:0.83  2:0.94  3:0.96  4:1.03
- strat -> 0:1.01  0:1.01  1:0.88  2:0.93  3:0.88  4:0.82

### Best per strategy (0 Trend breakout, 1 = 1-2-3 reversal, 2 = EMA ribbon, 3 = POC retest, 4 = sweep + reclaim)
- strategy 0: 4 of 230 random combos passed all checks
    adx=30 don=10 ema=50 use4h=true sl=4 tp1=3 tp2=4 trail=4 vol=1.5 body=0 slc=false ext=6 run=8 wick=0 sup=0 cfm=15 rev=4 brain=2 strat=0
    A: 346 trades PF 1.27 win 53.8% | B: 403 trades PF 0.98 win 48.9%
    adx=30 don=30 ema=50 use4h=true sl=3 tp1=2 tp2=8 trail=4 vol=2 body=0 slc=true ext=0 run=6 wick=0 sup=1 cfm=0 rev=0 brain=2 strat=0
    A: 663 trades PF 1.4 win 36.8% | B: 790 trades PF 1.11 win 32.9%
- strategy 1: 5 of 125 random combos passed all checks
    adx=30 don=30 ema=200 use4h=false sl=2.5 tp1=3 tp2=12 trail=4 vol=1.2 body=0 slc=false ext=0 run=4 wick=0 sup=0 cfm=15 rev=2 brain=3 strat=1
    A: 173 trades PF 1.44 win 37% | B: 179 trades PF 0.99 win 34.6%
    adx=20 don=30 ema=50 use4h=true sl=3 tp1=1.5 tp2=12 trail=3 vol=1.2 body=0 slc=false ext=0 run=6 wick=0.35 sup=2 cfm=15 rev=8 brain=0 strat=1
    A: 606 trades PF 1.27 win 35.6% | B: 612 trades PF 0.73 win 32.8%
- strategy 2: 0 of 111 random combos passed all checks
- strategy 3: 2 of 120 random combos passed all checks
    adx=15 don=20 ema=50 use4h=false sl=4 tp1=1 tp2=8 trail=4 vol=0 body=0.6 slc=true ext=8 run=0 wick=0 sup=0 cfm=1 rev=0 brain=2 strat=3
    A: 307 trades PF 1.62 win 32.2% | B: 302 trades PF 0.74 win 24.5%
    adx=30 don=40 ema=200 use4h=true sl=2 tp1=1.5 tp2=8 trail=5 vol=1.2 body=1 slc=false ext=0 run=6 wick=0.35 sup=0 cfm=1 rev=2 brain=0 strat=3
    A: 191 trades PF 1.46 win 22% | B: 237 trades PF 0.81 win 20.3%
- strategy 4: 4 of 114 random combos passed all checks
    adx=30 don=10 ema=50 use4h=true sl=2.5 tp1=1 tp2=6 trail=5 vol=2 body=0 slc=true ext=6 run=6 wick=0.5 sup=2 cfm=1 rev=0 brain=3 strat=4
    A: 155 trades PF 1.24 win 26.5% | B: 132 trades PF 0.7 win 22%
    adx=25 don=30 ema=100 use4h=false sl=2.5 tp1=3 tp2=6 trail=3 vol=1.2 body=1 slc=false ext=4 run=0 wick=0.5 sup=1 cfm=0 rev=15 brain=0 strat=4
    A: 305 trades PF 1.24 win 47.5% | B: 318 trades PF 1.01 win 45.6%

## Timeframe 4h
Data window: 2024-12-17 to 2026-12-17, 39 coins.
Combos tested: 700 random + 13 presets. Combos with PF>1 in all 3 periods on group A: 25

### Presets (for comparison)
- Default (what the app uses now): 
  A: 1625 trades PF 1 win 30.6% DD 90.4R | periods PF 0.94/-12.1R , PF 1.04/10.5R , PF 1.01/3.5R
  B: 1535 trades PF 0.91 win 29.1% DD 164.9R | periods PF 1.31/57.6R , PF 0.83/-40.2R , PF 0.76/-87.1R
- Higher win rate preset: vol=1.2 adx=25 tp1=1
  A: 1115 trades PF 1.17 win 23.9% DD 50.3R | periods PF 1.04/4.6R , PF 1.28/32.2R , PF 1.17/28R
  B: 1055 trades PF 1.03 win 24.3% DD 56.2R | periods PF 1.31/33.1R , PF 0.89/-14.2R , PF 0.97/-5.4R
- Candle confirm preset (any book pattern): cfm=15
  A: 939 trades PF 0.96 win 29.6% DD 76.5R | periods PF 1.13/14.5R , PF 0.89/-18.4R , PF 0.92/-13.7R
  B: 895 trades PF 0.97 win 28.6% DD 53.3R | periods PF 1.23/25.4R , PF 0.83/-24.2R , PF 0.92/-14R
- Candle warning preset (skip opposite pattern): rev=15
  A: 1466 trades PF 0.99 win 30.6% DD 94.4R | periods PF 0.97/-6.2R , PF 0.98/-4.4R , PF 1.01/4R
  B: 1385 trades PF 0.92 win 29.9% DD 140R | periods PF 1.31/50.4R , PF 0.78/-48.1R , PF 0.81/-57.5R
- Strategy 1: 1-2-3 reversal: strat=1
  A: 876 trades PF 0.78 win 30.3% DD 108.1R | periods PF 0.89/-11.7R , PF 0.88/-16.1R , PF 0.65/-65.7R
  B: 808 trades PF 0.81 win 30.2% DD 106.7R | periods PF 0.85/-17.7R , PF 1.21/23.7R , PF 0.55/-84.9R
- Strategy 2: EMA ribbon: strat=2
  A: 1801 trades PF 1 win 32.6% DD 126R | periods PF 0.9/-20.4R , PF 1.07/17.8R , PF 1.01/4.4R
  B: 1712 trades PF 0.81 win 30.8% DD 175.3R | periods PF 0.86/-32.4R , PF 1/-0.5R , PF 0.7/-137.9R
- Strategy 3: POC retest: strat=3
  A: 668 trades PF 1.03 win 32.8% DD 45.3R | periods PF 0.94/-4.9R , PF 1.07/7R , PF 1.05/7.3R
  B: 622 trades PF 0.72 win 31.2% DD 126.9R | periods PF 0.75/-24R , PF 0.92/-9.2R , PF 0.59/-78.6R
- Strategy 4: Sweep + reclaim: strat=4
  A: 1844 trades PF 1.01 win 33.8% DD 57.2R | periods PF 1.23/51.9R , PF 1.01/3.7R , PF 0.85/-49.8R
  B: 1752 trades PF 0.95 win 34% DD 160.5R | periods PF 1.31/70.1R , PF 0.92/-23.3R , PF 0.74/-91.4R
- Brain gate preset (hard rules + 3 of 4 soft checks): brain=3
  A: 415 trades PF 1.31 win 32.5% DD 33.3R | periods PF 1.01/0.6R , PF 1.7/39.6R , PF 1.19/16.5R
  B: 425 trades PF 1.1 win 29.9% DD 31.9R | periods PF 1.47/18.7R , PF 0.93/-5R , PF 1.06/5.8R
- Brain gate strict (4 of 4): brain=4
  A: 253 trades PF 1.4 win 35.2% DD 17.4R | periods PF 1.31/7.2R , PF 1.6/24R , PF 1.28/14.2R
  B: 268 trades PF 1.05 win 28.4% DD 15.2R | periods PF 1.28/8.1R , PF 0.85/-5.8R , PF 1.06/3.4R
- Chart-reading preset (no chasing, room to run, no rejection wick): ext=5 run=6 wick=0.35 sup=1.5
  A: 904 trades PF 1.11 win 32.6% DD 41.9R | periods PF 0.94/-7.6R , PF 1.13/17R , PF 1.24/36.7R
  B: 914 trades PF 0.85 win 28.9% DD 127.1R | periods PF 1.24/28.3R , PF 0.74/-42.1R , PF 0.72/-58.6R
- Big-move preset: vol=1.5 body=0.8 adx=22 sl=3 tp1=2.5 trail=4 tp2=12
  A: 724 trades PF 1.14 win 35.8% DD 38.6R | periods PF 0.75/-25.2R , PF 1.02/2.3R , PF 1.56/67.6R
  B: 704 trades PF 1.09 win 37.2% DD 59.5R | periods PF 1.61/40.4R , PF 0.83/-20.1R , PF 1.06/8.9R
- Fewer stop-outs preset: sl=3.5 tp1=2 trail=4 tp2=8
  A: 1227 trades PF 1.06 win 35.7% DD 57.3R | periods PF 0.97/-4.6R , PF 1.03/4.2R , PF 1.15/28.4R
  B: 1138 trades PF 0.98 win 35.1% DD 60.1R | periods PF 1.24/25.8R , PF 0.87/-19.1R , PF 0.93/-13.4R

### Best settings found (picked on group A, then checked on group B)
1. adx=15 don=40 ema=100 use4h=true sl=1.5 tp1=0.75 tp2=12 trail=5 vol=2 body=0 slc=false ext=0 run=0 wick=0.5 sup=0 cfm=0 rev=2 brain=2 strat=0
   A: 477 trades PF 1.76 win 14.9% avg 0.321R DD 47.5R | periods PF 2.27/48.6R , PF 1.84/59.7R , PF 1.49/44.9R
   B (unseen coins): 454 trades PF 1.21 win 13% avg 0.076R DD 39.8R | periods PF 1.42/18R , PF 1.31/16.8R , PF 1/-0.2R
2. adx=15 don=20 ema=200 use4h=false sl=2 tp1=0.75 tp2=6 trail=5 vol=1.5 body=0 slc=false ext=8 run=0 wick=0 sup=1 cfm=0 rev=1 brain=0 strat=0
   A: 1184 trades PF 1.34 win 16.7% avg 0.107R DD 53.1R | periods PF 1.32/33.2R , PF 1.59/53.3R , PF 1.23/40R
   B (unseen coins): 1162 trades PF 1.07 win 14.9% avg 0.025R DD 81.1R | periods PF 1.79/71.3R , PF 0.76/-30.6R , PF 0.94/-11.4R
3. adx=25 don=20 ema=50 use4h=true sl=2 tp1=0.75 tp2=12 trail=2 vol=1.2 body=1 slc=true ext=8 run=0 wick=0 sup=0 cfm=0 rev=15 brain=3 strat=0
   A: 224 trades PF 1.38 win 36.2% avg 0.159R DD 17.9R | periods PF 1.2/3.6R , PF 1.33/9.9R , PF 1.48/22.1R
   B (unseen coins): 222 trades PF 1.21 win 35.6% avg 0.099R DD 29.1R | periods PF 3.07/28.1R , PF 0.67/-13.1R , PF 1.14/7R
4. adx=15 don=40 ema=200 use4h=false sl=2 tp1=1.5 tp2=12 trail=2 vol=0 body=1 slc=true ext=8 run=8 wick=0 sup=0 cfm=0 rev=2 brain=0 strat=3
   A: 223 trades PF 1.4 win 46.6% avg 0.213R DD 25.8R | periods PF 2.03/19.7R , PF 1.41/15.5R , PF 1.2/12.3R
   B (unseen coins): 225 trades PF 1.32 win 48.4% avg 0.175R DD 30.6R | periods PF 1.5/10R , PF 1.86/34.7R , PF 0.92/-5.4R
5. adx=20 don=20 ema=100 use4h=false sl=4 tp1=1.5 tp2=12 trail=5 vol=1.2 body=1 slc=true ext=4 run=0 wick=0 sup=0 cfm=0 rev=15 brain=0 strat=0
   A: 406 trades PF 1.39 win 31.3% avg 0.126R DD 19.3R | periods PF 1.27/10.7R , PF 1.2/7.7R , PF 1.64/32.6R
   B (unseen coins): 404 trades PF 1.05 win 29.2% avg 0.021R DD 47.6R | periods PF 2.62/38.8R , PF 0.53/-28.5R , PF 0.97/-1.9R
6. adx=25 don=10 ema=50 use4h=true sl=2 tp1=2 tp2=6 trail=4 vol=1.2 body=0 slc=true ext=0 run=6 wick=0 sup=0 cfm=0 rev=4 brain=3 strat=0
   A: 305 trades PF 1.29 win 31.8% avg 0.18R DD 24.8R | periods PF 1.17/6.3R , PF 1.24/15.7R , PF 1.39/33R
   B (unseen coins): 277 trades PF 1.32 win 34.3% avg 0.201R DD 16R | periods PF 1.85/25.9R , PF 0.93/-4.8R , PF 1.46/34.6R
7. adx=20 don=30 ema=200 use4h=false sl=1.5 tp1=2 tp2=8 trail=5 vol=1.2 body=0.6 slc=true ext=0 run=4 wick=0.35 sup=0 cfm=0 rev=1 brain=2 strat=0
   A: 257 trades PF 1.31 win 25.7% avg 0.243R DD 32.5R | periods PF 1.33/19.2R , PF 1.53/31.8R , PF 1.14/11.4R
   B (unseen coins): 243 trades PF 0.83 win 18.9% avg -0.142R DD 48.3R | periods PF 1.07/3.2R , PF 0.74/-21.1R , PF 0.76/-16.6R
8. adx=15 don=20 ema=200 use4h=true sl=1.5 tp1=0.75 tp2=12 trail=4 vol=1.2 body=0 slc=true ext=8 run=8 wick=0 sup=1 cfm=0 rev=0 brain=2 strat=2
   A: 261 trades PF 1.28 win 23.4% avg 0.16R DD 19.3R | periods PF 1.67/20.5R , PF 1.14/7.8R , PF 1.21/13.4R
   B (unseen coins): 248 trades PF 1.1 win 21.8% avg 0.062R DD 28.4R | periods PF 1.82/24.6R , PF 1/0.3R , PF 0.85/-9.5R
9. adx=20 don=20 ema=50 use4h=false sl=4 tp1=2 tp2=8 trail=3 vol=0 body=1 slc=false ext=6 run=0 wick=0 sup=2 cfm=15 rev=2 brain=0 strat=0
   A: 470 trades PF 1.16 win 48.5% avg 0.054R DD 16.7R | periods PF 1.15/6.6R , PF 1.21/10.4R , PF 1.13/8.3R
   B (unseen coins): 467 trades PF 0.93 win 46.3% avg -0.026R DD 31.5R | periods PF 1.07/3.4R , PF 0.65/-23.2R , PF 1.12/7.5R
10. adx=30 don=20 ema=100 use4h=true sl=1.5 tp1=0.75 tp2=8 trail=4 vol=2 body=0.6 slc=true ext=0 run=0 wick=0.35 sup=2 cfm=0 rev=1 brain=0 strat=4
   A: 190 trades PF 1.36 win 26.3% avg 0.19R DD 16.5R | periods PF 2.08/22.7R , PF 1.41/8.9R , PF 1.08/4.6R
   B (unseen coins): 168 trades PF 1.41 win 28% avg 0.223R DD 24R | periods PF 4.49/46.2R , PF 0.91/-2R , PF 0.88/-6.8R
11. adx=15 don=10 ema=200 use4h=false sl=2 tp1=1.5 tp2=4 trail=2 vol=1.2 body=1 slc=false ext=6 run=0 wick=0 sup=0 cfm=0 rev=0 brain=0 strat=3
   A: 166 trades PF 1.2 win 49.4% avg 0.086R DD 17.6R | periods PF 1.79/9.1R , PF 1.09/2.1R , PF 1.08/3.1R
   B (unseen coins): 164 trades PF 1.07 win 51.2% avg 0.038R DD 29.1R | periods PF 1.55/6.9R , PF 1.32/7.8R , PF 0.82/-8.5R
12. adx=30 don=40 ema=100 use4h=true sl=1.5 tp1=0.75 tp2=6 trail=3 vol=1.2 body=0.6 slc=false ext=0 run=0 wick=0 sup=0 cfm=0 rev=0 brain=0 strat=0
   A: 703 trades PF 1.2 win 19.2% avg 0.068R DD 36R | periods PF 1.08/5R , PF 1.31/21.7R , PF 1.19/21.3R
   B (unseen coins): 681 trades PF 1.11 win 19.2% avg 0.041R DD 43.4R | periods PF 1.53/32.3R , PF 0.78/-14.5R , PF 1.07/10R

### Which setting values help on average (mean overall PF of all random combos that used that value)
- adx -> 15:1.11  20:1.24  25:1.20  30:1.11
- don -> 10:1.09  20:1.17  30:1.17  40:1.20
- ema -> 50:1.17  100:1.23  200:1.08
- use4h -> true:1.13  false:1.19
- sl -> 1.5:0.99  2:1.09  2.5:1.15  3:1.28  4:1.31
- tp1 -> 0.75:1.23  1:1.13  1.5:1.19  2:1.16  3:1.07
- tp2 -> 4:1.11  6:1.16  8:1.16  12:1.21
- trail -> 2:1.22  3:1.07  4:1.21  5:1.14
- vol -> 0:1.23  1.2:1.19  1.5:1.14  2:1.07
- body -> 0:1.11  0.6:1.14  1:1.23
- slc -> false:1.21  true:1.11
- ext -> 0:1.20  0:1.20  4:1.14  6:1.11  8:1.14
- run -> 0:1.18  0:1.18  4:1.00  6:1.22  8:1.18
- wick -> 0:1.14  0:1.14  0.35:1.20  0.5:1.15
- sup -> 0:1.16  0:1.16  1:1.12  2:1.20
- cfm -> 0:1.21  0:1.21  0:1.21  1:1.14  2:0.66  4:1.53  8:1.18  15:1.18
- rev -> 0:1.11  0:1.11  0:1.11  1:1.25  2:1.20  4:1.11  8:1.18  15:1.19
- brain -> 0:0.98  0:0.98  2:1.18  3:1.30  4:1.33
- strat -> 0:1.09  0:1.09  1:1.20  2:1.39  3:1.02  4:1.17

### Best per strategy (0 Trend breakout, 1 = 1-2-3 reversal, 2 = EMA ribbon, 3 = POC retest, 4 = sweep + reclaim)
- strategy 0: 17 of 230 random combos passed all checks
    adx=15 don=40 ema=100 use4h=true sl=1.5 tp1=0.75 tp2=12 trail=5 vol=2 body=0 slc=false ext=0 run=0 wick=0.5 sup=0 cfm=0 rev=2 brain=2 strat=0
    A: 477 trades PF 1.76 win 14.9% | B: 454 trades PF 1.21 win 13%
    adx=15 don=20 ema=200 use4h=false sl=2 tp1=0.75 tp2=6 trail=5 vol=1.5 body=0 slc=false ext=8 run=0 wick=0 sup=1 cfm=0 rev=1 brain=0 strat=0
    A: 1184 trades PF 1.34 win 16.7% | B: 1162 trades PF 1.07 win 14.9%
- strategy 1: 0 of 125 random combos passed all checks
- strategy 2: 3 of 111 random combos passed all checks
    adx=15 don=20 ema=200 use4h=true sl=1.5 tp1=0.75 tp2=12 trail=4 vol=1.2 body=0 slc=true ext=8 run=8 wick=0 sup=1 cfm=0 rev=0 brain=2 strat=2
    A: 261 trades PF 1.28 win 23.4% | B: 248 trades PF 1.1 win 21.8%
    adx=15 don=10 ema=200 use4h=true sl=3 tp1=3 tp2=8 trail=3 vol=0 body=0.6 slc=false ext=0 run=6 wick=0.35 sup=0 cfm=0 rev=2 brain=0 strat=2
    A: 822 trades PF 1.19 win 49.6% | B: 778 trades PF 0.95 win 46.3%
- strategy 3: 3 of 120 random combos passed all checks
    adx=15 don=40 ema=200 use4h=false sl=2 tp1=1.5 tp2=12 trail=2 vol=0 body=1 slc=true ext=8 run=8 wick=0 sup=0 cfm=0 rev=2 brain=0 strat=3
    A: 223 trades PF 1.4 win 46.6% | B: 225 trades PF 1.32 win 48.4%
    adx=15 don=10 ema=200 use4h=false sl=2 tp1=1.5 tp2=4 trail=2 vol=1.2 body=1 slc=false ext=6 run=0 wick=0 sup=0 cfm=0 rev=0 brain=0 strat=3
    A: 166 trades PF 1.2 win 49.4% | B: 164 trades PF 1.07 win 51.2%
- strategy 4: 2 of 114 random combos passed all checks
    adx=30 don=20 ema=100 use4h=true sl=1.5 tp1=0.75 tp2=8 trail=4 vol=2 body=0.6 slc=true ext=0 run=0 wick=0.35 sup=2 cfm=0 rev=1 brain=0 strat=4
    A: 190 trades PF 1.36 win 26.3% | B: 168 trades PF 1.41 win 28%
    adx=20 don=30 ema=50 use4h=true sl=1.5 tp1=1 tp2=6 trail=3 vol=2 body=0.6 slc=false ext=0 run=6 wick=0 sup=0 cfm=15 rev=8 brain=0 strat=4
    A: 159 trades PF 1.19 win 26.4% | B: 126 trades PF 1.02 win 27.8%
