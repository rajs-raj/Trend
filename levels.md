# Level Watch (paper test, no real money)

Last run OK: 30 coins, 93 level events, 54 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 743 closed trades on 4 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 743 | 4 | 34% | -0.38R | 0.53 |
| 15m REJ | 168 | 4 | 37% | -0.39R | 0.53 |
| 15m BRK | 96 | 4 | 29% | -0.63R | 0.35 |
| 1h REJ | 179 | 4 | 33% | -0.39R | 0.52 |
| 1h BRK | 106 | 4 | 31% | -0.43R | 0.48 |
| 4h REJ | 108 | 4 | 44% | -0.06R | 0.91 |
| 4h BRK | 86 | 4 | 29% | -0.41R | 0.48 |

## Open (190)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| XAUT | 4h | REJ | BUY | +0.00R |
| BTC | 4h | BRK | BUY | +0.01R |
| BMT | 4h | REJ | BUY | +0.00R |
| MSTRB | 1h | REJ | BUY | +0.04R |
| BMT | 15m | REJ | BUY | +0.00R |
| MSTRB | 15m | REJ | BUY | +0.09R |
| ZIL | 4h | REJ | SELL | -0.01R |
| LINK | 4h | REJ | BUY | +0.01R |
| ZIL | 15m | REJ | BUY | +0.06R |
| ARB | 15m | REJ | SELL | -0.15R |
| LTC | 4h | REJ | BUY | -0.01R |
| LTC | 1h | REJ | BUY | -0.01R |
| SUI | 4h | REJ | BUY | +0.00R |
| PEPE | 4h | REJ | BUY | -0.10R |
| PEPE | 1h | REJ | BUY | -0.43R |
| UNI | 4h | REJ | BUY | +0.00R |
| ADA | 15m | BRK | SELL | +0.00R |
| WLD | 1h | REJ | BUY | +0.05R |
| WLD | 15m | REJ | SELL | -0.05R |
| NEAR | 4h | REJ | BUY | +0.02R |
| DOGE | 4h | REJ | BUY | +0.01R |
| DOGE | 1h | REJ | SELL | -0.03R |
| STRK | 4h | REJ | SELL | -0.05R |
| BNB | 4h | BRK | BUY | +0.02R |
| ENA | 15m | REJ | SELL | -0.09R |
| ETH | 4h | REJ | BUY | +0.01R |
| ZEC | 4h | BRK | BUY | +0.02R |
| SOL | 4h | REJ | BUY | +0.01R |
| BTC | 1h | BRK | BUY | +0.01R |
| HOME | 15m | BRK | SELL | -0.07R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| MSTRB | 1h | BRK | SELL | -1.16R SL |
| MSTRB | 1h | REJ | SELL | -1.16R SL |
| TAO | 1h | BRK | SELL | -1.16R SL |
| MSTRB | 15m | REJ | SELL | -1.38R SL |
| LINK | 1h | BRK | SELL | -1.13R SL |
| LINK | 1h | BRK | SELL | -1.24R SL |
| ARB | 15m | REJ | BUY | +1.25R TP |
| SUI | 4h | BRK | SELL | -1.11R SL |
| PEPE | 1h | BRK | SELL | -1.16R SL |
| UNI | 15m | REJ | BUY | +1.20R TP |
| PUMP | 1h | REJ | SELL | -1.11R SL |
| PUMP | 15m | BRK | BUY | +1.21R TP |
| HYPE | 1h | BRK | SELL | -1.49R SL |
| HYPE | 1h | REJ | SELL | -1.49R SL |
| NEAR | 1h | BRK | SELL | -1.16R SL |
| NEAR | 1h | REJ | SELL | -1.16R SL |
| HYPE | 15m | REJ | BUY | +1.16R TP |
| NEAR | 15m | REJ | BUY | +1.27R TP |
| SOXLB | 15m | BRK | BUY | +1.12R TP |
| BNB | 1h | BRK | SELL | -1.20R SL |
| BNB | 1h | REJ | SELL | -1.20R SL |
| ZEC | 4h | BRK | BUY | +1.34R TP |
| ZEC | 4h | REJ | SELL | -1.04R SL |
| SOL | 4h | BRK | SELL | -1.15R SL |
| ETH | 1h | REJ | SELL | -1.24R SL |
| ZEC | 15m | REJ | BUY | +1.32R TP |
| BTC | 4h | REJ | BUY | +1.30R TP |
| BTC | 1h | REJ | SELL | -1.22R SL |
| DOGE | 1h | REJ | SELL | -1.17R SL |
| BNB | 15m | REJ | BUY | +0.92R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
