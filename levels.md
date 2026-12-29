# Level Watch (paper test, no real money)

Last run OK: 30 coins, 130 level events, 92 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1364 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1364 | 7 | 35% | -0.39R | 0.53 |
| 15m REJ | 336 | 7 | 32% | -0.55R | 0.41 |
| 15m BRK | 136 | 7 | 35% | -0.54R | 0.41 |
| 1h REJ | 309 | 7 | 39% | -0.30R | 0.61 |
| 1h BRK | 184 | 7 | 37% | -0.32R | 0.59 |
| 4h REJ | 261 | 7 | 31% | -0.36R | 0.54 |
| 4h BRK | 138 | 7 | 38% | -0.20R | 0.72 |

## Open (228)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| PUMP | 4h | BRK | SELL | +0.04R |
| WLD | 4h | REJ | SELL | +0.00R |
| WLD | 4h | REJ | SELL | +0.00R |
| WLD | 1h | BRK | SELL | +0.00R |
| WLD | 15m | BRK | SELL | +0.00R |
| LINK | 4h | REJ | SELL | +0.00R |
| XAUT | 4h | BRK | SELL | -0.01R |
| XAUT | 1h | REJ | SELL | -0.01R |
| EDEN | 4h | BRK | BUY | +0.00R |
| LINK | 15m | BRK | BUY | +0.00R |
| TAO | 1h | REJ | SELL | +0.03R |
| BANANA | 1h | BRK | SELL | +0.00R |
| ADA | 4h | REJ | SELL | +0.00R |
| BANANA | 15m | REJ | SELL | +0.00R |
| SUI | 4h | REJ | SELL | +0.01R |
| LTC | 4h | REJ | BUY | -0.02R |
| SUI | 1h | REJ | BUY | -0.01R |
| NVDAB | 4h | BRK | SELL | +0.00R |
| NVDAB | 4h | REJ | SELL | +0.00R |
| LTC | 15m | BRK | BUY | -0.05R |
| NVDAB | 1h | REJ | SELL | +0.00R |
| HYPE | 4h | BRK | SELL | +0.00R |
| STRK | 4h | REJ | BUY | -0.02R |
| STRK | 1h | BRK | BUY | -0.10R |
| ENA | 15m | REJ | SELL | +0.00R |
| DOGE | 4h | BRK | SELL | +0.03R |
| DOGE | 4h | REJ | SELL | +0.03R |
| UNI | 1h | REJ | SELL | +0.03R |
| BANK | 1h | REJ | BUY | +0.00R |
| BANK | 1h | REJ | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| SOXLB | 4h | REJ | BUY | -1.11R SL |
| ALGO | 1h | BRK | SELL | -1.16R SL |
| SOXSB | 4h | REJ | SELL | -1.09R SL |
| LINK | 4h | REJ | BUY | -1.22R SL |
| SOXSB | 1h | REJ | BUY | +1.32R TP |
| SOXSB | 15m | REJ | BUY | +1.10R TP |
| SOXSB | 15m | REJ | BUY | +1.10R TP |
| PEPE | 15m | REJ | SELL | -1.34R SL |
| PEPE | 15m | REJ | SELL | -1.34R SL |
| SUI | 4h | REJ | BUY | -1.18R SL |
| TAO | 15m | REJ | BUY | -1.39R SL |
| ANTB | 15m | REJ | SELL | -1.49R SL |
| ANTB | 15m | REJ | SELL | -1.49R SL |
| STRK | 4h | REJ | BUY | +1.37R TP |
| LTC | 4h | BRK | SELL | -1.22R SL |
| STRK | 1h | REJ | SELL | -1.10R SL |
| STRK | 15m | REJ | SELL | -1.12R SL |
| LTC | 15m | REJ | SELL | -1.61R SL |
| PUMP | 1h | REJ | BUY | -1.39R SL |
| DOGE | 15m | BRK | SELL | +1.13R TP |
| DOGE | 15m | BRK | SELL | -1.69R SL |
| PUMP | 15m | REJ | SELL | -1.30R SL |
| PUMP | 15m | REJ | SELL | -1.30R SL |
| UNI | 15m | REJ | BUY | -1.25R SL |
| NEAR | 4h | BRK | BUY | +1.26R TP |
| SOXLB | 4h | REJ | SELL | +1.37R TP |
| BNB | 1h | BRK | SELL | -1.62R SL |
| XRP | 15m | BRK | SELL | +1.09R TP |
| HOME | 4h | REJ | SELL | -1.02R SL |
| ZEC | 4h | BRK | SELL | -1.11R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
