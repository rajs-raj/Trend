# Level Watch (paper test, no real money)

Last run OK: 30 coins, 103 level events, 81 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1380 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1380 | 7 | 35% | -0.38R | 0.53 |
| 15m REJ | 340 | 7 | 32% | -0.54R | 0.41 |
| 15m BRK | 146 | 7 | 36% | -0.49R | 0.45 |
| 1h REJ | 308 | 7 | 37% | -0.32R | 0.58 |
| 1h BRK | 180 | 7 | 37% | -0.31R | 0.60 |
| 4h REJ | 256 | 7 | 33% | -0.31R | 0.59 |
| 4h BRK | 150 | 7 | 36% | -0.24R | 0.67 |

## Open (201)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| SOL | 4h | BRK | BUY | +0.03R |
| SOXSB | 4h | REJ | SELL | +0.00R |
| SOXSB | 1h | BRK | BUY | +0.00R |
| LINK | 4h | REJ | BUY | +0.01R |
| XAUT | 4h | REJ | BUY | +0.12R |
| PAXG | 4h | BRK | BUY | +0.21R |
| XAUT | 1h | REJ | BUY | +0.16R |
| PAXG | 1h | REJ | BUY | +0.22R |
| TAO | 4h | BRK | SELL | +0.00R |
| TAO | 4h | REJ | BUY | +0.00R |
| TAO | 1h | BRK | BUY | +0.00R |
| FRAX | 15m | BRK | SELL | +0.00R |
| SUI | 4h | REJ | BUY | +0.00R |
| STRK | 4h | REJ | BUY | -0.00R |
| BANK | 4h | REJ | SELL | +0.00R |
| STRK | 1h | BRK | BUY | -0.01R |
| STRK | 1h | REJ | BUY | -0.01R |
| UNI | 1h | REJ | SELL | +0.01R |
| STRK | 15m | REJ | BUY | -0.02R |
| BANK | 15m | REJ | SELL | +0.00R |
| LTC | 4h | BRK | SELL | +0.00R |
| LTC | 4h | REJ | BUY | +0.00R |
| TRX | 4h | REJ | BUY | +0.08R |
| HYPE | 4h | REJ | BUY | +0.01R |
| LTC | 15m | REJ | BUY | +0.00R |
| DOGE | 4h | REJ | BUY | +0.01R |
| PUMP | 4h | BRK | BUY | -0.01R |
| ENA | 4h | REJ | BUY | +0.00R |
| ENA | 1h | BRK | BUY | +0.00R |
| PUMP | 15m | BRK | BUY | -0.03R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| PUMP | 4h | REJ | BUY | +1.46R TP |
| LINK | 1h | REJ | SELL | -1.17R SL |
| BANK | 4h | BRK | BUY | +1.47R TP |
| BANK | 4h | REJ | BUY | +1.47R TP |
| PAXG | 1h | REJ | SELL | -1.60R SL |
| BANK | 15m | BRK | SELL | -1.06R SL |
| ZRO | 15m | REJ | SELL | +1.09R TP |
| TAO | 1h | BRK | SELL | +1.10R TP |
| SUI | 1h | BRK | SELL | +0.93R TP |
| UNI | 4h | REJ | SELL | -1.23R SL |
| STRK | 15m | BRK | SELL | +1.17R TP |
| PUMP | 4h | REJ | BUY | +1.44R TP |
| ENA | 1h | REJ | SELL | -1.25R SL |
| ENA | 1h | REJ | SELL | -1.25R SL |
| NEAR | 4h | REJ | SELL | -1.10R SL |
| HOME | 4h | BRK | BUY | +1.48R TP |
| HOME | 4h | REJ | BUY | +1.48R TP |
| SOXLB | 15m | BRK | BUY | +1.37R TP |
| ETH | 4h | REJ | SELL | -1.36R SL |
| ZEC | 4h | REJ | SELL | -1.38R SL |
| SOL | 4h | REJ | SELL | -1.27R SL |
| ETH | 1h | REJ | SELL | -1.68R SL |
| XRP | 1h | REJ | SELL | -1.27R SL |
| SOL | 1h | REJ | SELL | -1.45R SL |
| ZEC | 15m | BRK | BUY | +1.23R TP |
| BNB | 4h | REJ | SELL | -1.63R SL |
| ETH | 15m | BRK | BUY | +1.05R TP |
| BTC | 1h | REJ | SELL | -1.45R SL |
| UNI | 1h | REJ | SELL | -1.18R SL |
| ZEC | 1h | REJ | SELL | -1.24R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
