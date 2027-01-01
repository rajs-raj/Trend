# Level Watch (paper test, no real money)

Last run OK: 30 coins, 104 level events, 37 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1426 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1426 | 7 | 36% | -0.33R | 0.58 |
| 15m REJ | 298 | 7 | 36% | -0.43R | 0.50 |
| 15m BRK | 133 | 7 | 38% | -0.45R | 0.49 |
| 1h REJ | 347 | 7 | 38% | -0.28R | 0.63 |
| 1h BRK | 167 | 7 | 45% | -0.14R | 0.79 |
| 4h REJ | 306 | 7 | 29% | -0.41R | 0.49 |
| 4h BRK | 175 | 7 | 37% | -0.21R | 0.70 |

## Open (111)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| C98 | 1h | BRK | SELL | +0.04R |
| ARB | 15m | BRK | SELL | +0.00R |
| AVAX | 15m | BRK | SELL | -0.21R |
| HOME | 4h | REJ | BUY | +0.02R |
| BICO | 1h | REJ | SELL | -0.01R |
| BICO | 1h | REJ | SELL | -0.01R |
| UNI | 1h | BRK | SELL | -0.01R |
| BANANA | 4h | BRK | BUY | +0.01R |
| BANANA | 1h | REJ | SELL | -0.01R |
| DOGE | 15m | BRK | SELL | +0.00R |
| PEPE | 15m | REJ | SELL | -0.16R |
| HYPE | 1h | BRK | SELL | -0.02R |
| XRP | 15m | BRK | SELL | -0.12R |
| BTC | 15m | BRK | SELL | -0.15R |
| BICO | 15m | REJ | BUY | +0.06R |
| ENA | 4h | BRK | SELL | -0.02R |
| ENA | 1h | REJ | SELL | -0.01R |
| STRK | 15m | BRK | SELL | -0.02R |
| NEAR | 15m | REJ | SELL | +0.00R |
| ARB | 1h | BRK | SELL | +0.00R |
| C98 | 15m | BRK | SELL | +0.25R |
| UNI | 15m | REJ | BUY | +0.02R |
| BTC | 1h | BRK | SELL | -0.05R |
| PEPE | 1h | REJ | SELL | -0.05R |
| ETH | 1h | BRK | SELL | -0.04R |
| UNI | 15m | BRK | SELL | -0.03R |
| TRX | 1h | BRK | SELL | +0.00R |
| SUI | 15m | BRK | SELL | -0.02R |
| ENA | 15m | BRK | SELL | -0.06R |
| SOL | 1h | REJ | SELL | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| TURBO | 1h | BRK | BUY | -1.04R SL |
| C98 | 15m | BRK | BUY | -1.11R SL |
| C98 | 15m | REJ | BUY | -1.11R SL |
| BICO | 15m | REJ | BUY | -1.23R SL |
| BICO | 15m | BRK | SELL | -1.10R SL |
| SUI | 4h | BRK | BUY | -1.09R SL |
| SUI | 4h | REJ | BUY | -1.09R SL |
| SUI | 1h | BRK | BUY | -1.17R SL |
| UNI | 15m | BRK | BUY | -1.69R SL |
| DOGE | 15m | REJ | BUY | -1.32R SL |
| TRX | 1h | BRK | SELL | +0.79R TP |
| WLD | 15m | BRK | BUY | -1.56R SL |
| PUMP | 15m | BRK | BUY | -1.18R SL |
| PEPE | 15m | REJ | BUY | -1.22R SL |
| BANANA | 4h | BRK | SELL | -1.02R SL |
| BANANA | 4h | REJ | SELL | -1.02R SL |
| BANANA | 1h | REJ | SELL | -1.06R SL |
| ADA | 15m | BRK | BUY | -1.45R SL |
| ENA | 15m | BRK | BUY | +1.23R TP |
| BNB | 1h | REJ | BUY | -1.28R SL |
| XRP | 4h | BRK | BUY | -1.16R SL |
| SOL | 4h | BRK | BUY | -1.12R SL |
| NEAR | 15m | REJ | BUY | -1.13R SL |
| ETH | 15m | REJ | BUY | -1.37R SL |
| BTC | 4h | BRK | SELL | +1.12R TP |
| TAO | 4h | REJ | SELL | +1.40R TP |
| LINK | 1h | REJ | BUY | -1.15R SL |
| TAO | 15m | BRK | BUY | -1.57R SL |
| DOGE | 1h | REJ | SELL | +0.80R TP |
| DOGE | 1h | REJ | SELL | +0.80R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
