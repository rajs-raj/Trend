# Can the DIRECTION of a flagged big move be guessed? (BTC lead and 7-day trend, frozen model from attn.json)

Generated 2026-12-21T07:36:13.597Z. Only flagged moments in the LATER 40% of time. Checkpoint = first hour when the running 24h range reached 60% of the big-move target (2.5x normal). Entry at that hour close, exit at hour 24 close.

Flags in LATER 40%: first 100 = 5600, FRESH = 4920.

| Rule | Set | trades | right direction | avg net per trade | PF | bootstrap low (0.625%) |
|---|---|---|---|---|---|---|
| D1: follow BTC last 6h | first 100 | 5600 | 46.6% | -0.27% | 0.92 | -1.02% |
| D1: follow BTC last 6h | FRESH | 4920 | 47.3% | -0.21% | 0.93 | -0.81% |
| D2: follow BTC last 24h | first 100 | 5600 | 47.4% | -0.23% | 0.93 | -1.19% |
| D2: follow BTC last 24h | FRESH | 4920 | 46.2% | -0.23% | 0.93 | -1.04% |
| D3: follow coin 7-day trend | first 100 | 5600 | 45.2% | -0.01% | 1.00 | -0.80% |
| D3: follow coin 7-day trend | FRESH | 4920 | 42.2% | -0.40% | 0.87 | -1.14% |
| D4: BTC 6h and 7-day trend agree | first 100 | 3448 | 43.6% | -0.13% | 0.96 | -1.21% |
| D4: BTC 6h and 7-day trend agree | FRESH | 2936 | 41.5% | -0.41% | 0.87 | -1.49% |
| (reference) always long | first 100 | 5600 | 46.3% | 0.35% | 1.12 | -0.54% |
| (reference) always long | FRESH | 4920 | 45.7% | -0.22% | 0.93 | -1.10% |

## Verdict summary
- NOT PROVEN: none of the four direction guesses (BTC 6h, BTC 24h, coin 7-day trend, both agreeing) earned money reliably after costs in both groups. The big-move warning stays a SIZE warning only.
- Cost used: 0.16% per round trip. No stop-loss modelled. This says nothing about the Attention warning itself.
