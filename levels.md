# Level Watch (paper test, no real money)

Last run OK: 30 coins, 86 level events, 48 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1088 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1088 | 6 | 33% | -0.43R | 0.49 |
| 15m REJ | 281 | 6 | 31% | -0.57R | 0.39 |
| 15m BRK | 131 | 6 | 30% | -0.62R | 0.36 |
| 1h REJ | 266 | 6 | 37% | -0.31R | 0.59 |
| 1h BRK | 158 | 6 | 30% | -0.45R | 0.46 |
| 4h REJ | 140 | 6 | 41% | -0.12R | 0.83 |
| 4h BRK | 112 | 6 | 26% | -0.49R | 0.40 |

## Open (290)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| AVAX | 4h | REJ | BUY | +0.01R |
| LINK | 4h | REJ | BUY | -0.02R |
| LINK | 1h | BRK | SELL | +0.01R |
| LINK | 15m | BRK | SELL | +0.03R |
| ID | 1h | REJ | SELL | +0.00R |
| HOME | 4h | REJ | SELL | +0.00R |
| ID | 15m | REJ | SELL | +0.00R |
| PEPE | 4h | REJ | SELL | +0.00R |
| MOVE | 4h | BRK | SELL | +0.00R |
| MOVE | 4h | BRK | SELL | +0.00R |
| ORCA | 15m | REJ | SELL | +0.00R |
| ORCA | 15m | REJ | SELL | +0.00R |
| MOVE | 15m | REJ | SELL | +0.00R |
| ENA | 1h | REJ | BUY | +0.00R |
| ENA | 1h | REJ | BUY | +0.00R |
| AT | 1h | REJ | SELL | -0.07R |
| ENA | 15m | REJ | SELL | +0.00R |
| AT | 15m | REJ | SELL | -0.20R |
| HYPE | 15m | BRK | SELL | -0.06R |
| NEAR | 4h | REJ | BUY | +0.02R |
| TAO | 15m | BRK | BUY | +0.00R |
| XRP | 1h | BRK | SELL | +0.00R |
| WLD | 1h | REJ | BUY | +0.00R |
| CATI | 4h | REJ | SELL | -0.01R |
| LTC | 1h | REJ | SELL | +0.02R |
| PEPE | 1h | BRK | SELL | +0.00R |
| ADA | 4h | REJ | BUY | +0.00R |
| AT | 15m | REJ | SELL | -0.11R |
| UNI | 1h | REJ | SELL | -0.08R |
| STRK | 15m | BRK | SELL | +0.02R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| LINK | 15m | REJ | BUY | -1.48R SL |
| WLD | 1h | REJ | SELL | +1.19R TP |
| ME | 15m | REJ | SELL | -1.15R SL |
| PEPE | 1h | REJ | SELL | +0.85R TP |
| ORCA | 15m | REJ | SELL | -1.27R SL |
| ORCA | 15m | REJ | BUY | -1.27R SL |
| MOVE | 15m | REJ | SELL | -1.16R SL |
| MOVE | 15m | REJ | BUY | +1.40R TP |
| ENA | 1h | REJ | SELL | +1.08R TP |
| ENA | 1h | REJ | SELL | +1.08R TP |
| AT | 15m | REJ | SELL | -1.74R SL |
| HYPE | 1h | REJ | BUY | -1.45R SL |
| CATI | 1h | REJ | SELL | +1.41R TP |
| SUI | 15m | REJ | BUY | -1.61R SL |
| TAO | 15m | BRK | BUY | +1.29R TP |
| XRP | 15m | BRK | BUY | -1.60R SL |
| SOL | 15m | REJ | BUY | -1.57R SL |
| WLD | 15m | BRK | BUY | -1.30R SL |
| WLD | 15m | REJ | BUY | -1.30R SL |
| LTC | 1h | REJ | SELL | -1.74R SL |
| ENA | 15m | BRK | BUY | -1.56R SL |
| ENA | 15m | REJ | BUY | -1.56R SL |
| CATI | 4h | BRK | SELL | +1.45R TP |
| SUI | 15m | REJ | BUY | -1.39R SL |
| PEPE | 15m | REJ | BUY | -1.60R SL |
| PEPE | 15m | REJ | BUY | -1.60R SL |
| ADA | 15m | REJ | BUY | -1.47R SL |
| NEAR | 15m | REJ | SELL | -1.62R SL |
| UNI | 15m | REJ | SELL | -1.52R SL |
| WLD | 1h | REJ | BUY | -1.34R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
