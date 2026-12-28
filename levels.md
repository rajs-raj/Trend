# Level Watch (paper test, no real money)

Last run OK: 30 coins, 93 level events, 70 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1308 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1308 | 6 | 34% | -0.40R | 0.51 |
| 15m REJ | 340 | 6 | 35% | -0.48R | 0.46 |
| 15m BRK | 148 | 6 | 34% | -0.55R | 0.41 |
| 1h REJ | 312 | 6 | 40% | -0.25R | 0.66 |
| 1h BRK | 176 | 6 | 32% | -0.42R | 0.49 |
| 4h REJ | 204 | 6 | 34% | -0.29R | 0.62 |
| 4h BRK | 128 | 6 | 25% | -0.52R | 0.38 |

## Open (262)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| BNB | 4h | BRK | SELL | +0.00R |
| AT | 4h | BRK | SELL | +0.03R |
| AT | 15m | REJ | BUY | -0.12R |
| THE | 4h | BRK | BUY | +0.00R |
| THE | 4h | BRK | BUY | +0.00R |
| THE | 1h | BRK | SELL | +0.00R |
| THE | 15m | REJ | SELL | +0.00R |
| THE | 15m | REJ | SELL | +0.00R |
| PROM | 15m | REJ | BUY | -0.20R |
| LINK | 4h | REJ | SELL | +0.01R |
| SUI | 4h | REJ | SELL | +0.00R |
| SUI | 15m | REJ | BUY | +0.00R |
| SOXLB | 4h | REJ | SELL | -0.05R |
| SOXLB | 1h | BRK | SELL | -0.07R |
| BIGTIME | 1h | BRK | SELL | +0.06R |
| ADA | 15m | REJ | BUY | +0.00R |
| SAHARA | 4h | REJ | SELL | +0.08R |
| HOME | 4h | REJ | SELL | +0.00R |
| SAHARA | 15m | REJ | BUY | -0.25R |
| SAHARA | 15m | REJ | SELL | +0.75R |
| LTC | 15m | REJ | BUY | -0.02R |
| DOGE | 4h | REJ | SELL | -0.01R |
| TAO | 1h | REJ | BUY | +0.03R |
| DOGE | 15m | REJ | BUY | +0.02R |
| ENA | 4h | BRK | SELL | +0.00R |
| STRK | 4h | REJ | SELL | +0.00R |
| NEAR | 4h | BRK | SELL | +0.00R |
| ENA | 1h | BRK | SELL | +0.00R |
| STRK | 1h | BRK | SELL | +0.01R |
| NEAR | 1h | REJ | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| SOXLB | 4h | REJ | BUY | +1.29R TP |
| DYM | 15m | REJ | BUY | -1.18R SL |
| AT | 15m | REJ | BUY | -1.30R SL |
| SUI | 4h | REJ | BUY | -1.13R SL |
| LTC | 4h | REJ | BUY | -1.44R SL |
| HOME | 1h | REJ | SELL | -1.08R SL |
| DOGE | 4h | REJ | BUY | -1.20R SL |
| ENA | 4h | REJ | BUY | -1.07R SL |
| ENA | 1h | BRK | SELL | +1.30R TP |
| ENA | 1h | REJ | BUY | -1.17R SL |
| UNI | 1h | REJ | BUY | -1.28R SL |
| PUMP | 15m | BRK | SELL | -1.13R SL |
| NEAR | 4h | BRK | BUY | -1.12R SL |
| BNB | 4h | REJ | BUY | -1.30R SL |
| TAO | 1h | BRK | BUY | -1.20R SL |
| SOL | 4h | REJ | BUY | -1.13R SL |
| BTC | 4h | REJ | BUY | -1.19R SL |
| BTC | 4h | REJ | BUY | -1.19R SL |
| BTC | 15m | BRK | SELL | -1.72R SL |
| HYPE | 15m | BRK | SELL | +0.75R TP |
| SOL | 15m | BRK | SELL | +1.09R TP |
| WLD | 1h | REJ | SELL | +1.30R TP |
| LTC | 1h | BRK | SELL | +1.22R TP |
| LTC | 1h | REJ | SELL | +1.22R TP |
| DOGE | 15m | REJ | SELL | +1.19R TP |
| ENA | 15m | REJ | BUY | -1.58R SL |
| ENA | 15m | REJ | SELL | +1.20R TP |
| ADA | 1h | REJ | SELL | +1.31R TP |
| PEPE | 1h | BRK | SELL | +1.21R TP |
| NEAR | 15m | REJ | SELL | +1.19R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
