# Level Watch (paper test, no real money)

Last run OK: 30 coins, 110 level events, 67 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 268 closed trades on 2 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 268 | 2 | 37% | -0.30R | 0.61 |
| 15m REJ | 54 | 2 | 46% | -0.11R | 0.84 |
| 15m BRK | 31 | 2 | 29% | -0.58R | 0.39 |
| 1h REJ | 63 | 2 | 40% | -0.22R | 0.69 |
| 1h BRK | 34 | 2 | 44% | -0.13R | 0.82 |
| 4h REJ | 48 | 2 | 38% | -0.21R | 0.71 |
| 4h BRK | 38 | 2 | 16% | -0.73R | 0.21 |

## Open (109)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ENA | 4h | BRK | BUY | +0.04R |
| SOXSB | 4h | REJ | SELL | +0.01R |
| TAO | 4h | REJ | BUY | +0.00R |
| MSTRB | 4h | BRK | BUY | +0.00R |
| LTC | 4h | REJ | BUY | -0.02R |
| LTC | 4h | REJ | SELL | +0.00R |
| LTC | 15m | BRK | SELL | +0.02R |
| SUI | 4h | REJ | BUY | +0.00R |
| SUI | 4h | BRK | BUY | +0.00R |
| UNI | 4h | REJ | BUY | +0.00R |
| UNI | 4h | BRK | BUY | +0.00R |
| SUI | 15m | BRK | SELL | +0.00R |
| ONDO | 4h | REJ | SELL | -0.01R |
| ANTB | 4h | REJ | BUY | -0.01R |
| ONDO | 1h | REJ | SELL | -0.01R |
| ONDO | 1h | REJ | SELL | -0.01R |
| ONDO | 15m | REJ | SELL | -0.03R |
| SNDKB | 15m | REJ | SELL | +0.00R |
| WLD | 4h | REJ | SELL | +0.00R |
| WLD | 4h | REJ | BUY | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| TRX | 4h | BRK | BUY | +0.00R |
| HOME | 4h | REJ | SELL | -0.08R |
| HOME | 4h | REJ | SELL | -0.01R |
| HOME | 4h | BRK | BUY | +0.03R |
| HYPE | 15m | REJ | SELL | +0.00R |
| ZEC | 4h | BRK | BUY | +0.00R |
| SOL | 4h | REJ | BUY | +0.00R |
| ZEC | 15m | BRK | SELL | +0.00R |
| BTC | 4h | REJ | BUY | -0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| TAO | 1h | BRK | BUY | +1.31R TP |
| TAO | 15m | REJ | BUY | +1.31R TP |
| SOXSB | 15m | BRK | SELL | +1.29R TP |
| MIRA | 15m | REJ | SELL | +1.44R TP |
| WLD | 4h | BRK | SELL | -1.16R SL |
| DOGE | 1h | BRK | BUY | +1.37R TP |
| ONDO | 15m | REJ | BUY | -1.67R SL |
| HOME | 15m | BRK | BUY | -1.04R SL |
| NVDAB | 1h | BRK | SELL | -1.47R SL |
| NVDAB | 1h | REJ | SELL | -1.47R SL |
| BTC | 1h | BRK | BUY | +1.31R TP |
| UNI | 15m | REJ | BUY | +1.34R TP |
| WLD | 15m | BRK | BUY | +1.38R TP |
| ONDO | 15m | REJ | SELL | -1.12R SL |
| HOME | 15m | REJ | SELL | -1.08R SL |
| SOL | 1h | BRK | BUY | +1.29R TP |
| SUI | 1h | BRK | BUY | +1.35R TP |
| PEPE | 1h | BRK | BUY | -1.08R SL |
| SNDKB | 1h | REJ | SELL | -1.31R SL |
| PEPE | 15m | BRK | BUY | +1.26R TP |
| ANTB | 15m | REJ | BUY | +1.25R TP |
| ETH | 15m | REJ | BUY | +1.30R TP |
| LTC | 1h | BRK | BUY | -1.15R SL |
| SUI | 15m | REJ | BUY | +1.31R TP |
| ETH | 1h | BRK | BUY | +1.33R TP |
| BNB | 15m | REJ | BUY | +1.26R TP |
| MIRA | 4h | BRK | BUY | -1.05R SL |
| TRX | 1h | BRK | BUY | +0.88R TP |
| XRP | 1h | BRK | BUY | +1.36R TP |
| SOL | 15m | BRK | BUY | +1.27R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
