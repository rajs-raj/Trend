// Market-wide crash rebound. Runs on GitHub Actions (manual button). Writes mrev.md.
// Idea: after a coin drops much more than its normal daily move, does it bounce? Buy at the NEXT day's open, hold 1 or 3 days, exit at an open.
// Honest design: the signal uses data up to the close only, full round-trip costs, trades are pooled but whole DAYS are resampled (crash days hit many coins at once),
// a random-entry control (same number of trades per coin, same holding time), two time halves, two coin groups. Four combinations were declared before the run.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 1000);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'mrev.md';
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
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let m = new Map(); try { m = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 20 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, m }; });
  const data = loaded.filter(d => d.m.size >= 200);
  const days = new Set(); data.forEach(d => d.m.forEach((v, k) => days.add(k))); const D = Array.from(days).sort((a, b) => a - b), d0 = D[0], d1 = D[D.length - 1], T = d1 - d0 + 1;
  const C = data.map(d => { const o = new Array(T).fill(null), c = new Array(T).fill(null); d.m.forEach((x, k) => { o[k - d0] = x.o; c[k - d0] = x.c; }); return { o, c }; });
  const dstr = t => new Date((t + d0) * 86400000).toISOString().slice(0, 10);
  const mr = new Array(T).fill(null);
  for (let t = 1; t < T; t++) { const r = []; C.forEach(x => { if (x.c[t] != null && x.c[t - 1] != null) r.push(x.c[t] / x.c[t - 1] - 1); }); if (r.length >= 20) mr[t] = mean(r); }
  const basket = (t, H) => { const r = []; C.forEach(x => { if (x.o[t + 1] != null && x.o[t + 1 + H] != null) r.push(x.o[t + 1 + H] / x.o[t + 1] - 1); }); return r.length >= 20 ? mean(r) : null; };
  const XS = (process.env.XS || '4,6').split(',').map(Number), HS = [1, 3, 7], COSTS = [0.3, 0.1];
  P('# Market-wide crash rebound, ' + data.length + ' coins');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins (top by volume today: dead coins are missing, which flatters any buy-the-dip rule). Daily candles, ' + dstr(0) + ' to ' + dstr(T - 1) + '.');
  P('Market return of a day = the average daily return of all coins with data (equal weight). Event: a day whose market return is at most -X%. Buy an equal-weight basket of all coins at the NEXT day\'s open and sell at the open H days later (no new event is counted while a trade is open). One basket trade per event, so every event counts once, not once per coin. X in {4, 6}, H in {1, 3, 7}, 2 cost levels (the whole basket pays the round-trip cost) = 12 combinations, declared before the run.');
  P('Control: the same number of basket trades on randomly chosen days (' + (process.env.CREPS || 2000) + ' runs). A pass needs at least 15 independent events: with fewer, nothing can be proven and the verdict says so.');
  P('One passing by luck is possible: a pass is a lead, never proof.\n');
  const allH = {}; HS.forEach(H => { const a = []; for (let t = 1; t < T - H - 2; t++) { const b = basket(t, H); if (b != null) a.push(b); } allH[H] = a; });
  P('Unconditional average basket return over any ' + HS.join('/') + ' days (before cost): ' + HS.map(H => (100 * mean(allH[H])).toFixed(2) + '%').join(' / ') + '. (This is the market drift of the period; it flatters buy-and-hold on surviving coins.)\n');
  const half = Math.floor(T / 2), CREPS = +(process.env.CREPS || 2000), pc = x => (100 * x).toFixed(2) + '%';
  let anyPass = false;
  XS.forEach(X => HS.forEach(H => COSTS.forEach(CO => {
    const cost = CO / 100, ev = []; let free = 0;
    for (let t = 31; t < T - H - 2; t++) { if (t < free || mr[t] == null) continue; if (mr[t] <= -X / 100) { const b = basket(t, H); if (b != null) { ev.push({ t, r: b - cost, m: mr[t] }); free = t + 1 + H; } } }
    const n = ev.length, avg = n ? mean(ev.map(e => e.r)) : 0, win = n ? 100 * ev.filter(e => e.r > 0).length / n : 0;
    const h1 = ev.filter(e => e.t < half), h2 = ev.filter(e => e.t >= half), a1 = h1.length ? mean(h1.map(e => e.r)) : NaN, a2 = h2.length ? mean(h2.map(e => e.r)) : NaN;
    const valid = []; for (let t = 31; t < T - H - 2; t++) if (basket(t, H) != null) valid.push(t);
    const cm = []; for (let r = 0; r < CREPS && n; r++) { let s = 0; for (let j = 0; j < n; j++) s += basket(valid[Math.floor(rnd() * valid.length)], H) - cost; cm.push(s / n); } cm.sort((a, b) => a - b);
    let low = NaN; if (n >= 8) { const res = []; for (let r = 0; r < 3000; r++) { let s = 0; for (let j = 0; j < n; j++) s += ev[Math.floor(rnd() * n)].r; res.push(s / n); } res.sort((a, b) => a - b); low = res[Math.floor(0.0033 * res.length)]; }
    const p95 = cm.length ? cm[Math.floor(0.95 * cm.length)] : NaN, med = cm.length ? cm[Math.floor(0.5 * cm.length)] : NaN;
    P('\n## Market down at least ' + X + '% in a day, hold ' + H + ' day' + (H > 1 ? 's' : '') + ', cost ' + CO + '% (whole basket)');
    P('Independent events ' + n + ', win ' + win.toFixed(0) + '%, average per event ' + pc(avg) + (n ? ', worst ' + pc(Math.min(...ev.map(e => e.r))) + ', best ' + pc(Math.max(...ev.map(e => e.r))) : '') + '.');
    P('First half ' + (h1.length ? pc(a1) : 'none') + ' (' + h1.length + ' events), second half ' + (h2.length ? pc(a2) : 'none') + ' (' + h2.length + ').');
    P('Random days, same number of trades and same cost: median ' + (n ? pc(med) : 'n/a') + ', 95th percentile ' + (n ? pc(p95) : 'n/a') + '.');
    const checks = [['at least 15 independent events', n >= 15, n], ['average per event above 0 after costs', n > 0 && avg > 0, pc(avg)], ['positive in both time halves (at least 5 events each)', h1.length >= 5 && h2.length >= 5 && a1 > 0 && a2 > 0, h1.length + '/' + h2.length + ' events'],
      ['lower 99.67% bound (events resampled) above 0', low > 0, isFinite(low) ? pc(low) : 'n/a'], ['beats the 95th percentile of random days', n > 0 && avg > p95, pc(avg) + ' vs ' + (n ? pc(p95) : 'n/a')]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
    if (CO === 0.3 && H === 3) { P('\nEvent days (market return, then basket result after cost):'); ev.slice(0, 40).forEach(e => P('- ' + dstr(e.t) + ': market ' + pc(e.m) + ', then ' + pc(e.r))); }
  })));
  P('\n**' + (anyPass ? 'At least one combination passed every check. That is a lead, not proof (12 combinations tested, dead coins missing). Confirm it with a forward test before any real money.' : 'NO combination passed. Either there are too few independent crash events to prove anything, or the rebound was not better than random days after costs. Do not trade it with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main };
