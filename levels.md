# Level Watch (paper test, no real money)

Last run OK: 30 coins, 123 level events, 93 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 691 closed trades on 4 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 691 | 4 | 34% | -0.38R | 0.53 |
| 15m REJ | 151 | 4 | 33% | -0.48R | 0.45 |
| 15m BRK | 93 | 4 | 27% | -0.68R | 0.32 |
| 1h REJ | 170 | 4 | 35% | -0.34R | 0.56 |
| 1h BRK | 90 | 4 | 37% | -0.30R | 0.61 |
| 4h REJ | 104 | 4 | 43% | -0.06R | 0.90 |
| 4h BRK | 83 | 4 | 29% | -0.42R | 0.47 |

## Open (188)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| XAUT | 4h | REJ | BUY | +0.00R |
| MSTRB | 4h | REJ | BUY | +0.01R |
| MSTRB | 4h | REJ | SELL | -0.01R |
| HOME | 4h | REJ | SELL | -0.01R |
| TAO | 4h | BRK | SELL | +0.00R |
| MSTRB | 1h | BRK | SELL | -0.03R |
| MSTRB | 1h | REJ | SELL | -0.03R |
| ZIL | 4h | BRK | SELL | +0.00R |
| ZIL | 4h | BRK | SELL | +0.00R |
| TAO | 1h | BRK | SELL | +0.00R |
| MSTRB | 15m | REJ | SELL | -0.08R |
| ZIL | 1h | REJ | SELL | +0.00R |
| ZIL | 15m | REJ | SELL | +0.00R |
| SNDKB | 4h | BRK | SELL | +0.00R |
| LINK | 1h | BRK | SELL | +0.00R |
| LINK | 1h | BRK | SELL | +0.00R |
| ARB | 15m | REJ | BUY | +0.00R |
| SUI | 4h | BRK | SELL | +0.01R |
| TRX | 4h | REJ | BUY | +0.04R |
| PEPE | 1h | BRK | SELL | +0.00R |
| UNI | 4h | REJ | SELL | -0.01R |
| ANTB | 4h | BRK | BUY | +0.00R |
| ANTB | 4h | BRK | SELL | +0.00R |
| UNI | 1h | BRK | SELL | -0.02R |
| ANTB | 1h | REJ | BUY | +0.00R |
| WLD | 1h | BRK | SELL | +0.00R |
| UNI | 15m | REJ | BUY | +0.05R |
| PUMP | 1h | REJ | SELL | +0.03R |
| PUMP | 15m | BRK | BUY | -0.06R |
| NVDAB | 4h | BRK | BUY | +0.05R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| LINK | 1h | BRK | BUY | -1.23R SL |
| ARB | 4h | BRK | BUY | -1.12R SL |
| ARB | 1h | REJ | SELL | +1.23R TP |
| ARB | 1h | REJ | BUY | -1.19R SL |
| PEPE | 1h | REJ | BUY | -1.23R SL |
| HOME | 4h | REJ | SELL | -1.06R SL |
| HOME | 4h | REJ | SELL | -1.06R SL |
| HOME | 1h | REJ | SELL | -1.08R SL |
| UNI | 1h | REJ | SELL | -1.25R SL |
| WLD | 1h | REJ | SELL | -1.11R SL |
| ANTB | 15m | BRK | BUY | -1.16R SL |
| ANTB | 15m | REJ | SELL | -1.39R SL |
| NEAR | 4h | BRK | BUY | -1.14R SL |
| DOGE | 1h | REJ | BUY | -1.17R SL |
| NEAR | 1h | REJ | SELL | -1.63R SL |
| NVDAB | 15m | BRK | BUY | -1.50R SL |
| NEAR | 15m | BRK | BUY | -1.27R SL |
| SOXLB | 1h | REJ | BUY | -1.08R SL |
| BNB | 1h | REJ | BUY | -1.22R SL |
| ENA | 1h | REJ | SELL | +1.39R TP |
| HYPE | 1h | REJ | BUY | -1.20R SL |
| BNB | 15m | BRK | BUY | -1.40R SL |
| ENA | 15m | REJ | BUY | -1.18R SL |
| HYPE | 15m | BRK | BUY | -1.40R SL |
| ETH | 1h | REJ | BUY | -1.20R SL |
| ZEC | 1h | REJ | BUY | -1.08R SL |
| ZEC | 15m | REJ | BUY | -1.10R SL |
| BTC | 15m | BRK | BUY | -1.17R SL |
| TAO | 15m | BRK | BUY | -1.35R SL |
| PEPE | 4h | REJ | SELL | -1.17R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
