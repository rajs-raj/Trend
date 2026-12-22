# Level Watch (paper test, no real money)

Last run OK: 30 coins, 132 level events, 55 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 217 closed trades on 2 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 217 | 2 | 32% | -0.41R | 0.50 |
| 15m REJ | 40 | 2 | 40% | -0.28R | 0.63 |
| 15m BRK | 25 | 2 | 20% | -0.84R | 0.23 |
| 1h REJ | 58 | 2 | 41% | -0.18R | 0.74 |
| 1h BRK | 21 | 2 | 24% | -0.64R | 0.32 |
| 4h REJ | 38 | 2 | 37% | -0.23R | 0.69 |
| 4h BRK | 35 | 2 | 17% | -0.70R | 0.23 |

## Open (93)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| XAUT | 4h | REJ | BUY | +0.00R |
| TAO | 1h | BRK | BUY | -0.04R |
| TAO | 15m | REJ | BUY | -0.04R |
| SOXSB | 15m | BRK | SELL | +0.00R |
| MIRA | 4h | REJ | SELL | -0.00R |
| UNI | 1h | REJ | BUY | +0.00R |
| MIRA | 15m | REJ | SELL | -0.01R |
| BMT | 4h | BRK | SELL | +0.00R |
| WLD | 4h | BRK | SELL | +0.02R |
| ENA | 1h | BRK | BUY | +0.02R |
| DOGE | 1h | BRK | BUY | +0.02R |
| ONDO | 4h | REJ | BUY | +0.01R |
| ONDO | 1h | REJ | BUY | +0.02R |
| HOME | 1h | BRK | BUY | -0.01R |
| ONDO | 15m | REJ | BUY | +0.14R |
| HOME | 15m | BRK | BUY | -0.02R |
| SOXLB | 4h | REJ | SELL | +0.00R |
| NEAR | 1h | BRK | BUY | -0.02R |
| NVDAB | 1h | BRK | SELL | -0.11R |
| NVDAB | 1h | REJ | SELL | -0.11R |
| BTC | 1h | BRK | BUY | +0.03R |
| INIT | 4h | BRK | BUY | -0.01R |
| UNI | 15m | REJ | BUY | +0.00R |
| WLD | 15m | BRK | BUY | -0.02R |
| ONDO | 15m | REJ | SELL | -0.03R |
| HOME | 15m | REJ | SELL | +0.03R |
| SOL | 1h | BRK | BUY | -0.01R |
| SUI | 1h | BRK | BUY | -0.01R |
| MIRA | 1h | REJ | SELL | -0.00R |
| PEPE | 1h | BRK | BUY | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| TAO | 15m | REJ | BUY | -1.33R SL |
| SUI | 1h | REJ | SELL | +1.25R TP |
| ADA | 15m | BRK | BUY | -1.51R SL |
| LTC | 4h | BRK | BUY | -1.12R SL |
| UNI | 4h | REJ | SELL | -1.10R SL |
| PEPE | 15m | REJ | BUY | -1.29R SL |
| UNI | 15m | BRK | BUY | -1.51R SL |
| BMT | 15m | REJ | SELL | +1.28R TP |
| ENA | 1h | BRK | SELL | +1.20R TP |
| DOGE | 15m | BRK | BUY | -1.48R SL |
| ONDO | 1h | REJ | SELL | -1.07R SL |
| NEAR | 1h | REJ | SELL | +1.24R TP |
| NEAR | 1h | REJ | SELL | +1.24R TP |
| ONDO | 15m | REJ | BUY | -1.18R SL |
| HOME | 4h | BRK | SELL | -1.02R SL |
| NVDAB | 1h | BRK | BUY | -1.27R SL |
| NVDAB | 15m | REJ | BUY | -1.26R SL |
| NVDAB | 15m | REJ | SELL | +0.97R TP |
| SOXLB | 15m | BRK | BUY | -1.10R SL |
| ZEC | 4h | REJ | BUY | +1.43R TP |
| ZEC | 1h | REJ | SELL | -1.13R SL |
| SOL | 1h | REJ | BUY | +1.33R TP |
| XRP | 15m | BRK | BUY | -1.56R SL |
| ZEC | 15m | REJ | BUY | -1.31R SL |
| ZEC | 15m | REJ | BUY | -1.31R SL |
| LTC | 15m | BRK | BUY | -1.36R SL |
| SNDKB | 1h | REJ | SELL | +1.22R TP |
| DOGE | 1h | REJ | BUY | +1.33R TP |
| ENA | 15m | BRK | SELL | +0.98R TP |
| BNB | 1h | REJ | BUY | +1.25R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
