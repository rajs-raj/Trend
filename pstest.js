// pstest.js: does the "Pro Scalper" rule (Supertrend flip, SL at the band, TP 1.5R) make money after costs?
// Research job for GitHub Actions (manual button). Writes pstest.md and pstest.json.
// Rule fixed BEFORE looking at any result: ONE setting (ATR 10, multiplier 2.5, TP 1.5R), two timeframes (1h, 4h).
// A timeframe PASSES only if, on the LATER 40% of time, BOTH the first 100 coins and 100 FRESH coins (ranks 101-200) show
// at least 300 trades, profit factor >= 1.2 after costs, average net R > 0.05, and a day-block bootstrap gives p < 0.05.
// Other settings are printed for information only and can NOT make the verdict PASS.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 2);
const TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100);
const COST = 0.0016; // round trip: 2 x (0.05% fee + 0.03% slippage)
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const PRIMARY = { atr: 10, mult: 2.5, rr: 1.5 };
const EXTRA = [{ atr: 10, mult: 2, rr: 1.5 }, { atr: 10, mult: 3, rr: 1.5 }, { atr: 10, mult: 2.5, rr: 1 }, { atr: 10, mult: 2.5, rr: 2 }];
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
    for (let i = 0; i < syms.length; i++) out.push(Object.assign({ sym: 'M' + from + '_' + i }, mockCoin(from * 1000 + i + 1, total, step, MOCK === 'trend' ? 0.3 : 0)));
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
/* Supertrend exactly like the app: signal = trend flip on a closed bar, entry = that close, SL = the band, TP = rr x risk.
   Exit: SL first, then TP, else the opposite flip at its close. Uses only bars up to the bar being judged. */
