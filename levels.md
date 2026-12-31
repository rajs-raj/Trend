# Level Watch (paper test, no real money)

Last run OK: 30 coins, 104 level events, 80 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1432 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1432 | 7 | 37% | -0.32R | 0.60 |
| 15m REJ | 312 | 7 | 36% | -0.46R | 0.48 |
| 15m BRK | 133 | 7 | 39% | -0.41R | 0.52 |
| 1h REJ | 340 | 7 | 42% | -0.20R | 0.73 |
| 1h BRK | 169 | 7 | 43% | -0.18R | 0.75 |
| 4h REJ | 302 | 7 | 28% | -0.44R | 0.46 |
| 4h BRK | 176 | 7 | 40% | -0.15R | 0.78 |

## Open (148)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| WLD | 4h | REJ | BUY | +0.00R |
| DOGE | 4h | REJ | SELL | +0.00R |
| ANTB | 4h | BRK | SELL | -0.01R |
| BANANA | 4h | REJ | SELL | +0.01R |
| BANANA | 4h | REJ | SELL | +0.01R |
| LTC | 4h | BRK | SELL | -0.01R |
| MINA | 4h | REJ | SELL | +0.00R |
| BANANA | 1h | REJ | SELL | +0.02R |
| MINA | 1h | REJ | SELL | +0.00R |
| BANANA | 15m | BRK | SELL | +0.05R |
| MINA | 15m | BRK | SELL | +0.00R |
| AVAX | 4h | REJ | BUY | +0.01R |
| PUMP | 4h | REJ | SELL | +0.00R |
| PUMP | 1h | REJ | BUY | +0.00R |
| PUMP | 15m | REJ | BUY | +0.00R |
| ENJ | 4h | REJ | SELL | +0.00R |
| TAO | 4h | REJ | SELL | +0.00R |
| SOXLB | 4h | REJ | SELL | -0.01R |
| SOXLB | 4h | BRK | SELL | -0.01R |
| ENJ | 1h | REJ | SELL | +0.00R |
| ENJ | 1h | BRK | BUY | -0.01R |
| SUI | 4h | REJ | BUY | +0.00R |
| UNI | 15m | REJ | BUY | +0.00R |
| HOME | 4h | REJ | BUY | -0.00R |
| HOME | 4h | REJ | BUY | -0.00R |
| PEPE | 1h | REJ | SELL | +0.00R |
| BNB | 4h | BRK | SELL | -0.01R |
| NEAR | 4h | BRK | SELL | +0.00R |
| NEAR | 4h | REJ | SELL | +0.00R |
| HYPE | 4h | BRK | SELL | -0.06R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ADA | 4h | REJ | BUY | -1.13R SL |
| UNI | 4h | REJ | BUY | -1.07R SL |
| ZAMA | 4h | BRK | BUY | -1.46R SL |
| ZAMA | 4h | BRK | SELL | +1.43R TP |
| ZAMA | 1h | BRK | SELL | +1.43R TP |
| LINK | 1h | BRK | BUY | -1.19R SL |
| ENJ | 1h | REJ | SELL | +1.47R TP |
| ADA | 15m | REJ | BUY | +1.01R TP |
| BANANA | 15m | REJ | SELL | -1.20R SL |
| BANANA | 15m | REJ | BUY | +1.46R TP |
| HOME | 15m | REJ | SELL | +1.46R TP |
| ENJ | 15m | REJ | SELL | +1.46R TP |
| SUI | 4h | REJ | BUY | -1.10R SL |
| SOXLB | 4h | BRK | SELL | -1.13R SL |
| UNI | 4h | BRK | SELL | +1.23R TP |
| ENA | 4h | BRK | SELL | -1.12R SL |
| UNI | 1h | BRK | BUY | -1.21R SL |
| UNI | 15m | REJ | BUY | -1.64R SL |
| TAO | 15m | REJ | BUY | -1.19R SL |
| BNB | 4h | BRK | SELL | +1.19R TP |
| NEAR | 4h | REJ | BUY | -1.07R SL |
| HYPE | 15m | REJ | BUY | -1.33R SL |
| ETH | 4h | REJ | BUY | -1.18R SL |
| SOL | 1h | BRK | BUY | -1.16R SL |
| SOL | 15m | REJ | BUY | +1.21R TP |
| BTC | 4h | REJ | BUY | -1.22R SL |
| BTC | 4h | REJ | BUY | -1.22R SL |
| AVAX | 15m | REJ | BUY | -1.48R SL |
| PEPE | 4h | BRK | SELL | +1.39R TP |
| PEPE | 4h | REJ | BUY | -1.15R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
