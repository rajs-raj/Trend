# Level Watch (paper test, no real money)

Last run OK: 30 coins, 90 level events, 74 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 30 closed trades on 1 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 30 | 1 | 27% | -0.55R | 0.38 |
| 15m REJ | 7 | 1 | 57% | +0.15R | 1.24 |
| 15m BRK | 2 | 1 | 0% | -1.19R | 0.00 |
| 1h REJ | 5 | 1 | 20% | -0.67R | 0.28 |
| 1h BRK | 9 | 1 | 11% | -0.96R | 0.11 |
| 4h REJ | 1 | 1 | 0% | -1.24R | 0.00 |
| 4h BRK | 6 | 1 | 33% | -0.33R | 0.54 |

## Open (111)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| MSTRB | 4h | REJ | SELL | +0.00R |
| XAUT | 4h | BRK | SELL | +0.00R |
| SUI | 4h | REJ | SELL | -0.00R |
| NEAR | 4h | REJ | SELL | +0.00R |
| NVDAB | 4h | BRK | SELL | -0.01R |
| EDEN | 1h | REJ | BUY | -0.01R |
| EDEN | 15m | REJ | BUY | -0.04R |
| MSTRB | 4h | REJ | BUY | +0.00R |
| XAUT | 4h | REJ | BUY | +0.00R |
| MSTRB | 1h | BRK | SELL | +0.00R |
| LTC | 4h | REJ | BUY | +0.00R |
| SOXSB | 4h | REJ | SELL | +0.00R |
| SOXSB | 4h | BRK | SELL | +0.00R |
| PEPE | 4h | REJ | BUY | +0.00R |
| LTC | 1h | REJ | BUY | +0.00R |
| PEPE | 1h | REJ | SELL | +0.00R |
| LTC | 15m | REJ | BUY | +0.00R |
| FRAX | 4h | REJ | SELL | +0.00R |
| UNI | 4h | REJ | BUY | +0.01R |
| SNDKB | 4h | REJ | BUY | -0.01R |
| FRAX | 1h | REJ | SELL | +0.00R |
| FRAX | 1h | REJ | SELL | +0.00R |
| NEAR | 4h | REJ | BUY | +0.00R |
| DOGE | 4h | REJ | SELL | -0.01R |
| DOGE | 4h | REJ | BUY | +0.01R |
| ENA | 4h | REJ | BUY | +0.00R |
| TRX | 4h | REJ | SELL | -0.03R |
| ENA | 15m | BRK | SELL | +0.00R |
| HYPE | 4h | REJ | BUY | +0.01R |
| INIT | 15m | REJ | SELL | -0.02R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| EDEN | 1h | REJ | BUY | -1.07R SL |
| MMT | 1h | BRK | SELL | -1.06R SL |
| LTC | 1h | BRK | BUY | -1.56R SL |
| SOXSB | 1h | REJ | SELL | +1.32R TP |
| SOXSB | 15m | BRK | BUY | -1.34R SL |
| FRAX | 1h | REJ | BUY | -1.05R SL |
| FRAX | 15m | REJ | SELL | +1.42R TP |
| FRAX | 15m | REJ | SELL | +1.42R TP |
| SUI | 1h | BRK | SELL | -1.26R SL |
| TRX | 4h | BRK | SELL | +0.85R TP |
| INIT | 4h | BRK | SELL | -1.01R SL |
| ONDO | 4h | BRK | SELL | +1.45R TP |
| SOXLB | 4h | BRK | SELL | -1.10R SL |
| ONDO | 1h | BRK | BUY | -1.15R SL |
| BNB | 15m | REJ | SELL | -1.66R SL |
| HOME | 4h | BRK | BUY | -1.08R SL |
| HOME | 1h | BRK | SELL | -1.09R SL |
| SOL | 4h | REJ | BUY | -1.24R SL |
| HOME | 15m | BRK | BUY | -1.04R SL |
| SOL | 1h | BRK | SELL | -1.24R SL |
| SOL | 1h | REJ | SELL | -1.24R SL |
| ETH | 15m | REJ | SELL | +1.01R TP |
| INIT | 15m | REJ | BUY | +1.45R TP |
| STRK | 15m | REJ | BUY | -1.26R SL |
| NVDAB | 15m | REJ | SELL | -1.37R SL |
| BNB | 1h | BRK | SELL | -1.30R SL |
| BNB | 1h | REJ | SELL | -1.30R SL |
| ETH | 1h | BRK | SELL | +1.03R TP |
| SOXSB | 4h | BRK | BUY | -1.08R SL |
| INIT | 1h | BRK | SELL | -1.04R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
