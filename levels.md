# Level Watch (paper test, no real money)

Last run OK: 30 coins, 72 level events, 57 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1369 closed trades on 8 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1369 | 8 | 37% | -0.32R | 0.59 |
| 15m REJ | 296 | 7 | 38% | -0.40R | 0.53 |
| 15m BRK | 128 | 7 | 39% | -0.40R | 0.52 |
| 1h REJ | 341 | 7 | 40% | -0.23R | 0.68 |
| 1h BRK | 156 | 7 | 44% | -0.17R | 0.76 |
| 4h REJ | 286 | 8 | 27% | -0.47R | 0.43 |
| 4h BRK | 162 | 7 | 38% | -0.18R | 0.74 |

## Open (188)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| UNI | 4h | REJ | SELL | -0.02R |
| UNI | 4h | REJ | SELL | -0.02R |
| ADA | 4h | BRK | BUY | +0.00R |
| HYPE | 4h | REJ | SELL | +0.00R |
| MINA | 4h | REJ | BUY | -0.02R |
| ANTB | 4h | REJ | BUY | +0.00R |
| AVAX | 4h | REJ | BUY | +0.00R |
| LINK | 1h | BRK | BUY | +0.00R |
| C98 | 15m | REJ | BUY | +0.00R |
| TAO | 4h | REJ | BUY | +0.00R |
| DOGE | 4h | REJ | BUY | +0.01R |
| PUMP | 4h | REJ | SELL | +0.00R |
| PEPE | 1h | REJ | BUY | +0.00R |
| DOGE | 1h | BRK | BUY | +0.03R |
| PUMP | 1h | BRK | SELL | +0.00R |
| BANANA | 4h | REJ | BUY | +0.00R |
| SUI | 4h | REJ | SELL | +0.00R |
| SUI | 15m | REJ | SELL | +0.00R |
| NVDAB | 4h | REJ | BUY | -0.00R |
| ENA | 4h | REJ | BUY | +0.00R |
| WLD | 4h | BRK | BUY | +0.00R |
| WLD | 1h | REJ | BUY | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| BNB | 4h | REJ | BUY | +0.02R |
| BNB | 1h | REJ | BUY | +0.04R |
| BNB | 1h | REJ | BUY | +0.04R |
| HYPE | 1h | REJ | SELL | +0.00R |
| ETH | 1h | BRK | BUY | -0.00R |
| XRP | 1h | REJ | BUY | +0.02R |
| SOL | 1h | BRK | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| NEAR | 4h | REJ | SELL | -1.06R SL |
| TURBO | 15m | REJ | BUY | +1.39R TP |
| TURBO | 15m | BRK | SELL | -1.11R SL |
| MINA | 15m | BRK | SELL | -1.06R SL |
| TAO | 1h | REJ | BUY | -1.67R SL |
| PUMP | 15m | REJ | SELL | -1.13R SL |
| ADA | 1h | REJ | SELL | -1.21R SL |
| PEPE | 1h | REJ | SELL | -1.24R SL |
| WLD | 15m | REJ | BUY | +1.32R TP |
| NVDAB | 1h | BRK | SELL | -1.65R SL |
| NVDAB | 1h | REJ | SELL | -1.65R SL |
| BNB | 1h | REJ | BUY | +0.92R TP |
| NEAR | 1h | BRK | SELL | -1.13R SL |
| NEAR | 1h | REJ | SELL | -1.13R SL |
| HOME | 15m | BRK | SELL | -1.52R SL |
| TURBO | 4h | BRK | BUY | +1.43R TP |
| BANANA | 4h | REJ | SELL | -1.02R SL |
| BANANA | 4h | REJ | SELL | -1.02R SL |
| BANANA | 1h | REJ | SELL | -1.03R SL |
| MINA | 1h | REJ | SELL | -1.08R SL |
| BANANA | 15m | BRK | SELL | -1.08R SL |
| MINA | 15m | BRK | SELL | -1.39R SL |
| PUMP | 1h | REJ | BUY | +1.35R TP |
| PUMP | 15m | REJ | BUY | -1.70R SL |
| ENJ | 1h | BRK | BUY | -1.04R SL |
| UNI | 15m | REJ | BUY | -1.72R SL |
| PEPE | 1h | REJ | SELL | -1.28R SL |
| LINK | 1h | REJ | SELL | -1.31R SL |
| TAO | 15m | REJ | BUY | -1.25R SL |
| SUI | 15m | REJ | BUY | +0.83R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
