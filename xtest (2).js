// xtest.js: 10 more DIFFERENT strategies, tested the same strict way as stest.js (later 40% of time + fresh coins), 1h and 4h.
// Research job for GitHub Actions (manual button). Writes xtest.md and xtest.json.
// Rule fixed BEFORE looking at any result: each strategy has ONE setting (nothing tuned). 10 strategies x 2 timeframes = 20 tests, so each needs
// p < 0.05/20 = 0.0025. A test PASSES only if, on the LATER 40% of time, BOTH the first 100 coins and 100 FRESH coins (ranks 101-200) show >=300 trades,
// PF >= 1.2 after costs (0.16% per round trip), avg net R > 0.05, and a day-block bootstrap p < 0.0025.
// More tests means more chance that one passes by luck, which is why the bar is stricter. Any PASS must still survive the Paper Lab forward test.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 2);
const TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100);
const COST = 0.0016; // round trip: 2 x (0.05% fee + 0.03% slippage)
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const TFS = [{ iv: '1h', per: 24 }, { iv: '4h', per: 6 }];

async function api(path) {
  let err;
  for (let round = 0; round < 2; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); }
    catch (e) { err = e; await new Promise(r => setTimeout(r, 300)); }
  }
  throw err;
}
async function klines(sym, iv, total) {
  let acc = [], end = 0, left = total;
  while (left > 0) {
    const lim = Math.min(1000, left);
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=' + lim + (end ? '&endTime=' + end : ''));
    acc = k.concat(acc); left -= k.length;
    if (k.length < lim) break;
    end = k[0][0] - 1;
  }
  return acc;
}
async function pickCoins(from, count) {
  const rows = await api('/api/v3/ticker/24hr');
  return rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(from, from + count).map(r => r.symbol);
}
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mockCoin(seed, n, stepMs, ac) {
  const r = mulberry(seed), t = [], o = [], h = [], l = [], c = [], v = [];
  let p = 100, prev = 0, t0 = Date.UTC(2024, 11, 1);
  for (let i = 0; i < n; i++) {
    const vol = 0.006 * (0.6 + r() * 0.8), ret = ac * prev + (r() + r() + r() - 1.5) * 2 * vol;
    const op = p; p = p * (1 + ret); prev = ret;
    const hi = Math.max(op, p) * (1 + r() * vol * 0.6), lo = Math.min(op, p) * (1 - r() * vol * 0.6);
    t.push(t0 + i * stepMs); o.push(op); h.push(hi); l.push(lo); c.push(p); v.push(1000 * (0.5 + r()));
  }
  return { t, o, h, l, c, v };
}
async function loadData(syms, tf, from) {
  const total = Math.round(YEARS * 365 * tf.per), out = [];
  if (MOCK) {
    const step = tf.iv === '1h' ? 3600000 : 14400000;
    for (let i = 0; i < syms.length; i++) out.push(Object.assign({ sym: 'M' + from + '_' + i }, mockCoin(from * 1000 + i + 1, total, step, MOCK === 'trend' ? 0.3 : MOCK === 'revert' ? -0.3 : 0)));
    return out;
  }
  let ix = 0;
  async function worker() {
    while (ix < syms.length) {
      const s = syms[ix++];
      try {
        const k = await klines(s, tf.iv, total);
        if (k.length > total * 0.5) out.push({ sym: s, t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) });
      } catch (e) { console.log('skip ' + s + ' ' + e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  return out;
}

/* ---------- indicators ---------- */
function atrArr(d, n) { const a = new Float64Array(d.c.length); let v = 0; for (let i = 0; i < d.c.length; i++) { const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i]; v = i < n ? (v * i + tr) / (i + 1) : (v * (n - 1) + tr) / n; a[i] = v; } return a; }
function emaArr(x, n) { const o = new Float64Array(x.length), k = 2 / (n + 1); let v = x[0]; for (let i = 0; i < x.length; i++) { v = i ? x[i] * k + v * (1 - k) : x[0]; o[i] = v; } return o; }
function rsiArr(c, n) { const o = new Float64Array(c.length).fill(50); let g = 0, l = 0; for (let i = 1; i < c.length; i++) { const df = c[i] - c[i - 1], up = df > 0 ? df : 0, dn = df < 0 ? -df : 0; if (i <= n) { g += up / n; l += dn / n; } else { g = (g * (n - 1) + up) / n; l = (l * (n - 1) + dn) / n; } if (i >= n) o[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l); } return o; }
function smaSd(c, n) { const m = new Float64Array(c.length), s = new Float64Array(c.length); let sum = 0, sq = 0; for (let i = 0; i < c.length; i++) { sum += c[i]; sq += c[i] * c[i]; if (i >= n) { sum -= c[i - n]; sq -= c[i - n] * c[i - n]; } if (i >= n - 1) { m[i] = sum / n; s[i] = Math.sqrt(Math.max(0, sq / n - m[i] * m[i])); } } return { m, s }; }
function hiLo(d, i, n) { let hh = -Infinity, ll = Infinity; for (let j = i - n; j < i; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; } return { hh, ll }; }
function superTrend(d, atrN, mult) {
  const n = d.c.length, st = new Float64Array(n), dr = new Int8Array(n); let a = 0, fu = 0, fl = 0, pd = 1;
  for (let i = 0; i < n; i++) {
    const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i];
    a = i < atrN ? (a * i + tr) / (i + 1) : (a * (atrN - 1) + tr) / atrN;
    const hl = (d.h[i] + d.l[i]) / 2, up = hl + mult * a, lo = hl - mult * a;
    if (i === 0) { fu = up; fl = lo; pd = 1; }
    else { const nfu = (up < fu || d.c[i - 1] > fu) ? up : fu, nfl = (lo > fl || d.c[i - 1] < fl) ? lo : fl; fu = nfu; fl = nfl; if (pd < 0 && d.c[i] > fu) pd = 1; else if (pd > 0 && d.c[i] < fl) pd = -1; }
    dr[i] = pd; st[i] = pd > 0 ? fl : fu;
  }
  return { st, dr };
}
/* ---------- generic trade simulator: one trade at a time per coin, entry at the signal bar close, SL first, then TP, then rule exit, then time stop ---------- */
function runStrategy(d, sig) {
  const n = d.c.length, out = [];
  for (let i = 210; i < n - 1; i++) {
    const s = sig.entry(i); if (!s) continue;
    const e = d.c[i], dir = s.dir, sl = s.sl, risk = Math.abs(e - sl);
    if (!(risk > 0) || risk / e < 0.001 || risk / e > 0.10 || (dir > 0 ? sl >= e : sl <= e)) continue;
    const tp = s.tp ? s.tp : null; let xp = 0, xj = -1;
    for (let j = i + 1; j < n; j++) {
      if (dir > 0 ? d.l[j] <= sl : d.h[j] >= sl) { xp = sl; xj = j; break; }
      if (tp !== null && (dir > 0 ? d.h[j] >= tp : d.l[j] <= tp)) { xp = tp; xj = j; break; }
      if (sig.exit && sig.exit(j, dir)) { xp = d.c[j]; xj = j; break; }
      if (s.maxBars && j - i >= s.maxBars) { xp = d.c[j]; xj = j; break; }
    }
    if (xj < 0) break; // still open at the end of data: not counted
    out.push({ t: d.t[i], coin: d.sym, r: (xp - e) * dir / risk - COST * e / risk });
    i = xj;
  }
  return out;
}
function adxArr(d, n) {
  const N = d.c.length, adx = new Float64Array(N); let tr = 0, pd = 0, md = 0, dx = [], a = 0;
  const TR = [], PD = [], MD = [];
  for (let i = 1; i < N; i++) {
    const up = d.h[i] - d.h[i - 1], dn = d.l[i - 1] - d.l[i];
    TR.push(Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])));
    PD.push(up > dn && up > 0 ? up : 0); MD.push(dn > up && dn > 0 ? dn : 0);
  }
  let sTR = 0, sPD = 0, sMD = 0, adxv = NaN; const dxs = [];
  for (let k = 0; k < TR.length; k++) {
    if (k < n) { sTR += TR[k]; sPD += PD[k]; sMD += MD[k]; if (k < n - 1) continue; }
    else { sTR = sTR - sTR / n + TR[k]; sPD = sPD - sPD / n + PD[k]; sMD = sMD - sMD / n + MD[k]; }
    const pdi = sTR > 0 ? 100 * sPD / sTR : 0, mdi = sTR > 0 ? 100 * sMD / sTR : 0, dxv = pdi + mdi > 0 ? 100 * Math.abs(pdi - mdi) / (pdi + mdi) : 0;
    dxs.push(dxv);
    if (dxs.length === n) adxv = dxs.reduce((x, y) => x + y, 0) / n; else if (dxs.length > n) adxv = (adxv * (n - 1) + dxv) / n;
    adx[k + 1] = adxv;
  }
  return adx;
}

