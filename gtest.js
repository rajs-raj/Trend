// gtest.js: a GRID of 50 settings (5 strategy families x 10 fixed settings) x 2 timeframes (1h, 4h) = 100 tests, same strict method as stest.js.
// Research job for GitHub Actions (manual button). Writes gtest.md and gtest.json.
// WHY THE BAR IS HIGH: with 100 tests, about 5 would look good by pure luck at the normal 5% level. So each test must reach p < 0.05/100 = 0.0005 AND
// must hold on the LATER 40% of time AND on 100 FRESH coins (ranks 101-200) with >=300 trades each, PF >= 1.2 after costs (0.16% per round trip) and avg net R > 0.05.
// The grid was fixed before looking at any result. Expected number of passes by luck alone under this bar is far below 1. A pass is still only history:
// it must be forward-tested in the Paper Lab.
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
const FAMILIES = [
  { fam: 'Donchian breakout (N-bar high/low, SL 2 ATR, exit on N/2 opposite channel)', sets: [10, 15, 20, 30, 40, 55, 70, 90, 120, 150], label: n => 'N=' + n, make(d, n) {
    const at = atrArr(d, 14), h2 = Math.max(3, Math.round(n / 2));
    return { entry(i) { if (i < n + 2) return null; const w = hiLo(d, i, n); if (d.c[i] > w.hh) return { dir: 1, sl: d.c[i] - 2 * at[i] }; if (d.c[i] < w.ll) return { dir: -1, sl: d.c[i] + 2 * at[i] }; return null; },
      exit(j, dir) { const w = hiLo(d, j, h2); return dir > 0 ? d.c[j] < w.ll : d.c[j] > w.hh; } }; } },
  { fam: 'EMA cross (fast/slow, SL 2 ATR, exit on opposite cross)', sets: [[5, 20], [9, 21], [10, 30], [12, 26], [20, 50], [20, 100], [30, 90], [50, 100], [50, 200], [100, 200]], label: p => p[0] + '/' + p[1], make(d, p) {
    const at = atrArr(d, 14), f = emaArr(d.c, p[0]), sl = emaArr(d.c, p[1]);
    return { entry(i) { if (f[i - 1] <= sl[i - 1] && f[i] > sl[i]) return { dir: 1, sl: d.c[i] - 2 * at[i] }; if (f[i - 1] >= sl[i - 1] && f[i] < sl[i]) return { dir: -1, sl: d.c[i] + 2 * at[i] }; return null; },
      exit(j, dir) { return dir > 0 ? f[j] < sl[j] : f[j] > sl[j]; } }; } },
  { fam: 'Trend pullback (EMA200 side, RSI14 re-cross level L, SL 1.5 ATR, TP k ATR, max 48 bars)', sets: [[30, 2], [30, 3], [35, 2], [35, 3], [40, 2], [40, 3], [45, 2], [45, 3], [50, 2], [50, 3]], label: p => 'L=' + p[0] + ' TP=' + p[1], make(d, p) {
    const at = atrArr(d, 14), e = emaArr(d.c, 200), rs = rsiArr(d.c, 14), L = p[0], k = p[1];
    return { entry(i) { if (d.c[i] > e[i] && rs[i - 1] < L && rs[i] >= L) return { dir: 1, sl: d.c[i] - 1.5 * at[i], tp: d.c[i] + k * at[i], maxBars: 48 };
      if (d.c[i] < e[i] && rs[i - 1] > 100 - L && rs[i] <= 100 - L) return { dir: -1, sl: d.c[i] + 1.5 * at[i], tp: d.c[i] - k * at[i], maxBars: 48 }; return null; } }; } },
  { fam: 'Bollinger fade (period, width k; target the mean, SL 2 ATR, max 24 bars)', sets: [[10, 2], [10, 2.5], [14, 2], [20, 2], [20, 2.5], [20, 3], [30, 2], [30, 2.5], [50, 2], [50, 2.5]], label: p => p[0] + ',' + p[1], make(d, p) {
    const at = atrArr(d, 14), b = smaSd(d.c, p[0]), k = p[1];
    return { entry(i) { if (i < p[0] + 2) return null; if (d.c[i] < b.m[i] - k * b.s[i]) return { dir: 1, sl: d.c[i] - 2 * at[i], tp: b.m[i], maxBars: 24 }; if (d.c[i] > b.m[i] + k * b.s[i]) return { dir: -1, sl: d.c[i] + 2 * at[i], tp: b.m[i], maxBars: 24 }; return null; } }; } },
  { fam: 'Supertrend flip (ATR period, multiplier; SL at the band, exit on opposite flip)', sets: [[7, 2], [7, 3], [10, 2], [10, 2.5], [10, 3], [14, 2], [14, 3], [20, 2], [20, 3], [20, 4]], label: p => p[0] + 'x' + p[1], make(d, p) {
    const S = superTrend(d, p[0], p[1]);
    return { entry(i) { if (i < 30 || S.dr[i] === S.dr[i - 1]) return null; return { dir: S.dr[i], sl: S.st[i] }; }, exit(j, dir) { return S.dr[j] !== dir; } }; } }
];
const STRATS = []; FAMILIES.forEach((F, fi) => F.sets.forEach((p, si) => STRATS.push({ id: 'F' + (fi + 1) + '-' + (si + 1), fam: F.fam, set: F.label(p), make: d => F.make(d, p) })));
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
  P('# Grid test: 50 settings x 2 timeframes = ' + (STRATS.length * TFS.length) + ' tests. Does ANY setting make money after costs on a later period AND on fresh coins?');
  P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Data: ' + YEARS + ' years. Costs: 0.16% per round trip. All settings were fixed in advance. Because ' + (STRATS.length * TFS.length) + ' tests are run, each must reach p < ' + ALPHA.toFixed(5) + ' (0.05 / number of tests) on BOTH the LATER 40% of time and ' + FRESH_N + ' FRESH coins, with at least 300 trades each, PF >= 1.2 and avg net R > 0.05. Under pure luck the expected number of passes is far below 1.');
  P(''); FAMILIES.forEach((F, i) => P('- **F' + (i + 1) + '**: ' + F.fam));
  let trainSyms = [], freshSyms = [];
  if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); }
  else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  let passes = 0, total = 0, posBoth = 0; const all = [];
  for (const tf of TFS) {
    const A = await loadData(trainSyms, tf, 1), F = await loadData(freshSyms, tf, 2);
    let tmin = Infinity, tmax = -Infinity;
    for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); }
    const cut = tmin + (tmax - tmin) * 0.6;
    P(''); P('## Timeframe ' + tf.iv + ' (coins loaded: ' + A.length + ' first group, ' + F.length + ' fresh)');
    P('| Test | Setting | LATER n | win | PF | avg R | p | FRESH n | win | PF | avg R | p | verdict |');
    P('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    res[tf.iv] = {};
    for (const S of STRATS) {
      const run = arr => [].concat(...arr.map(d => runStrategy(d, S.make(d))));
      const later = run(A).filter(x => x.t >= cut), fresh = run(F).filter(x => x.t >= cut);
      const sl = stats(later), sf = stats(fresh), pl = bootP(later, 11), pf = bootP(fresh, 12);
      const pass = sl.n >= 300 && sf.n >= 300 && sl.pf >= 1.2 && sf.pf >= 1.2 && sl.avg > 0.05 && sf.avg > 0.05 && pl < ALPHA && pf < ALPHA;
      total++; if (pass) passes++; if (sl.pf > 1 && sf.pf > 1) posBoth++;
      P('| ' + S.id + ' | ' + S.set + ' | ' + sl.n + ' | ' + sl.win.toFixed(0) + '% | ' + sl.pf.toFixed(2) + ' | ' + sl.avg.toFixed(3) + ' | ' + pl.toFixed(4) + ' | ' + sf.n + ' | ' + sf.win.toFixed(0) + '% | ' + sf.pf.toFixed(2) + ' | ' + sf.avg.toFixed(3) + ' | ' + pf.toFixed(4) + ' | ' + (pass ? '**PASS**' : 'no') + ' |');
      res[tf.iv][S.id] = { set: S.set, pass, later: sl, fresh: sf, pLater: pl, pFresh: pf };
      all.push({ tf: tf.iv, id: S.id, set: S.set, pass, lpf: sl.pf, fpf: sf.pf, n: Math.min(sl.n, sf.n) });
    }
  }
  P(''); P('## Verdict summary');
  P('- Tests run: ' + total + '. PASSED the strict bar: **' + passes + '**. Tests with PF above 1 on BOTH later period and fresh coins (before any strict bar): ' + posBoth + ' (many of these are expected by luck alone).');
  all.sort((x, y) => Math.min(y.lpf, y.fpf) - Math.min(x.lpf, x.fpf));
  P('- Best 5 by the weaker of (LATER PF, FRESH PF), for information only: ' + all.slice(0, 5).map(x => x.id + ' ' + x.tf + ' ' + x.set + ' (' + x.lpf.toFixed(2) + ' / ' + x.fpf.toFixed(2) + ')').join('; '));
  P(''); P(passes > 0 ? 'At least one setting passed the strict bar. That is history only: it must be forward-tested in the Paper Lab before any trust.' : 'No setting passed. Honest result: none of these 100 tests shows a proven edge after costs. Nothing should go into the app as a signal.');
  P('R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.');
  fs.writeFileSync('gtest.md', lines.join('\n') + '\n');
  fs.writeFileSync('gtest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, results: res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
