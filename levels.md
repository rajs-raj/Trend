# Level Watch (paper test, no real money)

Last run OK: 30 coins, 103 level events, 77 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 437 closed trades on 3 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 437 | 3 | 34% | -0.36R | 0.55 |
| 15m REJ | 100 | 3 | 33% | -0.47R | 0.47 |
| 15m BRK | 56 | 3 | 32% | -0.50R | 0.45 |
| 1h REJ | 92 | 3 | 35% | -0.32R | 0.58 |
| 1h BRK | 59 | 3 | 37% | -0.27R | 0.64 |
| 4h REJ | 70 | 3 | 44% | -0.05R | 0.93 |
| 4h BRK | 60 | 3 | 23% | -0.56R | 0.34 |

## Open (168)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| MSTRB | 4h | BRK | BUY | -0.01R |
| BNB | 4h | REJ | BUY | +0.00R |
| ETH | 4h | BRK | SELL | +0.09R |
| BTC | 4h | REJ | BUY | -0.02R |
| LINK | 4h | REJ | BUY | -0.00R |
| LINK | 15m | REJ | BUY | -0.02R |
| ONDO | 4h | REJ | BUY | +0.02R |
| MSTRB | 4h | REJ | SELL | +0.01R |
| ONDO | 15m | BRK | SELL | -0.33R |
| LTC | 4h | BRK | BUY | +0.00R |
| TAO | 4h | REJ | BUY | -0.01R |
| PUMP | 4h | REJ | BUY | +0.02R |
| ANTB | 4h | BRK | BUY | +0.00R |
| ANTB | 4h | REJ | BUY | +0.00R |
| TAO | 15m | BRK | BUY | -0.08R |
| WLD | 4h | REJ | BUY | +0.00R |
| UNI | 4h | REJ | BUY | +0.00R |
| UNI | 4h | BRK | BUY | +0.00R |
| SUI | 4h | REJ | BUY | +0.00R |
| WLD | 1h | BRK | SELL | +0.00R |
| SUI | 1h | REJ | SELL | -0.02R |
| DIA | 4h | BRK | SELL | -0.03R |
| HOME | 4h | REJ | BUY | +0.01R |
| HOME | 4h | BRK | SELL | -0.03R |
| HOME | 1h | BRK | SELL | -0.04R |
| TRX | 1h | REJ | SELL | +0.00R |
| STRK | 4h | BRK | BUY | -0.01R |
| STRK | 4h | REJ | BUY | -0.01R |
| NVDAB | 4h | REJ | BUY | -0.00R |
| NVDAB | 1h | REJ | BUY | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| TAO | 4h | REJ | SELL | -1.07R SL |
| BNB | 4h | REJ | BUY | +0.92R TP |
| ONDO | 4h | BRK | BUY | +1.39R TP |
| LINK | 15m | REJ | SELL | -1.34R SL |
| PUMP | 4h | REJ | BUY | +1.03R TP |
| PUMP | 15m | REJ | SELL | -1.16R SL |
| LTC | 1h | BRK | SELL | -1.17R SL |
| TAO | 4h | BRK | BUY | +1.17R TP |
| TAO | 1h | REJ | SELL | -1.10R SL |
| WLD | 4h | REJ | BUY | +1.40R TP |
| TAO | 15m | BRK | SELL | -1.34R SL |
| TAO | 15m | REJ | SELL | -1.34R SL |
| WLD | 1h | BRK | SELL | -1.13R SL |
| UNI | 4h | REJ | SELL | -1.08R SL |
| UNI | 15m | REJ | SELL | -1.31R SL |
| SUI | 4h | BRK | BUY | +1.20R TP |
| HOME | 4h | REJ | SELL | -1.82R SL |
| SUI | 15m | REJ | SELL | -1.26R SL |
| HOME | 1h | BRK | BUY | +1.47R TP |
| HOME | 1h | REJ | SELL | -1.03R SL |
| NVDAB | 4h | BRK | BUY | +1.24R TP |
| ENA | 4h | REJ | BUY | +1.43R TP |
| ENA | 1h | REJ | SELL | -1.15R SL |
| ENA | 1h | REJ | BUY | +1.37R TP |
| ENA | 15m | REJ | SELL | -1.24R SL |
| STRK | 4h | REJ | BUY | +1.41R TP |
| STRK | 15m | REJ | SELL | -1.37R SL |
| SOXLB | 4h | REJ | SELL | -1.06R SL |
| NEAR | 1h | BRK | SELL | -1.08R SL |
| NEAR | 1h | REJ | SELL | -1.08R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
