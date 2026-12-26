# Level Watch (paper test, no real money)

Last run OK: 30 coins, 93 level events, 58 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 928 closed trades on 5 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 928 | 5 | 33% | -0.42R | 0.49 |
| 15m REJ | 229 | 5 | 32% | -0.52R | 0.42 |
| 15m BRK | 115 | 5 | 28% | -0.68R | 0.32 |
| 1h REJ | 212 | 5 | 34% | -0.36R | 0.54 |
| 1h BRK | 142 | 5 | 32% | -0.42R | 0.49 |
| 4h REJ | 126 | 5 | 43% | -0.07R | 0.90 |
| 4h BRK | 104 | 5 | 27% | -0.47R | 0.42 |

## Open (235)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| ARB | 4h | REJ | BUY | +0.00R |
| ARB | 4h | REJ | BUY | +0.00R |
| TAO | 4h | REJ | BUY | -0.01R |
| TAO | 1h | REJ | BUY | -0.02R |
| ARB | 15m | REJ | BUY | +0.00R |
| AAVE | 15m | REJ | SELL | +0.00R |
| SOXLB | 4h | REJ | BUY | +0.00R |
| LINK | 4h | REJ | BUY | +0.01R |
| LINK | 4h | REJ | BUY | +0.01R |
| WLD | 1h | BRK | BUY | -0.01R |
| LINK | 1h | BRK | BUY | +0.02R |
| LINK | 1h | REJ | BUY | +0.02R |
| LINK | 15m | REJ | BUY | +0.03R |
| TRX | 4h | REJ | BUY | +0.07R |
| LTC | 4h | REJ | BUY | -0.02R |
| HOME | 1h | REJ | SELL | +0.02R |
| HOME | 1h | REJ | SELL | +0.02R |
| SUPER | 15m | BRK | SELL | +0.04R |
| SUPER | 15m | BRK | SELL | +0.13R |
| HOME | 15m | REJ | BUY | -0.07R |
| SUI | 4h | REJ | BUY | +0.01R |
| ADA | 4h | REJ | BUY | +0.00R |
| AT | 4h | REJ | BUY | -0.03R |
| UNI | 4h | REJ | BUY | +0.01R |
| AT | 1h | BRK | BUY | -0.07R |
| UNI | 1h | REJ | SELL | -0.03R |
| UNI | 1h | BRK | BUY | +0.02R |
| NEAR | 4h | REJ | BUY | +0.00R |
| CATI | 4h | BRK | SELL | +0.02R |
| NEAR | 1h | REJ | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ARB | 1h | BRK | BUY | +1.22R TP |
| ARB | 1h | REJ | BUY | +1.22R TP |
| BMT | 15m | REJ | SELL | +1.26R TP |
| ARB | 15m | REJ | SELL | -1.53R SL |
| WLD | 1h | REJ | SELL | -1.14R SL |
| LINK | 1h | REJ | BUY | +1.09R TP |
| SUPER | 15m | REJ | BUY | -1.23R SL |
| LINK | 15m | REJ | BUY | +1.10R TP |
| AT | 15m | REJ | BUY | +1.40R TP |
| AT | 15m | BRK | SELL | -1.12R SL |
| ZEC | 15m | REJ | SELL | -1.53R SL |
| WLD | 1h | REJ | BUY | +1.17R TP |
| WLD | 15m | REJ | SELL | -1.55R SL |
| LTC | 1h | REJ | SELL | -1.19R SL |
| UNI | 15m | REJ | BUY | +0.99R TP |
| ZEC | 4h | BRK | SELL | -1.11R SL |
| AT | 4h | REJ | BUY | +1.47R TP |
| SUI | 15m | REJ | SELL | -1.47R SL |
| SUI | 1h | REJ | BUY | +1.04R TP |
| AAVE | 15m | REJ | SELL | -1.68R SL |
| LTC | 15m | REJ | SELL | -1.52R SL |
| AT | 1h | BRK | BUY | +1.39R TP |
| SUI | 1h | REJ | SELL | -1.25R SL |
| DOGE | 15m | BRK | SELL | -1.75R SL |
| NEAR | 4h | REJ | BUY | +1.19R TP |
| CATI | 15m | REJ | BUY | -1.04R SL |
| AAVE | 1h | BRK | SELL | -1.16R SL |
| AAVE | 15m | REJ | SELL | -1.21R SL |
| MSTRB | 15m | REJ | SELL | -1.39R SL |
| WLD | 15m | BRK | SELL | +0.97R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
