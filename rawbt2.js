// RAW agents backtest, part 2: three stop/target variants declared in advance + a stop-hit table. Writes rawbt2.md.
// It replays the EXACT agent code of the app (raw_mod.js, same file the app ships) on a year of real Binance 1h candles (4h built from them).
// Honest design: entry at the OPEN of the candle after the signal, stop checked first, the app's own fee (0.3% round trip), time exit after 24 candles,
// a random-entry control with the same stops and number of trades, two time halves, two coin groups, a bootstrap that resamples whole days.
// Rules are the frozen v1 rules. Nothing is tuned on these results.
const fs = require('fs');
const src = fs.readFileSync(process.env.RAWMOD || './raw_mod.js', 'utf8');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 365);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 90), REPS = +(process.env.REPS || 20), COOL = 6, WIN = 150;
const OUT = process.env.OUT || 'rawbt2.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,RWUSD:1,USDT:1,GBP:1,TRY:1,BRL:1,ARS:1,PAXG:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 98765; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
/* load the app's own agent code */
const win = {}; const store = {};
const R = new Function('$', 'esc', 'COOL', 'S', 'COIN', 'TFS', 'TFI', 'api', 'labStat', 'FL', 'flShut', 'document', 'window', 'localStorage', 'setTimeout', 'setInterval', 'LAB', 'RK', 'SYM', 'fetch', src + ';return window.__raw;')(
  () => ({ hidden: true, innerHTML: '' }), x => String(x), 0, { bars: [] }, 'BTC', [['1h', 3600]], 0, () => Promise.resolve([]), () => ({}), { open: false }, () => {},
  { hidden: false, getElementById: () => null }, win, { getItem: () => null, setItem: () => {} }, () => 0, () => 0, { tr: [] }, 0, 'BTCUSDT', () => Promise.reject(1));
const RWFEE = 0.003, RWSLA = 1.5, RWTPA = 2.25, RWMINSL = 0.004;

