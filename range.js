// Sideways (range) strategy research. Runs on GitHub Actions (manual button). Public data only, no keys.
// Idea: when the market is NOT trending (low ADX) and price sits in a clear range, fade the edges:
// buy near the range low / sell near the range high, aim for the middle, stop just outside the range.
// Honest judging: fees + slippage, 3 separate time periods, and two separate groups of coins.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com').split(',');
const NCOINS = +(process.env.NCOINS || 60), YEARS = +(process.env.YEARS || 2);
const FEE = 0.001, SLIP = 0.0005;                    // per side fee 0.1%, slippage 0.05% per side (cost counted twice)
const TFMS = { '1h': 3600000, '4h': 14400000 };
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(path) {
  let last;
  for (let a = 0; a < 6; a++) for (const h of HOSTS) {
    try { const r = await fetch(h + path, { signal: AbortSignal.timeout(20000) }); if (r.ok) return r.json(); last = new Error('HTTP ' + r.status); if (r.status === 429 || r.status === 418) await sleep(4000); } catch (e) { last = e; }
    await sleep(300);
  }
  throw last;
}
async function klines(sym, tf, from) {
  const out = []; let t = from;
  for (;;) {
    const k = await get('/api/v3/klines?symbol=' + sym + '&interval=' + tf + '&startTime=' + t + '&limit=1000');
    if (!k.length) break;
    for (const x of k) out.push({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4] });
    t = k[k.length - 1][0] + TFMS[tf]; if (k.length < 1000) break; await sleep(120);
  }
  return out.slice(0, -1);                              // drop the unfinished last candle
}
/* ---- indicators (all causal: value at i uses bars <= i only) ---- */
function atrAdx(B, n) {
  const L = B.length, atr = new Array(L).fill(NaN), adx = new Array(L).fill(NaN);
  let tr = 0, pd = 0, md = 0, dxs = [], A = NaN, P = NaN, M = NaN, X = NaN;
  for (let i = 1; i < L; i++) {
    const h = B[i].h, l = B[i].l, pc = B[i - 1].c, ph = B[i - 1].h, pl = B[i - 1].l;
    const t = Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)), up = h - ph, dn = pl - l;
    const p = up > dn && up > 0 ? up : 0, m = dn > up && dn > 0 ? dn : 0;
    if (i <= n) { tr += t; pd += p; md += m; if (i === n) { A = tr; P = pd; M = md; } }
    else { A = A - A / n + t; P = P - P / n + p; M = M - M / n + m; }
    if (i >= n) {
      atr[i] = A / n; const pi = 100 * P / A, mi = 100 * M / A, dx = pi + mi > 0 ? 100 * Math.abs(pi - mi) / (pi + mi) : 0;
      if (dxs.length < n) { dxs.push(dx); if (dxs.length === n) { X = dxs.reduce((a, b) => a + b, 0) / n; adx[i] = X; } }
      else { X = (X * (n - 1) + dx) / n; adx[i] = X; }
    }
  }
  return { atr, adx };
}
/* ---- one strategy run on one coin ---- */
function run(B, P) {
  const { atr, adx } = atrAdx(B, 14), trades = [], N = P.N;
  let busyUntil = -1;
  for (let i = N + 30; i < B.length - 2; i++) {
    if (i <= busyUntil || !(adx[i] < P.adx) || !(atr[i] > 0)) continue;
    let hi = -Infinity, lo = Infinity;
    for (let j = i - N; j < i; j++) { if (B[j].h > hi) hi = B[j].h; if (B[j].l < lo) lo = B[j].l; }   // range of PREVIOUS bars only
    const w = hi - lo, mid = (hi + lo) / 2;
    if (w / atr[i] < 3 || w / atr[i] > 10) continue;                  // must be a real but not huge range
    const c = B[i].c, o = B[i].o;
    let side = 0;
    if (c < lo + 0.2 * w && c > lo - 0.1 * w && c > o) side = 1;      // near the bottom, rejection candle (closed green)
    else if (c > hi - 0.2 * w && c < hi + 0.1 * w && c < o) side = -1;
    if (!side) continue;
    const e = B[i + 1].o, sl = side > 0 ? lo - 0.5 * atr[i] : hi + 0.5 * atr[i], tp = P.tp === 'mid' ? mid : (side > 0 ? hi - 0.15 * w : lo + 0.15 * w);
    const risk = (e - sl) * side, rew = (tp - e) * side;
    if (risk <= 0 || rew / risk < 1.1) continue;
    let R = null, k = i + 1;
    for (; k < Math.min(B.length, i + 1 + 24); k++) {
      const b = B[k], slHit = side > 0 ? b.l <= sl : b.h >= sl, tpHit = side > 0 ? b.h >= tp : b.l <= tp;
      if (slHit) { R = -1; break; }                                    // stop first if both touched: pessimistic
      if (tpHit) { R = rew / risk; break; }
    }
    if (R === null) { k = Math.min(B.length - 1, i + 24); R = (B[k].c - e) * side / risk; R = Math.max(-1, Math.min(rew / risk, R)); }
    R -= (2 * (FEE + SLIP) * e) / risk;
    trades.push({ t: B[i].t, R }); busyUntil = k;
  }
  return trades;
}
function stat(T) {
  const n = T.length; if (!n) return { n: 0, win: 0, avgR: 0, pf: 0, dd: 0 };
  let w = 0, s = 0, gp = 0, gl = 0, pk = 0, cur = 0, dd = 0;
  T.sort((a, b) => a.t - b.t);
  for (const x of T) { if (x.R > 0) { w++; gp += x.R; } else gl -= x.R; s += x.R; cur += x.R; pk = Math.max(pk, cur); dd = Math.max(dd, pk - cur); }
  return { n, win: +(100 * w / n).toFixed(1), avgR: +(s / n).toFixed(3), pf: gl > 0 ? +(gp / gl).toFixed(2) : 99, dd: +dd.toFixed(1) };
}
const GRID = []; for (const tf of ['1h', '4h']) for (const N of [20, 40]) for (const adx of [18, 25]) for (const tp of ['mid', 'edge']) GRID.push({ tf, N, adx, tp });
function evaluate(data, t0, t1) {
  const rows = [], third = (t1 - t0) / 3;
  for (const P of GRID) {
    const all = [], g = [[], []], per = [[], [], []];
    data.forEach((d, ci) => { const B = d.bars[P.tf]; if (!B || B.length < 300) return; for (const x of run(B, P)) { all.push(x); g[ci % 2].push(x); per[Math.min(2, Math.floor((x.t - t0) / third))].push(x); } });
    const S = stat(all), G = g.map(stat), Pd = per.map(stat);
    const ok = S.n >= 150 && S.pf >= 1.15 && S.avgR > 0 && G.every(x => x.pf >= 1.05 && x.avgR > 0) && Pd.every(x => x.avgR > 0);
    rows.push({ P, S, G, Pd, ok });
  }
  return rows;
}
function report(rows, meta) {
  let md = '# Sideways (range) strategy test\n\n' + meta + '\n\nFees 0.1% + slippage 0.05% per side are already included. R = risk units. A row passes only if: 150+ trades, PF at least 1.15, positive in all 3 time periods and in BOTH coin groups.\n\n| tf | N | ADX< | TP | trades | win% | avgR | PF | maxDD(R) | groupA PF | groupB PF | period PFs | PASS |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n';
  rows.sort((a, b) => b.S.pf - a.S.pf);
  for (const r of rows) md += `| ${r.P.tf} | ${r.P.N} | ${r.P.adx} | ${r.P.tp} | ${r.S.n} | ${r.S.win} | ${r.S.avgR} | ${r.S.pf} | ${r.S.dd} | ${r.G[0].pf} | ${r.G[1].pf} | ${r.Pd.map(x => x.pf).join(' / ')} | ${r.ok ? 'YES' : 'no'} |\n`;
  const pass = rows.filter(r => r.ok);
  md += '\n**Verdict: ' + (pass.length ? pass.length + ' setting(s) passed. Still only a candidate: forward test needed before any real money.' : 'NO setting passed. Do not trade this idea. Better to stay out of sideways markets.') + '**\n';
  return md;
}
async function main() {
  const t1 = Date.now(), t0 = t1 - YEARS * 365 * 86400000;
  let data = [];
  if (process.env.MOCK) { data = require('./range_mock.js')(t0, t1); }
  else {
    const tk = await get('/api/v3/ticker/24hr');
    const list = tk.filter(r => /USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0).sort((a, b) => b.quoteVolume - a.quoteVolume).slice(0, NCOINS).map(r => r.symbol);
    for (const sym of list) { try { const bars = {}; for (const tf of ['1h', '4h']) bars[tf] = await klines(sym, tf, t0); data.push({ sym, bars }); console.log('ok', sym); } catch (e) { console.log('skip', sym, e.message); } }
  }
  const rows = evaluate(data, t0, t1);
  const md = report(rows, data.length + ' coins, about ' + YEARS + ' years, tested on ' + new Date().toISOString().slice(0, 10) + '.');
  fs.writeFileSync(process.env.OUT || 'range.md', md); console.log(md);
}
main().catch(e => { console.error('FAIL', e.message); process.exit(1); });
