# Level Watch (paper test, no real money)

Last run OK: 30 coins, 104 level events, 55 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1129 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1129 | 6 | 33% | -0.42R | 0.49 |
| 15m REJ | 293 | 6 | 32% | -0.55R | 0.41 |
| 15m BRK | 138 | 6 | 29% | -0.65R | 0.34 |
| 1h REJ | 281 | 6 | 39% | -0.28R | 0.63 |
| 1h BRK | 160 | 6 | 30% | -0.46R | 0.45 |
| 4h REJ | 143 | 6 | 40% | -0.14R | 0.80 |
| 4h BRK | 114 | 6 | 25% | -0.50R | 0.39 |

## Open (304)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| AVAX | 4h | REJ | BUY | +0.00R |
| DYM | 4h | REJ | SELL | +0.00R |
| CATI | 1h | REJ | BUY | -0.03R |
| WLD | 15m | REJ | BUY | +0.00R |
| DYM | 15m | REJ | BUY | +0.00R |
| CATI | 15m | REJ | BUY | -0.05R |
| PEPE | 15m | REJ | SELL | +0.00R |
| AT | 4h | REJ | BUY | +0.00R |
| SAHARA | 15m | REJ | BUY | -0.04R |
| SAHARA | 15m | REJ | BUY | -0.10R |
| AT | 15m | REJ | BUY | +0.00R |
| LTC | 4h | REJ | BUY | -0.01R |
| LTC | 4h | REJ | BUY | -0.01R |
| ME | 1h | BRK | SELL | +0.00R |
| ORCA | 15m | REJ | SELL | +0.00R |
| MOVE | 1h | BRK | SELL | +0.00R |
| ID | 1h | BRK | BUY | -0.07R |
| ID | 15m | BRK | SELL | +0.08R |
| ENA | 4h | REJ | BUY | -0.03R |
| STRK | 4h | REJ | BUY | -0.02R |
| STRK | 4h | REJ | BUY | -0.02R |
| SUI | 4h | REJ | BUY | +0.00R |
| SUI | 4h | REJ | BUY | +0.00R |
| ENA | 1h | BRK | SELL | +0.05R |
| UNI | 15m | REJ | BUY | -0.03R |
| NEAR | 4h | REJ | BUY | -0.02R |
| BNB | 4h | REJ | BUY | -0.01R |
| NEAR | 1h | BRK | SELL | +0.05R |
| BNB | 1h | REJ | SELL | +0.04R |
| XRP | 1h | REJ | SELL | +0.02R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| LINK | 15m | BRK | SELL | -1.66R SL |
| ID | 1h | REJ | SELL | -1.06R SL |
| ID | 15m | REJ | SELL | -1.11R SL |
| ORCA | 15m | REJ | SELL | -1.44R SL |
| ORCA | 15m | REJ | SELL | -1.44R SL |
| MOVE | 15m | REJ | SELL | -1.14R SL |
| ENA | 1h | REJ | BUY | +1.24R TP |
| ENA | 1h | REJ | BUY | +1.24R TP |
| ENA | 15m | REJ | SELL | -1.26R SL |
| AT | 15m | REJ | SELL | +1.20R TP |
| HYPE | 15m | BRK | SELL | -1.65R SL |
| TAO | 15m | BRK | BUY | +1.13R TP |
| WLD | 1h | REJ | BUY | -1.42R SL |
| AT | 15m | REJ | SELL | +1.33R TP |
| UNI | 1h | REJ | SELL | -1.37R SL |
| STRK | 15m | BRK | SELL | -1.28R SL |
| NEAR | 1h | REJ | BUY | +1.08R TP |
| NEAR | 1h | REJ | BUY | +1.08R TP |
| WLD | 15m | REJ | SELL | +1.19R TP |
| WLD | 15m | REJ | SELL | +1.19R TP |
| ID | 4h | BRK | SELL | -1.03R SL |
| NEAR | 15m | BRK | SELL | -1.42R SL |
| ZEC | 15m | BRK | SELL | -1.41R SL |
| UNI | 15m | BRK | SELL | -1.51R SL |
| SAHARA | 1h | REJ | BUY | +1.43R TP |
| INJ | 1h | REJ | SELL | +1.13R TP |
| ID | 1h | REJ | SELL | -1.03R SL |
| LINK | 15m | REJ | BUY | -1.48R SL |
| WLD | 1h | REJ | SELL | +1.19R TP |
| ME | 15m | REJ | SELL | -1.15R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
