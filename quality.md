# Signal quality check: do more stars mean better trades?
Generated 2026-12-18T08:49:39.379Z. 4h POC-retest, hard stop 3 ATR, fee+slippage 0.15% per side, 2 years. Coins ranked 41 to 140 by volume today (never used for picking). Dead coins are missing, so results look a bit better than real.
Stars 1-5 come from the score (under 30, 30-44, 45-59, 60-74, 75+). 6 stars = 5 stars + ADX 25+ + volume 1.5x+. The 7-star rule needs 3 timeframes to agree and CANNOT be tested here.
Pass rule (fixed before looking): stars are useful only if (a) 4+ star trades have n >= 100, PF >= 1.15, and PF > 1 in all 3 periods, (b) their avg R is above the 1-2 star trades, and (c) score and result correlate positively by more than 2/sqrt(n).
Coins loaded: 99
Trades: 1026

All trades: 1026 tr, PF 1.34, avg 0.109R, win 53.7%, drawdown 48.5R

## By stars
- 1 star: 75 tr, PF 1.31, avg 0.097R, win 52% | periods PF 0 / 0.82 / 1.53
- 2 star: 285 tr, PF 1.41, avg 0.13R, win 54.7% | periods PF 0 / 1.65 / 1.35
- 3 star: 347 tr, PF 1.59, avg 0.195R, win 53.3% | periods PF 4.03 / 1.85 / 1.49
- 4 star: 275 tr, PF 1, avg -0.001R, win 53.5% | periods PF 99 / 0.66 / 1.09
- 5 star: 6 tr, PF 0.53, avg -0.17R, win 33.3% | periods PF 0 / 99 / 0.19
- 6 star: 38 tr, PF 1.03, avg 0.007R, win 57.9% | periods PF 0 / 0 / 1.14

4+ stars: 319 tr, PF 0.99, avg -0.003R, win 53.6% | periods PF 99 / 0.66 / 1.07
1-2 stars: 360 tr, PF 1.39, avg 0.124R, win 54.2%
Correlation score vs result (R): -0.046 (needs > 0.062 to count)

## Which parts of the score carry information? (avg R by part)
- Volume points: 0pt: n263 avg 0.104R | 12pt: n205 avg 0.071R | 22pt: n302 avg 0.148R | 30pt: n256 avg 0.097R | corr 0.006
- Trend (ADX) points: 3pt: n400 avg 0.18R | 9pt: n252 avg 0.179R | 15pt: n161 avg -0.056R | 20pt: n213 avg 0.017R | corr -0.077
- Breakout size points: 0pt: n974 avg 0.107R | 5pt: n17 avg 0.176R | 10pt: n12 avg 0.291R | 15pt: n23 avg 0.032R | corr 0.000
- Candle body points: 15pt: n1026 avg 0.109R | corr 0.000
- Coin record points: 0pt: n213 avg 0.201R | 6pt: n498 avg 0.104R | 12pt: n68 avg -0.063R | 20pt: n247 avg 0.085R | corr -0.036

## Verdict
FAIL or unclear: stars did NOT clearly separate good trades from bad ones. Treat stars as a rough checklist only, not as a reason to take bigger risk.
