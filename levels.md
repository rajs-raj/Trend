# Level Watch (paper test, no real money)

Last run OK: 30 coins, 114 level events, 70 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 297 closed trades on 3 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 297 | 3 | 37% | -0.27R | 0.63 |
| 15m REJ | 63 | 3 | 49% | -0.04R | 0.94 |
| 15m BRK | 35 | 3 | 37% | -0.36R | 0.58 |
| 1h REJ | 66 | 3 | 38% | -0.26R | 0.65 |
| 1h BRK | 36 | 2 | 42% | -0.18R | 0.74 |
| 4h REJ | 53 | 3 | 40% | -0.16R | 0.77 |
| 4h BRK | 44 | 3 | 14% | -0.79R | 0.17 |

## Open (150)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ENA | 4h | BRK | SELL | +0.00R |
| NEAR | 4h | BRK | SELL | -0.01R |
| XRP | 4h | BRK | SELL | -0.01R |
| PUMP | 4h | BRK | BUY | +0.00R |
| PUMP | 4h | BRK | SELL | +0.00R |
| PUMP | 15m | BRK | BUY | +0.00R |
| BMT | 4h | REJ | SELL | -0.01R |
| ONDO | 4h | BRK | BUY | +0.01R |
| SOXSB | 15m | BRK | SELL | -0.02R |
| TAO | 4h | BRK | SELL | +0.00R |
| UNI | 4h | BRK | SELL | -0.01R |
| LTC | 1h | REJ | BUY | +0.01R |
| TAO | 15m | BRK | BUY | +0.00R |
| TAO | 15m | REJ | BUY | +0.00R |
| UNI | 15m | REJ | SELL | -0.05R |
| SUI | 4h | BRK | SELL | -0.00R |
| SNDKB | 1h | REJ | BUY | -0.01R |
| ANTB | 15m | BRK | BUY | -0.05R |
| SNDKB | 15m | BRK | BUY | -0.02R |
| SNDKB | 15m | REJ | BUY | -0.04R |
| ADA | 4h | BRK | SELL | +0.00R |
| HOME | 4h | REJ | SELL | -0.01R |
| TRX | 1h | BRK | BUY | +0.00R |
| STRK | 4h | REJ | SELL | -0.02R |
| STRK | 15m | REJ | BUY | +0.02R |
| SOXLB | 4h | BRK | SELL | +0.04R |
| BNB | 4h | BRK | SELL | +0.00R |
| NEAR | 1h | REJ | SELL | -0.03R |
| SOXLB | 15m | BRK | BUY | -0.05R |
| BNB | 15m | REJ | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ENA | 4h | BRK | BUY | -1.15R SL |
| TAO | 4h | REJ | BUY | -1.13R SL |
| MSTRB | 4h | BRK | BUY | -1.13R SL |
| LTC | 4h | REJ | BUY | -1.29R SL |
| UNI | 4h | BRK | BUY | -1.23R SL |
| SNDKB | 15m | REJ | SELL | +1.18R TP |
| WLD | 4h | REJ | SELL | +1.21R TP |
| HOME | 4h | REJ | SELL | +1.41R TP |
| HOME | 4h | BRK | BUY | -1.03R SL |
| HYPE | 15m | REJ | SELL | +1.31R TP |
| ZEC | 4h | BRK | BUY | -1.14R SL |
| ZEC | 15m | BRK | SELL | +1.39R TP |
| INIT | 15m | REJ | SELL | +1.23R TP |
| UNI | 15m | REJ | SELL | +1.24R TP |
| PEPE | 4h | BRK | BUY | -1.28R SL |
| WLD | 15m | REJ | BUY | -1.35R SL |
| PEPE | 15m | BRK | SELL | +1.31R TP |
| DOGE | 15m | BRK | SELL | +1.24R TP |
| XRP | 15m | REJ | SELL | +1.16R TP |
| MSTRB | 15m | REJ | BUY | -1.25R SL |
| TAO | 15m | REJ | SELL | +1.34R TP |
| DOGE | 15m | REJ | BUY | -1.34R SL |
| MIRA | 1h | REJ | BUY | -1.12R SL |
| MIRA | 15m | BRK | SELL | +1.42R TP |
| TAO | 1h | BRK | BUY | +1.31R TP |
| TAO | 15m | REJ | BUY | +1.31R TP |
| SOXSB | 15m | BRK | SELL | +1.29R TP |
| UNI | 1h | REJ | BUY | -1.07R SL |
| MIRA | 15m | REJ | SELL | +1.44R TP |
| WLD | 4h | BRK | SELL | -1.16R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
