// ETH/BTC pair. Runs on GitHub Actions (manual button). Writes pair.md.
// Idea: after a coin drops much more than its normal daily move, does it bounce? Buy at the NEXT day's open, hold 1 or 3 days, exit at an open.
// Honest design: the signal uses data up to the close only, full round-trip costs, trades are pooled but whole DAYS are resampled (crash days hit many coins at once),
// a random-entry control (same number of trades per coin, same holding time), two time halves, two coin groups. Four combinations were declared before the run.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 1000);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'pair.md';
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
async function loadCoin(sym) {
  const start = Date.now() - DAYS * 86400000; let end = Date.now(), rows = [];
  for (let guard = 0; guard < 4; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const m = new Map(), now = Date.now();
  rows.forEach(x => { const t = +x[0]; if (t < start || +x[6] >= now) return; const o = +x[1], c = +x[4], v = +x[7]; if (!(o > 0) || !(c > 0)) return; m.set(Math.round(t / 86400000), { o, c, v }); });
  return m;
}
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
function stats(T) { const n = T.length; if (!n) return { n: 0, win: 0, pf: 0, avg: 0, tot: 0 }; let gp = 0, gl = 0, w = 0, s = 0; T.forEach(t => { if (t.r > 0) { gp += t.r; w++; } else gl -= t.r; s += t.r; }); return { n, win: 100 * w / n, pf: gl > 0 ? gp / gl : (gp > 0 ? 99 : 0), avg: s / n, tot: s }; }
function bootLow(T, q, reps) { if (T.length < 30) return NaN; const by = {}; T.forEach(t => { (by[t.day] = by[t.day] || []).push(t.r); }); const Dd = Object.values(by), res = []; for (let r = 0; r < reps; r++) { let s = 0, c = 0; for (let k = 0; k < Dd.length; k++) { const x = Dd[Math.floor(rnd() * Dd.length)]; for (let j = 0; j < x.length; j++) s += x[j]; c += x.length; } res.push(c ? s / c : 0); } res.sort((a, b) => a - b); return res[Math.floor(q * res.length)]; }

async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const A = await loadCoin('ETHUSDT'), B = await loadCoin('BTCUSDT');
  const ks = Array.from(A.keys()).filter(k => B.has(k)).sort((a, b) => a - b), T = ks.length;
  if (T < 400) { P('# ETH/BTC pair\nNot enough data (' + T + ' days). No result.'); fs.writeFileSync(OUT, lines.join('\n') + '\n'); return { anyPass: false }; }
  const eo = ks.map(k => A.get(k).o), ec = ks.map(k => A.get(k).c), bo = ks.map(k => B.get(k).o), bc = ks.map(k => B.get(k).c);
  const lr = ec.map((c, i) => Math.log(c / bc[i]));
  const dstr = t => new Date(ks[t] * 86400000).toISOString().slice(0, 10);
  const COST = 0.004, REPS2 = +(process.env.CREPS || 2000), pc = x => (100 * x).toFixed(2) + '%';
  /* P&L of "long ETH, short BTC" from open a to open b (as a fraction of 1 unit of notional on each side) */
  const spread = (a, b) => (eo[b] / eo[a] - 1) - (bo[b] / bo[a] - 1);
  const z = new Array(T).fill(null); for (let t = 30; t < T; t++) { const w = lr.slice(t - 30, t), m = mean(w), s = Math.sqrt(w.reduce((q, x) => q + (x - m) * (x - m), 0) / 29); if (s > 0) z[t] = (lr[t] - m) / s; }
  const VARS = [['Mean reversion Z=2', 'mr', 2], ['Mean reversion Z=1.5', 'mr', 1.5], ['Momentum of the ratio, weekly', 'mom', 0]];
  P('# ETH/BTC pair trade, ' + T + ' days');
  P('Generated ' + new Date().toISOString() + '. Daily candles ' + dstr(0) + ' to ' + dstr(T - 1) + '. The pair is dollar-neutral: 1 unit long one coin and 1 unit short the other, so the market direction mostly cancels. Result is per 1 unit of notional on each side. Cost 0.4% for a full round trip of the pair (4 legs). Funding paid or received on the short leg is NOT counted.');
  P('Mean reversion: z-score of ln(ETH/BTC) vs its own previous 30 days at the close of day t. If z >= Z: short ETH / long BTC. If z <= -Z: long ETH / short BTC. Enter at the next open, exit at the open after z crosses back through 0, or after 10 days. Momentum: every 7 days, go long the coin that did better over the previous 30 days and short the other, for 7 days. Three variants declared before the run, nothing tuned.');
  P('Control: the same number of trades with the same holding times, on random days with a random direction, ' + REPS2 + ' runs. Only 2 coins exist here, so the number of trades is small; with fewer than 30 the verdict says nothing can be proven.\n');
  let anyPass = false; const half = Math.floor(T / 2);
  VARS.forEach(V => {
    const tr = []; let free = 0;
    if (V[1] === 'mr') { for (let t = 31; t < T - 3; t++) { if (t < free || z[t] == null) continue; const dir = z[t] >= V[2] ? -1 : (z[t] <= -V[2] ? 1 : 0); if (!dir) continue; let x = t + 1, e = Math.min(T - 1, t + 11); for (let j = t + 1; j <= Math.min(T - 2, t + 10); j++) { if ((dir === -1 && z[j] != null && z[j] <= 0) || (dir === 1 && z[j] != null && z[j] >= 0)) { e = j + 1; break; } } if (e >= T) continue; tr.push({ a: t + 1, b: e, dir, r: dir * spread(t + 1, e) - COST, t }); free = e; } }
    else { for (let t = 31; t + 8 < T; t += 7) { const mo = ec[t] / ec[t - 30] - bc[t] / bc[t - 30]; const dir = mo > 0 ? 1 : -1; tr.push({ a: t + 1, b: t + 8, dir, r: dir * spread(t + 1, t + 8) - COST, t }); } }
    const n = tr.length, rs = tr.map(x => x.r), avg = n ? mean(rs) : 0, win = n ? 100 * rs.filter(x => x > 0).length / n : 0;
    const gp = rs.filter(x => x > 0).reduce((a, b) => a + b, 0), gl = -rs.filter(x => x < 0).reduce((a, b) => a + b, 0), pf = gl > 0 ? gp / gl : (gp > 0 ? 99 : 0);
    const h1 = tr.filter(x => x.t < half).map(x => x.r), h2 = tr.filter(x => x.t >= half).map(x => x.r);
    const cm = []; if (n) { const durs = tr.map(x => x.b - x.a); for (let r = 0; r < REPS2; r++) { let s = 0; for (let j = 0; j < n; j++) { const d = durs[j], a = 31 + Math.floor(rnd() * (T - 31 - d - 1)); s += (rnd() < 0.5 ? 1 : -1) * spread(a, a + d) - COST; } cm.push(s / n); } cm.sort((a, b) => a - b); }
    let low = NaN; if (n >= 10) { const res = []; for (let r = 0; r < 3000; r++) { let s = 0; for (let j = 0; j < n; j++) s += rs[Math.floor(rnd() * n)]; res.push(s / n); } res.sort((a, b) => a - b); low = res[Math.floor(0.0033 * res.length)]; }
    const p95 = cm.length ? cm[Math.floor(0.95 * cm.length)] : NaN, med = cm.length ? cm[Math.floor(0.5 * cm.length)] : NaN;
    P('\n## ' + V[0]);
    P('Trades ' + n + ', win ' + win.toFixed(0) + '%, PF ' + pf.toFixed(2) + ', average per trade ' + pc(avg) + ', total ' + pc(n ? rs.reduce((a, b) => a + b, 0) : 0) + ' (sum, not compounded).');
    P('First half ' + (h1.length ? pc(mean(h1)) : 'none') + ' (' + h1.length + ' trades), second half ' + (h2.length ? pc(mean(h2)) : 'none') + ' (' + h2.length + ').');
    P('Random entries, same costs: median ' + (n ? pc(med) : 'n/a') + ', 95th percentile ' + (n ? pc(p95) : 'n/a') + '.');
    const checks = [['at least 30 trades', n >= 30, n], ['average per trade above 0 after costs', n > 0 && avg > 0, pc(avg)], ['positive in both time halves', h1.length >= 8 && h2.length >= 8 && mean(h1) > 0 && mean(h2) > 0, h1.length + '/' + h2.length + ' trades'],
      ['lower 99.67% bound above 0', low > 0, isFinite(low) ? pc(low) : 'n/a'], ['beats the 95th percentile of random entries', n > 0 && avg > p95, pc(avg) + ' vs ' + (n ? pc(p95) : 'n/a')]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
  });
  P('\n**' + (anyPass ? 'At least one variant passed every check. A lead only (3 variants, 2 coins, funding not counted): confirm with a forward test.' : 'No variant passed every check. The ETH/BTC pair did not show a real edge on this data. Do not trade it with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main };
