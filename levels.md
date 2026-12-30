# Level Watch (paper test, no real money)

Last run OK: 30 coins, 117 level events, 64 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 1335 closed trades on 6 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 1335 | 6 | 35% | -0.39R | 0.52 |
| 15m REJ | 321 | 6 | 33% | -0.52R | 0.43 |
| 15m BRK | 144 | 6 | 37% | -0.49R | 0.46 |
| 1h REJ | 311 | 6 | 40% | -0.27R | 0.64 |
| 1h BRK | 176 | 6 | 40% | -0.26R | 0.65 |
| 4h REJ | 246 | 6 | 27% | -0.47R | 0.43 |
| 4h BRK | 137 | 6 | 36% | -0.25R | 0.65 |

## Open (229)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| NVDAB | 4h | REJ | SELL | +0.00R |
| ALGO | 1h | BRK | SELL | +0.00R |
| FRAX | 4h | BRK | SELL | +0.00R |
| EDEN | 1h | BRK | BUY | -0.00R |
| EDEN | 1h | REJ | BUY | -0.00R |
| FRAX | 15m | REJ | SELL | +0.02R |
| EDEN | 15m | REJ | BUY | -0.01R |
| XAUT | 4h | REJ | SELL | +0.00R |
| LTC | 4h | REJ | SELL | +0.01R |
| WLD | 4h | BRK | BUY | -0.02R |
| XAUT | 1h | REJ | BUY | +0.00R |
| XAUT | 1h | REJ | BUY | +0.00R |
| WLD | 1h | REJ | SELL | +0.03R |
| WLD | 1h | REJ | SELL | +0.03R |
| TAO | 1h | BRK | BUY | -0.03R |
| TAO | 1h | REJ | SELL | +0.04R |
| WLD | 15m | BRK | BUY | -0.04R |
| TRX | 4h | REJ | SELL | +0.00R |
| SUI | 1h | REJ | BUY | -0.02R |
| PUMP | 4h | REJ | BUY | -0.02R |
| BANK | 1h | REJ | SELL | +0.00R |
| PUMP | 1h | REJ | SELL | +0.08R |
| ENA | 1h | REJ | SELL | +0.00R |
| BANK | 15m | REJ | SELL | +0.00R |
| BANK | 15m | REJ | SELL | +0.00R |
| PUMP | 15m | REJ | BUY | -0.09R |
| ENA | 15m | REJ | SELL | +0.00R |
| DOGE | 4h | REJ | BUY | -0.02R |
| DOGE | 15m | REJ | SELL | +0.07R |
| NEAR | 4h | REJ | BUY | -0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| SOL | 4h | BRK | SELL | +0.91R TP |
| ANTB | 4h | BRK | SELL | +1.17R TP |
| LTC | 4h | BRK | SELL | +1.24R TP |
| FRAX | 15m | BRK | SELL | +1.39R TP |
| LTC | 15m | REJ | BUY | -1.41R SL |
| BANANA | 1h | REJ | SELL | +1.46R TP |
| STRK | 4h | REJ | SELL | -1.03R SL |
| STRK | 1h | BRK | SELL | -1.13R SL |
| STRK | 1h | REJ | SELL | -1.13R SL |
| BNB | 15m | BRK | BUY | -1.56R SL |
| BNB | 15m | REJ | BUY | -1.56R SL |
| HOME | 1h | REJ | BUY | +1.44R TP |
| HOME | 15m | REJ | SELL | -1.07R SL |
| ETH | 15m | REJ | BUY | -1.74R SL |
| NEAR | 4h | REJ | SELL | -1.14R SL |
| SNDKB | 1h | BRK | SELL | -1.32R SL |
| EDEN | 15m | BRK | SELL | -1.11R SL |
| BNB | 1h | BRK | BUY | -1.36R SL |
| BNB | 1h | REJ | BUY | -1.36R SL |
| EDEN | 15m | BRK | SELL | +1.16R TP |
| ADA | 15m | REJ | BUY | -1.28R SL |
| SUI | 15m | BRK | BUY | -1.34R SL |
| NEAR | 15m | REJ | BUY | +1.34R TP |
| SOL | 15m | BRK | BUY | -1.46R SL |
| BANANA | 4h | BRK | BUY | -1.04R SL |
| UNI | 15m | REJ | BUY | -1.26R SL |
| PUMP | 4h | BRK | SELL | +1.37R TP |
| WLD | 15m | BRK | SELL | -1.46R SL |
| LINK | 15m | BRK | BUY | -1.43R SL |
| TAO | 1h | REJ | SELL | -1.16R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
