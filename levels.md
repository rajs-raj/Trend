# Level Watch (paper test, no real money)

Last run OK: 30 coins, 99 level events, 56 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1348 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1348 | 7 | 35% | -0.38R | 0.53 |
| 15m REJ | 322 | 7 | 33% | -0.54R | 0.42 |
| 15m BRK | 143 | 7 | 36% | -0.53R | 0.43 |
| 1h REJ | 313 | 7 | 40% | -0.27R | 0.65 |
| 1h BRK | 176 | 7 | 39% | -0.29R | 0.62 |
| 4h REJ | 253 | 7 | 30% | -0.40R | 0.50 |
| 4h BRK | 141 | 7 | 36% | -0.24R | 0.67 |

## Open (208)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| PUMP | 4h | REJ | SELL | +0.05R |
| SOL | 4h | BRK | SELL | +0.03R |
| LINK | 4h | REJ | SELL | +0.00R |
| ANTB | 4h | BRK | SELL | +0.00R |
| LTC | 4h | BRK | SELL | +0.00R |
| FRAX | 15m | BRK | SELL | +0.00R |
| LTC | 15m | REJ | BUY | +0.00R |
| WLD | 4h | REJ | SELL | +0.02R |
| SUI | 4h | REJ | SELL | +0.01R |
| SUI | 1h | BRK | BUY | -0.01R |
| BANANA | 1h | REJ | SELL | +0.05R |
| DOGE | 4h | REJ | SELL | -0.01R |
| DOGE | 1h | BRK | BUY | +0.01R |
| DOGE | 1h | REJ | BUY | +0.01R |
| ENA | 4h | BRK | SELL | +0.00R |
| STRK | 4h | REJ | SELL | +0.01R |
| STRK | 1h | BRK | SELL | +0.04R |
| STRK | 1h | REJ | SELL | +0.04R |
| BNB | 15m | BRK | BUY | -0.04R |
| BNB | 15m | REJ | BUY | -0.04R |
| SOXLB | 1h | REJ | BUY | +0.00R |
| HOME | 1h | REJ | BUY | +0.03R |
| HYPE | 1h | REJ | BUY | -0.01R |
| HOME | 15m | REJ | SELL | -0.03R |
| HYPE | 15m | BRK | BUY | -0.01R |
| HYPE | 15m | BRK | BUY | -0.01R |
| ETH | 4h | BRK | SELL | +0.01R |
| SOL | 1h | BRK | BUY | -0.01R |
| ETH | 1h | BRK | BUY | -0.01R |
| ETH | 1h | REJ | BUY | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| PUMP | 4h | BRK | SELL | +1.37R TP |
| WLD | 15m | BRK | SELL | -1.46R SL |
| LINK | 15m | BRK | BUY | -1.43R SL |
| BANANA | 1h | BRK | SELL | -1.09R SL |
| BANANA | 15m | REJ | SELL | -1.11R SL |
| LTC | 4h | REJ | BUY | -1.21R SL |
| SUI | 1h | REJ | BUY | -1.23R SL |
| LTC | 15m | BRK | BUY | +0.94R TP |
| HYPE | 4h | BRK | SELL | +0.86R TP |
| STRK | 1h | BRK | BUY | +1.34R TP |
| ENA | 15m | REJ | SELL | -1.55R SL |
| UNI | 1h | REJ | SELL | +1.32R TP |
| BANK | 1h | REJ | SELL | +1.44R TP |
| UNI | 15m | BRK | BUY | -1.55R SL |
| HOME | 15m | BRK | SELL | -1.11R SL |
| SOL | 1h | REJ | BUY | -1.24R SL |
| ETH | 15m | REJ | SELL | +1.04R TP |
| ZEC | 15m | BRK | BUY | -1.08R SL |
| WLD | 15m | BRK | BUY | +0.98R TP |
| LINK | 1h | BRK | SELL | +1.24R TP |
| LTC | 1h | REJ | BUY | -1.25R SL |
| LTC | 1h | REJ | BUY | -1.25R SL |
| SUI | 15m | REJ | SELL | -1.49R SL |
| ENA | 1h | REJ | SELL | +1.34R TP |
| PUMP | 15m | REJ | BUY | -1.17R SL |
| WLD | 1h | REJ | BUY | -1.29R SL |
| TAO | 15m | BRK | BUY | -1.44R SL |
| LTC | 15m | REJ | SELL | -1.70R SL |
| HYPE | 1h | REJ | BUY | -1.16R SL |
| EDEN | 15m | BRK | BUY | +1.38R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
