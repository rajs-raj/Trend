# Level Watch (paper test, no real money)

Last run OK: 30 coins, 87 level events, 47 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 774 closed trades on 5 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 774 | 5 | 34% | -0.39R | 0.52 |
| 15m REJ | 178 | 5 | 37% | -0.39R | 0.53 |
| 15m BRK | 99 | 5 | 29% | -0.62R | 0.36 |
| 1h REJ | 182 | 5 | 33% | -0.39R | 0.52 |
| 1h BRK | 113 | 5 | 30% | -0.46R | 0.46 |
| 4h REJ | 111 | 5 | 43% | -0.06R | 0.91 |
| 4h BRK | 91 | 4 | 27% | -0.45R | 0.44 |

## Open (206)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SNDKB | 4h | REJ | SELL | +0.00R |
| NEAR | 4h | REJ | BUY | -0.01R |
| INJ | 1h | BRK | BUY | +0.00R |
| HOME | 1h | BRK | SELL | +0.03R |
| MSTRB | 4h | REJ | SELL | +0.00R |
| INJ | 15m | REJ | BUY | +0.00R |
| ZIL | 1h | BRK | SELL | -0.03R |
| HOME | 15m | REJ | SELL | +0.09R |
| MSTRB | 1h | REJ | BUY | +0.00R |
| MSTRB | 15m | BRK | SELL | +0.00R |
| BMT | 1h | BRK | SELL | +0.00R |
| BMT | 1h | REJ | SELL | +0.00R |
| SNDKB | 15m | REJ | SELL | +0.00R |
| PEPE | 1h | BRK | BUY | +0.00R |
| UNI | 4h | BRK | BUY | +0.00R |
| UNI | 1h | REJ | SELL | +0.00R |
| ADA | 1h | BRK | SELL | +0.00R |
| UNI | 15m | REJ | SELL | +0.00R |
| WLD | 1h | BRK | BUY | +0.03R |
| PUMP | 4h | REJ | SELL | +0.00R |
| SOXLB | 1h | REJ | SELL | +0.00R |
| NEAR | 1h | BRK | BUY | -0.08R |
| NEAR | 1h | BRK | SELL | +0.06R |
| HYPE | 1h | REJ | SELL | +0.04R |
| PUMP | 15m | REJ | SELL | +0.00R |
| PUMP | 15m | REJ | SELL | +0.00R |
| HYPE | 15m | BRK | SELL | +0.12R |
| DOGE | 1h | BRK | BUY | +0.03R |
| ENA | 15m | REJ | SELL | +0.00R |
| ETH | 1h | BRK | BUY | -0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| BMT | 4h | REJ | BUY | +1.45R TP |
| BMT | 15m | REJ | BUY | +1.35R TP |
| MSTRB | 15m | REJ | BUY | +1.06R TP |
| ZIL | 15m | REJ | BUY | +1.32R TP |
| ARB | 15m | REJ | SELL | -1.47R SL |
| PEPE | 1h | REJ | BUY | -1.51R SL |
| ADA | 15m | BRK | SELL | -1.68R SL |
| WLD | 1h | REJ | BUY | +1.29R TP |
| WLD | 15m | REJ | SELL | -1.21R SL |
| DOGE | 1h | REJ | SELL | -1.45R SL |
| ENA | 15m | REJ | SELL | -1.34R SL |
| HOME | 15m | BRK | SELL | +1.34R TP |
| ARB | 15m | REJ | SELL | -1.23R SL |
| SOXLB | 1h | BRK | BUY | -1.26R SL |
| LTC | 1h | BRK | BUY | -1.39R SL |
| BMT | 4h | REJ | SELL | -1.04R SL |
| SUI | 15m | REJ | SELL | -1.69R SL |
| UNI | 1h | BRK | BUY | +1.24R TP |
| ADA | 15m | REJ | SELL | -1.36R SL |
| WLD | 15m | BRK | SELL | -1.43R SL |
| MSTRB | 1h | BRK | SELL | -1.16R SL |
| MSTRB | 1h | REJ | SELL | -1.16R SL |
| TAO | 1h | BRK | SELL | -1.16R SL |
| MSTRB | 15m | REJ | SELL | -1.38R SL |
| ZIL | 15m | REJ | SELL | +1.42R TP |
| LINK | 1h | BRK | SELL | -1.13R SL |
| LINK | 1h | BRK | SELL | -1.24R SL |
| ARB | 15m | REJ | BUY | +1.25R TP |
| SUI | 4h | BRK | SELL | -1.11R SL |
| PEPE | 1h | BRK | SELL | -1.16R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
