# Level Watch (paper test, no real money)

Last run OK: 30 coins, 107 level events, 56 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 132 closed trades on 2 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 132 | 2 | 33% | -0.42R | 0.49 |
| 15m REJ | 25 | 2 | 40% | -0.29R | 0.63 |
| 15m BRK | 16 | 2 | 19% | -0.84R | 0.23 |
| 1h REJ | 40 | 2 | 40% | -0.22R | 0.69 |
| 1h BRK | 19 | 2 | 21% | -0.70R | 0.27 |
| 4h REJ | 16 | 2 | 31% | -0.42R | 0.49 |
| 4h BRK | 16 | 2 | 31% | -0.38R | 0.49 |

## Open (123)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SOXSB | 4h | REJ | BUY | -0.02R |
| TAO | 15m | REJ | BUY | +0.00R |
| SUI | 1h | REJ | SELL | -0.03R |
| MIRA | 1h | BRK | SELL | +0.00R |
| ADA | 15m | BRK | BUY | +0.00R |
| LTC | 4h | BRK | BUY | -0.01R |
| UNI | 4h | REJ | SELL | -0.02R |
| SOXSB | 1h | REJ | BUY | -0.05R |
| PEPE | 15m | REJ | BUY | +0.25R |
| UNI | 15m | BRK | BUY | +0.12R |
| INIT | 4h | REJ | BUY | -0.00R |
| SNDKB | 4h | REJ | SELL | -0.01R |
| BMT | 15m | REJ | SELL | +0.00R |
| BMT | 15m | REJ | BUY | +0.00R |
| ENA | 1h | BRK | SELL | +0.09R |
| DOGE | 15m | BRK | BUY | -0.03R |
| TRX | 4h | REJ | BUY | +0.00R |
| ONDO | 1h | REJ | SELL | +0.02R |
| NEAR | 1h | REJ | SELL | +0.00R |
| NEAR | 1h | REJ | SELL | +0.00R |
| ONDO | 15m | REJ | BUY | -0.04R |
| HOME | 4h | BRK | SELL | -0.04R |
| HOME | 1h | REJ | BUY | +0.03R |
| NVDAB | 1h | BRK | BUY | +0.05R |
| NVDAB | 15m | REJ | BUY | +0.05R |
| NVDAB | 15m | REJ | SELL | -0.10R |
| SOXLB | 15m | BRK | BUY | +0.06R |
| ZEC | 4h | REJ | BUY | -0.01R |
| ZEC | 1h | REJ | SELL | +0.01R |
| SOL | 1h | REJ | BUY | +0.02R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| SOXSB | 4h | BRK | BUY | +1.43R TP |
| XAUT | 4h | REJ | SELL | -1.36R SL |
| XAUT | 1h | REJ | SELL | -1.41R SL |
| FRAX | 15m | REJ | BUY | +1.35R TP |
| LTC | 4h | BRK | SELL | -1.13R SL |
| LTC | 1h | REJ | BUY | +1.25R TP |
| PEPE | 1h | BRK | SELL | -1.32R SL |
| ENA | 1h | REJ | BUY | -1.24R SL |
| SNDKB | 15m | BRK | SELL | -1.46R SL |
| PEPE | 15m | REJ | SELL | -1.33R SL |
| NEAR | 1h | REJ | SELL | -1.15R SL |
| DOGE | 15m | REJ | SELL | -1.39R SL |
| STRK | 15m | REJ | BUY | -1.17R SL |
| STRK | 15m | BRK | SELL | +1.20R TP |
| HYPE | 4h | REJ | BUY | +1.19R TP |
| INIT | 15m | BRK | BUY | -1.05R SL |
| XRP | 1h | REJ | SELL | -1.33R SL |
| SOL | 4h | REJ | BUY | +1.13R TP |
| HOME | 1h | REJ | SELL | +1.46R TP |
| ETH | 15m | REJ | SELL | -1.35R SL |
| BTC | 4h | BRK | SELL | -1.16R SL |
| WLD | 15m | REJ | SELL | -1.33R SL |
| WLD | 15m | REJ | BUY | +1.23R TP |
| SOXSB | 1h | REJ | BUY | +1.43R TP |
| STRK | 4h | REJ | BUY | -1.10R SL |
| DOGE | 1h | BRK | SELL | -1.43R SL |
| SOL | 1h | REJ | BUY | +1.14R TP |
| BCH | 1h | REJ | SELL | -1.16R SL |
| HYPE | 4h | BRK | SELL | -1.09R SL |
| HYPE | 1h | REJ | BUY | +1.32R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
