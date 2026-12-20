# FADE test: after a flag, once the move is 60% done, bet AGAINST it (frozen model from attn.json)

Generated 2026-12-20T13:26:58.022Z. Only flagged moments in the LATER 40% of time. Checkpoint = first hour when the running 24h range reached 60% of the big-move target (2.5x normal). Entry at that hour close, exit at hour 24 close.

Flags in LATER 40%: first 100 = 9758, FRESH = 8440. Checkpoint reached: first 3934, FRESH 3290.

| Variant (FADE) | Set | trades | fade wins | avg net per trade | PF | bootstrap low (0.625%) |
|---|---|---|---|---|---|---|
| A (vs flag price), hold to hour 24 | first 100 | 3931 | 54.3% | -0.01% | 1.00 | -0.82% |
| A (vs flag price), hold to hour 24 | FRESH | 3278 | 57.5% | 0.11% | 1.03 | -0.89% |
| A (vs flag price), hold 6h | first 100 | 3931 | 53.5% | -0.05% | 0.98 | -0.51% |
| A (vs flag price), hold 6h | FRESH | 3278 | 55.2% | 0.21% | 1.08 | -0.39% |
| B (last 3h), hold to hour 24 | first 100 | 3921 | 54.9% | 0.00% | 1.00 | -0.78% |
| B (last 3h), hold to hour 24 | FRESH | 3276 | 58.0% | 0.17% | 1.04 | -0.74% |
| B (last 3h), hold 6h | first 100 | 3921 | 54.2% | -0.01% | 1.00 | -0.43% |
| B (last 3h), hold 6h | FRESH | 3276 | 55.1% | 0.11% | 1.04 | -0.38% |

## Verdict summary
- NOT PROVEN: betting against the move after it is 60% done does NOT pay after costs on both groups. The 42-45% "keeps going" in mtest was real but too small to beat the 0.16% cost.
- Chosen after seeing mtest, so held to a strict bar (4 variants, Bonferroni). Cost 0.16% per round trip. No stop-loss modelled.
