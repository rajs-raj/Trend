// Expert diary: runs every hour on GitHub Actions.
// 1) looks at the top coins (1h + 4h candles), 2) records every clear Expert call,
// 3) checks how old calls ended (target 1.5R or stop), 4) keeps a track record and
// slowly adjusts how much each reason is trusted (only after enough calls).
// Writes expert.json. No keys, no orders, public data only.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com').split(',');
const OUT = process.env.OUT || 'expert.json';
const NCOINS = +(process.env.NCOINS || 25);
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1 };
// every timeframe the user cares about; htf = the bigger timeframe used for the "big picture" trend of that chart
const TFS = {
  '15m': { ms: 900000, htf: '1h', exp: 96 }, '30m': { ms: 1800000, htf: '2h', exp: 96 },
  '1h': { ms: 3600000, htf: '4h', exp: 48 }, '2h': { ms: 7200000, htf: '8h', exp: 48 },
  '4h': { ms: 14400000, htf: '1d', exp: 30 }, '8h': { ms: 28800000, htf: '1d', exp: 30 },
  '1d': { ms: 86400000, htf: '1w', exp: 20 }, '3d': { ms: 259200000, htf: '1w', exp: 12 },
  '1w': { ms: 604800000, htf: '1w', exp: 8 }
};
const TFL = Object.keys(TFS);
const TP_R = 1.5, FEE = 0.002, MIN_LEARN = 60, MIN_FEAT = 30;
const FEATS = ['ema200', 'short', 'struct', 'rsi', 'sweep', 't4', 't1'];
const BASEW = { ema200: 1, short: 1, struct: 2, rsi: 1, sweep: 1, t4: 2, t1: 1 };

let hostI = 0, cool = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) {
  if (Date.now() < cool) throw new Error('cooldown');
  let last;
  for (let k = 0; k < HOSTS.length; k++) {
    const h = HOSTS[(hostI + k) % HOSTS.length];
    try {
      const r = await fetch(h + path);
      if (r.status === 418 || r.status === 429) { cool = Date.now() + 90000; throw new Error('rate limit ' + r.status); }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      hostI = (hostI + k) % HOSTS.length;
      return await r.json();
    } catch (e) { last = e; if (/rate limit/.test(e.message)) throw e; }
  }
  throw last;
}
async function klines(sym, iv, n) {
  const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=' + n);
  k.pop(); // drop the candle that is still forming
  return k.map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] }));
}

/* ---- indicators (same maths as the app's Expert) ---- */
function ema(src, len) { const a = 2 / (len + 1), out = []; let p = NaN; for (const v of src) { p = p !== p ? v : a * v + (1 - a) * p; out.push(p); } return out; }
function atr(B, n) { let s = 0, c = 0; for (let i = Math.max(1, B.length - n); i < B.length; i++) { const p = B[i - 1].c; s += Math.max(B[i].h - B[i].l, Math.abs(B[i].h - p), Math.abs(B[i].l - p)); c++; } return c ? s / c : 0; }
function rsi(cl, n) { if (cl.length < n + 2) return 50; let g = 0, l = 0; for (let i = cl.length - n; i < cl.length; i++) { const d = cl[i] - cl[i - 1]; if (d > 0) g += d; else l -= d; } return l === 0 ? 100 : 100 - 100 / (1 + g / l); }
function trendOf(cl) {
  if (cl.length < 120) return 0;
  const e50 = ema(cl, 50), e2 = ema(cl, 200), n = cl.length - 1, c = cl[n];
  if (c > e50[n] && e50[n] > e2[n] && e50[n] > e50[n - 10]) return 1;
  if (c < e50[n] && e50[n] < e2[n] && e50[n] < e50[n - 10]) return -1;
  return 0;
}
function liq(B) {
  const n = B.length, PL = 3, from = Math.max(0, n - 400), lv = [], sw = [];
  for (let j = from + PL; j < n - PL; j++) {
    let isH = true, isL = true;
    for (let q = j - PL; q <= j + PL; q++) { if (q === j) continue; if (B[q].h >= B[j].h) isH = false; if (B[q].l <= B[j].l) isL = false; }
    if (!isH && !isL) continue;
    const hi = isH, p = hi ? B[j].h : B[j].l; let end = -1, kind = 0;
    for (let k = j + PL + 1; k < n; k++) { if (hi ? B[k].h > p : B[k].l < p) { end = k; kind = hi ? (B[k].c < p ? -1 : 0) : (B[k].c > p ? 1 : 0); break; } }
    lv.push({ p, hi, i0: j, i1: end, kind });
    if (kind !== 0) sw.push({ i: end, dir: kind, p, i0: j });
  }
  return { lv, sw };
}

