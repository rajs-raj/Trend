# Level Watch (paper test, no real money)

Last run OK: 30 coins, 87 level events, 59 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1391 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1391 | 7 | 35% | -0.37R | 0.55 |
| 15m REJ | 352 | 7 | 33% | -0.52R | 0.43 |
| 15m BRK | 146 | 7 | 36% | -0.50R | 0.44 |
| 1h REJ | 306 | 7 | 39% | -0.27R | 0.63 |
| 1h BRK | 192 | 7 | 39% | -0.25R | 0.66 |
| 4h REJ | 247 | 7 | 32% | -0.32R | 0.57 |
| 4h BRK | 148 | 7 | 34% | -0.28R | 0.63 |

## Open (168)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SNDKB | 4h | BRK | BUY | +0.00R |
| ENA | 4h | REJ | BUY | -0.02R |
| PUMP | 4h | REJ | BUY | +0.00R |
| LINK | 1h | REJ | SELL | +0.00R |
| BANK | 4h | BRK | BUY | +0.00R |
| BANK | 4h | REJ | BUY | +0.00R |
| PAXG | 1h | REJ | SELL | +0.00R |
| BANK | 15m | BRK | SELL | +0.00R |
| ZRO | 1h | REJ | SELL | +0.00R |
| ZRO | 15m | REJ | SELL | +0.00R |
| ANTB | 4h | REJ | SELL | +0.00R |
| ANTB | 1h | BRK | SELL | +0.00R |
| TAO | 1h | BRK | SELL | +0.00R |
| PEPE | 1h | REJ | SELL | +0.00R |
| ADA | 15m | BRK | BUY | +0.00R |
| SUI | 1h | BRK | SELL | +0.00R |
| UNI | 4h | REJ | SELL | +0.00R |
| STRK | 1h | REJ | SELL | +0.03R |
| STRK | 15m | BRK | SELL | +0.12R |
| HYPE | 1h | REJ | SELL | +0.00R |
| NVDAB | 4h | BRK | BUY | -0.00R |
| PUMP | 4h | REJ | BUY | +0.00R |
| ENA | 1h | REJ | SELL | +0.07R |
| ENA | 1h | REJ | SELL | +0.07R |
| NEAR | 4h | REJ | SELL | +0.00R |
| HOME | 4h | BRK | BUY | +0.00R |
| HOME | 4h | REJ | BUY | +0.00R |
| SOXLB | 1h | REJ | BUY | +0.01R |
| SOXLB | 15m | BRK | BUY | +0.01R |
| ETH | 4h | REJ | SELL | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| WLD | 1h | REJ | BUY | -1.24R SL |
| WLD | 15m | REJ | BUY | -1.33R SL |
| WLD | 15m | REJ | BUY | -1.33R SL |
| THE | 4h | BRK | SELL | -1.05R SL |
| LINK | 1h | BRK | SELL | +1.14R TP |
| SAHARA | 1h | REJ | SELL | +1.33R TP |
| SAHARA | 1h | BRK | BUY | -1.07R SL |
| HOME | 4h | REJ | BUY | +1.47R TP |
| HOME | 1h | BRK | SELL | -1.09R SL |
| HOME | 15m | REJ | SELL | -1.13R SL |
| HYPE | 15m | REJ | BUY | -1.55R SL |
| SOXLB | 1h | BRK | SELL | +1.36R TP |
| SOXLB | 1h | REJ | SELL | +1.36R TP |
| PUMP | 1h | BRK | SELL | +1.40R TP |
| PUMP | 15m | BRK | SELL | +1.13R TP |
| XRP | 4h | BRK | SELL | +1.34R TP |
| LINK | 1h | REJ | BUY | -1.46R SL |
| NVDAB | 1h | REJ | SELL | +1.22R TP |
| NVDAB | 1h | BRK | SELL | +0.93R TP |
| PEPE | 15m | BRK | SELL | +1.13R TP |
| LTC | 1h | REJ | BUY | -1.63R SL |
| SAHARA | 15m | BRK | BUY | -1.09R SL |
| ZEC | 1h | BRK | SELL | -1.18R SL |
| ZEC | 1h | REJ | SELL | -1.18R SL |
| XRP | 15m | REJ | BUY | -1.67R SL |
| LTC | 1h | REJ | SELL | +1.23R TP |
| BNB | 1h | REJ | BUY | -1.36R SL |
| NEAR | 15m | BRK | SELL | +1.31R TP |
| SOL | 1h | REJ | BUY | -1.27R SL |
| UNI | 15m | REJ | SELL | +1.26R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
