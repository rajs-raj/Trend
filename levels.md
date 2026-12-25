# Level Watch (paper test, no real money)

Last run OK: 30 coins, 81 level events, 56 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 869 closed trades on 5 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 869 | 5 | 33% | -0.40R | 0.51 |
| 15m REJ | 203 | 5 | 34% | -0.46R | 0.47 |
| 15m BRK | 109 | 5 | 29% | -0.63R | 0.35 |
| 1h REJ | 201 | 5 | 34% | -0.38R | 0.53 |
| 1h BRK | 131 | 5 | 32% | -0.41R | 0.50 |
| 4h REJ | 123 | 5 | 42% | -0.08R | 0.87 |
| 4h BRK | 102 | 5 | 26% | -0.48R | 0.42 |

## Open (236)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SUPER | 4h | REJ | SELL | +0.00R |
| SUPER | 4h | REJ | SELL | +0.00R |
| BNB | 4h | REJ | SELL | +0.00R |
| XLM | 4h | BRK | SELL | +0.00R |
| PNUT | 4h | BRK | SELL | +0.00R |
| ARB | 1h | BRK | BUY | +0.00R |
| ARB | 1h | REJ | BUY | +0.00R |
| PNUT | 1h | BRK | SELL | +0.00R |
| BMT | 15m | REJ | SELL | +0.00R |
| ARB | 15m | REJ | SELL | +0.00R |
| SOXLB | 4h | REJ | SELL | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| SUPER | 1h | REJ | SELL | +0.00R |
| LINK | 1h | REJ | BUY | +0.02R |
| SUPER | 15m | REJ | BUY | +0.00R |
| LINK | 15m | REJ | BUY | +0.02R |
| HOME | 4h | REJ | BUY | +0.00R |
| HOME | 4h | REJ | BUY | +0.00R |
| AT | 15m | REJ | BUY | +0.00R |
| AT | 15m | BRK | SELL | +0.00R |
| NEAR | 4h | REJ | SELL | +0.00R |
| ENA | 4h | REJ | SELL | +0.00R |
| CATI | 15m | BRK | SELL | -0.03R |
| BNB | 4h | REJ | SELL | +0.00R |
| ETH | 4h | REJ | BUY | -0.00R |
| XRP | 4h | BRK | SELL | +0.00R |
| ZEC | 4h | REJ | BUY | -0.03R |
| ZEC | 15m | REJ | SELL | +0.24R |
| BTC | 4h | BRK | SELL | -0.01R |
| WLD | 1h | REJ | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| WLD | 15m | BRK | SELL | +0.97R TP |
| HOME | 15m | BRK | BUY | -1.08R SL |
| PEPE | 4h | BRK | BUY | +1.20R TP |
| PUMP | 15m | REJ | SELL | -1.56R SL |
| NEAR | 15m | REJ | SELL | -1.46R SL |
| HYPE | 15m | REJ | SELL | -1.52R SL |
| XRP | 4h | BRK | BUY | -1.49R SL |
| LTC | 1h | REJ | BUY | -1.39R SL |
| LINK | 15m | BRK | SELL | -1.56R SL |
| NEAR | 15m | REJ | BUY | -1.68R SL |
| ZEC | 4h | REJ | BUY | -1.42R SL |
| XRP | 15m | BRK | SELL | -1.50R SL |
| ZEC | 15m | REJ | SELL | -1.30R SL |
| LTC | 1h | BRK | SELL | +1.20R TP |
| PEPE | 15m | BRK | SELL | -1.31R SL |
| INJ | 1h | BRK | BUY | +1.19R TP |
| HOME | 1h | BRK | SELL | -1.06R SL |
| MSTRB | 4h | REJ | SELL | -1.14R SL |
| INJ | 15m | REJ | BUY | +1.05R TP |
| ZIL | 1h | BRK | SELL | -1.04R SL |
| HOME | 15m | REJ | SELL | -1.21R SL |
| MSTRB | 1h | REJ | BUY | +1.22R TP |
| MSTRB | 15m | BRK | SELL | -1.56R SL |
| BMT | 1h | REJ | SELL | -1.08R SL |
| SNDKB | 15m | REJ | SELL | -1.59R SL |
| PEPE | 1h | BRK | BUY | +1.11R TP |
| UNI | 4h | BRK | BUY | -1.12R SL |
| UNI | 1h | REJ | SELL | -1.25R SL |
| ADA | 1h | BRK | SELL | -1.32R SL |
| UNI | 15m | REJ | SELL | -1.68R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
