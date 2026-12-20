# After a flag: once the move is 60% done, does price keep going the same way? (frozen model from attn.json)

Generated 2026-12-20T12:11:17.518Z. Only flagged moments in the LATER 40% of time. Checkpoint = first hour when the running 24h range reached 60% of the big-move target (2.5x normal). Entry at that hour close, exit at hour 24 close.

Flags in LATER 40%: first 100 = 9763, FRESH = 8258. Checkpoint reached (move already 60% of target within 20h): first 3896, FRESH 3263.

| Rule | Set | trades | keeps going same way | avg net per trade | PF | bootstrap low (1.25%) |
|---|---|---|---|---|---|---|
| A: way vs flag price | first 100 | 3890 | 45.5% | -0.34% | 0.90 | -1.01% |
| A: way vs flag price | FRESH | 3246 | 42.3% | -0.18% | 0.96 | -1.05% |
| B: way of last 3h | first 100 | 3886 | 45.2% | -0.27% | 0.92 | -0.93% |
| B: way of last 3h | FRESH | 3243 | 42.2% | -0.18% | 0.96 | -1.09% |

## Verdict summary
- NOT PROVEN: after the move is 60% done, price does NOT reliably keep going the same way (coin-flip or worse after costs). Chasing a move already in progress is not supported by this data.
- Cost used: 0.16% per round trip. No stop-loss modelled. This says nothing about the Attention warning itself.
