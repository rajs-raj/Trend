# Level Watch (paper test, no real money)

Last run OK: 30 coins, 96 level events, 52 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1329 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1329 | 7 | 34% | -0.39R | 0.52 |
| 15m REJ | 354 | 7 | 34% | -0.49R | 0.46 |
| 15m BRK | 148 | 7 | 34% | -0.55R | 0.41 |
| 1h REJ | 303 | 7 | 39% | -0.27R | 0.64 |
| 1h BRK | 181 | 7 | 35% | -0.35R | 0.55 |
| 4h REJ | 210 | 7 | 33% | -0.31R | 0.58 |
| 4h BRK | 133 | 7 | 28% | -0.44R | 0.45 |

## Open (223)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| BNB | 4h | REJ | SELL | +0.02R |
| WLD | 1h | REJ | BUY | +0.00R |
| WLD | 15m | REJ | BUY | +0.00R |
| WLD | 15m | REJ | BUY | +0.00R |
| THE | 4h | BRK | SELL | +0.00R |
| ZRO | 4h | BRK | SELL | +0.00R |
| NVDAB | 4h | BRK | SELL | +0.00R |
| LINK | 1h | BRK | SELL | +0.00R |
| SUI | 4h | REJ | SELL | +0.00R |
| SAHARA | 1h | REJ | SELL | +0.12R |
| SAHARA | 1h | BRK | BUY | -0.05R |
| HOME | 4h | REJ | BUY | +0.01R |
| HOME | 1h | BRK | SELL | -0.03R |
| HOME | 15m | REJ | SELL | -0.05R |
| HYPE | 15m | REJ | BUY | +0.00R |
| SOXLB | 1h | BRK | SELL | -0.03R |
| SOXLB | 1h | REJ | SELL | -0.03R |
| PUMP | 1h | BRK | SELL | +0.00R |
| PUMP | 15m | BRK | SELL | +0.00R |
| STRK | 4h | BRK | SELL | -0.02R |
| NEAR | 1h | BRK | SELL | +0.08R |
| NEAR | 1h | REJ | SELL | +0.08R |
| ETH | 4h | BRK | SELL | +0.00R |
| XRP | 4h | BRK | SELL | +0.00R |
| SOL | 4h | REJ | SELL | +0.00R |
| BTC | 4h | BRK | SELL | +0.00R |
| XAUT | 4h | REJ | SELL | -0.01R |
| LINK | 4h | REJ | SELL | +0.00R |
| LINK | 1h | REJ | BUY | +0.00R |
| NVDAB | 1h | REJ | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| AT | 15m | REJ | BUY | -1.18R SL |
| THE | 4h | BRK | BUY | -1.04R SL |
| THE | 4h | BRK | BUY | -1.11R SL |
| THE | 1h | BRK | SELL | +1.45R TP |
| THE | 15m | REJ | SELL | +1.45R TP |
| THE | 15m | REJ | SELL | +1.45R TP |
| PROM | 15m | REJ | BUY | -1.44R SL |
| SUI | 15m | REJ | BUY | -1.25R SL |
| SOXLB | 4h | REJ | SELL | +1.38R TP |
| SOXLB | 1h | BRK | SELL | +1.34R TP |
| SAHARA | 4h | REJ | SELL | -1.03R SL |
| SAHARA | 15m | REJ | BUY | +1.39R TP |
| SAHARA | 15m | REJ | SELL | -1.33R SL |
| TAO | 1h | REJ | BUY | -1.14R SL |
| DOGE | 15m | REJ | BUY | -1.30R SL |
| NEAR | 1h | REJ | BUY | -1.20R SL |
| ENA | 15m | REJ | BUY | -1.23R SL |
| NEAR | 15m | REJ | BUY | -1.19R SL |
| BNB | 15m | REJ | BUY | -1.46R SL |
| XRP | 15m | REJ | BUY | -1.57R SL |
| BTC | 15m | REJ | BUY | -1.41R SL |
| LINK | 15m | REJ | BUY | -1.48R SL |
| SUI | 15m | BRK | BUY | -1.53R SL |
| UNI | 4h | REJ | BUY | -1.21R SL |
| LTC | 1h | BRK | BUY | -1.41R SL |
| TAO | 15m | REJ | BUY | -1.21R SL |
| ETH | 1h | BRK | SELL | +1.20R TP |
| SOXLB | 15m | REJ | SELL | +1.20R TP |
| UNI | 1h | REJ | BUY | -1.20R SL |
| HYPE | 15m | REJ | BUY | +0.86R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
