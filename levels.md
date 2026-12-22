# Level Watch (paper test, no real money)

Last run OK: 30 coins, 81 level events, 58 new paper trades.

Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).

## Verdict (all closed trades)

Only 90 closed trades on 2 different days. Too few to conclude anything. Need 100+ trades and 15+ different days.

| Group | Closed | Days | Win | Avg R | PF |
|---|---|---|---|---|---|
| **All** | 90 | 2 | 29% | -0.53R | 0.39 |
| 15m REJ | 18 | 2 | 44% | -0.18R | 0.75 |
| 15m BRK | 13 | 2 | 15% | -0.93R | 0.19 |
| 1h REJ | 25 | 2 | 36% | -0.35R | 0.54 |
| 1h BRK | 16 | 2 | 19% | -0.75R | 0.23 |
| 4h REJ | 7 | 2 | 0% | -1.24R | 0.00 |
| 4h BRK | 11 | 2 | 36% | -0.28R | 0.59 |

## Open (109)

| Coin | TF | Event | Side | Now |
|---|---|---|---|---|
| FRAX | 4h | REJ | SELL | -0.03R |
| SOXSB | 4h | BRK | BUY | +0.00R |
| XAUT | 4h | REJ | SELL | +0.00R |
| XAUT | 1h | REJ | SELL | +0.00R |
| FRAX | 1h | REJ | SELL | -0.03R |
| FRAX | 15m | REJ | BUY | +0.15R |
| LTC | 4h | BRK | SELL | -0.01R |
| SUI | 4h | BRK | SELL | -0.01R |
| LTC | 1h | REJ | BUY | +0.02R |
| UNI | 4h | BRK | SELL | +0.00R |
| PEPE | 1h | BRK | SELL | +0.00R |
| ENA | 1h | REJ | BUY | +0.00R |
| SNDKB | 15m | BRK | SELL | +0.02R |
| PEPE | 15m | REJ | SELL | +0.00R |
| DOGE | 4h | BRK | SELL | +0.00R |
| NEAR | 4h | BRK | SELL | +0.00R |
| TRX | 4h | REJ | BUY | +0.00R |
| TRX | 4h | REJ | BUY | +0.00R |
| NEAR | 1h | REJ | SELL | +0.00R |
| STRK | 1h | REJ | SELL | +0.00R |
| DOGE | 15m | REJ | SELL | +0.00R |
| STRK | 15m | REJ | BUY | +0.00R |
| STRK | 15m | BRK | SELL | +0.00R |
| INIT | 4h | REJ | BUY | -0.04R |
| INIT | 4h | REJ | BUY | -0.04R |
| HYPE | 4h | REJ | BUY | +0.00R |
| ONDO | 4h | BRK | BUY | +0.00R |
| ONDO | 1h | REJ | BUY | +0.00R |
| INIT | 15m | BRK | BUY | -0.15R |
| NVDAB | 4h | BRK | SELL | +0.01R |

## Closed (latest 30)

| Coin | TF | Event | Side | Result |
|---|---|---|---|---|
| XAUT | 4h | BRK | SELL | +0.91R TP |
| NVDAB | 4h | BRK | SELL | +1.20R TP |
| EDEN | 1h | REJ | BUY | +1.39R TP |
| EDEN | 15m | REJ | BUY | +0.79R TP |
| XAUT | 4h | REJ | BUY | -1.74R SL |
| MSTRB | 1h | BRK | SELL | -1.23R SL |
| SOXSB | 4h | REJ | SELL | -1.04R SL |
| SOXSB | 4h | BRK | SELL | -1.07R SL |
| LTC | 1h | REJ | BUY | +1.18R TP |
| LTC | 15m | REJ | BUY | +1.01R TP |
| UNI | 4h | REJ | BUY | -1.13R SL |
| FRAX | 1h | REJ | SELL | -1.03R SL |
| FRAX | 1h | REJ | SELL | -1.03R SL |
| NEAR | 4h | REJ | BUY | -1.22R SL |
| ENA | 15m | BRK | SELL | -1.36R SL |
| INIT | 15m | REJ | SELL | -1.07R SL |
| INIT | 15m | BRK | BUY | +1.43R TP |
| ONDO | 1h | BRK | SELL | -1.12R SL |
| ONDO | 1h | BRK | BUY | +1.30R TP |
| ONDO | 15m | BRK | SELL | -1.07R SL |
| SOXLB | 4h | BRK | BUY | -1.08R SL |
| NVDAB | 1h | REJ | SELL | +1.23R TP |
| SOXLB | 1h | BRK | BUY | -1.16R SL |
| ZEC | 15m | BRK | SELL | -1.43R SL |
| HOME | 4h | BRK | SELL | -1.01R SL |
| ETH | 4h | REJ | SELL | -1.17R SL |
| HOME | 15m | REJ | SELL | -1.04R SL |
| HOME | 15m | REJ | SELL | -1.04R SL |
| ETH | 15m | BRK | SELL | -1.65R SL |
| ETH | 15m | REJ | SELL | -1.65R SL |

Levels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.
