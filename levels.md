# Level Watch (paper test, no real money)

Last run OK: 30 coins, 99 level events, 34 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1405 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1405 | 7 | 36% | -0.36R | 0.55 |
| 15m REJ | 319 | 7 | 34% | -0.51R | 0.44 |
| 15m BRK | 138 | 7 | 39% | -0.42R | 0.51 |
| 1h REJ | 324 | 7 | 40% | -0.24R | 0.67 |
| 1h BRK | 180 | 7 | 39% | -0.28R | 0.63 |
| 4h REJ | 284 | 7 | 27% | -0.45R | 0.45 |
| 4h BRK | 160 | 7 | 38% | -0.19R | 0.73 |

## Open (129)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| STRK | 4h | BRK | SELL | +0.01R |
| LINK | 1h | BRK | BUY | +0.01R |
| XAUT | 4h | BRK | SELL | +0.00R |
| DASH | 4h | REJ | BUY | +0.02R |
| ENJ | 1h | BRK | SELL | +0.00R |
| DASH | 1h | BRK | BUY | +0.04R |
| ALGO | 4h | REJ | SELL | -0.01R |
| ADA | 15m | REJ | BUY | +0.05R |
| SOXLB | 4h | REJ | SELL | -0.00R |
| RED | 4h | REJ | SELL | +0.01R |
| RED | 15m | REJ | BUY | -0.02R |
| RED | 15m | REJ | SELL | +0.02R |
| HOME | 4h | REJ | SELL | -0.01R |
| BANANA | 4h | REJ | SELL | -0.01R |
| HOME | 1h | BRK | SELL | -0.02R |
| BANANA | 1h | REJ | SELL | -0.01R |
| XRP | 1h | BRK | BUY | +0.01R |
| STRK | 15m | BRK | SELL | +0.01R |
| STRK | 15m | REJ | BUY | -0.01R |
| SOL | 4h | REJ | SELL | +0.02R |
| ETH | 1h | BRK | BUY | +0.01R |
| PUMP | 1h | REJ | SELL | -0.03R |
| TAO | 4h | BRK | SELL | -0.04R |
| NEAR | 4h | BRK | BUY | +0.01R |
| BNB | 1h | BRK | BUY | -0.02R |
| NEAR | 1h | REJ | BUY | +0.01R |
| LINK | 15m | BRK | BUY | +0.01R |
| SUI | 1h | BRK | BUY | +0.03R |
| BTC | 1h | REJ | BUY | +0.00R |
| PEPE | 15m | REJ | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ANTB | 4h | BRK | SELL | -1.23R SL |
| STRK | 4h | BRK | BUY | -1.49R SL |
| NEAR | 4h | BRK | BUY | +1.41R TP |
| DASH | 15m | REJ | SELL | +1.30R TP |
| PEPE | 15m | REJ | SELL | -1.31R SL |
| ALGO | 4h | REJ | BUY | -1.07R SL |
| PUMP | 1h | REJ | SELL | -1.16R SL |
| ALGO | 15m | BRK | SELL | +1.16R TP |
| UNI | 1h | REJ | SELL | -1.13R SL |
| ENA | 4h | REJ | BUY | +1.40R TP |
| BANANA | 4h | BRK | SELL | -1.11R SL |
| HOME | 1h | REJ | BUY | -1.06R SL |
| ENA | 1h | REJ | SELL | -1.11R SL |
| BANANA | 1h | REJ | BUY | -1.02R SL |
| BANANA | 1h | REJ | BUY | -1.02R SL |
| HOME | 15m | BRK | SELL | +1.44R TP |
| BANANA | 15m | BRK | BUY | -1.06R SL |
| BANANA | 15m | REJ | BUY | -1.06R SL |
| XRP | 1h | REJ | SELL | -1.26R SL |
| STRK | 15m | REJ | SELL | -1.14R SL |
| TAO | 15m | BRK | SELL | -1.14R SL |
| SOL | 1h | BRK | SELL | -1.35R SL |
| NEAR | 15m | REJ | SELL | -1.21R SL |
| SOL | 15m | BRK | SELL | -1.41R SL |
| ZEC | 15m | BRK | SELL | -1.36R SL |
| LINK | 1h | BRK | SELL | -1.16R SL |
| LINK | 1h | BRK | SELL | -1.30R SL |
| UNI | 4h | BRK | BUY | +1.41R TP |
| UNI | 4h | REJ | BUY | +1.41R TP |
| ENA | 4h | REJ | SELL | -1.06R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
