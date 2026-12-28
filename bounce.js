// Crash then volume bounce: what happens next? Runs on GitHub Actions (manual). Writes bounce.md.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 2200);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'bounce.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,RWUSD:1,USDT:1,GBP:1,TRY:1,BRL:1,ARS:1,PAXG:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 8642; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
async function api(path) {
  let last = null;
  for (let round = 0; round < 3; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (r.status === 429 || r.status === 418) { await sleep(3000 * (round + 1)); continue; } if (!r.ok) { last = new Error('http ' + r.status); continue; } return await r.json(); }
    catch (e) { last = e; await sleep(400); }
  }
  throw last || new Error('api failed');
}


async function loadTF(sym, iv, days) {
  const start = Date.now() - days * 86400000; let end = Date.now(), rows = [];
  for (let guard = 0; guard < 30; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const now = Date.now(), out = [];
  rows.forEach(x => { const t = +x[0]; if (t < start || +x[6] >= now) return; const o = +x[1], h = +x[2], l = +x[3], c = +x[4], q = +x[7]; if (!(o > 0) || !(c > 0) || !(h > 0) || !(l > 0)) return; out.push({ t, o, h, l, c, q }); });
  out.sort((a, b) => a.t - b.t); return out;
}
function weekly(d) { const W = 7 * 86400000, m = new Map(); d.forEach(x => { const k = Math.floor(x.t / W); let w = m.get(k); if (!w) m.set(k, w = { t: k * W, o: x.o, h: x.h, l: x.l, c: x.c, q: 0, n: 0 }); w.h = Math.max(w.h, x.h); w.l = Math.min(w.l, x.l); w.c = x.c; w.q += x.q; w.n++; });
  return Array.from(m.values()).filter(w => w.n === 7).sort((a, b) => a.t - b.t); }
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const pc = x => (100 * x).toFixed(1) + '%';
const COST = 0.005, KS = [3, 7, 14], PATH = 30, LB = 20, COOL = 20;
const TFS = [['12h', 180, 0.20], ['1D', 180, 0.25], ['1W', 52, 0.30]];   // name, candles used for the old high, minimum size of the green candle
const VOLX = +(process.env.VOLX || 3), CRASH = +(process.env.CRASH || 0.30), NEARX = +(process.env.NEARX || 1.6);
function scan(cs, N, need, ci) {
  const ev = [], poolc = []; let last = -999;
  for (let t = Math.max(N, LB + 1); t < cs.length - 2; t++) {
    const x = cs[t]; if (!(x.c > x.o)) continue;
    let H = 0, mn = Infinity, qv = 0; for (let j = t - N; j <= t; j++) H = Math.max(H, cs[j].h); for (let j = t - LB; j < t; j++) { mn = Math.min(mn, cs[j].l); qv += cs[j].q; } qv /= LB;
    if (!(mn <= CRASH * H)) continue; if (!(cs[t - 1].c <= NEARX * mn)) continue;                       // a long crash, and the candle before the signal was still near the lows
    const k = {}; KS.forEach(K => { if (t + 1 + K <= cs.length - 1) k[K] = cs[t + K].c / cs[t + 1].o - 1; else k[K] = null; });
    const trig = x.c / x.o - 1 >= need && qv > 0 && x.q >= VOLX * qv;
    const rec = { ci, t: x.t, i: t, k };
    if (trig) { if (t - last >= COOL) { last = t; const e = cs[t + 1].o; if (t + PATH <= cs.length - 1) { let hi = 0, lo = Infinity; for (let j = t + 1; j <= t + PATH; j++) { hi = Math.max(hi, cs[j].h); lo = Math.min(lo, cs[j].l); } rec.up = hi / e - 1; rec.dn = lo / e - 1; } ev.push(rec); } }
    else poolc.push(rec);
  }
  return { ev, poolc };
}
async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const data = (await pool(syms, PAR, async s => { let d = [], h = []; try { d = await loadTF(s, '1d', DAYS); h = await loadTF(s, '12h', Math.min(DAYS, 900)); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 25 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, d, h, w: weekly(d) }; })).filter(x => x.d.length >= 120);
  P('# Crash, then a big volume bounce: what happens next?');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins with enough history (the biggest by volume today: coins that died are NOT here, which flatters any "buy the bottom" idea). Costs: ' + pc(COST) + ' round trip. The 1M chart is not tested: there are far too few monthly candles to learn anything.');
  P('Signal, fixed before the run, same on every timeframe: (1) the lowest low of the last ' + LB + ' candles is at least ' + (100 - 100 * CRASH) + '% below the highest high of the old window (180 candles for 12h and 1D, 52 for 1W); (2) the candle before the signal closed within ' + NEARX + 'x of that low; (3) the signal candle is green, at least +20% (12h), +25% (1D) or +30% (1W), with volume at least ' + VOLX + 'x the average of the last ' + LB + ' candles. Entry at the NEXT candle open, exit at the close K candles later (K = 3, 7, 14). At most one signal per coin per ' + COOL + ' candles. 3 timeframes x 3 holds = 9 combinations (a multiple-testing warning applies).');
  P('Control: candles that meet (1) and (2) and are green, but are NOT the big volume candle. Random draws of the same count, ' + REPS + ' times. The question: is the big bounce candle better than any other green candle near the lows?\n');
  let any = false; const cmp = (a, b) => a - b;
  for (const [name, N, need] of TFS) {
    const ev = [], pl = []; data.forEach((d, ci) => { const cs = name === '12h' ? d.h : name === '1D' ? d.d : d.w; if (cs.length < N + LB + 20) return; const r = scan(cs, N, need, ci); ev.push(...r.ev); pl.push(...r.poolc); });
    P('\n## ' + name + ' candles: ' + ev.length + ' signals, ' + pl.length + ' control candles');
    const ps = ev.filter(e => e.up != null); if (ps.length) P('Within the next ' + PATH + ' candles after entry (' + ps.length + ' signals): price rose +50% at some point in ' + pc(ps.filter(e => e.up >= 0.5).length / ps.length) + ', +100% in ' + pc(ps.filter(e => e.up >= 1).length / ps.length) + '; it fell -30% at some point in ' + pc(ps.filter(e => e.dn <= -0.3).length / ps.length) + ', -50% in ' + pc(ps.filter(e => e.dn <= -0.5).length / ps.length) + '. (A high that is touched is not a profit you can reliably take.)');
    for (const K of KS) {
      const E = ev.filter(e => e.k[K] != null), n = E.length, rs = E.map(e => e.k[K] - COST), pool2 = pl.filter(e => e.k[K] != null).map(e => e.k[K] - COST);
      if (!n) { P('\n### ' + name + ', hold ' + K + ' candles: no signals'); continue; }
      const avg = mean(rs), sorted = rs.slice().sort(cmp), med = sorted[Math.floor(n / 2)], win = rs.filter(v => v > 0).length / n;
      const tmed = E.map(e => e.t).sort(cmp)[Math.floor(n / 2)], h1 = E.filter(e => e.t < tmed).map(e => e.k[K] - COST), h2 = E.filter(e => e.t >= tmed).map(e => e.k[K] - COST);
      let low = NaN; if (n >= 20) { const by = {}; E.forEach((e, i) => { const wk = Math.floor(e.t / 604800000); (by[wk] = by[wk] || []).push(rs[i]); }); const D = Object.values(by), res = []; for (let r = 0; r < 2000; r++) { let s = 0, c = 0; for (let k = 0; k < D.length; k++) { const z = D[Math.floor(rnd() * D.length)]; for (let j = 0; j < z.length; j++) s += z[j]; c += z.length; } res.push(c ? s / c : 0); } res.sort(cmp); low = res[Math.floor(0.0033 * res.length)]; }
      const cm = []; if (pool2.length) for (let r = 0; r < REPS; r++) { let s = 0; for (let j = 0; j < n; j++) s += pool2[Math.floor(rnd() * pool2.length)]; cm.push(s / n); } cm.sort(cmp);
      const p95 = cm.length ? cm[Math.floor(0.95 * cm.length)] : NaN, cmed = cm.length ? cm[Math.floor(0.5 * cm.length)] : NaN;
      const checks = [['at least 30 signals', n >= 30, n], ['average after costs above 0', avg > 0, pc(avg)], ['median after costs above 0', med > 0, pc(med)], ['positive in both time halves', mean(h1) > 0 && mean(h2) > 0, (h1.length ? pc(mean(h1)) : 'n/a') + ' / ' + (h2.length ? pc(mean(h2)) : 'n/a')], ['lower 99.67% bound (whole weeks resampled) above 0', low > 0, isFinite(low) ? pc(low) : 'n/a'], ['beats the 95th percentile of the control', avg > p95, pc(avg) + ' vs ' + (isNaN(p95) ? 'n/a' : pc(p95))]];
      const ok = checks.every(x => x[1]); if (ok) any = true;
      P('\n### ' + name + ', hold ' + K + ' candles: ' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN'));
      P('Signals ' + n + ', average ' + pc(avg) + ', median ' + pc(med) + ', win ' + pc(win) + '. Control (other green candles near lows): median ' + (isNaN(cmed) ? 'n/a' : pc(cmed)) + ', 95th percentile ' + (isNaN(p95) ? 'n/a' : pc(p95)) + '.');
      checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')')); }
  }
  P('\n**' + (any ? 'At least one combination passed every check. A lead, not proof (9 combinations, dead coins missing): confirm with a forward test before any real money.' : 'NO combination passed. A big volume bounce from the lows did not show a reliable edge on this data. Treat such a candle as information only.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n'); return { any };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main };
