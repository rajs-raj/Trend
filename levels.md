# Level Watch (paper test, no real money)

Last run OK: 30 coins, 92 level events, 63 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1006 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1006 | 6 | 33% | -0.43R | 0.49 |
| 15m REJ | 248 | 6 | 33% | -0.52R | 0.43 |
| 15m BRK | 120 | 6 | 29% | -0.64R | 0.35 |
| 1h REJ | 240 | 6 | 36% | -0.33R | 0.57 |
| 1h BRK | 152 | 6 | 30% | -0.47R | 0.44 |
| 4h REJ | 137 | 6 | 40% | -0.13R | 0.80 |
| 4h BRK | 109 | 6 | 26% | -0.50R | 0.40 |

## Open (274)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ORCA | 4h | REJ | SELL | +0.00R |
| ORCA | 4h | REJ | SELL | +0.00R |
| INJ | 4h | BRK | SELL | +0.00R |
| INJ | 4h | REJ | SELL | +0.00R |
| WLD | 1h | REJ | SELL | -0.04R |
| WLD | 1h | REJ | BUY | +0.09R |
| AVAX | 15m | REJ | SELL | +0.00R |
| ORCA | 15m | REJ | BUY | +0.00R |
| ORCA | 15m | REJ | BUY | +0.00R |
| MOVE | 4h | BRK | BUY | +0.00R |
| MOVE | 1h | REJ | BUY | +0.00R |
| ME | 15m | REJ | BUY | +0.00R |
| MOVE | 15m | REJ | SELL | +0.00R |
| HOME | 4h | REJ | SELL | +0.00R |
| LTC | 4h | REJ | BUY | +0.01R |
| PEPE | 1h | REJ | SELL | +0.00R |
| SUI | 4h | BRK | SELL | -0.01R |
| SUI | 4h | REJ | SELL | -0.01R |
| STRK | 4h | REJ | SELL | -0.01R |
| STRK | 1h | REJ | SELL | -0.04R |
| AT | 15m | BRK | SELL | +0.00R |
| BNB | 4h | REJ | BUY | +0.01R |
| BNB | 4h | REJ | BUY | +0.01R |
| NEAR | 1h | BRK | SELL | +0.00R |
| CATI | 1h | REJ | SELL | -0.01R |
| BNB | 1h | REJ | SELL | -0.05R |
| BNB | 1h | REJ | SELL | -0.05R |
| NEAR | 15m | REJ | SELL | +0.00R |
| CATI | 15m | REJ | SELL | -0.04R |
| DOGE | 15m | REJ | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| CATI | 4h | REJ | BUY | -1.06R SL |
| ARB | 1h | REJ | BUY | -1.29R SL |
| WLD | 15m | BRK | SELL | -1.25R SL |
| LINK | 1h | REJ | SELL | -1.27R SL |
| LTC | 1h | REJ | BUY | +1.14R TP |
| UNI | 15m | REJ | BUY | +1.04R TP |
| STRK | 15m | REJ | SELL | +1.14R TP |
| ETH | 1h | REJ | BUY | +0.99R TP |
| ETH | 1h | REJ | BUY | +0.99R TP |
| XRP | 15m | REJ | SELL | -1.52R SL |
| ARB | 15m | BRK | SELL | +1.11R TP |
| TAO | 1h | REJ | SELL | -1.18R SL |
| ENA | 15m | REJ | BUY | -1.51R SL |
| NEAR | 1h | REJ | BUY | -1.18R SL |
| ADA | 15m | REJ | BUY | -1.51R SL |
| NEAR | 15m | REJ | SELL | +1.23R TP |
| LTC | 15m | REJ | SELL | -1.61R SL |
| SUI | 1h | REJ | BUY | -1.33R SL |
| SUI | 1h | REJ | BUY | -1.33R SL |
| LINK | 1h | REJ | BUY | +1.02R TP |
| ARB | 15m | REJ | BUY | +1.10R TP |
| AAVE | 15m | REJ | SELL | +0.94R TP |
| WLD | 1h | BRK | BUY | -1.11R SL |
| LINK | 1h | BRK | BUY | -1.28R SL |
| LINK | 1h | REJ | BUY | -1.28R SL |
| LINK | 15m | REJ | BUY | -1.40R SL |
| HOME | 1h | REJ | SELL | +1.45R TP |
| HOME | 1h | REJ | SELL | +1.45R TP |
| SUPER | 15m | BRK | SELL | +1.38R TP |
| SUPER | 15m | BRK | SELL | +1.10R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
