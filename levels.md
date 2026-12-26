# Level Watch (paper test, no real money)

Last run OK: 30 coins, 92 level events, 50 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1045 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1045 | 6 | 33% | -0.43R | 0.48 |
| 15m REJ | 262 | 6 | 32% | -0.53R | 0.42 |
| 15m BRK | 125 | 6 | 30% | -0.63R | 0.35 |
| 1h REJ | 255 | 6 | 36% | -0.34R | 0.56 |
| 1h BRK | 155 | 6 | 30% | -0.47R | 0.44 |
| 4h REJ | 138 | 6 | 40% | -0.14R | 0.79 |
| 4h BRK | 110 | 6 | 25% | -0.50R | 0.39 |

## Open (285)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| INJ | 1h | REJ | SELL | +0.00R |
| ID | 1h | REJ | SELL | +0.00R |
| LINK | 15m | REJ | BUY | +0.02R |
| WLD | 4h | REJ | SELL | +0.00R |
| HOME | 4h | BRK | SELL | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| HOME | 1h | BRK | SELL | +0.00R |
| ME | 15m | REJ | SELL | +0.00R |
| LTC | 4h | REJ | SELL | +0.00R |
| ORCA | 1h | REJ | SELL | -0.03R |
| PEPE | 1h | REJ | SELL | +0.00R |
| ORCA | 15m | REJ | SELL | -0.08R |
| ORCA | 15m | REJ | BUY | +0.08R |
| MOVE | 15m | REJ | SELL | -0.05R |
| MOVE | 15m | REJ | BUY | +0.03R |
| ENA | 4h | REJ | BUY | +0.00R |
| UNI | 4h | REJ | BUY | +0.00R |
| AT | 4h | BRK | BUY | +0.00R |
| ENA | 1h | REJ | SELL | +0.00R |
| ENA | 1h | REJ | SELL | +0.00R |
| UNI | 1h | BRK | BUY | +0.00R |
| AT | 15m | REJ | SELL | +0.00R |
| AT | 15m | REJ | BUY | +0.00R |
| HYPE | 1h | REJ | BUY | +0.00R |
| CATI | 1h | REJ | SELL | +0.01R |
| SUI | 15m | REJ | BUY | +0.00R |
| STRK | 15m | BRK | BUY | +0.06R |
| TAO | 4h | REJ | BUY | +0.01R |
| TAO | 15m | BRK | BUY | +0.04R |
| NEAR | 15m | REJ | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| WLD | 1h | REJ | BUY | -1.34R SL |
| AVAX | 15m | REJ | SELL | -1.53R SL |
| ORCA | 15m | REJ | BUY | +1.31R TP |
| ORCA | 15m | REJ | BUY | +1.31R TP |
| MOVE | 4h | BRK | BUY | -1.08R SL |
| MOVE | 1h | REJ | BUY | -1.05R SL |
| ME | 15m | REJ | BUY | -1.17R SL |
| STRK | 1h | REJ | SELL | -1.19R SL |
| AT | 15m | BRK | SELL | -1.11R SL |
| BNB | 1h | REJ | SELL | -1.73R SL |
| BNB | 1h | REJ | SELL | -1.73R SL |
| CATI | 15m | REJ | SELL | -1.09R SL |
| DOGE | 15m | REJ | SELL | -1.62R SL |
| ZEC | 15m | BRK | SELL | +0.76R TP |
| ZEC | 15m | REJ | SELL | +0.76R TP |
| AVAX | 1h | REJ | SELL | -1.50R SL |
| HOME | 15m | REJ | BUY | -1.10R SL |
| UNI | 1h | BRK | SELL | -1.40R SL |
| ORCA | 1h | BRK | SELL | -1.09R SL |
| WLD | 15m | BRK | SELL | +1.26R TP |
| WLD | 15m | REJ | SELL | +1.26R TP |
| PEPE | 15m | BRK | SELL | -1.59R SL |
| PEPE | 15m | REJ | SELL | -1.59R SL |
| UNI | 15m | REJ | SELL | -1.40R SL |
| INJ | 15m | REJ | SELL | -1.54R SL |
| LINK | 15m | REJ | SELL | -1.66R SL |
| LINK | 15m | REJ | SELL | -1.66R SL |
| ADA | 1h | REJ | SELL | -1.45R SL |
| AT | 1h | REJ | SELL | -1.09R SL |
| AAVE | 1h | REJ | SELL | -1.28R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
