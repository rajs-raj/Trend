// strat.js: tests NEW strategy families (daily, portfolio level) with rules fixed in advance. No tuning.
// Why these: trend following (Donchian breakouts) and momentum are the two ideas with the longest published record in crypto and other markets,
// and a BTC "risk-on / risk-off" filter is the standard way to cut deep drawdowns. Daily bars also make fees matter far less than on 5m/15m.
// Runs on GitHub Actions (manual button). Writes strat.md and strat.json.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 5), NCOINS = +(process.env.NCOINS || 130);
const FEE = +(process.env.FEE || 0.15), SLIP = +(process.env.SLIP || 0.10);   // percent per side
const COST = (FEE + SLIP) / 100;                                                // cost per unit of traded notional
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const DAY = 864e5;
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
async function loadData() {
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, NCOINS).map(r => r.symbol);
  const total = Math.round(YEARS * 365), now = Date.now(), out = []; let qi = 0, fails = 0;
  async function worker() {
    while (qi < syms.length) {
      const sym = syms[qi++];
      try { const k = (await klines(sym, '1d', total)).filter(x => x[6] < now); if (k.length > 250) out.push({ sym, k }); }
      catch (e) { fails++; console.log('fail', sym, e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  console.log('loaded ' + out.length + ' coins, ' + fails + ' failed');
  return out;
}
// ---- build aligned daily matrices
function build(raw) {
  let d0 = Infinity, d1 = 0;
  raw.forEach(c => { d0 = Math.min(d0, Math.floor(c.k[0][0] / DAY)); d1 = Math.max(d1, Math.floor(c.k[c.k.length - 1][0] / DAY)); });
  const nD = d1 - d0 + 1, nC = raw.length;
  const close = raw.map(() => new Float64Array(nD).fill(NaN)), qv = raw.map(() => new Float64Array(nD).fill(NaN)), first = [];
  raw.forEach((c, i) => { first.push(Math.floor(c.k[0][0] / DAY) - d0); c.k.forEach(x => { const d = Math.floor(x[0] / DAY) - d0; close[i][d] = +x[4]; qv[i][d] = +x[7]; }); });
  return { sym: raw.map(c => c.sym), close, qv, first, nD, nC, d0 };
}
const sma = (a, s, n) => { let t = 0; for (let i = s - n + 1; i <= s; i++) t += a[i]; return t / n; };
// ---- point-in-time universe: rank by trailing 30-day average traded value among coins with >=120 days of history
function universes(M, s0) {
  const U = new Array(M.nD).fill(null);
  for (let s = s0; s < M.nD; s++) {
    const arr = [];
    for (let i = 0; i < M.nC; i++) {
      if (!(M.close[i][s] > 0) || s - M.first[i] < 120) continue;
      let t = 0, n = 0; for (let q = s - 29; q <= s; q++) { const v = M.qv[i][q]; if (v === v) { t += v; n++; } }
      if (n >= 20) arr.push([i, t / n]);
    }
    arr.sort((a, b) => b[1] - a[1]); U[s] = arr.map(x => x[0]);
  }
  return U;
}
// ---- strategies: each returns target weights array for day s (signal uses data up to close of day s)
function mkStrategies(M, btc, regimeOK) {
  const hi = (c, s, n) => { let m = -Infinity; for (let q = s - n; q < s; q++) if (M.close[c][q] > m) m = M.close[c][q]; return m; };
  const lo = (c, s, n) => { let m = Infinity; for (let q = s - n; q < s; q++) if (M.close[c][q] < m) m = M.close[c][q]; return m; };
  const ret = (c, s, n) => M.close[c][s] / M.close[c][s - n] - 1;
  function donchian(filter) {
    let held = new Set();
    return (s, uni, k) => {
      const inU = new Set(uni), reg = regimeOK[s], nxt = new Set();
      held.forEach(c => { if (!inU.has(c)) return; if (filter && !reg) return; if (M.close[c][s] < lo(c, s, 20)) return; nxt.add(c); });
      if (!filter || reg) {
        const cand = []; uni.forEach(c => { if (!nxt.has(c) && s - M.first[c] > 60 && M.close[c][s] > hi(c, s, 55)) cand.push([c, ret(c, s, 55)]); });
        cand.sort((a, b) => b[1] - a[1]); for (const [c] of cand) { if (nxt.size >= 10) break; nxt.add(c); }
      }
      if (nxt.size > 10) { const a = [...nxt].map(c => [c, ret(c, s, 90) || 0]).sort((x, y) => y[1] - x[1]).slice(0, 10); nxt.clear(); a.forEach(x => nxt.add(x[0])); }
      held = nxt; const w = new Map(); nxt.forEach(c => w.set(c, 0.1)); return w;
    };
  }
  function momentum(filter) {
    let w = new Map();
    return (s, uni, k) => {
      if (k % 7 === 0) {
        w = new Map();
        if (!filter || regimeOK[s]) {
          const a = []; uni.forEach(c => { if (s - M.first[c] > 35 && M.close[c][s - 30] > 0) { const r = ret(c, s, 30); if (r > 0) a.push([c, r]); } });
          a.sort((x, y) => y[1] - x[1]); a.slice(0, 5).forEach(x => w.set(x[0], 0.2));
        }
      }
      return w;
    };
  }
  const btcOnly = (s) => { const w = new Map(); if (regimeOK[s]) w.set(btc, 1); return w; };
  const ew = (s, uni) => { const w = new Map(); uni.forEach(c => w.set(c, 1 / uni.length)); return w; };
  const btcHold = () => { const w = new Map(); w.set(btc, 1); return w; };
  return [
    { id: 'A', name: 'BTC only, in when above its 200-day average', cand: true, f: () => btcOnly },
    { id: 'B', name: 'Breakout basket (55-day high in, 20-day low out), only when BTC above 200-day', cand: true, f: () => donchian(true) },
    { id: 'B0', name: 'Breakout basket, no BTC filter', cand: true, f: () => donchian(false) },
    { id: 'C', name: 'Momentum rotation (top 5 by 30-day gain, weekly), only when BTC above 200-day', cand: true, f: () => momentum(true) },
    { id: 'C0', name: 'Momentum rotation, no BTC filter', cand: true, f: () => momentum(false) },
    { id: 'EW', name: 'Benchmark: equal-weight hold of the universe', cand: false, f: () => ew },
    { id: 'BH', name: 'Benchmark: BTC buy and hold', cand: false, f: () => btcHold }
  ];
}
function simulate(M, U, s0, mk, costMult) {
  const fn = mk.f(), n = M.nD, r = new Float64Array(n); let prev = new Map(), invested = 0, trades = 0, k = 0;
  for (let s = s0; s < n - 1; s++, k++) {
    const uni = U[s] || [], w = fn(s, uni, k); let g = 0, to = 0;
    w.forEach((x, c) => { const a = M.close[c][s], b = M.close[c][s + 1]; if (a > 0 && b > 0) g += x * (b / a - 1); });
    const keys = new Set([...w.keys(), ...prev.keys()]); keys.forEach(c => { const d = Math.abs((w.get(c) || 0) - (prev.get(c) || 0)); to += d; if (d > 0.0001 && !(prev.get(c) > 0)) trades++; });
    r[s + 1] = g - to * COST * costMult;
    let inv = 0; w.forEach(x => inv += x); invested += inv > 0 ? 1 : 0; prev = new Map(w);
  }
  return { r, pctIn: invested / Math.max(1, n - 1 - s0) * 100, trades };
}
function stats(r, a, b) {
  const x = []; for (let i = a; i < b; i++) x.push(r[i]);
  const n = x.length, mu = x.reduce((p, q) => p + q, 0) / n, sd = Math.sqrt(x.reduce((p, q) => p + (q - mu) * (q - mu), 0) / n);
  let eq = 1, pk = 1, dd = 0; x.forEach(v => { eq *= 1 + v; if (eq > pk) pk = eq; dd = Math.max(dd, 1 - eq / pk); });
  return { ret: (eq - 1) * 100, cagr: (Math.pow(eq, 365 / n) - 1) * 100, sharpe: sd > 0 ? mu / sd * Math.sqrt(365) : 0, dd: dd * 100, n };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function bootSharpe(r, a, b, reps) {
  const x = r.slice(a, b), n = x.length, rnd = rng(42), L = 20, out = [];
  for (let k = 0; k < reps; k++) {
    const y = []; while (y.length < n) { const st = Math.floor(rnd() * (n - L)); for (let i = 0; i < L && y.length < n; i++) y.push(x[st + i]); }
    const mu = y.reduce((p, q) => p + q, 0) / n, sd = Math.sqrt(y.reduce((p, q) => p + (q - mu) * (q - mu), 0) / n); out.push(sd > 0 ? mu / sd * Math.sqrt(365) : 0);
  }
  out.sort((p, q) => p - q); return { p5: out[Math.floor(reps * 0.05)], p50: out[Math.floor(reps * 0.5)] };
}
const f1 = v => (v >= 0 ? '+' : '') + v.toFixed(1);
(async () => {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  P('# New strategy test: trend following and momentum on DAILY bars (portfolio level)');
  P('Generated ' + new Date().toISOString() + '. ' + YEARS + ' years of daily candles, fee ' + FEE + '% + slippage ' + SLIP + '% per side on every trade. Long only (spot). No tuning: every setting is the textbook value (55/20-day breakout, 30-day momentum, 200-day BTC filter).');
  P('Universe at each date = coins ranked by their traded value in the previous 30 days (so a coin only counts when it was liquid THEN). Main universe = ranks 1-30. Fresh universe = ranks 31-80, never used to judge. Dead coins are missing, so all results look better than real (survivorship bias).');
  P('Signals use data up to the close of day t; the position earns the return of day t+1. Execution at the close is slightly optimistic; slippage is meant to cover it.');
  P('PASS rule (fixed before looking). A strategy passes only if ALL are true: (1) net return > 0 in BOTH halves of the time; (2) full-period Sharpe >= 0.8 and at least BTC buy-and-hold Sharpe; (3) max drawdown at most 60% of the equal-weight hold drawdown; (4) bootstrap 5th percentile of Sharpe > 0; (5) on the FRESH universe: return > 0 and Sharpe >= 0.5; (6) still positive with fees doubled.');
  let M;
  if (process.env.MOCK) { M = require('./strat_mock.js')(); } else M = build(await loadData());
  const btc = M.sym.findIndex(s => s === 'BTCUSDT'); if (btc < 0) throw new Error('no BTC');
  const s0 = Math.max(M.first[btc] + 210, 0);
  const regimeOK = new Array(M.nD).fill(false); for (let s = s0 - 1; s < M.nD; s++) if (s >= 200) regimeOK[s] = M.close[btc][s] > sma(M.close[btc], s, 200);
  const Umain0 = universes(M, s0), Umain = Umain0.map(u => u && u.slice(0, 30)), Ufresh = Umain0.map(u => u && u.slice(30, 80));
  const mid = Math.floor((s0 + M.nD - 1) / 2), end = M.nD;
  P('\nPeriod: ' + new Date((M.d0 + s0) * DAY).toISOString().slice(0, 10) + ' to ' + new Date((M.d0 + M.nD - 1) * DAY).toISOString().slice(0, 10) + ' (' + (M.nD - 1 - s0) + ' days), ' + M.nC + ' coins loaded. BTC above its 200-day average on ' + (regimeOK.slice(s0).filter(Boolean).length / (M.nD - s0) * 100).toFixed(0) + '% of days.');
  const strats = mkStrategies(M, btc, regimeOK), res = {};
  for (const mk of strats) {
    const a = simulate(M, Umain, s0, mk, 1), b = simulate(M, Umain, s0, mk, 2), c = simulate(M, Ufresh, s0, mk, 1);
    res[mk.id] = { mk, a, b, c, all: stats(a.r, s0 + 1, end), h1: stats(a.r, s0 + 1, mid), h2: stats(a.r, mid, end), dbl: stats(b.r, s0 + 1, end), fr: stats(c.r, s0 + 1, end), boot: bootSharpe(a.r, s0 + 1, end, 500) };
  }
  P('\n## Results (main universe, after costs)');
  P('| Strategy | Return % | Per year % | Sharpe | Max drawdown % | In market % | Trades | First half % | Second half % |');
  P('|---|---|---|---|---|---|---|---|---|');
  strats.forEach(mk => { const r = res[mk.id]; P('| ' + mk.id + ' ' + mk.name + ' | ' + f1(r.all.ret) + ' | ' + f1(r.all.cagr) + ' | ' + r.all.sharpe.toFixed(2) + ' | ' + r.all.dd.toFixed(0) + ' | ' + r.a.pctIn.toFixed(0) + ' | ' + r.a.trades + ' | ' + f1(r.h1.ret) + ' | ' + f1(r.h2.ret) + ' |'); });
  P('\n## Robustness');
  P('| Strategy | Sharpe 5th pct (bootstrap) | Fees doubled: return % | Fresh universe (31-80): return % | Fresh Sharpe |');
  P('|---|---|---|---|---|');
  strats.forEach(mk => { const r = res[mk.id]; P('| ' + mk.id + ' | ' + r.boot.p5.toFixed(2) + ' | ' + f1(r.dbl.ret) + ' | ' + f1(r.fr.ret) + ' | ' + r.fr.sharpe.toFixed(2) + ' |'); });
  P('\n## Verdict per strategy (pass rule above)');
  const out = [], ew = res.EW, bh = res.BH;
  strats.filter(m => m.cand).forEach(mk => {
    const r = res[mk.id], why = [];
    if (!(r.h1.ret > 0 && r.h2.ret > 0)) why.push('lost money in one half');
    if (!(r.all.sharpe >= 0.8 && r.all.sharpe >= bh.all.sharpe)) why.push('Sharpe ' + r.all.sharpe.toFixed(2) + ' below 0.8 or below BTC hold ' + bh.all.sharpe.toFixed(2));
    if (!(r.all.dd <= 0.6 * ew.all.dd)) why.push('drawdown ' + r.all.dd.toFixed(0) + '% not low enough vs equal-weight ' + ew.all.dd.toFixed(0) + '%');
    if (!(r.boot.p5 > 0)) why.push('bootstrap 5th pct Sharpe not above 0');
    if (!(r.fr.ret > 0 && r.fr.sharpe >= 0.5)) why.push('fresh universe weak');
    if (!(r.dbl.ret > 0)) why.push('not positive with doubled fees');
    const ok = why.length === 0; out.push({ id: mk.id, ok, why });
    P('- ' + mk.id + ': ' + (ok ? 'PASS' : 'NOT PROVEN (' + why.join('; ') + ')'));
  });
  const any = out.some(o => o.ok);
  P('\n## Conclusion');
  P(any ? 'CANDIDATE FOUND: ' + out.filter(o => o.ok).map(o => o.id).join(', ') + '. It passed every fixed check on past data. That is still NOT proof for the future (survivorship bias, one market era). Next step: run it as a separate forward test in the Paper Lab. Do not put real money on it.'
        : 'NOT PROVEN: none of these strategies passed every check. Keep the Paper Lab running; no real money.');
  fs.writeFileSync('strat.md', lines.join('\n') + '\n');
  fs.writeFileSync('strat.json', JSON.stringify({ at: new Date().toISOString(), pass: any, results: out }) + '\n');
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
