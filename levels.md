# Level Watch (paper test, no real money)

Last run OK: 30 coins, 124 level events, 81 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 356 closed trades on 3 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 356 | 3 | 35% | -0.34R | 0.56 |
| 15m REJ | 83 | 3 | 40% | -0.30R | 0.62 |
| 15m BRK | 52 | 3 | 33% | -0.48R | 0.47 |
| 1h REJ | 72 | 3 | 35% | -0.33R | 0.56 |
| 1h BRK | 41 | 3 | 44% | -0.13R | 0.81 |
| 4h REJ | 57 | 3 | 40% | -0.13R | 0.80 |
| 4h BRK | 51 | 3 | 18% | -0.70R | 0.23 |

## Open (172)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| TAO | 4h | REJ | SELL | +0.04R |
| TRX | 4h | REJ | SELL | +0.03R |
| BNB | 4h | REJ | BUY | -0.26R |
| XRP | 4h | REJ | SELL | +0.02R |
| ONDO | 4h | BRK | BUY | +0.00R |
| TOWNS | 4h | BRK | SELL | +0.00R |
| LINK | 15m | REJ | SELL | +0.00R |
| PUMP | 4h | REJ | BUY | -0.18R |
| TOWNS | 15m | REJ | BUY | +0.00R |
| TOWNS | 15m | REJ | SELL | +0.00R |
| PUMP | 15m | REJ | SELL | +0.06R |
| LTC | 1h | BRK | SELL | +0.11R |
| TAO | 4h | BRK | BUY | -0.20R |
| TAO | 1h | REJ | SELL | +0.06R |
| WLD | 4h | REJ | BUY | -0.03R |
| TAO | 15m | BRK | SELL | +0.21R |
| TAO | 15m | REJ | SELL | +0.21R |
| WLD | 1h | BRK | SELL | +0.04R |
| UNI | 4h | REJ | SELL | +0.04R |
| UNI | 15m | REJ | SELL | +0.15R |
| ANTB | 1h | BRK | BUY | -0.03R |
| SUI | 4h | BRK | BUY | -0.18R |
| SUI | 4h | REJ | SELL | +0.04R |
| ADA | 4h | REJ | SELL | +0.01R |
| DIA | 15m | REJ | SELL | +0.00R |
| HOME | 4h | REJ | SELL | -0.08R |
| SUI | 15m | REJ | SELL | +0.15R |
| HOME | 1h | BRK | BUY | +0.01R |
| HOME | 1h | REJ | SELL | -0.01R |
| NVDAB | 4h | BRK | BUY | -0.03R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ENA | 4h | BRK | SELL | +1.11R TP |
| XRP | 4h | BRK | SELL | +1.31R TP |
| PUMP | 4h | BRK | SELL | -1.25R SL |
| PUMP | 15m | BRK | BUY | -1.17R SL |
| SOXSB | 15m | BRK | SELL | -1.18R SL |
| TAO | 4h | BRK | SELL | -1.38R SL |
| LTC | 1h | REJ | BUY | -1.17R SL |
| TAO | 15m | BRK | BUY | -1.27R SL |
| TAO | 15m | REJ | BUY | -1.27R SL |
| UNI | 15m | REJ | SELL | -1.58R SL |
| SNDKB | 1h | REJ | BUY | -1.12R SL |
| ANTB | 15m | BRK | BUY | +1.22R TP |
| SNDKB | 15m | BRK | BUY | -1.29R SL |
| SNDKB | 15m | REJ | BUY | -1.53R SL |
| HOME | 4h | REJ | SELL | -1.02R SL |
| TRX | 1h | BRK | BUY | -1.66R SL |
| STRK | 4h | REJ | SELL | +1.44R TP |
| STRK | 15m | REJ | BUY | -1.07R SL |
| SOXLB | 15m | BRK | BUY | -1.13R SL |
| BNB | 15m | REJ | BUY | -1.58R SL |
| XRP | 15m | BRK | BUY | -1.47R SL |
| ETH | 15m | BRK | BUY | -1.75R SL |
| ETH | 15m | REJ | BUY | -1.75R SL |
| SOL | 15m | BRK | BUY | -1.28R SL |
| ZEC | 15m | REJ | SELL | -1.15R SL |
| BTC | 4h | BRK | SELL | +1.33R TP |
| ONDO | 15m | BRK | BUY | -1.25R SL |
| NEAR | 15m | BRK | BUY | +1.08R TP |
| XRP | 15m | BRK | BUY | -1.32R SL |
| BTC | 15m | REJ | BUY | -1.58R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
