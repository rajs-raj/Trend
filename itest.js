// itest.js: the INVERSE test. For each of the 4 stest strategies, take the same signal but trade the OPPOSITE direction and swap the levels:
// the old stop-loss level becomes the new target, the old target level becomes the new stop-loss (if the old rule had no target: 3 x the old risk).
// Same strict method as stest.js. Research job for GitHub Actions (manual button). Writes itest.md and itest.json.
// Rule fixed BEFORE looking at any result: a strategy PASSES (inverted) only if, on the LATER 40% of time, BOTH the first 100 coins and
// 100 FRESH coins (ranks 101-200) show >=300 trades, PF >= 1.2 after costs (0.16% per round trip), avg net R > 0.05, and a day-block bootstrap p < 0.05/8.
// Inverted trades use no rule exit, only the swapped SL/TP and a 48-bar time stop. Trades whose new stop is wider than 10% of price are skipped.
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
/* ---------- the 4 strategies, each ONE fixed setting chosen before any result ---------- */
const STRATS = [
  { id: 'A', name: 'Donchian breakout: close beyond 55-bar high/low, SL 2 ATR, exit on 20-bar opposite channel (trend following)', make(d) {
    const at = atrArr(d, 14);
    return { entry(i) { const w = hiLo(d, i, 55); if (d.c[i] > w.hh) return { dir: 1, sl: d.c[i] - 2 * at[i] }; if (d.c[i] < w.ll) return { dir: -1, sl: d.c[i] + 2 * at[i] }; return null; },
      exit(j, dir) { const w = hiLo(d, j, 20); return dir > 0 ? d.c[j] < w.ll : d.c[j] > w.hh; } }; } },
  { id: 'B', name: 'Trend pullback: EMA50 vs EMA200 trend, RSI14 re-crosses 40 (long) or 60 (short), SL 1.5 ATR, TP 3 ATR, max 48 bars', make(d) {
    const at = atrArr(d, 14), e50 = emaArr(d.c, 50), e200 = emaArr(d.c, 200), rs = rsiArr(d.c, 14);
    return { entry(i) {
      if (d.c[i] > e200[i] && e50[i] > e200[i] && rs[i - 1] < 40 && rs[i] >= 40) return { dir: 1, sl: d.c[i] - 1.5 * at[i], tp: d.c[i] + 3 * at[i], maxBars: 48 };
      if (d.c[i] < e200[i] && e50[i] < e200[i] && rs[i - 1] > 60 && rs[i] <= 60) return { dir: -1, sl: d.c[i] + 1.5 * at[i], tp: d.c[i] - 3 * at[i], maxBars: 48 };
      return null; } }; } },
  { id: 'C', name: 'Mean reversion: close outside Bollinger(20,2) and RSI14 beyond 30/70, target = 20-bar mean, SL 2 ATR, max 24 bars', make(d) {
    const at = atrArr(d, 14), rs = rsiArr(d.c, 14), b = smaSd(d.c, 20);
    return { entry(i) {
      if (d.c[i] < b.m[i] - 2 * b.s[i] && rs[i] < 30) return { dir: 1, sl: d.c[i] - 2 * at[i], tp: b.m[i], maxBars: 24 };
      if (d.c[i] > b.m[i] + 2 * b.s[i] && rs[i] > 70) return { dir: -1, sl: d.c[i] + 2 * at[i], tp: b.m[i], maxBars: 24 };
      return null; } }; } },
  { id: 'D', name: 'Supertrend flip (ATR10 x2.5) only with the EMA200 trend, SL at the band, NO fixed target, exit on opposite flip', make(d) {
    const e200 = emaArr(d.c, 200), S = superTrend(d, 10, 2.5);
    return { entry(i) { if (S.dr[i] === S.dr[i - 1]) return null; const dir = S.dr[i];
      if (dir > 0 && d.c[i] > e200[i] && e200[i] > e200[i - 10]) return { dir, sl: S.st[i] };
      if (dir < 0 && d.c[i] < e200[i] && e200[i] < e200[i - 10]) return { dir, sl: S.st[i] };
      return null; },
      exit(j, dir) { return S.dr[j] !== dir; } }; } }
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
function invert(d, sig) {
  return { entry(i) {
    const o = sig.entry(i); if (!o) return null;
    const e = d.c[i], r = Math.abs(e - o.sl), tp = o.tp ? o.tp : e + o.dir * 3 * r;
    return { dir: -o.dir, sl: tp, tp: o.sl, maxBars: o.maxBars || 48 };
  } };
}
const ALPHA = 0.05 / (STRATS.length * TFS.length);
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); };
  const res = {};
  P('# Inverse test: if each strategy is traded the OPPOSITE way (old stop = new target), does it make money after costs?');
  P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Data: ' + YEARS + ' years. Costs: 0.16% per round trip (paid on BOTH the normal and the inverted version). Same 4 strategies as stest, one fixed setting each. Inverted: opposite direction, old SL level = new target, old target level = new SL (no target before: 3 x old risk), 48-bar time stop. 8 tests, so each needs p < ' + ALPHA.toFixed(5) + '.');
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
    P('| Strategy | NORMAL later PF / fresh PF | INVERSE LATER n | win | PF | avg R | p | FRESH n | win | PF | avg R | p | verdict |');
    P('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    res[tf.iv] = {};
    for (const S of STRATS) {
      const norm = arr => [].concat(...arr.map(d => runStrategy(d, S.make(d))));
      const inv = arr => [].concat(...arr.map(d => runStrategy(d, invert(d, S.make(d)))));
      const nl = stats(norm(A).filter(x => x.t >= cut)), nf = stats(norm(F).filter(x => x.t >= cut));
      const later = inv(A).filter(x => x.t >= cut), fresh = inv(F).filter(x => x.t >= cut);
      const sl = stats(later), sf = stats(fresh), pl = bootP(later, 11), pf = bootP(fresh, 12);
      const pass = sl.n >= 300 && sf.n >= 300 && sl.pf >= 1.2 && sf.pf >= 1.2 && sl.avg > 0.05 && sf.avg > 0.05 && pl < ALPHA && pf < ALPHA;
      P('| ' + S.id + ' | ' + nl.pf.toFixed(2) + ' / ' + nf.pf.toFixed(2) + ' | ' + sl.n + ' | ' + sl.win.toFixed(0) + '% | ' + sl.pf.toFixed(2) + ' | ' + sl.avg.toFixed(3) + ' | ' + pl.toFixed(4) + ' | ' + sf.n + ' | ' + sf.win.toFixed(0) + '% | ' + sf.pf.toFixed(2) + ' | ' + sf.avg.toFixed(3) + ' | ' + pf.toFixed(4) + ' | ' + (pass ? 'PASS' : 'NOT PROVEN') + ' |');
      res[tf.iv][S.id] = { pass, normalLater: nl, normalFresh: nf, later: sl, fresh: sf, pLater: pl, pFresh: pf };
    }
  }
  P(''); P('## Verdict summary');
  let any = false;
  for (const tf of TFS) for (const S of STRATS) { const r = res[tf.iv][S.id]; if (r.pass) any = true; P('- ' + S.id + ' inverted on ' + tf.iv + ': **' + (r.pass ? 'PASS' : 'NOT PROVEN') + '** (LATER PF ' + r.later.pf.toFixed(2) + ', FRESH PF ' + r.fresh.pf.toFixed(2) + '; normal version ' + r.normalLater.pf.toFixed(2) + ' / ' + r.normalFresh.pf.toFixed(2) + ')'); }
  P(''); P(any ? 'At least one inverted strategy passed. That is history only: it must be forward-tested in the Paper Lab before any trust.' : 'No inverted strategy passed. Honest result: trading the opposite way does not turn a losing strategy into a winner, mostly because costs are paid both ways.');
  P('R = profit in units of the risk taken (entry to SL). PF = total wins / total losses after costs.');
  fs.writeFileSync('itest.md', lines.join('\n') + '\n');
  fs.writeFileSync('itest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, results: res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
