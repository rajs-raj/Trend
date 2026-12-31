# Level Watch (paper test, no real money)

Last run OK: 30 coins, 111 level events, 80 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1430 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1430 | 7 | 36% | -0.34R | 0.57 |
| 15m REJ | 323 | 7 | 34% | -0.49R | 0.46 |
| 15m BRK | 139 | 7 | 39% | -0.42R | 0.51 |
| 1h REJ | 320 | 7 | 42% | -0.21R | 0.71 |
| 1h BRK | 184 | 7 | 42% | -0.20R | 0.72 |
| 4h REJ | 302 | 7 | 28% | -0.44R | 0.46 |
| 4h BRK | 162 | 7 | 38% | -0.19R | 0.73 |

## Open (150)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ENJ | 4h | REJ | BUY | +0.01R |
| UNI | 4h | BRK | BUY | +0.00R |
| XAUT | 4h | BRK | BUY | +0.00R |
| ALGO | 4h | REJ | SELL | +0.00R |
| XAUT | 1h | BRK | BUY | +0.00R |
| ALGO | 1h | REJ | SELL | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| ALGO | 15m | BRK | BUY | +0.00R |
| DASH | 4h | BRK | BUY | -0.02R |
| ENJ | 1h | REJ | SELL | -0.02R |
| ENJ | 1h | BRK | BUY | +0.01R |
| TRX | 1h | REJ | SELL | +0.07R |
| ENJ | 15m | BRK | SELL | -0.01R |
| PUMP | 4h | BRK | BUY | +0.00R |
| PUMP | 1h | REJ | BUY | +0.00R |
| PUMP | 1h | REJ | BUY | +0.00R |
| PEPE | 1h | REJ | SELL | +0.00R |
| PEPE | 1h | REJ | BUY | +0.00R |
| UNI | 4h | BRK | BUY | +0.00R |
| HOME | 1h | REJ | SELL | +0.00R |
| HOME | 1h | REJ | SELL | +0.00R |
| UNI | 1h | REJ | BUY | +0.00R |
| NVDAB | 1h | REJ | BUY | -0.09R |
| ENA | 4h | BRK | BUY | +0.00R |
| TAO | 4h | REJ | SELL | +0.00R |
| BANANA | 4h | BRK | SELL | -0.02R |
| ENA | 1h | REJ | SELL | +0.00R |
| ENA | 1h | BRK | BUY | +0.00R |
| BANANA | 1h | REJ | BUY | +0.04R |
| RED | 15m | REJ | BUY | -0.10R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| STRK | 4h | BRK | SELL | -1.31R SL |
| LINK | 1h | BRK | BUY | +1.37R TP |
| XAUT | 4h | BRK | SELL | -1.42R SL |
| DASH | 1h | BRK | BUY | +1.42R TP |
| ADA | 15m | REJ | BUY | +1.29R TP |
| RED | 4h | REJ | SELL | -1.03R SL |
| RED | 15m | REJ | BUY | -1.07R SL |
| RED | 15m | REJ | SELL | +1.41R TP |
| XRP | 1h | BRK | BUY | +1.29R TP |
| STRK | 15m | BRK | SELL | -1.14R SL |
| STRK | 15m | REJ | BUY | +1.28R TP |
| SOL | 4h | REJ | SELL | -1.28R SL |
| ETH | 1h | BRK | BUY | +1.32R TP |
| PUMP | 1h | REJ | SELL | -1.15R SL |
| TAO | 4h | BRK | SELL | -1.18R SL |
| BNB | 1h | BRK | BUY | +1.25R TP |
| LINK | 15m | BRK | BUY | +1.25R TP |
| SUI | 1h | BRK | BUY | +1.39R TP |
| PEPE | 15m | REJ | BUY | +1.31R TP |
| XRP | 15m | REJ | SELL | -1.62R SL |
| ENA | 15m | REJ | BUY | +1.35R TP |
| SOL | 1h | BRK | BUY | +1.34R TP |
| ANTB | 4h | BRK | SELL | -1.23R SL |
| STRK | 4h | BRK | BUY | -1.49R SL |
| NEAR | 4h | BRK | BUY | +1.41R TP |
| LINK | 4h | REJ | SELL | -1.08R SL |
| XAUT | 1h | BRK | SELL | -1.47R SL |
| DASH | 15m | REJ | SELL | +1.30R TP |
| SUI | 4h | BRK | SELL | -1.09R SL |
| PEPE | 15m | REJ | SELL | -1.31R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
