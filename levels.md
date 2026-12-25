# Level Watch (paper test, no real money)

Last run OK: 30 coins, 111 level events, 69 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 844 closed trades on 5 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 844 | 5 | 34% | -0.39R | 0.52 |
| 15m REJ | 198 | 5 | 35% | -0.44R | 0.49 |
| 15m BRK | 104 | 5 | 30% | -0.62R | 0.36 |
| 1h REJ | 197 | 5 | 35% | -0.36R | 0.54 |
| 1h BRK | 126 | 5 | 32% | -0.42R | 0.49 |
| 4h REJ | 121 | 5 | 43% | -0.06R | 0.90 |
| 4h BRK | 98 | 5 | 27% | -0.47R | 0.42 |

## Open (205)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| NEAR | 4h | REJ | BUY | +0.00R |
| TAO | 4h | REJ | SELL | +0.00R |
| SUPER | 1h | BRK | SELL | +0.00R |
| CATI | 15m | REJ | BUY | +0.00R |
| AAVE | 1h | BRK | SELL | +0.00R |
| MSTRB | 1h | REJ | SELL | +0.00R |
| WLD | 1h | BRK | SELL | +0.00R |
| WLD | 1h | REJ | SELL | +0.00R |
| AAVE | 15m | REJ | SELL | +0.00R |
| MSTRB | 15m | REJ | SELL | +0.00R |
| WLD | 15m | BRK | SELL | +0.00R |
| HOME | 4h | BRK | BUY | +0.00R |
| LINK | 1h | BRK | SELL | +0.00R |
| HOME | 1h | REJ | BUY | +0.00R |
| HOME | 1h | REJ | SELL | +0.00R |
| NVDAB | 1h | BRK | SELL | -0.01R |
| HOME | 15m | BRK | BUY | +0.00R |
| UNI | 1h | BRK | SELL | +0.00R |
| PEPE | 4h | BRK | BUY | +0.00R |
| ENA | 4h | REJ | SELL | +0.00R |
| ENA | 1h | BRK | SELL | +0.00R |
| ENA | 1h | BRK | SELL | +0.00R |
| PUMP | 15m | REJ | SELL | +0.00R |
| NEAR | 15m | REJ | SELL | +0.00R |
| DOGE | 4h | REJ | BUY | +0.00R |
| HYPE | 4h | REJ | SELL | +0.00R |
| HYPE | 15m | REJ | SELL | +0.00R |
| BNB | 15m | BRK | SELL | -0.07R |
| BNB | 15m | REJ | SELL | -0.07R |
| XRP | 4h | BRK | BUY | +0.04R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| INJ | 1h | BRK | BUY | +1.19R TP |
| HOME | 1h | BRK | SELL | -1.06R SL |
| MSTRB | 4h | REJ | SELL | -1.14R SL |
| INJ | 15m | REJ | BUY | +1.05R TP |
| ZIL | 1h | BRK | SELL | -1.04R SL |
| HOME | 15m | REJ | SELL | -1.21R SL |
| MSTRB | 1h | REJ | BUY | +1.22R TP |
| MSTRB | 15m | BRK | SELL | -1.56R SL |
| BMT | 1h | REJ | SELL | -1.08R SL |
| SNDKB | 15m | REJ | SELL | -1.59R SL |
| PEPE | 1h | BRK | BUY | +1.11R TP |
| UNI | 4h | BRK | BUY | -1.12R SL |
| UNI | 1h | REJ | SELL | -1.25R SL |
| ADA | 1h | BRK | SELL | -1.32R SL |
| UNI | 15m | REJ | SELL | -1.68R SL |
| WLD | 1h | BRK | BUY | -1.20R SL |
| NEAR | 1h | BRK | BUY | +0.96R TP |
| NEAR | 1h | BRK | SELL | -1.41R SL |
| PUMP | 15m | REJ | SELL | -1.43R SL |
| PUMP | 15m | REJ | SELL | -1.43R SL |
| HYPE | 15m | BRK | SELL | +1.00R TP |
| DOGE | 1h | BRK | BUY | +1.11R TP |
| ENA | 15m | REJ | SELL | +1.36R TP |
| ETH | 1h | BRK | BUY | +1.13R TP |
| ZEC | 15m | REJ | SELL | -1.25R SL |
| SOL | 15m | REJ | SELL | -1.47R SL |
| ETH | 15m | REJ | SELL | -1.44R SL |
| XRP | 15m | REJ | SELL | -1.43R SL |
| WLD | 15m | REJ | BUY | -1.23R SL |
| WLD | 15m | REJ | BUY | -1.23R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
