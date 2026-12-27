# Level Watch (paper test, no real money)

Last run OK: 30 coins, 97 level events, 56 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1284 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1284 | 7 | 34% | -0.40R | 0.51 |
| 15m REJ | 330 | 7 | 33% | -0.52R | 0.43 |
| 15m BRK | 154 | 7 | 31% | -0.60R | 0.37 |
| 1h REJ | 312 | 7 | 39% | -0.26R | 0.64 |
| 1h BRK | 181 | 7 | 31% | -0.44R | 0.47 |
| 4h REJ | 181 | 7 | 39% | -0.16R | 0.76 |
| 4h BRK | 126 | 7 | 25% | -0.50R | 0.39 |

## Open (272)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| PROM | 4h | BRK | BUY | +0.00R |
| PIXEL | 4h | REJ | BUY | +0.00R |
| PIXEL | 1h | REJ | BUY | +0.00R |
| PIXEL | 15m | REJ | BUY | +0.00R |
| LINK | 1h | REJ | SELL | +0.00R |
| PUMP | 15m | REJ | BUY | -0.04R |
| PROM | 4h | BRK | BUY | +0.00R |
| PROM | 1h | BRK | SELL | +0.00R |
| HYPE | 1h | BRK | BUY | -0.01R |
| LTC | 4h | BRK | BUY | +0.00R |
| DYM | 1h | REJ | SELL | +0.01R |
| LTC | 1h | REJ | SELL | +0.00R |
| DYM | 15m | BRK | SELL | +0.02R |
| DYM | 15m | REJ | SELL | +0.02R |
| DOGE | 4h | REJ | BUY | -0.02R |
| SAHARA | 1h | REJ | SELL | +0.00R |
| SAHARA | 1h | REJ | SELL | +0.00R |
| ENA | 1h | BRK | SELL | +0.00R |
| SAHARA | 15m | REJ | SELL | +0.00R |
| BNB | 4h | REJ | BUY | -0.03R |
| TAO | 4h | REJ | BUY | -0.02R |
| NEAR | 1h | BRK | SELL | +0.00R |
| NEAR | 1h | REJ | BUY | +0.00R |
| BNB | 1h | REJ | BUY | -0.01R |
| TAO | 1h | REJ | SELL | +0.02R |
| SOL | 4h | BRK | BUY | +0.00R |
| SOL | 4h | REJ | BUY | +0.00R |
| ETH | 1h | REJ | BUY | +0.00R |
| SOL | 15m | REJ | BUY | +0.00R |
| BTC | 4h | BRK | BUY | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| DYM | 4h | REJ | BUY | +1.42R TP |
| DOGE | 4h | REJ | SELL | +1.23R TP |
| CATI | 15m | REJ | SELL | +1.42R TP |
| INJ | 4h | BRK | BUY | -1.13R SL |
| INJ | 1h | REJ | BUY | -1.19R SL |
| MOVE | 15m | REJ | BUY | +1.11R TP |
| DYM | 4h | REJ | SELL | -1.05R SL |
| HOME | 1h | REJ | BUY | +1.44R TP |
| DYM | 15m | BRK | SELL | +1.11R TP |
| HOME | 15m | REJ | SELL | +1.37R TP |
| LTC | 4h | BRK | SELL | -1.66R SL |
| BIGTIME | 4h | BRK | BUY | -1.10R SL |
| BIGTIME | 4h | BRK | SELL | +1.44R TP |
| BIGTIME | 1h | REJ | SELL | +1.45R TP |
| ENA | 1h | BRK | BUY | -1.19R SL |
| ID | 1h | REJ | SELL | -1.07R SL |
| ID | 15m | REJ | BUY | +1.43R TP |
| ID | 15m | BRK | BUY | +1.05R TP |
| DOGE | 4h | BRK | BUY | -1.17R SL |
| DOGE | 1h | REJ | BUY | -1.25R SL |
| SAHARA | 15m | REJ | SELL | -1.04R SL |
| UNI | 15m | BRK | BUY | -1.15R SL |
| STRK | 4h | BRK | BUY | -1.11R SL |
| NEAR | 1h | REJ | SELL | +1.14R TP |
| BNB | 1h | REJ | BUY | -1.29R SL |
| ETH | 15m | BRK | BUY | -1.63R SL |
| ADA | 4h | REJ | BUY | -1.11R SL |
| AIGENSYN | 15m | BRK | BUY | +1.01R TP |
| ETH | 1h | BRK | BUY | -1.24R SL |
| SOL | 15m | BRK | BUY | -1.57R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
