# Level Watch (paper test, no real money)

Last run OK: 30 coins, 105 level events, 61 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1399 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1399 | 7 | 37% | -0.32R | 0.59 |
| 15m REJ | 291 | 7 | 38% | -0.40R | 0.53 |
| 15m BRK | 128 | 7 | 39% | -0.40R | 0.52 |
| 1h REJ | 356 | 7 | 39% | -0.27R | 0.64 |
| 1h BRK | 162 | 7 | 46% | -0.11R | 0.84 |
| 4h REJ | 293 | 7 | 27% | -0.45R | 0.45 |
| 4h BRK | 169 | 7 | 38% | -0.19R | 0.73 |

## Open (162)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| TRX | 4h | REJ | BUY | +0.00R |
| NEAR | 4h | REJ | BUY | +0.00R |
| PNUT | 4h | BRK | SELL | +0.00R |
| SOXLB | 4h | REJ | SELL | +0.00R |
| PNUT | 1h | BRK | SELL | +0.00R |
| TURBO | 1h | BRK | BUY | -0.04R |
| BICO | 4h | BRK | SELL | +0.00R |
| C98 | 1h | REJ | SELL | +0.02R |
| C98 | 1h | REJ | BUY | -0.01R |
| C98 | 15m | BRK | BUY | -0.05R |
| C98 | 15m | REJ | BUY | -0.05R |
| BICO | 15m | REJ | BUY | +0.00R |
| BICO | 15m | BRK | SELL | +0.00R |
| SUI | 4h | BRK | BUY | +0.00R |
| SUI | 4h | REJ | BUY | +0.00R |
| SUI | 1h | BRK | BUY | +0.00R |
| UNI | 15m | BRK | BUY | +0.00R |
| DOGE | 15m | REJ | BUY | +0.00R |
| TRX | 1h | BRK | SELL | +0.00R |
| WLD | 15m | BRK | BUY | +0.00R |
| PUMP | 15m | BRK | BUY | +0.00R |
| PEPE | 15m | REJ | BUY | -0.20R |
| BANANA | 4h | BRK | SELL | +0.00R |
| BANANA | 4h | REJ | SELL | +0.00R |
| BANANA | 1h | REJ | SELL | +0.00R |
| ADA | 15m | BRK | BUY | +0.00R |
| ENA | 15m | BRK | BUY | +0.07R |
| BNB | 1h | REJ | BUY | -0.02R |
| XRP | 4h | BRK | BUY | +0.01R |
| SOL | 4h | BRK | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| UNI | 4h | REJ | SELL | -1.13R SL |
| UNI | 4h | REJ | SELL | -1.13R SL |
| ADA | 4h | BRK | BUY | +1.36R TP |
| HYPE | 4h | REJ | SELL | -1.16R SL |
| LINK | 1h | BRK | BUY | +1.21R TP |
| C98 | 15m | REJ | BUY | -1.07R SL |
| PUMP | 4h | REJ | SELL | -1.05R SL |
| PEPE | 1h | REJ | BUY | -1.33R SL |
| DOGE | 1h | BRK | BUY | -1.35R SL |
| PUMP | 1h | BRK | SELL | -1.25R SL |
| SUI | 4h | REJ | SELL | -1.22R SL |
| SUI | 15m | REJ | SELL | -1.66R SL |
| ENA | 4h | REJ | BUY | +1.42R TP |
| BNB | 1h | REJ | BUY | -1.50R SL |
| BNB | 1h | REJ | BUY | -1.50R SL |
| HYPE | 1h | REJ | SELL | -1.48R SL |
| ETH | 1h | BRK | BUY | +1.16R TP |
| XRP | 1h | REJ | BUY | +1.14R TP |
| SOL | 1h | BRK | BUY | +1.23R TP |
| SOL | 1h | REJ | BUY | +1.23R TP |
| BTC | 4h | REJ | BUY | -1.19R SL |
| DOGE | 1h | REJ | SELL | -1.34R SL |
| ADA | 4h | REJ | SELL | -1.18R SL |
| ADA | 1h | REJ | BUY | +1.21R TP |
| BANANA | 15m | BRK | BUY | +1.40R TP |
| NEAR | 1h | BRK | BUY | +1.38R TP |
| BTC | 1h | BRK | BUY | -1.48R SL |
| BTC | 1h | REJ | BUY | -1.48R SL |
| AVAX | 1h | BRK | BUY | +1.16R TP |
| ENA | 1h | BRK | BUY | +1.38R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