function trades(d, P) {
  const n = d.c.length, st = new Float64Array(n), dr = new Int8Array(n);
  let a = 0, fu = 0, fl = 0, pd = 1;
  for (let i = 0; i < n; i++) {
    const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i];
    a = i < P.atr ? (a * i + tr) / (i + 1) : (a * (P.atr - 1) + tr) / P.atr;
    const hl = (d.h[i] + d.l[i]) / 2, up = hl + P.mult * a, lo = hl - P.mult * a;
    if (i === 0) { fu = up; fl = lo; pd = 1; }
    else {
      const nfu = (up < fu || d.c[i - 1] > fu) ? up : fu, nfl = (lo > fl || d.c[i - 1] < fl) ? lo : fl;
      fu = nfu; fl = nfl;
      if (pd < 0 && d.c[i] > fu) pd = 1; else if (pd > 0 && d.c[i] < fl) pd = -1;
    }
    dr[i] = pd; st[i] = pd > 0 ? fl : fu;
  }
  const out = []; let last = -99;
  for (let i = 20; i < n - 1; i++) {
    if (dr[i] === dr[i - 1] || i - last < 3) continue;
    const dir = dr[i], e = d.c[i], sl = st[i], risk = Math.abs(e - sl);
    if (!(risk > 0) || risk / e < 0.001 || risk / e > 0.06) continue;
    last = i;
    const tp = e + dir * P.rr * risk;
    let xp = d.c[n - 1], ok = false;
    for (let j = i + 1; j < n; j++) {
      if (dir > 0 ? d.l[j] <= sl : d.h[j] >= sl) { xp = sl; ok = true; break; }
      if (dir > 0 ? d.h[j] >= tp : d.l[j] <= tp) { xp = tp; ok = true; break; }
      if (dr[j] !== dir) { xp = d.c[j]; ok = true; break; }
    }
    if (!ok) continue;
    out.push({ t: d.t[i], coin: d.sym, r: (xp - e) * dir / risk - COST * e / risk });
  }
  return out;
}
function stats(a) {
  let w = 0, l = 0, s = 0;
  for (const x of a) { s += x.r; if (x.r > 0) w += x.r; else l -= x.r; }
  return { n: a.length, pf: l > 0 ? w / l : (w > 0 ? 9.99 : 0), avg: a.length ? s / a.length : 0, win: a.length ? 100 * a.filter(x => x.r > 0).length / a.length : 0 };
}
function bootP(a, seed) { // resample whole days (trades on one day move together across coins)
  const days = {};
  for (const x of a) { const k = Math.floor(x.t / 86400000); (days[k] = days[k] || []).push(x.r); }
  const ks = Object.keys(days); if (ks.length < 20) return 1;
  const r = mulberry(seed); let le = 0; const B = 2000;
  for (let b = 0; b < B; b++) {
    let s = 0, c = 0;
    for (let i = 0; i < ks.length; i++) { const g = days[ks[(r() * ks.length) | 0]]; for (const v of g) { s += v; c++; } }
    if (s / c <= 0) le++;
  }
  return le / B;
}
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); };
  const res = {};
  P('# Pro Scalper test: does the rule make money after costs, on coins and times it was not tuned on?');
  P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Data: ' + YEARS + ' years. Costs: 0.16% per round trip (fees + slippage). ONE setting fixed in advance: ATR 10, multiplier 2.5, TP 1.5R, SL at the band. Rule fixed before looking: a timeframe PASSES only if on the LATER 40% of time, both the first 100 coins and 100 FRESH coins (ranks 101-200) have at least 300 trades, profit factor >= 1.2, average net R > 0.05, and a day-block bootstrap gives p < 0.05. Other settings are shown for information only. Coins ranked by today\'s volume (survivorship caveat: coins that died are missing).');
  let trainSyms = [], freshSyms = [];
  if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); }
  else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  for (const tf of TFS) {
    const A = await loadData(trainSyms, tf, 1), F = await loadData(freshSyms, tf, 2);
    let tmin = Infinity, tmax = -Infinity;
    for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); }
    const cut = tmin + (tmax - tmin) * 0.6;
    P(''); P('## Timeframe ' + tf.iv + ' (coins loaded: ' + A.length + ' first group, ' + F.length + ' fresh)');
    const run = (P0, label, eligible) => {
      const ta = [].concat(...A.map(d => trades(d, P0))), tf2 = [].concat(...F.map(d => trades(d, P0)));
      const early = ta.filter(x => x.t < cut), later = ta.filter(x => x.t >= cut), fresh = tf2.filter(x => x.t >= cut);
      const se = stats(early), sl = stats(later), sf = stats(fresh);
      const pl = bootP(later, 11), pf = bootP(fresh, 12);
      const pass = eligible && sl.n >= 300 && sf.n >= 300 && sl.pf >= 1.2 && sf.pf >= 1.2 && sl.avg > 0.05 && sf.avg > 0.05 && pl < 0.05 && pf < 0.05;
      P('| ' + label + ' | ' + se.n + ' | ' + se.pf.toFixed(2) + ' | ' + sl.n + ' | ' + sl.win.toFixed(0) + '% | ' + sl.pf.toFixed(2) + ' | ' + sl.avg.toFixed(3) + ' | ' + pl.toFixed(3) + ' | ' + sf.n + ' | ' + sf.win.toFixed(0) + '% | ' + sf.pf.toFixed(2) + ' | ' + sf.avg.toFixed(3) + ' | ' + pf.toFixed(3) + ' | ' + (eligible ? (pass ? '**PASS**' : 'no') : 'info only') + ' |');
      return { label, early: se, later: sl, fresh: sf, pLater: pl, pFresh: pf, pass };
    };
    P('| Setting | early n | early PF | LATER n | LATER win | LATER PF | LATER avg R | p | FRESH n | FRESH win | FRESH PF | FRESH avg R | p | verdict |');
    P('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    const prim = run(PRIMARY, 'ATR10 x2.5, TP 1.5R (the rule)', true);
    const ex = EXTRA.map(e => run(e, 'ATR' + e.atr + ' x' + e.mult + ', TP ' + e.rr + 'R', false));
    res[tf.iv] = { verdict: prim.pass ? 'PASS' : 'NOT PROVEN', primary: prim, extra: ex };
    P(''); P('**' + tf.iv + ' verdict: ' + (prim.pass ? 'PASS' : 'NOT PROVEN') + '.** R = profit in units of the risk taken (distance from entry to SL). PF = total wins / total losses after costs.');
  }
  P(''); P('## Verdict summary');
  Object.keys(res).forEach(k => P('- ' + k + ': **' + res[k].verdict + '**'));
  P('A PASS means the rule made money after costs on later time and on fresh coins in history. It is still history: it needs a forward test (Paper Lab) before any real trust. NOT PROVEN means this rule did not clear the bar.');
  fs.writeFileSync('pstest.md', lines.join('\n') + '\n');
  fs.writeFileSync('pstest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, results: res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
