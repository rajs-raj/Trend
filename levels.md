# Level Watch (paper test, no real money)

Last run OK: 30 coins, 65 level events, 39 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1382 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1382 | 7 | 37% | -0.31R | 0.60 |
| 15m REJ | 299 | 7 | 38% | -0.39R | 0.54 |
| 15m BRK | 127 | 7 | 40% | -0.37R | 0.55 |
| 1h REJ | 338 | 7 | 42% | -0.20R | 0.72 |
| 1h BRK | 154 | 7 | 45% | -0.14R | 0.80 |
| 4h REJ | 295 | 7 | 26% | -0.48R | 0.43 |
| 4h BRK | 169 | 7 | 38% | -0.18R | 0.75 |

## Open (157)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| UNI | 4h | REJ | SELL | -0.03R |
| NEAR | 4h | REJ | SELL | -0.02R |
| HYPE | 4h | REJ | SELL | -0.02R |
| SNDKB | 4h | BRK | SELL | +0.00R |
| ZAMA | 4h | REJ | BUY | +0.01R |
| TURBO | 15m | REJ | BUY | +0.00R |
| TURBO | 15m | BRK | SELL | +0.00R |
| LINK | 1h | REJ | SELL | -0.03R |
| BANANA | 1h | BRK | BUY | -0.03R |
| MINA | 15m | BRK | SELL | -0.01R |
| BANANA | 15m | REJ | BUY | -0.03R |
| ENJ | 15m | REJ | SELL | -0.02R |
| TAO | 1h | REJ | BUY | +0.29R |
| TAO | 1h | REJ | SELL | -0.05R |
| PUMP | 15m | REJ | SELL | -0.01R |
| ADA | 1h | REJ | SELL | +0.00R |
| PEPE | 1h | REJ | SELL | +0.00R |
| WLD | 15m | REJ | BUY | +0.03R |
| NVDAB | 4h | BRK | SELL | -0.02R |
| NVDAB | 1h | BRK | SELL | -0.03R |
| NVDAB | 1h | REJ | SELL | -0.03R |
| SOXLB | 15m | REJ | BUY | +0.00R |
| BNB | 1h | REJ | BUY | +0.08R |
| NEAR | 1h | BRK | SELL | -0.03R |
| NEAR | 1h | REJ | SELL | -0.03R |
| XRP | 4h | REJ | BUY | +0.01R |
| LINK | 1h | REJ | SELL | -0.05R |
| SUI | 4h | REJ | SELL | -0.03R |
| HOME | 15m | BRK | SELL | -1.40R |
| BNB | 4h | REJ | BUY | +0.03R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| BANANA | 4h | REJ | SELL | -1.02R SL |
| BANANA | 4h | REJ | SELL | -1.02R SL |
| BANANA | 1h | REJ | SELL | -1.03R SL |
| MINA | 1h | REJ | SELL | -1.08R SL |
| BANANA | 15m | BRK | SELL | -1.08R SL |
| MINA | 15m | BRK | SELL | -1.39R SL |
| PUMP | 1h | REJ | BUY | +1.35R TP |
| PUMP | 15m | REJ | BUY | -1.70R SL |
| UNI | 15m | REJ | BUY | -1.72R SL |
| LINK | 1h | REJ | SELL | -1.31R SL |
| SUI | 15m | REJ | BUY | +0.83R TP |
| HYPE | 15m | REJ | BUY | +0.99R TP |
| ADA | 15m | REJ | SELL | -1.37R SL |
| BNB | 15m | REJ | SELL | -1.51R SL |
| SOL | 15m | REJ | BUY | +1.09R TP |
| AVAX | 1h | REJ | SELL | -1.27R SL |
| ETH | 1h | REJ | SELL | -1.63R SL |
| ETH | 1h | BRK | BUY | +0.93R TP |
| ADA | 1h | REJ | SELL | -1.35R SL |
| ENA | 15m | REJ | SELL | -1.30R SL |
| LTC | 15m | REJ | SELL | -1.39R SL |
| LTC | 15m | REJ | SELL | -1.39R SL |
| SOL | 1h | REJ | SELL | -1.33R SL |
| ADA | 4h | REJ | BUY | -1.13R SL |
| UNI | 4h | REJ | BUY | -1.07R SL |
| ZAMA | 4h | BRK | BUY | -1.46R SL |
| ZAMA | 4h | BRK | SELL | +1.43R TP |
| ZAMA | 1h | BRK | SELL | +1.43R TP |
| LINK | 1h | BRK | BUY | -1.19R SL |
| BANANA | 4h | REJ | SELL | -1.01R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