async function api(path) {
  let last = null;
  for (let round = 0; round < 3; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (r.status === 429 || r.status === 418) { await sleep(3000 * (round + 1)); continue; } if (!r.ok) { last = new Error('http ' + r.status); continue; } return await r.json(); }
    catch (e) { last = e; await sleep(400); }
  }
  throw last || new Error('api failed');
}
async function loadCoin(sym) {
  const start = Date.now() - DAYS * 86400000; let end = Date.now(), rows = [];
  for (let guard = 0; guard < 40; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1h&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const B = [], seen = new Set(), now = Date.now();
  rows.forEach(x => { const t = +x[0]; if (seen.has(t) || t < start || +x[6] >= now) return; seen.add(t); const o = +x[1], h = +x[2], l = +x[3], c = +x[4];
    if (!isFinite(o) || !isFinite(h) || !isFinite(l) || !isFinite(c) || h < l || c <= 0) return;
    B.push({ t, o, h, l, c, v: +x[5] || 0, bv: +x[9] || 0 }); });
  B.sort((a, b) => a.t - b.t);
  return B;
}
function agg4(B) {
  const out = [], M = 14400000; let cur = null, n = 0;
  B.forEach(b => { const k = b.t - (b.t % M); if (!cur || cur.t !== k) { if (cur && n === 4) out.push(cur); cur = { t: k, o: b.o, h: b.h, l: b.l, c: b.c, v: b.v, bv: b.bv }; n = 1; }
    else { cur.h = Math.max(cur.h, b.h); cur.l = Math.min(cur.l, b.l); cur.c = b.c; cur.v += b.v; cur.bv += b.bv; n++; } });
  if (cur && n === 4) out.push(cur);
  return out;
}
/* one trade, resolved by the app's own resolve(): entry at the next open, stop first, gap exits at the open, time exit after 24 candles */
function trade(B, i, d, A, ms, SLA, TPA, noguard) {
  SLA = SLA || RWSLA; TPA = TPA || RWTPA;
  const nb = B[i + 1]; if (!nb || !(A > 0)) return null;
  const e = nb.o, risk = SLA * A;
  if (!(e > 0) || (!noguard && risk / e < RWMINSL)) return null;
  const sl = e - d * risk, tp = e + d * TPA * A;
  if (d === 1 ? (e <= sl || e >= tp) : (e >= sl || e <= tp)) return null;
  const t = { dir: d, e, sl, tp, bar: B[i].t, st: 'open' };
  const seg = B.slice(i + 1, i + 1 + 26); R.resolve(t, seg, ms);
  if (t.st !== 'closed') return null;           // not enough later candles to finish: skip
  return { r: t.R, et: nb.t, xt: t.t1, d };
}
function stats(T) {
  const n = T.length; if (!n) return { n: 0, win: 0, pf: 0, avgR: 0, totR: 0, dd: 0 };
  let gp = 0, gl = 0, w = 0, tot = 0; T.forEach(t => { if (t.r > 0) { gp += t.r; w++; } else gl -= t.r; tot += t.r; });
  const S = T.slice().sort((a, b) => a.xt - b.xt); let cum = 0, pk = 0, dd = 0; S.forEach(t => { cum += t.r; if (cum > pk) pk = cum; if (pk - cum > dd) dd = pk - cum; });
  return { n, win: +(100 * w / n).toFixed(1), pf: gl > 0 ? +(gp / gl).toFixed(2) : (gp > 0 ? 99 : 0), avgR: +(tot / n).toFixed(3), totR: +tot.toFixed(1), dd: +dd.toFixed(1) };
}
function bootLow(T, q, reps) {
  if (T.length < 20) return NaN;
  const days = {}; T.forEach(t => { const k = Math.floor(t.et / 86400000); (days[k] = days[k] || []).push(t.r); });
  const D = Object.values(days), res = [];
  for (let r = 0; r < reps; r++) { let s = 0, c = 0; for (let k = 0; k < D.length; k++) { const x = D[Math.floor(rnd() * D.length)]; for (let q2 = 0; q2 < x.length; q2++) s += x[q2]; c += x.length; } res.push(c ? s / c : 0); }
  res.sort((a, b) => a - b); return res[Math.floor(q * res.length)];
}
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const STREAMS = [
  ['Flow + Momentum agree', 'both'], ['Flow alone', 'W'], ['Momentum alone', 'M'], ['Liquidity alone', 'L'],
  ['Rakshak (all 3 agree)', 'R'], ['Arjun (Flow+Momentum, Liquidity not against)', 'A'], ['Vikram (any 2 of 3)', 'V']];

/* replay one coin on one timeframe: returns the signals per stream (bar, side, ATR) and the ATR per bar. Signals do not depend on stop or target. */
function replay(B, ms, ci) {
  const sig = {}, last = {}, atr = new Array(B.length).fill(0);
  STREAMS.forEach(s => { sig[s[1]] = []; });
  for (let i = WIN - 1; i < B.length - 27; i++) {
    const rd = R.read(B.slice(i - WIN + 1, i + 1)); atr[i] = rd.A;
    if (!(rd.A > 0)) continue;
    const dp = R.deputies(rd.w.v, rd.m.v, rd.l.v), vd = rd.vd, calls = [];
    if (vd.cls === 'both' || vd.cls === 'W' || vd.cls === 'M' || vd.cls === 'L') calls.push([vd.cls, vd.dir]);
    if (dp.R) calls.push(['R', dp.R]); if (dp.A) calls.push(['A', dp.A]); if (dp.V) calls.push(['V', dp.V]);
    calls.forEach(c => {
      if (!c[1]) return; const key = c[0] + '|' + c[1];
      if (last[key] !== undefined && i - last[key] < COOL) return;
      last[key] = i; sig[c[0]].push({ i, d: c[1], A: rd.A });
    });
  }
  return { sig, atr };
}
const VARIANTS = [['V1 current: stop 1.5 ATR, target 2.25 ATR (1.5 : 1)', 1.5, 2.25], ['V2: stop 1.5 ATR, target 3.0 ATR (2 : 1)', 1.5, 3.0], ['V3: stop 1.5 ATR, target 4.5 ATR (3 : 1)', 1.5, 4.5]];
async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let B = []; try { B = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 10 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, B }; });
  const data = loaded.filter(d => d.B.length >= 2500);
  const sigs = {}, atrs = [];
  STREAMS.forEach(s => { sigs[s[1]] = []; });
  let k = 0;
  data.forEach((d, idx) => {
    [[d.B, 3600000], [agg4(d.B), 14400000]].forEach(([B, ms]) => {
      if (B.length < WIN + 60) return;
      const r = replay(B, ms, idx); atrs.push({ B, ms, ci: idx, atr: r.atr });
      STREAMS.forEach(s => r.sig[s[1]].forEach(x => sigs[s[1]].push({ B, ms, ci: idx, i: x.i, d: x.d, A: x.A })));
    });
    k++; if (k % 10 === 0) console.log('replayed', k, '/', data.length);
  });
  const t0 = Math.min.apply(null, data.map(d => d.B[0].t)), t1 = Math.max.apply(null, data.map(d => d.B[d.B.length - 1].t));
  const mid = (t0 + t1) / 2, half = t => t.et < mid ? 0 : 1;
  const f = s => s.n + ' trades · win ' + s.win + '% · PF ' + s.pf + ' · avg ' + s.avgR + 'R · total ' + s.totR + 'R · max drawdown ' + s.dd + 'R';
  const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
  P('# RAW agents backtest, part 2: stop and target variants');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins loaded (top by volume today: small optimistic bias). 1h candles, 4h built from them, ' + DAYS + ' days, ' + new Date(t0).toISOString().slice(0, 10) + ' to ' + new Date(t1).toISOString().slice(0, 10) + '.');
  P('Same agents, same signals, same entry (open of the next candle), same cost (' + (RWFEE * 100) + '% round trip), time exit after 24 candles. ONLY the stop and target distance change. Exactly three variants were declared before running, so nothing is picked from a long list.');
  P('Still, 7 streams x 3 variants = 21 combinations. One passing by luck is possible: a pass is a lead, never proof.\n');
  /* A. stop-hit table: random entries, no target, information only */
  P('## A. How often is a stop hit? (random entries, no target, 24 candles, information only)');
  P('| Stop distance | Trades | Stop hit % | Ended by time % | Avg R | Stop as % of price (median) |'); P('|---|---|---|---|---|---|');
  const pick = [];
  atrs.forEach(a => { for (let j = 0; j < 400; j++) { const v = []; const i = WIN + Math.floor(rnd() * Math.max(1, a.B.length - WIN - 28)); if (a.atr[i] > 0) pick.push({ a, i, d: rnd() < 0.5 ? 1 : -1 }); } });
  [0.33, 1, 1.5, 2, 3, 4].forEach(m => {
    let n = 0, sl = 0, tm = 0, sum = 0; const pc = [];
    pick.forEach(p => { const nb = p.a.B[p.i + 1]; if (!nb) return; const risk = m * p.a.atr[p.i]; const e = nb.o; const t = { dir: p.d, e, sl: e - p.d * risk, tp: e + p.d * 1000 * p.a.atr[p.i], bar: p.a.B[p.i].t, st: 'open' };
      R.resolve(t, p.a.B.slice(p.i + 1, p.i + 27), p.a.ms); if (t.st !== 'closed') return; n++; sum += t.R; if (t.why === 'SL') sl++; else tm++; pc.push(risk / e * 100); });
    pc.sort((x, y) => x - y);
    P('| ' + m + ' ATR | ' + n + ' | ' + (100 * sl / n).toFixed(1) + ' | ' + (100 * tm / n).toFixed(1) + ' | ' + (sum / n).toFixed(3) + ' | ' + q(pc, 0.5).toFixed(2) + '% |');
  });
  P('A far stop is hit less often, but each loss is bigger. Costs of ' + (RWFEE * 100) + '% weigh most on small stops (the 0.33 ATR row is shown only so you can see that).\n');
  /* B. variants */
  let anyPass = false;
  VARIANTS.forEach((V, vi) => {
    const all = {}, plan = {};
    STREAMS.forEach(s => { all[s[1]] = []; plan[s[1]] = {}; });
    STREAMS.forEach(s => sigs[s[1]].forEach(x => { const t = trade(x.B, x.i, x.d, x.A, x.ms, V[1], V[2]); if (t) { t.ci = x.ci; t.g = x.ci % 2; t.tf = x.ms === 3600000 ? '1h' : '4h'; all[s[1]].push(t); const kk = x.ci + '|' + x.ms; plan[s[1]][kk] = (plan[s[1]][kk] || 0) + 1; } }));
    if (process.env.TEST_PLANT_R) Object.keys(all).forEach(x => all[x].forEach(t => { t.r += +process.env.TEST_PLANT_R; }));
    P('## B' + (vi + 1) + '. ' + V[0]);
    P('| Stream | Trades | Win % | PF | Avg R | Total R | 1st half PF | 2nd half PF |'); P('|---|---|---|---|---|---|---|---|');
    STREAMS.forEach(s => { const T = all[s[1]], a = stats(T), h1 = stats(T.filter(t => half(t) === 0)), h2 = stats(T.filter(t => half(t) === 1)); P('| ' + s[0] + ' | ' + a.n + ' | ' + a.win + ' | ' + a.pf + ' | ' + a.avgR + ' | ' + a.totR + ' | ' + h1.pf + ' | ' + h2.pf + ' |'); });
    const vres = [];
    STREAMS.forEach(s => {
      const pf = [], av = [];
      for (let r = 0; r < REPS; r++) {
        const T = [];
        atrs.forEach(a => { const c = plan[s[1]][a.ci + '|' + a.ms] || 0, valid = []; for (let i = WIN; i < a.B.length - 27; i++) if (a.atr[i] > 0) valid.push(i);
          for (let j = 0; j < c && valid.length; j++) { const i = valid[Math.floor(rnd() * valid.length)], d = rnd() < 0.5 ? 1 : -1, t = trade(a.B, i, d, a.atr[i], a.ms, V[1], V[2]); if (t) { t.ci = a.ci; T.push(t); } } });
        const st = stats(T); pf.push(st.pf); av.push(st.avgR);
      }
      pf.sort((x, y) => x - y); av.sort((x, y) => x - y);
      const T = all[s[1]], a = stats(T), h1 = stats(T.filter(t => half(t) === 0)), h2 = stats(T.filter(t => half(t) === 1)), gA = stats(T.filter(t => t.g === 0)), gB = stats(T.filter(t => t.g === 1));
      const lowH2 = bootLow(T.filter(t => half(t) === 1), 0.0033, 2000), lowGB = bootLow(T.filter(t => t.g === 1), 0.0033, 2000);
      const checks = [
        ['at least 300 trades', a.n >= 300, a.n], ['profit factor at least 1.2', a.pf >= 1.2, a.pf],
        ['average R above 0 in both time halves', h1.avgR > 0 && h2.avgR > 0, h1.avgR + ' / ' + h2.avgR],
        ['average R above 0 in both coin groups', gA.avgR > 0 && gB.avgR > 0, gA.avgR + ' / ' + gB.avgR],
        ['2nd half lower 99.67% bound above 0', lowH2 > 0, isFinite(lowH2) ? lowH2.toFixed(3) : 'n/a'],
        ['coin group B lower 99.67% bound above 0', lowGB > 0, isFinite(lowGB) ? lowGB.toFixed(3) : 'n/a'],
        ['beats random entries (PF, 95th percentile)', a.pf > q(pf, 0.95), a.pf + ' vs ' + q(pf, 0.95)],
        ['beats random entries (avg R, 95th percentile)', a.avgR > q(av, 0.95), a.avgR + ' vs ' + q(av, 0.95)]];
      const ok = checks.every(x => x[1]); if (ok) anyPass = true;
      vres.push('\n### ' + V[0].split(':')[0] + ' · ' + s[0] + ': ' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '\n' + checks.map(x => (x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')').join('\n'));
    });
    P('\n**Verdicts for this variant**'); vres.forEach(v => P(v)); P('');
  });
  P('\n**' + (anyPass ? 'At least one stream and variant passed every check. That is a lead, not proof (21 combinations were tested). Confirm it in the forward test for 100+ trades before any real money.' : 'NO stream passed in any variant. Changing stop and target did not create an edge on this data. Do not trade these with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main, stats, trade, agg4 };
