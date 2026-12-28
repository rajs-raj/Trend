// Daily trend following (time-series): is the coin above its own moving average? Runs on GitHub Actions (manual button). Writes tsmom.md.
// Rule: at the close of day t, hold the coin during day t+1 (open to next open) if its close is above the N-day average (long/flat), or short if below (long/short).
// Honest design: decisions use data up to the close only, costs are charged on every change of position, equal weight across coins, a TIMING-DESTROYED control
// (each coin's position series is shifted by a random number of days: same time in the market, same number of switches, no timing), two time halves, two coin groups.
// Three averages (50, 100, 200 days) x 2 styles were declared before the run. Nothing is tuned on the result.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 1000);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300), COST = +(process.env.COST || 0.3) / 100;
const OUT = process.env.OUT || 'tsmom.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,RWUSD:1,USDT:1,GBP:1,TRY:1,BRL:1,ARS:1,PAXG:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 1357; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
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
  for (let guard = 0; guard < 4; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const m = new Map(), now = Date.now();
  rows.forEach(x => { const t = +x[0]; if (t < start || +x[6] >= now) return; const o = +x[1], c = +x[4]; if (!(o > 0) || !(c > 0)) return; m.set(Math.round(t / 86400000), { o, c }); });
  return m;
}
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / Math.max(1, a.length - 1)); };
function summ(R) { const n = R.length; if (!n) return { n: 0, mean: 0, sharpe: 0, dd: 0, tot: 0, t: 0 }; const m = mean(R), s = sd(R); let cum = 0, pk = 0, dd = 0; R.forEach(x => { cum += x; if (cum > pk) pk = cum; if (pk - cum > dd) dd = pk - cum; }); return { n, mean: m, sharpe: s > 0 ? m / s * Math.sqrt(365) : 0, dd, tot: cum, t: s > 0 ? m / (s / Math.sqrt(n)) : 0 }; }
function bootLow(R, q, reps) { if (R.length < 60) return NaN; const B = 10, res = []; for (let r = 0; r < reps; r++) { let s = 0, c = 0; while (c < R.length) { const st = Math.floor(rnd() * R.length); for (let j = 0; j < B && c < R.length; j++, c++) s += R[(st + j) % R.length]; } res.push(s / R.length); } res.sort((a, b) => a - b); return res[Math.floor(q * res.length)]; }
async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let m = new Map(); try { m = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 20 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, m }; });
  const data = loaded.filter(d => d.m.size >= 320);
  const days = new Set(); data.forEach(d => d.m.forEach((v, k) => days.add(k))); const D = Array.from(days).sort((a, b) => a - b), d0 = D[0], d1 = D[D.length - 1], T = d1 - d0 + 1;
  P('# Daily trend following (time-series), ' + data.length + ' coins');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins with at least 320 days of history (top by volume today, so coins that died are missing: this flatters buy-and-hold and any long-biased rule). Daily candles, ' + new Date(d0 * 86400000).toISOString().slice(0, 10) + ' to ' + new Date(d1 * 86400000).toISOString().slice(0, 10) + '.');
  P('Rule: at the close of day t, if the close is above the N-day average the coin is held during day t+1 (open to next open); below it, flat (long/flat) or short (long/short). Equal weight across all coins that have data. Cost ' + (COST * 100) + '% round trip, charged on every change of position (a flip long to short pays a full round trip). Short funding is NOT counted (small optimistic bias for long/short).');
  P('Control that destroys timing: every coin\'s position series is shifted by a random number of days (same time in the market, same number of switches, same costs), ' + REPS + ' runs. A real trend signal must beat it clearly.');
  P('3 averages (50, 100, 200 days) x 2 styles = 6 combinations. One passing by luck is possible: a pass is a lead, never proof.\n');
  /* per coin arrays indexed by day offset */
  const C = data.map(d => { const o = new Array(T).fill(null), c = new Array(T).fill(null); d.m.forEach((v, k) => { o[k - d0] = v.o; c[k - d0] = v.c; }); return { o, c }; });
  const ret = C.map(x => x.o.map((_, t) => (x.o[t + 1] != null && x.o[t + 2] != null) ? x.o[t + 2] / x.o[t + 1] - 1 : null)); // decided at close t, earned open(t+1)->open(t+2)
  const bhAll = []; for (let t = 0; t < T; t++) { const r = []; ret.forEach(x => { if (x[t] != null) r.push(x[t]); }); bhAll.push(r.length ? mean(r) : null); }
  const half = Math.floor(T / 2);
  const sma = (c, N) => { const o = new Array(T).fill(null); let s = 0, n = 0; for (let t = 0; t < T; t++) { if (c[t] != null) { s += c[t]; n++; } if (t - N >= 0 && c[t - N] != null) { s -= c[t - N]; n--; } if (n >= N) o[t] = s / n; } return o; };
  const run = (posList, idxs, plant) => { /* posList: per coin position array; returns daily portfolio returns (array of {t, r}) */
    const out = []; for (let t = 0; t < T; t++) { const r = []; idxs.forEach(i => { if (ret[i][t] == null || posList[i][t] == null) return; const p = posList[i][t], pp = (t > 0 && posList[i][t - 1] != null) ? posList[i][t - 1] : 0; r.push(p * ret[i][t] - (COST / 2) * Math.abs(p - pp) + (plant || 0) * Math.abs(p)); }); if (r.length >= 5) out.push({ t, r: mean(r) }); } return out; };
  const all = data.map((_, i) => i), gA = all.filter(i => i % 2 === 0), gB = all.filter(i => i % 2 === 1);
  let anyPass = false;
  [50, 100, 200].forEach(N => ['long/flat', 'long/short'].forEach(style => {
    const pos = C.map(x => { const m = sma(x.c, N); return x.c.map((v, t) => (v != null && m[t] != null) ? (v > m[t] ? 1 : (style === 'long/short' ? -1 : 0)) : null); });
    const S = run(pos, all, +(process.env.TEST_PLANT_D || 0)), R = S.map(x => x.r), sm = summ(R), h1 = summ(S.filter(x => x.t < half).map(x => x.r)), h2 = summ(S.filter(x => x.t >= half).map(x => x.r));
    const PLD = +(process.env.TEST_PLANT_D || 0), sa = summ(run(pos, gA, PLD).map(x => x.r)), sb = summ(run(pos, gB, PLD).map(x => x.r));
    const bh = summ(S.map(x => bhAll[x.t]).filter(x => x != null));
    const expo = mean(pos.map(p => mean(p.filter(v => v != null))));
    /* timing-destroyed control */
    const cm = [], cs = [];
    for (let r = 0; r < REPS; r++) { const sh = pos.map(p => { const off = 1 + Math.floor(rnd() * (T - 2)); return p.map((_, t) => { const v = p[(t + off) % T]; return v; }); }); const s2 = run(sh, all).map(x => x.r), z = summ(s2); cm.push(z.mean); cs.push(z.sharpe); }
    cm.sort((a, b) => a - b); cs.sort((a, b) => a - b); const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
    const lowAll = bootLow(R, 0.0033, 2000), pc = x => (100 * x).toFixed(3) + '%';
    P('\n## ' + N + '-day average, ' + style);
    P('Days tested: ' + sm.n + '. Average time in the market (long share minus short share): ' + (expo * 100).toFixed(0) + '%. Average daily return ' + pc(sm.mean) + ' (t-stat ' + sm.t.toFixed(2) + '), Sharpe ' + sm.sharpe.toFixed(2) + ', total ' + pc(sm.tot) + ' (sum of daily returns), worst drawdown ' + pc(sm.dd) + '.');
    P('For comparison, buy-and-hold of the same coins (no costs): average daily ' + pc(bh.mean) + ', Sharpe ' + bh.sharpe.toFixed(2) + ', total ' + pc(bh.tot) + ', worst drawdown ' + pc(bh.dd) + '.');
    P('First half ' + pc(h1.mean) + ' per day, second half ' + pc(h2.mean) + '. Coin group A ' + pc(sa.mean) + ', group B ' + pc(sb.mean) + '.');
    P('Timing-destroyed control: average daily return median ' + pc(q(cm, 0.5)) + ', 95th percentile ' + pc(q(cm, 0.95)) + '; Sharpe median ' + q(cs, 0.5).toFixed(2) + ', 95th percentile ' + q(cs, 0.95).toFixed(2) + '.');
    const checks = [['at least 600 days', sm.n >= 600, sm.n], ['average daily return above 0 after costs', sm.mean > 0, pc(sm.mean)],
      ['positive in both time halves', h1.mean > 0 && h2.mean > 0, pc(h1.mean) + ' / ' + pc(h2.mean)], ['positive in both coin groups', sa.mean > 0 && sb.mean > 0, pc(sa.mean) + ' / ' + pc(sb.mean)],
      ['lower 99.67% bound (10-day blocks) above 0', lowAll > 0, isFinite(lowAll) ? pc(lowAll) : 'n/a'],
      ['beats the 95th percentile of timing-destroyed (average return)', sm.mean > q(cm, 0.95), pc(sm.mean) + ' vs ' + pc(q(cm, 0.95))],
      ['beats the 95th percentile of timing-destroyed (Sharpe)', sm.sharpe > q(cs, 0.95), sm.sharpe.toFixed(2) + ' vs ' + q(cs, 0.95).toFixed(2)]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
  }));
  P('\n**' + (anyPass ? 'At least one combination passed every check. That is a lead, not proof (6 combinations were tested, and dead coins are missing). Confirm it with a forward test before any real money.' : 'NO combination passed. Daily trend following did not show a real timing edge on this data. Do not trade it with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main, summ };
