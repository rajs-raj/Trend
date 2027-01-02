# Level Watch (paper test, no real money)

Last run OK: 30 coins, 105 level events, 61 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1422 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1422 | 7 | 37% | -0.31R | 0.61 |
| 15m REJ | 288 | 7 | 37% | -0.41R | 0.52 |
| 15m BRK | 143 | 7 | 43% | -0.32R | 0.60 |
| 1h REJ | 339 | 7 | 38% | -0.29R | 0.63 |
| 1h BRK | 164 | 7 | 46% | -0.12R | 0.82 |
| 4h REJ | 309 | 7 | 30% | -0.39R | 0.51 |
| 4h BRK | 179 | 7 | 38% | -0.19R | 0.73 |

## Open (139)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| NVDAB | 4h | BRK | SELL | +0.00R |
| SOL | 4h | BRK | SELL | +0.00R |
| ARB | 1h | BRK | SELL | +0.00R |
| AVAX | 1h | BRK | SELL | +0.00R |
| LTC | 1h | BRK | SELL | +0.00R |
| AVAX | 15m | REJ | SELL | +0.00R |
| TAO | 4h | BRK | SELL | -0.02R |
| HOME | 1h | REJ | BUY | -0.06R |
| NVDAB | 1h | BRK | BUY | +0.00R |
| BICO | 4h | BRK | SELL | +0.02R |
| WLD | 4h | BRK | SELL | +0.00R |
| BANANA | 4h | REJ | SELL | +0.00R |
| UNI | 1h | BRK | SELL | +0.00R |
| BANANA | 1h | REJ | SELL | +0.00R |
| DOGE | 4h | BRK | SELL | +0.01R |
| DOGE | 1h | REJ | BUY | -0.01R |
| PEPE | 1h | REJ | SELL | +0.00R |
| BNB | 4h | BRK | SELL | -0.01R |
| STRK | 1h | BRK | SELL | +0.04R |
| XRP | 1h | BRK | SELL | -0.05R |
| STRK | 15m | REJ | SELL | +0.06R |
| NEAR | 1h | REJ | BUY | -0.02R |
| BTC | 1h | BRK | BUY | +0.01R |
| INJ | 1h | BRK | SELL | +0.00R |
| QNT | 15m | BRK | SELL | -0.00R |
| LINK | 1h | BRK | SELL | +0.02R |
| SUI | 4h | REJ | SELL | +0.00R |
| BANANA | 15m | REJ | SELL | +0.00R |
| XRP | 4h | BRK | SELL | -0.01R |
| NEAR | 4h | REJ | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ARB | 15m | BRK | SELL | +1.27R TP |
| AVAX | 15m | BRK | SELL | +0.92R TP |
| HYPE | 1h | BRK | SELL | +1.33R TP |
| XRP | 15m | BRK | SELL | +0.85R TP |
| BTC | 15m | BRK | SELL | +1.00R TP |
| BICO | 15m | REJ | BUY | +1.34R TP |
| STRK | 15m | BRK | SELL | +1.29R TP |
| NEAR | 15m | REJ | SELL | -1.18R SL |
| C98 | 15m | BRK | SELL | +1.21R TP |
| UNI | 15m | REJ | BUY | -1.31R SL |
| UNI | 15m | BRK | SELL | +1.11R TP |
| SUI | 15m | BRK | SELL | +1.16R TP |
| ENA | 15m | BRK | SELL | +1.26R TP |
| LTC | 15m | BRK | SELL | +1.19R TP |
| ETH | 15m | BRK | SELL | +0.97R TP |
| SOL | 15m | BRK | SELL | +1.12R TP |
| ADA | 15m | BRK | SELL | +1.11R TP |
| SOXLB | 4h | REJ | SELL | +1.36R TP |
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

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
