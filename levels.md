# Level Watch (paper test, no real money)

Last run OK: 30 coins, 105 level events, 67 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1203 closed trades on 7 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1203 | 7 | 34% | -0.41R | 0.51 |
| 15m REJ | 314 | 7 | 32% | -0.53R | 0.43 |
| 15m BRK | 144 | 7 | 29% | -0.64R | 0.35 |
| 1h REJ | 293 | 7 | 39% | -0.27R | 0.63 |
| 1h BRK | 173 | 7 | 31% | -0.45R | 0.46 |
| 4h REJ | 160 | 7 | 42% | -0.09R | 0.86 |
| 4h BRK | 119 | 7 | 26% | -0.48R | 0.41 |

## Open (297)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| MOVE | 4h | REJ | BUY | +0.01R |
| DYM | 4h | REJ | BUY | +0.03R |
| DOGE | 4h | REJ | SELL | +0.00R |
| CATI | 1h | REJ | BUY | +0.00R |
| CATI | 15m | REJ | SELL | -0.01R |
| MOVE | 4h | BRK | SELL | -0.01R |
| INJ | 4h | BRK | BUY | -0.03R |
| INJ | 1h | REJ | BUY | -0.04R |
| MOVE | 15m | REJ | BUY | +0.09R |
| DYM | 4h | REJ | SELL | -0.02R |
| AT | 4h | REJ | BUY | +0.00R |
| HOME | 1h | REJ | BUY | +0.00R |
| AT | 1h | REJ | SELL | +0.00R |
| DYM | 15m | BRK | SELL | -0.15R |
| HOME | 15m | REJ | SELL | +0.00R |
| LTC | 4h | BRK | SELL | -0.05R |
| LTC | 4h | REJ | BUY | +0.01R |
| HYPE | 4h | REJ | BUY | +0.01R |
| HYPE | 4h | REJ | BUY | +0.01R |
| PEPE | 4h | BRK | SELL | +0.00R |
| BIGTIME | 4h | BRK | BUY | +0.00R |
| BIGTIME | 4h | BRK | SELL | +0.00R |
| ENA | 4h | REJ | BUY | -0.03R |
| BIGTIME | 1h | REJ | SELL | +0.00R |
| ENA | 1h | BRK | BUY | -0.05R |
| ID | 1h | REJ | SELL | +0.00R |
| ID | 15m | REJ | BUY | +0.00R |
| ID | 15m | BRK | BUY | +0.00R |
| DOGE | 4h | BRK | BUY | +0.00R |
| SUI | 4h | BRK | BUY | +0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| CATI | 1h | REJ | BUY | +1.41R TP |
| WLD | 15m | REJ | BUY | -1.54R SL |
| CATI | 15m | REJ | BUY | +1.33R TP |
| PEPE | 15m | REJ | SELL | +1.11R TP |
| AT | 4h | REJ | BUY | +1.45R TP |
| SAHARA | 15m | REJ | BUY | +1.45R TP |
| SAHARA | 15m | REJ | BUY | +1.37R TP |
| AT | 15m | REJ | BUY | -1.20R SL |
| ORCA | 15m | REJ | SELL | +1.25R TP |
| ID | 1h | BRK | BUY | -1.05R SL |
| ID | 15m | BRK | SELL | +1.45R TP |
| STRK | 4h | REJ | BUY | +1.44R TP |
| STRK | 4h | REJ | BUY | +1.44R TP |
| SUI | 4h | REJ | BUY | +1.24R TP |
| SUI | 4h | REJ | BUY | +1.24R TP |
| UNI | 15m | REJ | BUY | +1.13R TP |
| BNB | 1h | REJ | SELL | -1.53R SL |
| XRP | 1h | REJ | SELL | -1.44R SL |
| ETH | 1h | REJ | SELL | -1.55R SL |
| ZEC | 15m | REJ | SELL | -1.64R SL |
| AVAX | 1h | REJ | BUY | -1.54R SL |
| CATI | 4h | BRK | SELL | -1.03R SL |
| WLD | 15m | BRK | BUY | -1.31R SL |
| ADA | 15m | BRK | BUY | -1.55R SL |
| UNI | 1h | BRK | SELL | -1.51R SL |
| ENA | 15m | BRK | BUY | -1.49R SL |
| ENA | 15m | REJ | BUY | -1.49R SL |
| SUI | 15m | REJ | BUY | -1.47R SL |
| DOGE | 1h | BRK | SELL | -1.40R SL |
| STRK | 15m | REJ | SELL | -1.26R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