/* ---- one Expert read -> signed features ---- */
function read(B, t4, t1, mult) {
  const n = B.length; if (n < 210) return null;
  const cl = B.map(b => b.c), c = cl[n - 1], A = atr(B, 14);
  const e20 = ema(cl, 20), e50 = ema(cl, 50), e200 = ema(cl, 200), R = rsi(cl, 14), lq = liq(B);
  const f = { ema200: c > e200[n - 1] ? 1 : -1, short: 0, struct: 0, rsi: 0, sweep: 0, t4: t4 * 2, t1: t1 };
  if (e50[n - 1] > e20[n - 1] && c < e50[n - 1]) f.short = -1;
  else if (c > e20[n - 1] && e20[n - 1] > e50[n - 1]) f.short = 1;
  const H = lq.lv.filter(x => x.hi).slice(-2), L = lq.lv.filter(x => !x.hi).slice(-2);
  if (H.length === 2 && L.length === 2) {
    const hh = H[1].p > H[0].p, hl = L[1].p > L[0].p;
    if (hh && hl) f.struct = 2; else if (!hh && !hl) f.struct = -2;
  }
  if (R >= 70) { /* hot */ } else if (R <= 30) { /* cold */ } else if (R >= 55) f.rsi = 1; else if (R <= 45) f.rsi = -1;
  const rs = lq.sw.filter(s => s.i >= n - 6).slice(-1)[0];
  if (rs) f.sweep = rs.dir > 0 ? 1 : -1;
  let sc = 0; for (const k of FEATS) sc += f[k] * (mult[k] || 1);
  const sup = lq.lv.filter(x => !x.hi && x.i1 < 0 && x.p < c).sort((a, b) => b.p - a.p)[0];
  const res = lq.lv.filter(x => x.hi && x.i1 < 0 && x.p > c).sort((a, b) => a.p - b.p)[0];
  const ext = A > 0 ? (c - e50[n - 1]) / A : 0;
  return { c, A, R, sc, f, sup: sup ? sup.p : null, res: res ? res.p : null, ext, t: B[n - 1].t };
}

/* ---- stats ---- */
function stat(list) {
  const n = list.length; if (!n) return { n: 0, win: null, avgR: null, pf: null };
  let w = 0, s = 0, gp = 0, gl = 0;
  for (const x of list) { if (x.R > 0) { w++; gp += x.R; } else gl -= x.R; s += x.R; }
  return { n, win: +(100 * w / n).toFixed(1), avgR: +(s / n).toFixed(3), pf: gl > 0 ? +(gp / gl).toFixed(2) : (gp > 0 ? 99 : null) };
}
function learn(closed) {
  const mult = {}; for (const k of FEATS) mult[k] = 1;
  const all = stat(closed), res = { mult, active: false, n: closed.length, need: MIN_LEARN, feat: {} };
  for (const k of FEATS) {
    const sup = closed.filter(x => x.f && x.f[k] * x.side > 0), st = stat(sup);
    res.feat[k] = st;
    if (closed.length >= MIN_LEARN && st.n >= MIN_FEAT) {
      const lift = st.avgR - all.avgR, shrink = st.n / (st.n + 60);
      mult[k] = +Math.max(0.6, Math.min(1.4, 1 + shrink * Math.tanh(lift / 0.4) * 0.5)).toFixed(2);
      res.active = true;
    }
  }
  return res;
}


