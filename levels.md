# Level Watch (paper test, no real money)

Last run OK: 30 coins, 82 level events, 62 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1402 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1402 | 7 | 38% | -0.31R | 0.60 |
| 15m REJ | 316 | 7 | 34% | -0.49R | 0.46 |
| 15m BRK | 140 | 7 | 39% | -0.43R | 0.51 |
| 1h REJ | 330 | 7 | 43% | -0.18R | 0.75 |
| 1h BRK | 173 | 7 | 45% | -0.12R | 0.82 |
| 4h REJ | 288 | 7 | 28% | -0.43R | 0.48 |
| 4h BRK | 155 | 7 | 41% | -0.11R | 0.83 |

## Open (160)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ADA | 4h | REJ | BUY | +0.00R |
| UNI | 4h | REJ | BUY | +0.00R |
| ZAMA | 4h | BRK | BUY | +0.00R |
| ZAMA | 4h | BRK | SELL | +0.00R |
| ZAMA | 1h | BRK | SELL | +0.00R |
| LINK | 1h | BRK | BUY | +0.00R |
| PUMP | 4h | BRK | BUY | +0.02R |
| BANANA | 4h | REJ | SELL | -0.00R |
| BANANA | 1h | REJ | BUY | +0.01R |
| ENJ | 1h | REJ | SELL | +0.02R |
| ADA | 15m | REJ | BUY | +0.00R |
| BANANA | 15m | REJ | SELL | -0.05R |
| BANANA | 15m | REJ | BUY | +0.01R |
| HOME | 15m | REJ | SELL | +0.09R |
| ENJ | 15m | REJ | SELL | +0.02R |
| SUI | 4h | REJ | BUY | +0.01R |
| SOXLB | 4h | BRK | SELL | -0.01R |
| UNI | 4h | BRK | SELL | -0.02R |
| ENA | 4h | BRK | SELL | +0.03R |
| UNI | 1h | BRK | BUY | +0.01R |
| UNI | 15m | REJ | BUY | +0.04R |
| TAO | 15m | REJ | BUY | +0.00R |
| BNB | 4h | BRK | SELL | +0.00R |
| NEAR | 4h | REJ | BUY | +0.01R |
| HYPE | 15m | REJ | BUY | +0.00R |
| ETH | 4h | REJ | BUY | -0.01R |
| SOL | 1h | BRK | BUY | +0.00R |
| SOL | 15m | REJ | BUY | +0.00R |
| BTC | 4h | REJ | BUY | -0.00R |
| BTC | 4h | REJ | BUY | -0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ENJ | 4h | REJ | BUY | +1.45R TP |
| XAUT | 1h | BRK | BUY | -1.56R SL |
| ALGO | 1h | REJ | SELL | +1.39R TP |
| WLD | 1h | REJ | SELL | +1.00R TP |
| ALGO | 15m | BRK | BUY | +1.22R TP |
| ENJ | 1h | REJ | SELL | -1.10R SL |
| ENJ | 1h | BRK | BUY | +1.43R TP |
| ENJ | 15m | BRK | SELL | -1.06R SL |
| PUMP | 1h | REJ | BUY | -1.10R SL |
| PUMP | 1h | REJ | BUY | -1.10R SL |
| PEPE | 1h | REJ | SELL | +1.29R TP |
| PEPE | 1h | REJ | BUY | -1.30R SL |
| UNI | 4h | BRK | BUY | -1.15R SL |
| HOME | 1h | REJ | SELL | +1.45R TP |
| HOME | 1h | REJ | SELL | +1.45R TP |
| UNI | 1h | REJ | BUY | -1.23R SL |
| NVDAB | 1h | REJ | BUY | -1.70R SL |
| ENA | 4h | BRK | BUY | -1.10R SL |
| ENA | 1h | REJ | SELL | +1.23R TP |
| ENA | 1h | BRK | BUY | -1.17R SL |
| RED | 15m | REJ | BUY | -1.02R SL |
| ENA | 15m | BRK | BUY | -1.22R SL |
| TAO | 15m | REJ | SELL | -1.21R SL |
| XRP | 1h | REJ | BUY | -1.30R SL |
| XRP | 1h | REJ | BUY | -1.30R SL |
| BNB | 15m | BRK | BUY | -1.63R SL |
| ZEC | 1h | REJ | BUY | +1.33R TP |
| SOL | 1h | REJ | BUY | -1.26R SL |
| ZEC | 15m | BRK | BUY | +1.25R TP |
| HYPE | 15m | REJ | SELL | -1.35R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
