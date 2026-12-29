# Level Watch (paper test, no real money)

Last run OK: 30 coins, 137 level events, 89 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1368 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1368 | 7 | 34% | -0.40R | 0.51 |
| 15m REJ | 339 | 7 | 31% | -0.57R | 0.39 |
| 15m BRK | 143 | 7 | 34% | -0.58R | 0.39 |
| 1h REJ | 311 | 7 | 38% | -0.31R | 0.60 |
| 1h BRK | 178 | 7 | 36% | -0.34R | 0.56 |
| 4h REJ | 252 | 7 | 32% | -0.35R | 0.55 |
| 4h BRK | 145 | 7 | 37% | -0.22R | 0.69 |

## Open (221)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SOXLB | 4h | REJ | BUY | -0.02R |
| SOL | 4h | REJ | BUY | -0.01R |
| ALGO | 1h | BRK | SELL | +0.00R |
| SOXSB | 4h | REJ | SELL | -0.03R |
| LINK | 4h | REJ | BUY | +0.00R |
| SOXSB | 1h | REJ | BUY | +0.07R |
| PEPE | 1h | REJ | SELL | +0.00R |
| SOXSB | 15m | REJ | BUY | +0.15R |
| SOXSB | 15m | REJ | BUY | +0.15R |
| PEPE | 15m | REJ | SELL | +0.00R |
| PEPE | 15m | REJ | SELL | +0.00R |
| TAO | 4h | REJ | BUY | +0.00R |
| SUI | 4h | REJ | BUY | -0.02R |
| SUI | 4h | REJ | SELL | +0.01R |
| ANTB | 4h | REJ | SELL | +0.00R |
| TAO | 1h | REJ | SELL | +0.00R |
| TAO | 15m | REJ | BUY | +0.00R |
| ANTB | 15m | REJ | SELL | +0.00R |
| ANTB | 15m | REJ | SELL | +0.00R |
| STRK | 4h | REJ | BUY | -0.08R |
| LTC | 4h | BRK | SELL | +0.00R |
| HYPE | 4h | BRK | SELL | +0.02R |
| STRK | 1h | REJ | SELL | +0.06R |
| STRK | 15m | REJ | SELL | +0.07R |
| LTC | 15m | REJ | SELL | +0.00R |
| TRX | 4h | REJ | BUY | +0.00R |
| PUMP | 4h | REJ | SELL | +0.01R |
| PUMP | 1h | REJ | BUY | -0.08R |
| DOGE | 15m | BRK | SELL | +0.03R |
| DOGE | 15m | BRK | SELL | +0.05R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| SOXSB | 1h | BRK | BUY | -1.21R SL |
| TAO | 4h | BRK | SELL | -1.23R SL |
| TAO | 1h | BRK | BUY | +1.13R TP |
| FRAX | 15m | BRK | SELL | -1.12R SL |
| BANK | 4h | REJ | SELL | -1.01R SL |
| UNI | 1h | REJ | SELL | -1.15R SL |
| STRK | 15m | REJ | BUY | +1.18R TP |
| BANK | 15m | REJ | SELL | -1.08R SL |
| TRX | 4h | REJ | BUY | +0.78R TP |
| LTC | 15m | REJ | BUY | -1.45R SL |
| ENA | 1h | BRK | BUY | +0.78R TP |
| ENA | 15m | REJ | SELL | -1.25R SL |
| NEAR | 1h | BRK | BUY | +1.02R TP |
| SOXLB | 15m | REJ | BUY | -1.21R SL |
| XRP | 4h | BRK | BUY | -1.26R SL |
| XRP | 1h | REJ | BUY | -1.41R SL |
| BTC | 4h | BRK | BUY | -1.24R SL |
| LINK | 1h | BRK | SELL | -1.34R SL |
| PEPE | 1h | BRK | SELL | -1.31R SL |
| PEPE | 15m | REJ | SELL | -1.43R SL |
| TAO | 15m | REJ | SELL | -1.24R SL |
| TAO | 15m | REJ | SELL | -1.34R SL |
| UNI | 4h | BRK | BUY | +1.37R TP |
| UNI | 1h | BRK | BUY | +1.24R TP |
| LTC | 1h | BRK | BUY | +1.01R TP |
| DOGE | 1h | REJ | BUY | +1.03R TP |
| ENA | 1h | REJ | SELL | -1.15R SL |
| XRP | 15m | REJ | SELL | -1.50R SL |
| BTC | 1h | BRK | BUY | -1.39R SL |
| ADA | 1h | REJ | SELL | -1.29R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
