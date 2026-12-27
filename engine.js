// Signal Engine backtest. Runs on GitHub Actions (manual button). Writes engine.md.
// Tests the rules in engine_core.js on real Binance 15m candles. Rules are fixed in that file BEFORE this test is run.
// Honest design: next-candle-open entry, stop checked first inside a candle, fees and slippage charged, a random-entry control with the same
// stops and targets, two time halves, two coin groups, and a bootstrap that resamples whole days (trades on the same day are not independent).
const fs = require('fs');
const C = require('./engine_core.js');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 365);
const FEE = +(process.env.FEE || 0.10);       // percent per side, fee plus slippage, charged on every entry and every exit
const MAXHOLD = +(process.env.MAXHOLD || 96); // candles (24 hours at 15m)
const BASE = 900000, PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 90), REPS = +(process.env.REPS || 30);
const OUT = process.env.OUT || 'engine.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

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
  for (let guard = 0; guard < 60; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=15m&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const B = [], seen = new Set();
  rows.forEach(x => { const t = +x[0]; if (seen.has(t) || t < start) return; seen.add(t); const o = +x[1], h = +x[2], l = +x[3], c = +x[4];
    if (!isFinite(o) || !isFinite(h) || !isFinite(l) || !isFinite(c) || h < l || c <= 0) return;
    B.push({ t, o, h, l, c, v: +x[5] || 0, bv: +x[9] || 0 }); });
  B.sort((a, b) => a.t - b.t);
  return B;
}
/* one trade. Entry = open of the next candle. Three equal parts leave at 1.5R, 2.5R, 3.5R. After the first target the stop moves to entry,
   after the second to the first target. If a candle touches the stop and a target, the stop is assumed first. Costs in R are included. */
function sim(B, s) {
  const e0 = B[s.i + 1]; if (!e0) return null;
  const d = s.d, en = e0.o, risk = Math.abs(en - s.sl), fee = FEE / 100;
  if (!(risk > 0) || risk > 6 * s.atr) return null;
  if (d === 1 ? (en <= s.sl || en >= s.tp[0]) : (en >= s.sl || en <= s.tp[0])) return null;
  let stop = s.sl, stage = 0, got = 0, done = 0, exitI = s.i + 1, exitPx = en, cost = en * fee;
  const take = (px, frac) => { got += frac * (px - en) * d; done += frac; cost += frac * px * fee; };
  for (let j = s.i + 1; j < B.length && j <= s.i + 1 + MAXHOLD; j++) {
    const b = B[j]; exitI = j;
    if (d === 1 ? b.l <= stop : b.h >= stop) { take(stop, 1 - done); break; }
    while (stage < 3 && (d === 1 ? b.h >= s.tp[stage] : b.l <= s.tp[stage])) { take(s.tp[stage], 1 / 3); stage++; stop = stage === 1 ? en : stage === 2 ? s.tp[0] : stop; }
    if (stage >= 3) { done = 1; break; }
    if (j === s.i + 1 + MAXHOLD || j === B.length - 1) { take(b.c, 1 - done); break; }
  }
  if (done < 0.999) take(B[exitI].c, 1 - done);
  return { r: (got - cost) / risk, et: e0.t, xt: B[exitI].t, d, sc: s.score, st: stage };
}
function stats(T) {
  const n = T.length; if (!n) return { n: 0, win: 0, pf: 0, avgR: 0, totR: 0, dd: 0, sharpe: 0 };
  let gp = 0, gl = 0, w = 0, tot = 0; T.forEach(t => { if (t.r > 0) { gp += t.r; w++; } else gl -= t.r; tot += t.r; });
  const S = T.slice().sort((a, b) => a.xt - b.xt); let cum = 0, pk = 0, dd = 0; S.forEach(t => { cum += t.r; if (cum > pk) pk = cum; if (pk - cum > dd) dd = pk - cum; });
  const day = {}; T.forEach(t => { const k = Math.floor(t.xt / 86400000); day[k] = (day[k] || 0) + t.r; });
  const ks = Object.keys(day).map(Number), a = Math.min.apply(null, ks), b = Math.max.apply(null, ks), arr = [];
  for (let k = a; k <= b; k++) arr.push(day[k] || 0);
  const m = arr.reduce((x, y) => x + y, 0) / arr.length, sd = Math.sqrt(arr.reduce((x, y) => x + (y - m) * (y - m), 0) / arr.length);
  return { n, win: +(100 * w / n).toFixed(1), pf: gl > 0 ? +(gp / gl).toFixed(2) : (gp > 0 ? 99 : 0), avgR: +(tot / n).toFixed(3), totR: +tot.toFixed(1), dd: +dd.toFixed(1), sharpe: sd > 0 ? +(m / sd * Math.sqrt(365)).toFixed(2) : 0 };
}
/* lower bound of the average R, resampling whole days */
function bootLow(T, q, reps) {
  if (T.length < 20) return NaN;
  const days = {}; T.forEach(t => { const k = Math.floor(t.et / 86400000); (days[k] = days[k] || []).push(t.r); });
  const D = Object.values(days), res = [];
  for (let r = 0; r < reps; r++) { let s = 0, c = 0; for (let k = 0; k < D.length; k++) { const x = D[Math.floor(rnd() * D.length)]; for (let q2 = 0; q2 < x.length; q2++) s += x[q2]; c += x.length; } res.push(c ? s / c : 0); }
  res.sort((a, b) => a - b); return res[Math.floor(q * res.length)];
}
const VARIANTS = [
  ['FULL (all rules)', C.ALL],
  ['without trend filter', Object.assign({}, C.ALL, { htf: false })],
  ['without liquidity sweep', Object.assign({}, C.ALL, { sweep: false })],
  ['without order block / FVG touch', Object.assign({}, C.ALL, { zone: false })],
  ['without ADX', Object.assign({}, C.ALL, { adx: false })],
  ['without squeeze and ATR blocker', Object.assign({}, C.ALL, { sq: false })],
  ['without volume spike', Object.assign({}, C.ALL, { vol: false })],
  ['without taker delta', Object.assign({}, C.ALL, { delta: false })],
  ['trend filter only', { htf: true, sweep: false, zone: false, adx: false, sq: false, vol: false, delta: false }]
];
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }

