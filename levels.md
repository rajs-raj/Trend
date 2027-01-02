# Level Watch (paper test, no real money)

Last run OK: 30 coins, 71 level events, 58 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1413 closed trades on 8 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1413 | 8 | 38% | -0.28R | 0.63 |
| 15m REJ | 271 | 8 | 38% | -0.37R | 0.55 |
| 15m BRK | 140 | 8 | 43% | -0.31R | 0.61 |
| 1h REJ | 341 | 8 | 38% | -0.28R | 0.64 |
| 1h BRK | 180 | 8 | 49% | -0.03R | 0.95 |
| 4h REJ | 302 | 7 | 30% | -0.39R | 0.51 |
| 4h BRK | 179 | 8 | 38% | -0.19R | 0.73 |

## Open (145)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| NEAR | 4h | BRK | SELL | +0.00R |
| ARB | 4h | BRK | SELL | +0.00R |
| HOME | 15m | REJ | SELL | +0.00R |
| BICO | 1h | REJ | SELL | +0.00R |
| BICO | 1h | BRK | SELL | +0.00R |
| TAO | 4h | REJ | BUY | -0.02R |
| QNT | 1h | REJ | SELL | +0.00R |
| NVDAB | 4h | BRK | SELL | +0.00R |
| LINK | 4h | REJ | SELL | +0.01R |
| BANANA | 4h | BRK | SELL | +0.01R |
| BANANA | 4h | REJ | BUY | -0.00R |
| BANANA | 1h | BRK | SELL | +0.01R |
| LINK | 15m | REJ | SELL | +0.03R |
| BANANA | 15m | BRK | SELL | +0.01R |
| PUMP | 1h | REJ | SELL | +0.01R |
| PUMP | 15m | REJ | SELL | +0.01R |
| UNI | 15m | REJ | SELL | -0.09R |
| DOGE | 4h | REJ | BUY | -0.01R |
| PEPE | 4h | BRK | SELL | -0.11R |
| DOGE | 1h | REJ | BUY | -0.02R |
| STRK | 1h | BRK | SELL | -0.01R |
| STRK | 15m | REJ | BUY | +0.11R |
| ENA | 4h | BRK | SELL | +0.00R |
| BNB | 4h | BRK | SELL | +0.00R |
| HYPE | 1h | REJ | SELL | +0.01R |
| HYPE | 15m | REJ | BUY | -0.02R |
| NEAR | 15m | BRK | SELL | +0.00R |
| NEAR | 15m | REJ | SELL | +0.00R |
| XRP | 4h | BRK | SELL | -0.01R |
| ETH | 4h | BRK | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| NVDAB | 4h | BRK | SELL | +1.25R TP |
| LTC | 1h | BRK | SELL | +1.17R TP |
| NVDAB | 1h | BRK | BUY | -1.44R SL |
| BICO | 4h | BRK | SELL | -1.02R SL |
| UNI | 1h | BRK | SELL | +1.32R TP |
| BANANA | 1h | REJ | SELL | -1.02R SL |
| PEPE | 1h | REJ | SELL | +1.32R TP |
| STRK | 1h | BRK | SELL | -1.09R SL |
| XRP | 1h | BRK | SELL | +0.99R TP |
| STRK | 15m | REJ | SELL | -1.13R SL |
| NEAR | 1h | REJ | BUY | -1.19R SL |
| BTC | 1h | BRK | BUY | -1.32R SL |
| INJ | 1h | BRK | SELL | +1.34R TP |
| QNT | 15m | BRK | SELL | +1.36R TP |
| LINK | 1h | BRK | SELL | +0.98R TP |
| BANANA | 15m | REJ | SELL | +1.41R TP |
| AAVE | 1h | BRK | SELL | +1.16R TP |
| HOME | 15m | BRK | SELL | -1.10R SL |
| SUI | 1h | BRK | SELL | +1.22R TP |
| UNI | 15m | REJ | SELL | +1.23R TP |
| ENA | 15m | REJ | BUY | -1.32R SL |
| AAVE | 1h | REJ | BUY | -1.21R SL |
| UNI | 1h | REJ | BUY | -1.30R SL |
| ETH | 1h | BRK | SELL | +1.15R TP |
| ADA | 1h | REJ | SELL | +1.35R TP |
| TRX | 1h | REJ | SELL | +1.02R TP |
| ENA | 1h | BRK | SELL | +1.39R TP |
| ENA | 1h | REJ | SELL | +1.39R TP |
| C98 | 1h | BRK | SELL | +1.45R TP |
| ARB | 15m | BRK | SELL | +1.27R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
