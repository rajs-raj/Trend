# Level Watch (paper test, no real money)

Last run OK: 30 coins, 74 level events, 44 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 533 closed trades on 4 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 533 | 4 | 33% | -0.42R | 0.49 |
| 15m REJ | 130 | 4 | 31% | -0.54R | 0.41 |
| 15m BRK | 74 | 4 | 27% | -0.69R | 0.32 |
| 1h REJ | 115 | 4 | 37% | -0.29R | 0.61 |
| 1h BRK | 70 | 4 | 33% | -0.40R | 0.52 |
| 4h REJ | 80 | 4 | 43% | -0.09R | 0.86 |
| 4h BRK | 64 | 3 | 23% | -0.57R | 0.33 |

## Open (183)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| XAUT | 4h | BRK | BUY | +0.03R |
| XAUT | 1h | REJ | BUY | +0.05R |
| LTC | 1h | REJ | BUY | +0.02R |
| SNDKB | 4h | REJ | SELL | -0.01R |
| TAO | 1h | REJ | BUY | +0.09R |
| UNI | 1h | BRK | BUY | +0.03R |
| WLD | 1h | REJ | BUY | +0.00R |
| DIA | 4h | BRK | BUY | -0.06R |
| DIA | 15m | BRK | SELL | +0.05R |
| DOGE | 1h | BRK | SELL | -0.16R |
| NEAR | 1h | BRK | BUY | +0.00R |
| DOGE | 15m | REJ | SELL | -0.15R |
| NEAR | 15m | REJ | BUY | +0.00R |
| ENA | 1h | BRK | BUY | +0.07R |
| ENA | 15m | REJ | BUY | +0.10R |
| SOXLB | 4h | REJ | SELL | +0.00R |
| HYPE | 1h | BRK | BUY | +0.02R |
| HYPE | 1h | REJ | BUY | +0.02R |
| HYPE | 15m | REJ | BUY | +0.04R |
| SOL | 1h | REJ | BUY | +0.05R |
| SOL | 1h | REJ | SELL | -0.21R |
| ETH | 1h | REJ | SELL | -0.12R |
| ZEC | 15m | REJ | BUY | +0.10R |
| XRP | 1h | REJ | SELL | -0.06R |
| SOXLB | 15m | REJ | BUY | +0.00R |
| ARB | 4h | REJ | SELL | +0.00R |
| ADA | 4h | REJ | BUY | +0.02R |
| SNDKB | 1h | REJ | SELL | -0.04R |
| PUMP | 1h | REJ | BUY | +0.00R |
| UNI | 15m | REJ | BUY | +0.04R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ONDO | 15m | REJ | SELL | -1.42R SL |
| SOXSB | 15m | BRK | BUY | -1.33R SL |
| TAO | 1h | REJ | SELL | -1.17R SL |
| TAO | 15m | BRK | SELL | -1.50R SL |
| UNI | 15m | REJ | SELL | -1.63R SL |
| ADA | 15m | BRK | SELL | -1.50R SL |
| ADA | 15m | REJ | SELL | -1.50R SL |
| DIA | 4h | REJ | SELL | -1.08R SL |
| PEPE | 1h | REJ | SELL | -1.26R SL |
| DIA | 15m | REJ | BUY | +1.47R TP |
| DOGE | 1h | REJ | BUY | +0.95R TP |
| NEAR | 1h | BRK | SELL | -1.24R SL |
| BNB | 1h | REJ | BUY | +1.03R TP |
| SOL | 1h | BRK | BUY | +0.82R TP |
| XRP | 15m | BRK | SELL | -1.54R SL |
| SOL | 15m | BRK | SELL | -1.55R SL |
| SPCXB | 15m | REJ | SELL | -1.55R SL |
| UNI | 15m | REJ | BUY | +0.99R TP |
| ANTB | 15m | BRK | SELL | -1.28R SL |
| DOGE | 1h | REJ | SELL | -1.27R SL |
| LTC | 1h | BRK | SELL | -1.28R SL |
| PUMP | 1h | REJ | SELL | -1.13R SL |
| SNDKB | 15m | BRK | SELL | -1.59R SL |
| ADA | 1h | REJ | SELL | -1.25R SL |
| WLD | 15m | REJ | SELL | -1.27R SL |
| SUI | 15m | REJ | SELL | -1.33R SL |
| PEPE | 15m | REJ | SELL | -1.24R SL |
| PEPE | 15m | REJ | BUY | +0.79R TP |
| BNB | 15m | REJ | SELL | -1.53R SL |
| ETH | 1h | REJ | SELL | -1.32R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
