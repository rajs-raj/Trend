# Level Watch (paper test, no real money)

Last run OK: 30 coins, 99 level events, 67 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 468 closed trades on 3 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 468 | 3 | 34% | -0.39R | 0.53 |
| 15m REJ | 112 | 3 | 31% | -0.51R | 0.43 |
| 15m BRK | 64 | 3 | 31% | -0.56R | 0.40 |
| 1h REJ | 97 | 3 | 35% | -0.32R | 0.58 |
| 1h BRK | 62 | 3 | 35% | -0.33R | 0.59 |
| 4h REJ | 72 | 3 | 44% | -0.04R | 0.93 |
| 4h BRK | 61 | 3 | 25% | -0.54R | 0.36 |

## Open (204)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| TRX | 4h | REJ | BUY | +0.00R |
| ONDO | 4h | REJ | SELL | +0.00R |
| ONDO | 15m | REJ | SELL | +0.00R |
| SOXSB | 4h | REJ | SELL | -0.02R |
| SOXSB | 4h | BRK | SELL | -0.11R |
| SOXSB | 15m | BRK | BUY | +0.18R |
| PUMP | 4h | REJ | BUY | +0.00R |
| TAO | 1h | REJ | SELL | +0.00R |
| TAO | 15m | BRK | SELL | +0.00R |
| UNI | 15m | REJ | SELL | +0.00R |
| WLD | 1h | REJ | BUY | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| ANTB | 1h | REJ | SELL | -0.01R |
| ADA | 15m | BRK | SELL | -0.13R |
| ADA | 15m | REJ | SELL | -0.13R |
| PEPE | 4h | BRK | SELL | +0.00R |
| DIA | 4h | REJ | SELL | +0.25R |
| PEPE | 1h | REJ | SELL | +0.00R |
| HOME | 1h | REJ | SELL | -0.02R |
| DIA | 15m | REJ | BUY | -0.10R |
| TRX | 4h | REJ | BUY | +0.00R |
| DOGE | 1h | REJ | BUY | +0.07R |
| NEAR | 1h | BRK | SELL | +0.00R |
| SOXLB | 4h | REJ | BUY | -0.01R |
| NVDAB | 4h | REJ | BUY | -0.00R |
| BNB | 4h | REJ | SELL | +0.00R |
| BNB | 1h | REJ | BUY | +0.00R |
| XRP | 4h | REJ | BUY | +0.01R |
| SOL | 1h | BRK | BUY | +0.08R |
| XRP | 15m | BRK | SELL | -0.02R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ETH | 4h | BRK | SELL | +0.90R TP |
| LINK | 15m | REJ | BUY | -1.44R SL |
| ONDO | 15m | BRK | SELL | +0.97R TP |
| TAO | 15m | BRK | BUY | -1.38R SL |
| STRK | 15m | REJ | BUY | -1.15R SL |
| DOGE | 15m | BRK | BUY | -1.63R SL |
| ENA | 1h | BRK | BUY | -1.34R SL |
| HYPE | 1h | BRK | BUY | -1.64R SL |
| ZEC | 15m | REJ | BUY | -1.12R SL |
| ETH | 15m | BRK | BUY | -1.60R SL |
| SNDKB | 15m | BRK | SELL | -1.76R SL |
| SNDKB | 15m | REJ | SELL | -1.76R SL |
| PEPE | 15m | REJ | SELL | +1.04R TP |
| BNB | 15m | REJ | BUY | -1.60R SL |
| LTC | 1h | REJ | BUY | -1.39R SL |
| SUI | 15m | REJ | BUY | -1.41R SL |
| SOL | 15m | BRK | BUY | -1.53R SL |
| LTC | 15m | BRK | SELL | +0.82R TP |
| ENA | 15m | REJ | BUY | -1.21R SL |
| BTC | 15m | REJ | BUY | -1.48R SL |
| SUI | 1h | BRK | BUY | -1.33R SL |
| NVDAB | 15m | BRK | SELL | -1.74R SL |
| XRP | 1h | REJ | SELL | +0.83R TP |
| TAO | 4h | REJ | SELL | -1.07R SL |
| BNB | 4h | REJ | BUY | +0.92R TP |
| ONDO | 4h | BRK | BUY | +1.39R TP |
| LINK | 15m | REJ | SELL | -1.34R SL |
| PUMP | 4h | REJ | BUY | +1.03R TP |
| TOWNS | 15m | REJ | BUY | -1.08R SL |
| TOWNS | 15m | REJ | SELL | +1.42R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
