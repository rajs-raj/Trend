# Level Watch (paper test, no real money)

Last run OK: 30 coins, 93 level events, 54 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 975 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 975 | 6 | 33% | -0.43R | 0.49 |
| 15m REJ | 241 | 6 | 32% | -0.52R | 0.42 |
| 15m BRK | 117 | 6 | 28% | -0.67R | 0.33 |
| 1h REJ | 226 | 6 | 35% | -0.34R | 0.56 |
| 1h BRK | 151 | 6 | 30% | -0.47R | 0.45 |
| 4h REJ | 133 | 6 | 41% | -0.10R | 0.84 |
| 4h BRK | 107 | 6 | 26% | -0.49R | 0.41 |

## Open (242)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| CATI | 4h | REJ | BUY | +0.02R |
| BNB | 4h | BRK | SELL | +0.00R |
| XLM | 4h | REJ | SELL | +0.00R |
| SOXLB | 1h | REJ | BUY | -0.03R |
| ARB | 1h | REJ | BUY | +0.00R |
| WLD | 15m | BRK | SELL | -0.03R |
| LINK | 4h | BRK | SELL | +0.00R |
| TAO | 4h | REJ | SELL | +0.00R |
| HOME | 4h | REJ | SELL | +0.00R |
| LINK | 1h | REJ | SELL | +0.00R |
| LTC | 1h | REJ | BUY | -0.03R |
| AT | 4h | BRK | SELL | +0.00R |
| AT | 1h | REJ | SELL | +0.00R |
| UNI | 15m | REJ | BUY | +0.00R |
| AT | 15m | BRK | SELL | +0.00R |
| ENA | 1h | REJ | BUY | -0.03R |
| STRK | 15m | REJ | SELL | -0.02R |
| DOGE | 4h | BRK | SELL | +0.00R |
| CATI | 1h | BRK | SELL | -0.01R |
| HYPE | 1h | REJ | BUY | +0.00R |
| XRP | 4h | BRK | SELL | +0.00R |
| SOL | 4h | BRK | SELL | +0.00R |
| ETH | 1h | REJ | BUY | +0.02R |
| ETH | 1h | REJ | BUY | +0.02R |
| ZEC | 1h | REJ | BUY | +0.02R |
| XRP | 15m | REJ | SELL | +0.00R |
| BTC | 4h | BRK | SELL | -0.00R |
| BTC | 1h | REJ | BUY | +0.01R |
| SUPER | 4h | BRK | SELL | +0.00R |
| ARB | 15m | BRK | SELL | +0.00R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| ARB | 15m | REJ | BUY | +1.10R TP |
| AAVE | 15m | REJ | SELL | +0.94R TP |
| WLD | 1h | BRK | BUY | -1.11R SL |
| LINK | 1h | BRK | BUY | -1.28R SL |
| LINK | 1h | REJ | BUY | -1.28R SL |
| LINK | 15m | REJ | BUY | -1.40R SL |
| SUPER | 15m | BRK | SELL | +1.10R TP |
| HOME | 15m | REJ | BUY | +1.31R TP |
| ADA | 4h | REJ | BUY | -1.11R SL |
| UNI | 4h | REJ | BUY | -1.09R SL |
| AT | 1h | BRK | BUY | -1.03R SL |
| UNI | 1h | REJ | SELL | +1.08R TP |
| UNI | 1h | BRK | BUY | -1.26R SL |
| CATI | 4h | BRK | SELL | -1.05R SL |
| NEAR | 1h | REJ | SELL | -1.54R SL |
| CATI | 15m | REJ | SELL | -1.13R SL |
| BNB | 4h | REJ | BUY | -1.16R SL |
| HYPE | 15m | REJ | BUY | -1.60R SL |
| BTC | 15m | BRK | BUY | -1.58R SL |
| SUPER | 4h | REJ | BUY | -1.17R SL |
| LTC | 1h | BRK | BUY | -1.30R SL |
| STRK | 15m | REJ | BUY | -1.27R SL |
| DOGE | 1h | REJ | SELL | +1.22R TP |
| BMT | 15m | REJ | SELL | +1.38R TP |
| LTC | 1h | REJ | SELL | +1.12R TP |
| SUI | 1h | REJ | SELL | +1.12R TP |
| ETH | 15m | REJ | BUY | -1.39R SL |
| AAVE | 4h | BRK | BUY | -1.16R SL |
| ARB | 1h | BRK | BUY | -1.19R SL |
| ADA | 1h | REJ | SELL | +0.99R TP |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