async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let B = []; try { B = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 10 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, B }; });
  const data = loaded.filter(d => d.B.length >= 6000);
  const res = VARIANTS.map(() => []), plan = {};
  const feat = [];
  data.forEach((d, ci) => {
    const B = d.B, F = C.prep(B, C.aggregate(B, 3600000), C.aggregate(B, 14400000)); feat.push(F);
    VARIANTS.forEach((v, vi) => { const sg = C.signals(B, F, v[1]); if (vi === 0) plan[ci] = sg.length; sg.forEach(s => { const t = sim(B, s); if (t) { t.ci = ci; t.g = ci % 2; res[vi].push(t); } }); });
  });
  if (process.env.TEST_PLANT_R) res[0].forEach(t => { t.r += +process.env.TEST_PLANT_R; }); // test only: proves the verdict can say PASS
  const full = res[0], t0 = Math.min.apply(null, data.map(d => d.B[0].t)), t1 = Math.max.apply(null, data.map(d => d.B[d.B.length - 1].t));
  const ets = full.map(t => t.et).sort((a, b) => a - b), mid = ets.length ? ets[Math.floor(ets.length / 2)] : (t0 + t1) / 2;
  const half = t => t.et < mid ? 0 : 1;
  P('# Signal Engine backtest');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins loaded (top by volume today, so coins that died are missing: a small optimistic bias). 15m candles, ' + DAYS + ' days, from ' + new Date(t0).toISOString().slice(0, 10) + ' to ' + new Date(t1).toISOString().slice(0, 10) + '.');
  P('Entry at the open of the candle after the signal. Fee plus slippage ' + FEE + '% per side on every entry and every exit. Stop is checked first when a candle touches both. 3 equal parts leave at 1.5R / 2.5R / 3.5R, stop to entry after TP1 and to TP1 after TP2, forced exit after ' + MAXHOLD + ' candles. R = the risk of one trade. Open interest is NOT tested (no history for it on Binance spot).');
  P('Rules were fixed in engine_core.js before this run. Nothing was tuned on these results.\n');
  const f = s => s.n + ' trades · win ' + s.win + '% · PF ' + s.pf + ' · avg ' + s.avgR + 'R · total ' + s.totR + 'R · max drawdown ' + s.dd + 'R · Sharpe ' + s.sharpe;
  P('## Result of the full engine');
  const sFull = stats(full); P(f(sFull));
  P('Long: ' + f(stats(full.filter(t => t.d === 1)))); P('Short: ' + f(stats(full.filter(t => t.d === -1))));
  P('First half of the period: ' + f(stats(full.filter(t => half(t) === 0)))); P('Second half: ' + f(stats(full.filter(t => half(t) === 1))));
  P('Coin group A: ' + f(stats(full.filter(t => t.g === 0)))); P('Coin group B: ' + f(stats(full.filter(t => t.g === 1))));
  P('Coin group B, second half (the strictest slice): ' + f(stats(full.filter(t => t.g === 1 && half(t) === 1))));
  P('\n## Checklist score: does a higher score mean better trades?');
  [['80 to 100', t => t.sc >= 80], ['60 to 79', t => t.sc >= 60 && t.sc < 80], ['50 to 59', t => t.sc < 60]].forEach(b => P('Score ' + b[0] + ': ' + f(stats(full.filter(b[1])))));
  P('\n## Which rule helps? (each row removes ONE rule from the full engine)');
  P('| Variant | Trades | Win % | PF | Avg R | 2nd half PF | 2nd half avg R |'); P('|---|---|---|---|---|---|---|');
  VARIANTS.forEach((v, vi) => { const a = stats(res[vi]), h2 = stats(res[vi].filter(t => t.et >= mid)); P('| ' + v[0] + ' | ' + a.n + ' | ' + a.win + ' | ' + a.pf + ' | ' + a.avgR + ' | ' + h2.pf + ' | ' + h2.avgR + ' |'); });
  /* random-entry control: same coins, same number of trades, random time and side, same stop and targets */
  const pf = [], av = [];
  for (let r = 0; r < REPS; r++) {
    const T = [];
    data.forEach((d, ci) => { const B = d.B, F = feat[ci], c = plan[ci] || 0, valid = []; for (let i = 300; i < B.length - 2; i++) if (isFinite(F.atr[i])) valid.push(i);
      for (let k = 0; k < c && valid.length; k++) { const i = valid[Math.floor(rnd() * valid.length)], dir = rnd() < 0.5 ? 1 : -1, risk = 1.5 * F.atr[i], e = B[i].c;
        const t = sim(B, { i, d: dir, e, sl: e - dir * risk, tp: C.EP.rr.map(x => e + dir * risk * x), atr: F.atr[i], score: 0 }); if (t) { t.ci = ci; T.push(t); } } });
    const s = stats(T); pf.push(s.pf); av.push(s.avgR);
  }
  pf.sort((a, b) => a - b); av.sort((a, b) => a - b);
  const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
  P('\n## Random-entry control (' + REPS + ' runs, same stops, targets and number of trades per coin)');
  P('Profit factor of random entries: median ' + q(pf, 0.5) + ', 95th percentile ' + q(pf, 0.95) + '. Average R: median ' + q(av, 0.5) + ', 95th percentile ' + q(av, 0.95) + '.');
  /* verdict */
  const h1 = stats(full.filter(t => half(t) === 0)), h2 = stats(full.filter(t => half(t) === 1)), gA = stats(full.filter(t => t.g === 0)), gB = stats(full.filter(t => t.g === 1));
  const lowH2 = bootLow(full.filter(t => half(t) === 1), 0.0033, 3000), lowGB = bootLow(full.filter(t => t.g === 1), 0.0033, 3000);
  const checks = [
    ['at least 300 trades', sFull.n >= 300, sFull.n],
    ['profit factor at least 1.2 overall', sFull.pf >= 1.2, sFull.pf],
    ['average R above 0 in both time halves', h1.avgR > 0 && h2.avgR > 0, h1.avgR + ' / ' + h2.avgR],
    ['average R above 0 in both coin groups', gA.avgR > 0 && gB.avgR > 0, gA.avgR + ' / ' + gB.avgR],
    ['second half: lower 99.67% bound (whole days resampled) above 0', lowH2 > 0, isFinite(lowH2) ? lowH2.toFixed(3) : 'n/a'],
    ['coin group B: lower 99.67% bound above 0', lowGB > 0, isFinite(lowGB) ? lowGB.toFixed(3) : 'n/a'],
    ['beats the 95th percentile of random entries (profit factor)', sFull.pf > q(pf, 0.95), sFull.pf + ' vs ' + q(pf, 0.95)],
    ['beats the 95th percentile of random entries (average R)', sFull.avgR > q(av, 0.95), sFull.avgR + ' vs ' + q(av, 0.95)]
  ];
  P('\n## Verdict');
  checks.forEach(c => P((c[1] ? 'PASS' : 'FAIL') + ' · ' + c[0] + ' (' + c[2] + ')'));
  const ok = checks.every(c => c[1]);
  P('\n**' + (ok ? 'ALL CHECKS PASSED on this data. That is still a backtest: confirm it in the Paper Lab for 100+ trades before any real money.' : 'NOT PROVEN. At least one check failed. Do not trade this with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { ok, sFull };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { sim, stats, bootLow, main };