/* ---- proposals: Rocket suggests pausing a setup that keeps losing. Only suggests; the user approves in the app. ---- */
const MIN_REV = 30;
function segStat(list) {
  const n = list.length; if (n < MIN_REV) return null;
  let s = 0, q = 0, w = 0, gp = 0, gl = 0;
  for (const x of list) { s += x.R; q += x.R * x.R; if (x.R > 0) { w++; gp += x.R; } else gl -= x.R; }
  const m = s / n, sd = Math.sqrt(Math.max(0, q / n - m * m)) * Math.sqrt(n / (n - 1)), up = m + 1.28 * sd / Math.sqrt(n);
  return { n, win: +(100 * w / n).toFixed(0), avgR: +m.toFixed(2), pf: gl > 0 ? +(gp / gl).toFixed(2) : null, up: +up.toFixed(2) };
}
function review(closed, prev) {
  const out = [], segs = [];
  for (const tf of TFL) { segs.push({ id: 'tf:' + tf, tf, side: 0, label: tf + ' timeframe (dono side)' }); for (const sd of [1, -1]) segs.push({ id: 'tf:' + tf + '|side:' + sd, tf, side: sd, label: tf + (sd > 0 ? ' LONG' : ' SHORT') }); }
  for (const sd of [1, -1]) segs.push({ id: 'side:' + sd, tf: null, side: sd, label: 'Har timeframe par ' + (sd > 0 ? 'LONG' : 'SHORT') });
  for (const g of segs) {
    const st = segStat(closed.filter(c => (!g.tf || c.tf === g.tf) && (!g.side || c.side === g.side)));
    if (!st) continue;
    if (st.avgR < -0.1 && st.up < 0) { // losing, and even the optimistic 90% bound is below zero
      const old = (prev || []).find(p => p.id === g.id);
      out.push({ id: g.id, tf: g.tf, side: g.side, label: g.label, n: st.n, win: st.win, avgR: st.avgR, pf: st.pf, first: old ? old.first : Date.now(), text: g.label + ': ' + st.n + ' closed calls: only ' + st.win + '% won, average ' + st.avgR + 'R (after fees). Block new trades on this setup?' });
    }
  }
  return out.sort((a, b) => a.avgR - b.avgR).slice(0, 5);
}

