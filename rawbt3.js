// RAW agents backtest, part 3: does a market-regime filter help? Two filters declared in advance. Writes rawbt3.md.
// It replays the EXACT agent code of the app (raw_mod.js, same file the app ships) on a year of real Binance 1h candles (4h built from them).
// Honest design: entry at the OPEN of the candle after the signal, stop checked first, the app's own fee (0.3% round trip), time exit after 24 candles,
// a random-entry control with the same stops and number of trades, two time halves, two coin groups, a bootstrap that resamples whole days.
// Rules are the frozen v1 rules. Nothing is tuned on these results.
const fs = require('fs');
const src = fs.readFileSync(process.env.RAWMOD || './raw_mod.js', 'utf8');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 365);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 90), REPS = +(process.env.REPS || 20), COOL = 6, WIN = 150;
const OUT = process.env.OUT || 'rawbt3.md';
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
  /* regime data: for each timeframe, per timestamp, how many coins are above their EMA50, and the BTC trend */
  const ema = (c, n) => { const k = 2 / (n + 1), o = new Array(c.length); let v = c[0]; for (let i = 0; i < c.length; i++) { v = i ? c[i] * k + v * (1 - k) : c[0]; o[i] = v; } return o; };
  const breadth = { 3600000: new Map(), 14400000: new Map() }, btcReg = { 3600000: new Map(), 14400000: new Map() };
  const series = data.map(d => [[d.B, 3600000], [agg4(d.B), 14400000]]);
  series.forEach((pair, idx) => pair.forEach(([B, ms]) => {
    if (B.length < 80) return; const cl = B.map(b => b.c), e50 = ema(cl, 50), e20 = ema(cl, 20);
    for (let i = 60; i < B.length; i++) { const m = breadth[ms], v = m.get(B[i].t) || [0, 0]; v[1]++; if (cl[i] > e50[i]) v[0]++; m.set(B[i].t, v);
      if (data[idx].sym === 'BTCUSDT') btcReg[ms].set(B[i].t, cl[i] > e50[i] && e20[i] > e50[i] ? 1 : (cl[i] < e50[i] && e20[i] < e50[i] ? -1 : 0)); }
  }));
  const reg = (t, ms) => { const v = breadth[ms].get(t); return { br: v && v[1] >= 30 ? v[0] / v[1] : null, btc: btcReg[ms].has(t) ? btcReg[ms].get(t) : null }; };
  const FILTERS = [
    ['F1 breadth: long only if at least 70% of coins are above their EMA50, short only if at most 30%', (r, d) => r.br !== null && (d === 1 ? r.br >= 0.7 : r.br <= 0.3)],
    ['F2 BTC trend: long only if BTC is above a rising stack (close > EMA50, EMA20 > EMA50), short only in the mirror', (r, d) => r.btc !== null && r.btc === d]];
  let k = 0;
  data.forEach((d, idx) => {
    [[d.B, 3600000], [agg4(d.B), 14400000]].forEach(([B, ms]) => {
      if (B.length < WIN + 60) return;
      const r = replay(B, ms, idx); atrs.push({ B, ms, ci: idx, atr: r.atr });
      STREAMS.forEach(s => r.sig[s[1]].forEach(x => sigs[s[1]].push({ B, ms, ci: idx, i: x.i, d: x.d, A: x.A, rg: reg(B[x.i].t, ms) })));
    });
    k++; if (k % 10 === 0) console.log('replayed', k, '/', data.length);
  });
  const t0 = Math.min.apply(null, data.map(d => d.B[0].t)), t1 = Math.max.apply(null, data.map(d => d.B[d.B.length - 1].t));
  const mid = (t0 + t1) / 2, half = t => t.et < mid ? 0 : 1;
  const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
  P('# RAW agents backtest, part 3: does a market-regime filter help?');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins loaded. 1h candles, 4h built from them, ' + DAYS + ' days, ' + new Date(t0).toISOString().slice(0, 10) + ' to ' + new Date(t1).toISOString().slice(0, 10) + '.');
  P('Same agents, same signals, same entry (open of the next candle), stop 1.5 ATR, target 2.25 ATR, cost ' + (RWFEE * 100) + '% round trip. The regime is read at the close of the signal candle (no look-ahead). Exactly two filters were declared before running.');
  P('The fair comparison is against RANDOM entries that obey the same filter (same side rule, same number of trades). A filter alone can look good just because it follows the trend.');
  P('7 streams x 2 filters = 14 combinations. One passing by luck is possible: a pass is a lead, never proof.\n');
  /* how often is each regime on? */
  P('## How often is the market in each regime?');
  [3600000, 14400000].forEach(ms => { let n = 0, hi = 0, lo = 0, up = 0, dn = 0, nb = 0; breadth[ms].forEach((v, t) => { if (v[1] < 30) return; n++; const b = v[0] / v[1]; if (b >= 0.7) hi++; if (b <= 0.3) lo++; }); btcReg[ms].forEach(v => { nb++; if (v === 1) up++; if (v === -1) dn++; });
    P((ms === 3600000 ? '1h' : '4h') + ': breadth at least 70% for ' + (100 * hi / n).toFixed(1) + '% of the time, at most 30% for ' + (100 * lo / n).toFixed(1) + '%. BTC in an up stack ' + (100 * up / nb).toFixed(1) + '%, down stack ' + (100 * dn / nb).toFixed(1) + '%.'); });
  let anyPass = false;
  FILTERS.forEach((F, fi) => {
    const all = {}, base = {}, plan = {};
    STREAMS.forEach(s => { all[s[1]] = []; base[s[1]] = []; plan[s[1]] = {}; });
    STREAMS.forEach(s => sigs[s[1]].forEach(x => {
      const tb = trade(x.B, x.i, x.d, x.A, x.ms); if (!tb) return; tb.ci = x.ci; tb.g = x.ci % 2; base[s[1]].push(tb);
      if (!F[1](x.rg, x.d)) return;
      const t = Object.assign({}, tb); all[s[1]].push(t); const kk = x.ci + '|' + x.ms; plan[s[1]][kk] = (plan[s[1]][kk] || 0) + 1; }));
    if (process.env.TEST_PLANT_R) Object.keys(all).forEach(x => all[x].forEach(t => { t.r += +process.env.TEST_PLANT_R; }));
    P('\n## ' + F[0]);
    P('| Stream | Trades without filter | PF without filter | Trades with filter | Win % | PF with filter | Avg R | 1st half PF | 2nd half PF |'); P('|---|---|---|---|---|---|---|---|---|');
    STREAMS.forEach(s => { const T = all[s[1]], a = stats(T), b0 = stats(base[s[1]]), h1 = stats(T.filter(t => half(t) === 0)), h2 = stats(T.filter(t => half(t) === 1)); P('| ' + s[0] + ' | ' + b0.n + ' | ' + b0.pf + ' | ' + a.n + ' | ' + a.win + ' | ' + a.pf + ' | ' + a.avgR + ' | ' + h1.pf + ' | ' + h2.pf + ' |'); });
    /* random entries that obey the same filter */
    const vres = []; const ctrlLines = [];
    STREAMS.forEach(s => {
      const pf = [], av = [];
      for (let r = 0; r < REPS; r++) {
        const T = [];
        atrs.forEach(a => { const c = plan[s[1]][a.ci + '|' + a.ms] || 0; if (!c) return; const valid = [];
          for (let i = WIN; i < a.B.length - 27; i++) if (a.atr[i] > 0) { const rg = reg(a.B[i].t, a.ms), ok = []; if (F[1](rg, 1)) ok.push(1); if (F[1](rg, -1)) ok.push(-1); if (ok.length) valid.push([i, ok]); }
          for (let j = 0; j < c && valid.length; j++) { const v = valid[Math.floor(rnd() * valid.length)], d = v[1][Math.floor(rnd() * v[1].length)], t = trade(a.B, v[0], d, a.atr[v[0]], a.ms); if (t) { t.ci = a.ci; T.push(t); } } });
        const st = stats(T); pf.push(st.pf); av.push(st.avgR);
      }
      pf.sort((x, y) => x - y); av.sort((x, y) => x - y);
      ctrlLines.push(s[0] + ': random entries with the same filter: PF median ' + q(pf, 0.5) + ', 95th percentile ' + q(pf, 0.95) + '; avg R median ' + q(av, 0.5) + ', 95th percentile ' + q(av, 0.95));
      const T = all[s[1]], a = stats(T), h1 = stats(T.filter(t => half(t) === 0)), h2 = stats(T.filter(t => half(t) === 1)), gA = stats(T.filter(t => t.g === 0)), gB = stats(T.filter(t => t.g === 1));
      const lowH2 = bootLow(T.filter(t => half(t) === 1), 0.0033, 2000), lowGB = bootLow(T.filter(t => t.g === 1), 0.0033, 2000);
      const checks = [
        ['at least 300 trades', a.n >= 300, a.n], ['profit factor at least 1.2', a.pf >= 1.2, a.pf],
        ['average R above 0 in both time halves', h1.avgR > 0 && h2.avgR > 0, h1.avgR + ' / ' + h2.avgR],
        ['average R above 0 in both coin groups', gA.avgR > 0 && gB.avgR > 0, gA.avgR + ' / ' + gB.avgR],
        ['2nd half lower 99.67% bound above 0', lowH2 > 0, isFinite(lowH2) ? lowH2.toFixed(3) : 'n/a'],
        ['coin group B lower 99.67% bound above 0', lowGB > 0, isFinite(lowGB) ? lowGB.toFixed(3) : 'n/a'],
        ['beats random entries with the same filter (PF, 95th percentile)', a.pf > q(pf, 0.95), a.pf + ' vs ' + q(pf, 0.95)],
        ['beats random entries with the same filter (avg R, 95th percentile)', a.avgR > q(av, 0.95), a.avgR + ' vs ' + q(av, 0.95)]];
      const ok = checks.every(x => x[1]); if (ok) anyPass = true;
      vres.push('\n### ' + F[0].split(' ')[0] + ' · ' + s[0] + ': ' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '\n' + checks.map(x => (x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')').join('\n'));
    });
    P('\n**Random-entry control (same filter)**'); ctrlLines.forEach(l => P(l));
    P('\n**Verdicts for this filter**'); vres.forEach(v => P(v)); P('');
  });
  P('\n**' + (anyPass ? 'At least one stream and filter passed every check. That is a lead, not proof (14 combinations were tested). Confirm it in the forward test for 100+ trades before any real money.' : 'NO stream passed with either filter. A market-regime filter did not create an edge on this data. Do not trade these with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main, stats, trade, agg4 };
