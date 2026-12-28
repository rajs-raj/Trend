// Daily crash rebound (short-term reversal). Runs on GitHub Actions (manual button). Writes rev.md.
// Idea: after a coin drops much more than its normal daily move, does it bounce? Buy at the NEXT day's open, hold 1 or 3 days, exit at an open.
// Honest design: the signal uses data up to the close only, full round-trip costs, trades are pooled but whole DAYS are resampled (crash days hit many coins at once),
// a random-entry control (same number of trades per coin, same holding time), two time halves, two coin groups. Four combinations were declared before the run.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 1000);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'rev.md';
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
  const C = data.map(d => { const o = new Array(T).fill(null), c = new Array(T).fill(null), v = new Array(T).fill(0); d.m.forEach((x, k) => { o[k - d0] = x.o; c[k - d0] = x.c; v[k - d0] = x.v; }); return { o, c, v }; });
  const COSTS = [0.3, 0.1], ZS = [2, 3], HS = [1, 3];
  P('# Daily crash rebound (short-term reversal), ' + data.length + ' coins');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins (top by volume today: dead coins are missing, which flatters a buy-the-dip rule because the coins that kept falling are gone). Daily candles, ' + new Date(d0 * 86400000).toISOString().slice(0, 10) + ' to ' + new Date(d1 * 86400000).toISOString().slice(0, 10) + '.');
  P('Signal at the close of day t: the day\'s return divided by the coin\'s own standard deviation of daily returns over the previous 30 days is at most -Z. Buy at the NEXT day\'s open, sell at the open H days later. No overlap on the same coin. Full round-trip cost on every trade (' + COSTS.join('% and ') + '%). Z in {2, 3}, H in {1, 3} days, 2 cost levels = 8 combinations, declared before the run.');
  P('Control: random entries with the same number of trades per coin and the same holding time, ' + REPS + ' runs. A crash bounce is partly just the whole market bouncing, so the control and the "excess over the market" line matter more than the raw average.');
  P('One passing by luck is possible: a pass is a lead, never proof.\n');
  /* signals */
  const sig = {}; ZS.forEach(Z => HS.forEach(H => { sig[Z + '|' + H] = []; }));
  const mkt = []; for (let t = 0; t < T; t++) mkt.push(null);
  C.forEach((x, ci) => { const ret = x.c.map((c, t) => (c != null && t > 0 && x.c[t - 1] != null) ? c / x.c[t - 1] - 1 : null);
    ZS.forEach(Z => HS.forEach(H => { let free = 0;
      for (let t = 31; t < T - H - 2; t++) { if (t < free || ret[t] == null) continue; const w = []; for (let j = t - 30; j < t; j++) if (ret[j] != null) w.push(ret[j]); if (w.length < 25) continue;
        const m = mean(w), sd = Math.sqrt(w.reduce((s, y) => s + (y - m) * (y - m), 0) / (w.length - 1)); if (!(sd > 0)) continue;
        if (ret[t] / sd <= -Z && x.o[t + 1] != null && x.o[t + 1 + H] != null) { sig[Z + '|' + H].push({ ci, t }); free = t + 1 + H; } } })); });
  const ex = (ci, t, H) => C[ci].o[t + 1 + H] / C[ci].o[t + 1] - 1;
  const mktRet = (t, H) => { const r = []; C.forEach(x => { if (x.o[t + 1] != null && x.o[t + 1 + H] != null) r.push(x.o[t + 1 + H] / x.o[t + 1] - 1); }); return r.length >= 10 ? mean(r) : null; };
  const half = Math.floor(T / 2), q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
  let anyPass = false;
  ZS.forEach(Z => HS.forEach(H => COSTS.forEach(CO => {
    const S = sig[Z + '|' + H], cost = CO / 100;
    const tr = S.map(s => ({ r: ex(s.ci, s.t, H) - cost, ci: s.ci, g: s.ci % 2, day: s.t, half: s.t < half ? 0 : 1, m: mktRet(s.t, H) }));
    const st = stats(tr), h1 = stats(tr.filter(x => x.half === 0)), h2 = stats(tr.filter(x => x.half === 1)), gA = stats(tr.filter(x => x.g === 0)), gB = stats(tr.filter(x => x.g === 1));
    const exs = tr.filter(x => x.m != null).map(x => x.r + cost - x.m);
    /* control: same number of trades per coin, random days */
    const cnt = {}; S.forEach(s => { cnt[s.ci] = (cnt[s.ci] || 0) + 1; });
    const cm = [], cp = [];
    for (let r = 0; r < REPS; r++) { const R = []; Object.keys(cnt).forEach(ci => { const valid = []; for (let t = 31; t < T - H - 2; t++) if (C[ci].o[t + 1] != null && C[ci].o[t + 1 + H] != null) valid.push(t); for (let j = 0; j < cnt[ci] && valid.length; j++) { const t = valid[Math.floor(rnd() * valid.length)]; R.push({ r: ex(+ci, t, H) - cost }); } }); const z = stats(R); cm.push(z.avg); cp.push(z.pf); }
    cm.sort((a, b) => a - b); cp.sort((a, b) => a - b);
    const low = bootLow(tr, 0.0033, 2000), pc = x => (100 * x).toFixed(2) + '%';
    P('\n## Z ' + Z + ', hold ' + H + ' day' + (H > 1 ? 's' : '') + ', cost ' + CO + '% round trip');
    P('Trades ' + st.n + ', win ' + st.win.toFixed(1) + '%, PF ' + st.pf.toFixed(2) + ', average per trade ' + pc(st.avg) + ', total ' + pc(st.tot) + ' (sum of trades, not compounded).');
    P('First half ' + pc(h1.avg) + ' (' + h1.n + ' trades), second half ' + pc(h2.avg) + ' (' + h2.n + '). Coin group A ' + pc(gA.avg) + ', group B ' + pc(gB.avg) + '.');
    P('Information only: average excess over the equal-weight market in the same days: ' + pc(mean(exs)) + ' per trade (before cost).');
    P('Random entries, same costs: average median ' + pc(q(cm, 0.5)) + ', 95th percentile ' + pc(q(cm, 0.95)) + '; PF median ' + q(cp, 0.5).toFixed(2) + ', 95th percentile ' + q(cp, 0.95).toFixed(2) + '.');
    const checks = [['at least 300 trades', st.n >= 300, st.n], ['average per trade above 0 after costs', st.avg > 0, pc(st.avg)], ['profit factor at least 1.2', st.pf >= 1.2, st.pf.toFixed(2)],
      ['positive in both time halves', h1.avg > 0 && h2.avg > 0, pc(h1.avg) + ' / ' + pc(h2.avg)], ['positive in both coin groups', gA.avg > 0 && gB.avg > 0, pc(gA.avg) + ' / ' + pc(gB.avg)],
      ['lower 99.67% bound (whole days resampled) above 0', low > 0, isFinite(low) ? pc(low) : 'n/a'],
      ['beats the 95th percentile of random entries (average)', st.avg > q(cm, 0.95), pc(st.avg) + ' vs ' + pc(q(cm, 0.95))],
      ['beats the 95th percentile of random entries (PF)', st.pf > q(cp, 0.95), st.pf.toFixed(2) + ' vs ' + q(cp, 0.95).toFixed(2)]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
  })));
  P('\n**' + (anyPass ? 'At least one combination passed every check. That is a lead, not proof (8 combinations were tested, and dead coins are missing). Confirm it with a forward test before any real money.' : 'NO combination passed. Buying daily crashes did not show a real edge on this data. Do not trade it with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main, stats };