async function main() {
  let D = { v: 1, open: [], closed: [], moodLog: [], days: [] };
  try { D = Object.assign(D, JSON.parse(fs.readFileSync(OUT, 'utf8'))); } catch (e) {}
  const mult = (D.learn && D.learn.mult) || Object.fromEntries(FEATS.map(k => [k, 1]));
  const now = Date.now();

  /* coin list */
  const tk = await api('/api/v3/ticker/24hr');
  let list = tk.filter(r => /USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, NCOINS).map(r => r.symbol);
  if (!list.includes('BTCUSDT')) list.unshift('BTCUSDT');

  const newCalls = [], tfUp = {}, tfDn = {}, tfN = {}; let up200 = 0, n200 = 0, btcTr = {}, fails = 0;
  for (const t of TFL) { tfUp[t] = 0; tfDn[t] = 0; tfN[t] = 0; }
  for (const sym of list) {
    try {
      const bars = {}, tr = {};
      for (const tf of TFL) {
        try { bars[tf] = await klines(sym, tf, 500); tr[tf] = trendOf(bars[tf].map(b => b.c)); } catch (e) { if (/rate limit|cooldown/.test(e.message)) throw e; bars[tf] = []; tr[tf] = null; }
        await sleep(100);
      }
      for (const tf of TFL) if (tr[tf] !== null && bars[tf].length >= 120) { tfN[tf]++; if (tr[tf] > 0) tfUp[tf]++; if (tr[tf] < 0) tfDn[tf]++; }
      if (sym === 'BTCUSDT') for (const tf of TFL) btcTr[tf] = tr[tf];
      if (bars['4h'].length > 200) { n200++; const e = ema(bars['4h'].map(b => b.c), 200); if (bars['4h'][bars['4h'].length - 1].c > e[e.length - 1]) up200++; }
      /* resolve old calls of this coin */
      for (const c of D.open.filter(x => x.sym === sym && !x.done)) {
        const B = bars[c.tf]; if (!B || !B.length) continue; let out = null, R = 0, bi = 0;
        for (const b of B) {
          if (b.t < c.t) continue; bi++;
          const slHit = c.side > 0 ? b.l <= c.sl : b.h >= c.sl, tpHit = c.side > 0 ? b.h >= c.tp : b.l <= c.tp;
          if (slHit) { out = 'SL'; R = -1; break; }
          if (tpHit) { out = 'TP'; R = TP_R; break; }
          if (bi >= TFS[c.tf].exp) { out = 'EXP'; R = Math.max(-1, Math.min(TP_R, (b.c - c.entry) * c.side / c.risk)); break; }
        }
        if (out) { c.out = out; c.R = +(R - FEE * c.entry / c.risk).toFixed(3); c.closedAt = now; c.done = true; }
      }
      /* new calls on every timeframe */
      for (const tf of TFL) {
        const B = bars[tf]; if (B.length < 210) continue;
        const t4 = tr[TFS[tf].htf], t1 = tr[tf]; if (t4 === null || t1 === null) continue;
        const r = read(B, t4, t1, mult); if (!r) continue;
        const side = r.sc >= 4 ? 1 : r.sc <= -4 ? -1 : 0; if (!side) continue;
        if ((side > 0 && (r.R >= 70 || r.ext > 4)) || (side < 0 && (r.R <= 30 || r.ext < -4))) continue; // too stretched: Expert says wait
        const lvl = side > 0 ? r.sup : r.res; if (lvl == null) continue;
        const sl = side > 0 ? lvl - 0.25 * r.A : lvl + 0.25 * r.A, risk = Math.abs(r.c - sl);
        if (risk < 0.3 * r.A || risk > 3 * r.A) continue;
        if (D.open.some(x => !x.done && x.sym === sym && x.tf === tf)) continue;
        const tCall = r.t + TFS[tf].ms;
        newCalls.push({ id: sym + '|' + tf + '|' + tCall, sym, tf, side, t: tCall, entry: r.c, sl: +sl.toPrecision(8), risk: +risk.toPrecision(6), tp: +(r.c + side * TP_R * risk).toPrecision(8), score: +r.sc.toFixed(1), f: r.f });
      }
    } catch (e) { fails++; console.log('skip', sym, e.message); if (/rate limit|cooldown/.test(e.message)) break; }
  }
  const stillOpen = D.open.filter(c => !c.done);
  D.closed = D.closed.concat(D.open.filter(c => c.done)).slice(-600);
  D.open = stillOpen.concat(newCalls).slice(-300);
  console.log('resolved', D.open.length, 'open', newCalls.length, 'new calls', fails, 'fails');

  /* learning + stats */
  D.learn = learn(D.closed);
  D.proposals = review(D.closed, D.proposals);
  const last30 = D.closed.filter(c => c.closedAt > now - 30 * 86400000);
  D.stats = { all: stat(D.closed), byTf: Object.fromEntries(TFL.map(t => [t, stat(D.closed.filter(c => c.tf === t))])), long: stat(D.closed.filter(c => c.side > 0)), short: stat(D.closed.filter(c => c.side < 0)), last30: stat(last30) };

  /* market mood */
  const b200 = n200 ? Math.round(100 * up200 / n200) : null;
  const nl = D.open.filter(c => !c.done && c.side > 0).length, ns = D.open.filter(c => !c.done && c.side < 0).length;
  const word = { 1: 'up', '-1': 'down', 0: 'sideways' };
  const tfmap = {}; for (const t of TFL) tfmap[t] = { n: tfN[t], up: tfN[t] ? Math.round(100 * tfUp[t] / tfN[t]) : null, down: tfN[t] ? Math.round(100 * tfDn[t] / tfN[t]) : null };
  let text = 'Not enough data.';
  if (b200 !== null) text = (b200 >= 65 ? 'Market strong: most coins are above the 4h 200-EMA.' : b200 <= 35 ? 'Market weak: most coins are below the 4h 200-EMA.' : 'Market mixed: some coins above, some below.') + ' BTC 4h ' + word[btcTr['4h']] + ', 1h ' + word[btcTr['1h']] + ', 1d ' + word[btcTr['1d']] + '.';
  D.mood = { t: now, btc: btcTr, b200, open_long: nl, open_short: ns, tfmap, text };
  D.moodLog = (D.moodLog || []).concat([{ t: now, btc4h: btcTr['4h'], b200, nl, ns }]).slice(-96);
  const day = new Date(now + 19800000).toISOString().slice(0, 10);
  const dd = (D.days || []).filter(x => x.d !== day);
  dd.push({ d: day, btc4h: btcTr['4h'], b200, closed_today: D.closed.filter(c => new Date(c.closedAt + 19800000).toISOString().slice(0, 10) === day).length, stats: D.stats.last30 });
  D.days = dd.slice(-30);
  D.updated = new Date(now).toISOString(); D.coins = list.length;
  fs.writeFileSync(OUT, JSON.stringify(D));
  console.log('mood:', text, '| calls closed', D.closed.length, '| learning active', D.learn.active);
}
main().catch(e => { console.error('FAIL', e.message); process.exit(1); });
