# Level Watch (paper test, no real money)

Last run OK: 30 coins, 122 level events, 70 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 624 closed trades on 4 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 624 | 4 | 35% | -0.35R | 0.56 |
| 15m REJ | 145 | 4 | 34% | -0.45R | 0.48 |
| 15m BRK | 77 | 4 | 29% | -0.65R | 0.35 |
| 1h REJ | 147 | 4 | 37% | -0.28R | 0.63 |
| 1h BRK | 85 | 4 | 39% | -0.25R | 0.67 |
| 4h REJ | 96 | 4 | 44% | -0.05R | 0.92 |
| 4h BRK | 74 | 4 | 26% | -0.50R | 0.39 |

## Open (162)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| LINK | 4h | REJ | BUY | +0.02R |
| LINK | 1h | BRK | BUY | +0.06R |
| XAUT | 4h | REJ | BUY | +0.00R |
| ZIL | 4h | BRK | BUY | +0.00R |
| ZIL | 1h | BRK | SELL | +0.00R |
| ARB | 4h | BRK | BUY | +0.07R |
| ARB | 1h | REJ | SELL | -0.16R |
| ARB | 1h | REJ | BUY | +0.11R |
| DIA | 4h | BRK | SELL | +0.00R |
| DIA | 4h | REJ | SELL | +0.00R |
| DIA | 1h | BRK | SELL | +0.01R |
| PEPE | 1h | REJ | BUY | +0.00R |
| HOME | 4h | REJ | SELL | +0.00R |
| HOME | 4h | REJ | SELL | +0.00R |
| LTC | 1h | REJ | BUY | +0.03R |
| HOME | 1h | REJ | SELL | +0.00R |
| UNI | 1h | REJ | SELL | -0.11R |
| ANTB | 1h | BRK | BUY | -0.02R |
| WLD | 1h | REJ | SELL | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| ANTB | 15m | BRK | BUY | -0.02R |
| ANTB | 15m | REJ | SELL | +0.05R |
| TRX | 1h | BRK | BUY | +0.00R |
| STRK | 4h | BRK | BUY | -0.01R |
| NEAR | 4h | BRK | BUY | +0.02R |
| NVDAB | 1h | REJ | BUY | +0.01R |
| DOGE | 1h | REJ | BUY | +0.04R |
| NEAR | 1h | REJ | SELL | -0.05R |
| NVDAB | 15m | BRK | BUY | +0.04R |
| NEAR | 15m | BRK | BUY | +0.04R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| XAUT | 1h | REJ | BUY | -1.64R SL |
| LTC | 1h | REJ | BUY | -1.22R SL |
| SNDKB | 4h | REJ | SELL | -1.09R SL |
| TAO | 1h | REJ | BUY | -1.45R SL |
| UNI | 1h | BRK | BUY | +1.31R TP |
| WLD | 1h | REJ | BUY | +1.31R TP |
| DIA | 4h | BRK | BUY | +1.38R TP |
| DIA | 15m | BRK | SELL | -1.11R SL |
| DOGE | 1h | BRK | SELL | -1.59R SL |
| NEAR | 1h | BRK | BUY | +1.29R TP |
| DOGE | 15m | REJ | SELL | -1.57R SL |
| NEAR | 15m | REJ | BUY | +1.00R TP |
| ENA | 1h | BRK | BUY | +1.22R TP |
| ENA | 15m | REJ | BUY | +1.13R TP |
| HYPE | 15m | REJ | BUY | -1.42R SL |
| SOL | 1h | REJ | BUY | +1.33R TP |
| SOL | 1h | REJ | SELL | -1.75R SL |
| ETH | 1h | REJ | SELL | -1.56R SL |
| ZEC | 15m | REJ | BUY | +1.29R TP |
| XRP | 1h | REJ | SELL | -1.46R SL |
| SOXLB | 15m | REJ | BUY | +1.24R TP |
| ARB | 4h | REJ | SELL | -1.34R SL |
| SNDKB | 1h | REJ | SELL | -1.35R SL |
| PUMP | 1h | REJ | BUY | +1.40R TP |
| UNI | 15m | REJ | BUY | +1.22R TP |
| ETH | 1h | REJ | BUY | +1.30R TP |
| ADA | 1h | BRK | BUY | +1.27R TP |
| TAO | 15m | REJ | BUY | -1.51R SL |
| SUI | 1h | REJ | SELL | -1.35R SL |
| ARB | 1h | BRK | BUY | +1.29R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
