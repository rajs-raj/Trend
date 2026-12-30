# Level Watch (paper test, no real money)

Last run OK: 30 coins, 105 level events, 81 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1393 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1393 | 7 | 35% | -0.38R | 0.54 |
| 15m REJ | 320 | 7 | 34% | -0.50R | 0.45 |
| 15m BRK | 140 | 7 | 38% | -0.45R | 0.49 |
| 1h REJ | 326 | 7 | 40% | -0.24R | 0.67 |
| 1h BRK | 181 | 7 | 39% | -0.27R | 0.64 |
| 4h REJ | 274 | 7 | 26% | -0.50R | 0.41 |
| 4h BRK | 152 | 7 | 36% | -0.24R | 0.67 |

## Open (188)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ANTB | 4h | BRK | SELL | +0.00R |
| STRK | 4h | BRK | BUY | +0.09R |
| NEAR | 4h | BRK | BUY | -0.01R |
| LINK | 4h | REJ | SELL | +0.01R |
| XAUT | 1h | BRK | SELL | +0.00R |
| DASH | 15m | REJ | SELL | +0.00R |
| SUI | 4h | BRK | SELL | +0.02R |
| PEPE | 15m | REJ | SELL | -0.27R |
| ALGO | 4h | REJ | SELL | -0.02R |
| ALGO | 4h | REJ | BUY | +0.02R |
| PUMP | 4h | REJ | SELL | +0.01R |
| PUMP | 1h | REJ | SELL | +0.05R |
| ALGO | 15m | BRK | SELL | -0.10R |
| SOXLB | 4h | BRK | SELL | +0.00R |
| UNI | 1h | REJ | SELL | +0.00R |
| NVDAB | 1h | REJ | SELL | -0.01R |
| HOME | 4h | BRK | SELL | +0.01R |
| ENA | 4h | REJ | BUY | +0.00R |
| BANANA | 4h | BRK | SELL | +0.04R |
| BANANA | 4h | REJ | BUY | -0.00R |
| HOME | 1h | REJ | BUY | -0.01R |
| ENA | 1h | REJ | SELL | +0.00R |
| BANANA | 1h | REJ | BUY | -0.01R |
| BANANA | 1h | REJ | BUY | -0.01R |
| HOME | 15m | BRK | SELL | +0.01R |
| BANANA | 15m | BRK | BUY | -0.02R |
| BANANA | 15m | REJ | BUY | -0.02R |
| XRP | 1h | REJ | SELL | +0.03R |
| STRK | 15m | REJ | SELL | -0.03R |
| TAO | 15m | BRK | SELL | +0.03R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| DOGE | 4h | REJ | SELL | -1.25R SL |
| XAUT | 4h | REJ | BUY | -1.51R SL |
| RED | 15m | BRK | BUY | -1.05R SL |
| UNI | 1h | BRK | BUY | +1.22R TP |
| UNI | 1h | REJ | BUY | +1.22R TP |
| BANANA | 15m | BRK | SELL | -1.03R SL |
| HOME | 15m | BRK | SELL | +1.42R TP |
| ZEC | 15m | REJ | BUY | +1.30R TP |
| LTC | 1h | BRK | BUY | +1.07R TP |
| UNI | 4h | BRK | BUY | +1.41R TP |
| PUMP | 1h | REJ | SELL | -1.17R SL |
| PUMP | 15m | REJ | BUY | +1.34R TP |
| XRP | 1h | REJ | BUY | +0.80R TP |
| HYPE | 1h | BRK | BUY | +0.93R TP |
| BTC | 1h | BRK | SELL | -1.41R SL |
| SUI | 1h | REJ | SELL | -1.17R SL |
| SUI | 15m | REJ | SELL | -1.48R SL |
| PEPE | 1h | REJ | SELL | -1.21R SL |
| NEAR | 1h | BRK | BUY | +1.26R TP |
| HYPE | 4h | BRK | SELL | -1.17R SL |
| ETH | 1h | REJ | SELL | -1.23R SL |
| ADA | 1h | REJ | BUY | +1.19R TP |
| SUI | 1h | REJ | BUY | +1.15R TP |
| SNDKB | 1h | REJ | BUY | -1.35R SL |
| WLD | 15m | BRK | BUY | -1.42R SL |
| HYPE | 1h | REJ | SELL | -1.17R SL |
| SOL | 1h | BRK | SELL | -1.29R SL |
| ALGO | 1h | BRK | SELL | -1.28R SL |
| EDEN | 1h | BRK | BUY | -1.04R SL |
| EDEN | 1h | REJ | BUY | -1.04R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
