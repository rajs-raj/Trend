# Level Watch (paper test, no real money)

Last run OK: 30 coins, 100 level events, 51 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1372 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1372 | 7 | 35% | -0.38R | 0.53 |
| 15m REJ | 328 | 7 | 35% | -0.48R | 0.46 |
| 15m BRK | 141 | 7 | 38% | -0.44R | 0.49 |
| 1h REJ | 319 | 7 | 39% | -0.28R | 0.63 |
| 1h BRK | 182 | 7 | 39% | -0.28R | 0.63 |
| 4h REJ | 257 | 7 | 26% | -0.50R | 0.41 |
| 4h BRK | 145 | 7 | 37% | -0.23R | 0.68 |

## Open (179)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| DOGE | 4h | REJ | SELL | +0.00R |
| XAUT | 4h | REJ | BUY | +0.00R |
| ALGO | 4h | BRK | BUY | +0.02R |
| LTC | 4h | REJ | BUY | +0.01R |
| LTC | 1h | REJ | SELL | -0.02R |
| RED | 15m | BRK | BUY | +0.00R |
| SUI | 4h | REJ | BUY | +0.01R |
| CETUS | 1h | REJ | SELL | +0.00R |
| DOGE | 4h | BRK | BUY | +0.00R |
| ENA | 4h | REJ | BUY | +0.00R |
| UNI | 1h | BRK | BUY | -0.04R |
| UNI | 1h | REJ | BUY | -0.04R |
| PUMP | 1h | REJ | BUY | -0.02R |
| STRK | 4h | REJ | BUY | -0.00R |
| HOME | 4h | BRK | SELL | +0.03R |
| XRP | 4h | REJ | BUY | -0.01R |
| BANANA | 1h | REJ | SELL | -0.02R |
| BANANA | 15m | BRK | SELL | -0.07R |
| HOME | 15m | BRK | SELL | +0.09R |
| ETH | 4h | BRK | BUY | +0.01R |
| ZEC | 4h | BRK | BUY | -0.01R |
| ZEC | 15m | REJ | BUY | -0.01R |
| BTC | 4h | BRK | BUY | +0.01R |
| LTC | 1h | BRK | BUY | +0.04R |
| UNI | 4h | BRK | BUY | -0.01R |
| PUMP | 1h | REJ | SELL | +0.05R |
| DOGE | 1h | REJ | SELL | +0.00R |
| PUMP | 15m | REJ | BUY | -0.05R |
| NEAR | 4h | BRK | BUY | +0.01R |
| XRP | 1h | REJ | BUY | -0.03R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ALGO | 1h | BRK | SELL | -1.28R SL |
| EDEN | 1h | BRK | BUY | -1.04R SL |
| EDEN | 1h | REJ | BUY | -1.04R SL |
| FRAX | 15m | REJ | SELL | -1.15R SL |
| EDEN | 15m | REJ | BUY | -1.09R SL |
| WLD | 4h | BRK | BUY | +1.39R TP |
| WLD | 1h | REJ | SELL | -1.21R SL |
| WLD | 1h | REJ | SELL | -1.21R SL |
| TAO | 1h | BRK | BUY | -1.17R SL |
| TAO | 1h | REJ | SELL | +1.26R TP |
| WLD | 15m | BRK | BUY | -1.29R SL |
| SUI | 1h | REJ | BUY | -1.34R SL |
| PUMP | 1h | REJ | SELL | +1.30R TP |
| ENA | 1h | REJ | SELL | -1.29R SL |
| BANK | 15m | REJ | SELL | +1.40R TP |
| BANK | 15m | REJ | SELL | +1.40R TP |
| PUMP | 15m | REJ | BUY | -1.23R SL |
| ENA | 15m | REJ | SELL | -1.30R SL |
| DOGE | 15m | REJ | SELL | +0.99R TP |
| SOXLB | 1h | REJ | BUY | +1.31R TP |
| NEAR | 15m | REJ | SELL | +1.23R TP |
| HOME | 15m | REJ | BUY | +1.45R TP |
| XRP | 15m | BRK | SELL | +0.81R TP |
| ETH | 1h | REJ | BUY | +1.21R TP |
| HYPE | 15m | BRK | BUY | -1.31R SL |
| ETH | 15m | REJ | BUY | -1.56R SL |
| ZEC | 15m | REJ | BUY | +1.35R TP |
| ZEC | 15m | REJ | BUY | +1.35R TP |
| ALGO | 4h | REJ | BUY | +1.39R TP |
| TAO | 4h | BRK | BUY | -1.06R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