function macdArr(c) { const f = emaArr(c, 12), sl = emaArr(c, 26), m = new Float64Array(c.length); for (let i = 0; i < c.length; i++) m[i] = f[i] - sl[i]; return { m, s: emaArr(m, 9) }; }
function smaArr(c, n) { const o = new Float64Array(c.length); let sum = 0; for (let i = 0; i < c.length; i++) { sum += c[i]; if (i >= n) sum -= c[i - n]; o[i] = i >= n - 1 ? sum / n : c[i]; } return o; }
function bigBar(d, at, i) { // a "BIG" candle: range >= 3x the average range of the prior 14 bars, volume >= 3x the prior 20, body >= 60% of the range
  let r = 0, v = 0; for (let k = i - 14; k < i; k++) r += d.h[k] - d.l[k]; for (let k = i - 20; k < i; k++) v += d.v[k]; r /= 14; v /= 20;
  const rg = d.h[i] - d.l[i]; if (!(r > 0 && rg >= 3 * r && d.v[i] >= 3 * v && Math.abs(d.c[i] - d.o[i]) >= 0.6 * rg)) return 0; return d.c[i] > d.o[i] ? 1 : -1;
}
const STRATS = [
  { id: 'X1', name: 'Keltner breakout: close beyond EMA20 +/- 2 ATR14 (long/short), SL at the EMA20, exit when close crosses the EMA20', make(d) {
    const at = atrArr(d, 14), e = emaArr(d.c, 20);
    return { entry(i) { if (d.c[i] > e[i] + 2 * at[i]) return { dir: 1, sl: e[i] }; if (d.c[i] < e[i] - 2 * at[i]) return { dir: -1, sl: e[i] }; return null; },
      exit(j, dir) { return dir > 0 ? d.c[j] < e[j] : d.c[j] > e[j]; } }; } },
  { id: 'X2', name: 'MACD(12,26,9) cross in the EMA200 direction, SL 2 ATR, exit on the opposite cross', make(d) {
    const at = atrArr(d, 14), e = emaArr(d.c, 200), M = macdArr(d.c);
    return { entry(i) { const up = M.m[i - 1] <= M.s[i - 1] && M.m[i] > M.s[i], dn = M.m[i - 1] >= M.s[i - 1] && M.m[i] < M.s[i];
      if (up && d.c[i] > e[i]) return { dir: 1, sl: d.c[i] - 2 * at[i] }; if (dn && d.c[i] < e[i]) return { dir: -1, sl: d.c[i] + 2 * at[i] }; return null; },
      exit(j, dir) { return dir > 0 ? M.m[j] < M.s[j] : M.m[j] > M.s[j]; } }; } },
  { id: 'X3', name: 'RSI(2) pullback: long when RSI2 < 10 above the EMA200 (short when > 90 below it), SL 2.5 ATR, exit when close crosses the 5-bar average', make(d) {
    const at = atrArr(d, 14), e = emaArr(d.c, 200), rs = rsiArr(d.c, 2), m5 = smaArr(d.c, 5);
    return { entry(i) { if (rs[i] < 10 && d.c[i] > e[i]) return { dir: 1, sl: d.c[i] - 2.5 * at[i], maxBars: 48 }; if (rs[i] > 90 && d.c[i] < e[i]) return { dir: -1, sl: d.c[i] + 2.5 * at[i], maxBars: 48 }; return null; },
      exit(j, dir) { return dir > 0 ? d.c[j] > m5[j] : d.c[j] < m5[j]; } }; } },
  { id: 'X4', name: 'BIG-candle CONTINUATION: after a BIG candle (range>=3x, volume>=3x, body>=60%) trade in its direction, SL at the candle extreme, TP 2R, max 24 bars', make(d) {
    const at = atrArr(d, 14);
    return { entry(i) { if (i < 25) return null; const b = bigBar(d, at, i); if (!b) return null;
      const e = d.c[i], sl = b > 0 ? d.l[i] : d.h[i], rk = Math.abs(e - sl); return { dir: b, sl, tp: e + b * 2 * rk, maxBars: 24 }; } }; } },
  { id: 'X5', name: 'BIG-candle FADE: after the same BIG candle trade AGAINST it, SL at the candle extreme, TP 2R, max 24 bars', make(d) {
    const at = atrArr(d, 14);
    return { entry(i) { if (i < 25) return null; const b = bigBar(d, at, i); if (!b) return null;
      const e = d.c[i], sl = b > 0 ? d.h[i] + 0.5 * at[i] : d.l[i] - 0.5 * at[i], rk = Math.abs(e - sl); return { dir: -b, sl, tp: e - b * 2 * rk, maxBars: 24 }; } }; } },
  { id: 'X6', name: 'Inside-bar breakout: after an inside bar, close beyond its high/low (long/short), SL at the other side, TP 2R, max 24 bars', make(d) {
    return { entry(i) { if (!(d.h[i - 1] < d.h[i - 2] && d.l[i - 1] > d.l[i - 2])) return null; const e = d.c[i];
      if (e > d.h[i - 1]) return { dir: 1, sl: d.l[i - 1], tp: e + 2 * (e - d.l[i - 1]), maxBars: 24 };
      if (e < d.l[i - 1]) return { dir: -1, sl: d.h[i - 1], tp: e - 2 * (d.h[i - 1] - e), maxBars: 24 }; return null; } }; } },
  { id: 'X7', name: 'Bollinger squeeze breakout: close beyond the band after the bandwidth was in its lowest 20% of the last 100 bars, SL at the 20-bar mean, exit when close crosses the mean', make(d) {
    const b = smaSd(d.c, 20), bw = new Float64Array(d.c.length); for (let i = 0; i < d.c.length; i++) bw[i] = b.m[i] > 0 ? 4 * b.s[i] / b.m[i] : 0;
    function squeezed(i) { const cur = bw[i - 1]; let lower = 0; for (let k = i - 101; k < i - 1; k++) if (bw[k] < cur) lower++; return lower <= 20; }
    return { entry(i) { if (i < 130) return null;
      if (d.c[i] > b.m[i] + 2 * b.s[i] && squeezed(i)) return { dir: 1, sl: b.m[i] }; if (d.c[i] < b.m[i] - 2 * b.s[i] && squeezed(i)) return { dir: -1, sl: b.m[i] }; return null; },
      exit(j, dir) { return dir > 0 ? d.c[j] < b.m[j] : d.c[j] > b.m[j]; } }; } },
  { id: 'X8', name: 'Trend + new high: close above EMA200 AND above the 20-bar high (short: mirror), SL 3 ATR, exit when close crosses the EMA50', make(d) {
    const at = atrArr(d, 14), e2 = emaArr(d.c, 200), e5 = emaArr(d.c, 50);
    return { entry(i) { const w = hiLo(d, i, 20); if (d.c[i] > e2[i] && d.c[i] > w.hh) return { dir: 1, sl: d.c[i] - 3 * at[i] }; if (d.c[i] < e2[i] && d.c[i] < w.ll) return { dir: -1, sl: d.c[i] + 3 * at[i] }; return null; },
      exit(j, dir) { return dir > 0 ? d.c[j] < e5[j] : d.c[j] > e5[j]; } }; } },
  { id: 'X9', name: 'Capitulation fade: close 1 ATR beyond the 20-bar low (long) or high (short), target the EMA20, SL 2 ATR, max 24 bars', make(d) {
    const at = atrArr(d, 14), e = emaArr(d.c, 20);
    return { entry(i) { const w = hiLo(d, i, 20); if (d.c[i] < w.ll - at[i]) return { dir: 1, sl: d.c[i] - 2 * at[i], tp: e[i], maxBars: 24 }; if (d.c[i] > w.hh + at[i]) return { dir: -1, sl: d.c[i] + 2 * at[i], tp: e[i], maxBars: 24 }; return null; } }; } },
  { id: 'X10', name: 'EMA9/21 cross only when ADX14 > 25 (long/short), SL 2 ATR, exit on the opposite cross', make(d) {
    const at = atrArr(d, 14), f = emaArr(d.c, 9), sl = emaArr(d.c, 21), ax = adxArr(d, 14);
    return { entry(i) { if (!(ax[i] > 25)) return null; if (f[i - 1] <= sl[i - 1] && f[i] > sl[i]) return { dir: 1, sl: d.c[i] - 2 * at[i] }; if (f[i - 1] >= sl[i - 1] && f[i] < sl[i]) return { dir: -1, sl: d.c[i] + 2 * at[i] }; return null; },
      exit(j, dir) { return dir > 0 ? f[j] < sl[j] : f[j] > sl[j]; } }; } }
];
function stats(a) {
  let w = 0, l = 0, s = 0;
  for (const x of a) { s += x.r; if (x.r > 0) w += x.r; else l -= x.r; }
  return { n: a.length, pf: l > 0 ? w / l : (w > 0 ? 9.99 : 0), avg: a.length ? s / a.length : 0, win: a.length ? 100 * a.filter(x => x.r > 0).length / a.length : 0 };
}
function bootP(a, seed) {
  const days = {};
  for (const x of a) { const k = Math.floor(x.t / 86400000); (days[k] = days[k] || []).push(x.r); }
  const ks = Object.keys(days); if (ks.length < 20) return 1;
  const r = mulberry(seed); let le = 0; const B = 2000;
  for (let b = 0; b < B; b++) { let s = 0, c = 0; for (let i = 0; i < ks.length; i++) { const g = days[ks[(r() * ks.length) | 0]]; for (const v of g) { s += v; c++; } } if (s / c <= 0) le++; }
  return le / B;
}
const ALPHA = 0.05 / (STRATS.length * TFS.length);
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); };
  const res = {};
  P('# Strategy test 2: which of 10 more different strategies makes money after costs on coins and times it was not tuned on?');
  P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Data: ' + YEARS + ' years. Costs: 0.16% per round trip. Each strategy has ONE setting fixed in advance (nothing was tuned). Rule fixed before looking: a strategy PASSES on a timeframe only if on the LATER 40% of time, both the first 100 coins and 100 FRESH coins (ranks 101-200) have at least 300 trades, profit factor >= 1.2, average net R > 0.05, and a day-block bootstrap gives p < ' + ALPHA.toFixed(5) + ' (0.05 divided by 20 tests, so luck among many tries is not rewarded). Long and short both. One trade at a time per coin. Coins ranked by today\'s volume (survivorship caveat: coins that died are missing).');
  P(''); STRATS.forEach(s => P('- **' + s.id + '**: ' + s.name));
  let trainSyms = [], freshSyms = [];
  if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); }
  else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  for (const tf of TFS) {
    const A = await loadData(trainSyms, tf, 1), F = await loadData(freshSyms, tf, 2);
    let tmin = Infinity, tmax = -Infinity;
    for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); }
    const cut = tmin + (tmax - tmin) * 0.6;
    P(''); P('## Timeframe ' + tf.iv + ' (coins loaded: ' + A.length + ' first group, ' + F.length + ' fresh)');
    P('| Strategy | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |');
    P('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    res[tf.iv] = {};
    for (const S of STRATS) {
      const ta = [].concat(...A.map(d => runStrategy(d, S.make(d)))), tf2 = [].concat(...F.map(d => runStrategy(d, S.make(d))));
      const early = ta.filter(x => x.t < cut), later = ta.filter(x => x.t >= cut), fresh = tf2.filter(x => x.t >= cut);
      const se = stats(early), sl = stats(later), sf = stats(fresh), pl = bootP(later, 11), pf = bootP(fresh, 12);
      const pass = sl.n >= 300 && sf.n >= 300 && sl.pf >= 1.2 && sf.pf >= 1.2 && sl.avg > 0.05 && sf.avg > 0.05 && pl < ALPHA && pf < ALPHA;
      P('| ' + S.id + ' | ' + se.n + ' | ' + se.pf.toFixed(2) + ' | ' + sl.n + ' | ' + sl.win.toFixed(0) + '% | ' + sl.pf.toFixed(2) + ' | ' + sl.avg.toFixed(3) + ' | ' + pl.toFixed(4) + ' | ' + sf.n + ' | ' + sf.win.toFixed(0) + '% | ' + sf.pf.toFixed(2) + ' | ' + sf.avg.toFixed(3) + ' | ' + pf.toFixed(4) + ' | ' + (pass ? '**PASS**' : 'no') + ' |');
      res[tf.iv][S.id] = { pass, early: se, later: sl, fresh: sf, pLater: pl, pFresh: pf };
    }
  }
  P(''); P('## Verdict summary');
  let any = false;
  for (const tf of TFS) for (const S of STRATS) { const r = res[tf.iv][S.id]; if (r.pass) any = true; P('- ' + S.id + ' on ' + tf.iv + ': **' + (r.pass ? 'PASS' : 'NOT PROVEN') + '** (LATER PF ' + r.later.pf.toFixed(2) + ', FRESH PF ' + r.fresh.pf.toFixed(2) + ')'); }
  P(''); P(any ? 'At least one strategy passed. That is history only: it must be forward-tested in the Paper Lab before any trust.' : 'No strategy passed. Honest result: none of these 10 has a proven edge. Nothing should go into the app as a signal.');
  P('R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.');
  fs.writeFileSync('xtest.md', lines.join('\n') + '\n');
  fs.writeFileSync('xtest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, results: res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
