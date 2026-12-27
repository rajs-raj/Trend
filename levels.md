# Level Watch (paper test, no real money)

Last run OK: 30 coins, 74 level events, 56 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1272 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1272 | 7 | 35% | -0.39R | 0.52 |
| 15m REJ | 332 | 6 | 34% | -0.50R | 0.45 |
| 15m BRK | 154 | 6 | 32% | -0.57R | 0.39 |
| 1h REJ | 307 | 7 | 40% | -0.25R | 0.66 |
| 1h BRK | 176 | 7 | 31% | -0.44R | 0.47 |
| 4h REJ | 185 | 7 | 39% | -0.16R | 0.76 |
| 4h BRK | 118 | 6 | 25% | -0.50R | 0.40 |

## Open (284)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| DYM | 4h | REJ | SELL | +0.01R |
| SOXLB | 4h | REJ | BUY | +0.00R |
| PROM | 1h | REJ | BUY | +0.00R |
| DYM | 15m | REJ | BUY | -0.07R |
| AT | 15m | REJ | BUY | +0.00R |
| TRX | 4h | REJ | SELL | +0.08R |
| SUI | 4h | REJ | BUY | -0.01R |
| HYPE | 4h | REJ | BUY | +0.00R |
| HOME | 4h | REJ | BUY | +0.01R |
| LTC | 4h | REJ | BUY | -0.03R |
| SAHARA | 4h | REJ | SELL | +0.00R |
| HOME | 1h | BRK | BUY | +0.05R |
| HOME | 1h | REJ | SELL | -0.06R |
| PUMP | 4h | BRK | BUY | +0.00R |
| DOGE | 4h | REJ | BUY | +0.01R |
| DOGE | 4h | REJ | BUY | +0.01R |
| ENA | 4h | REJ | BUY | +0.00R |
| ENA | 1h | BRK | SELL | +0.00R |
| ENA | 1h | REJ | BUY | +0.00R |
| UNI | 1h | REJ | BUY | +0.00R |
| PUMP | 15m | BRK | SELL | +0.00R |
| STRK | 4h | BRK | SELL | -0.01R |
| NEAR | 4h | BRK | BUY | +0.00R |
| BNB | 4h | REJ | BUY | -0.01R |
| BNB | 4h | REJ | BUY | -0.02R |
| TAO | 1h | BRK | BUY | +0.00R |
| SOL | 4h | REJ | BUY | +0.00R |
| ETH | 4h | REJ | BUY | +0.00R |
| ZEC | 4h | REJ | BUY | +0.00R |
| BTC | 4h | REJ | BUY | -0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| PIXEL | 15m | REJ | BUY | -1.18R SL |
| LINK | 1h | REJ | SELL | -1.52R SL |
| PUMP | 15m | REJ | BUY | +1.37R TP |
| PROM | 1h | BRK | SELL | -1.18R SL |
| ENA | 1h | BRK | SELL | -1.32R SL |
| NEAR | 1h | BRK | SELL | -1.28R SL |
| NEAR | 1h | REJ | BUY | +1.31R TP |
| BTC | 15m | REJ | BUY | +0.89R TP |
| DOGE | 1h | REJ | SELL | -1.36R SL |
| ENA | 15m | REJ | BUY | +0.82R TP |
| SOL | 15m | BRK | BUY | +0.84R TP |
| WLD | 1h | REJ | SELL | -1.24R SL |
| HYPE | 15m | REJ | BUY | +0.94R TP |
| HYPE | 15m | REJ | BUY | +0.94R TP |
| PEPE | 4h | REJ | BUY | +1.27R TP |
| STRK | 15m | REJ | BUY | +1.24R TP |
| WLD | 15m | BRK | BUY | +0.93R TP |
| NEAR | 15m | REJ | BUY | +1.00R TP |
| NEAR | 15m | REJ | BUY | +1.00R TP |
| SUI | 1h | REJ | SELL | -1.26R SL |
| LTC | 15m | REJ | BUY | -1.71R SL |
| ZEC | 15m | REJ | BUY | +1.13R TP |
| DYM | 4h | REJ | BUY | +1.42R TP |
| DOGE | 4h | REJ | SELL | +1.23R TP |
| CATI | 15m | REJ | SELL | +1.42R TP |
| INJ | 4h | BRK | BUY | -1.13R SL |
| INJ | 1h | REJ | BUY | -1.19R SL |
| MOVE | 15m | REJ | BUY | +1.11R TP |
| DYM | 4h | REJ | SELL | -1.05R SL |
| HOME | 1h | REJ | BUY | +1.44R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
