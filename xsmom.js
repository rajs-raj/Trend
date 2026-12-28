// Cross-sectional momentum on DAILY candles. Runs on GitHub Actions (manual button). Writes xsmom.md.
// Idea: rank ~150 coins by their past return. Each week go long the strongest 20% and short the weakest 20% (equal weight, half the capital each side).
// Honest design: ranks use data up to the close of rebalance day, positions are entered at the NEXT day's open and held 7 days to that open,
// real turnover costs (only names that change are charged), a random-ranking control with the same costs, two time halves, two coin groups, bootstrap over weeks.
// Three look-back lengths were declared before the run. Nothing is tuned on the result.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 900);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300), HOLD = 7, QF = 0.2;
const OUT = process.env.OUT || 'xsmom.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,RWUSD:1,USDT:1,GBP:1,TRY:1,BRL:1,ARS:1,PAXG:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 2468; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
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
const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / Math.max(1, a.length - 1)); };
function summary(W) { // W = weekly portfolio returns
  const n = W.length; if (!n) return { n: 0, mean: 0, t: 0, win: 0, dd: 0, sharpe: 0, tot: 0 };
  const m = mean(W), s = sd(W); let cum = 0, pk = 0, dd = 0, w = 0; W.forEach(x => { cum += x; if (cum > pk) pk = cum; if (pk - cum > dd) dd = pk - cum; if (x > 0) w++; });
  return { n, mean: m, t: s > 0 ? m / (s / Math.sqrt(n)) : 0, win: 100 * w / n, dd, sharpe: s > 0 ? m / s * Math.sqrt(52) : 0, tot: cum };
}
function bootLow(W, q, reps) { if (W.length < 20) return NaN; const res = []; for (let r = 0; r < reps; r++) { let s = 0; for (let i = 0; i < W.length; i++) s += W[Math.floor(rnd() * W.length)]; res.push(s / W.length); } res.sort((a, b) => a - b); return res[Math.floor(q * res.length)]; }
/* one weekly portfolio. coins: array of {id, score, o0 (entry open), o1 (exit open)}. returns {ret, longs, shorts} before cost */
function portfolio(rows) {
  const n = rows.length, k = Math.max(2, Math.floor(n * QF)), S = rows.slice().sort((a, b) => b.score - a.score);
  const L = S.slice(0, k), Sh = S.slice(n - k), rt = c => c.o1 / c.o0 - 1;
  return { ret: 0.5 * mean(L.map(rt)) - 0.5 * mean(Sh.map(rt)), L: L.map(c => c.id), S: Sh.map(c => c.id), longRet: mean(L.map(rt)), allRet: mean(rows.map(rt)) };
}
function turnoverCost(prev, cur, c, k) { // weight per name = 0.5 / k on each leg. cost = (c/2) * (entries + exits) in notional
  if (!prev) return c;                       // first week: full round trip
  const diff = (a, b) => a.filter(x => b.indexOf(x) < 0).length;
  const w = 0.5 / k; return (c / 2) * w * (diff(cur.L, prev.L) + diff(prev.L, cur.L) + diff(cur.S, prev.S) + diff(prev.S, cur.S));
}
async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let m = new Map(); try { m = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 20 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, m }; });
  const data = loaded.filter(d => d.m.size >= 120);
  const days = new Set(); data.forEach(d => d.m.forEach((v, k) => days.add(k))); const D = Array.from(days).sort((a, b) => a - b), d0 = D[0], d1 = D[D.length - 1];
  const LOOKS = [7, 14, 28], COSTS = [0.3, 0.1];
  P('# Cross-sectional momentum on daily candles');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins loaded (top by volume today, so coins that died are missing: this biases results, mostly in favour of the long side and against the short side). Daily candles, ' + new Date(d0 * 86400000).toISOString().slice(0, 10) + ' to ' + new Date(d1 * 86400000).toISOString().slice(0, 10) + '.');
  P('Every 7 days: rank all coins that have enough history by their return over the last L days (up to the close of rebalance day). Long the strongest 20%, short the weakest 20%, equal weight, half of the capital on each side. Positions are entered at the NEXT day\'s open and held 7 days. Only names that change are charged (round-trip cost split evenly between entry and exit). Funding paid on shorts and borrowing are NOT counted (a small optimistic bias).');
  P('Three look-backs (7, 14 and 28 days) and two cost levels (0.3% and 0.1% round trip per position) were declared before the run. The fair comparison is against RANDOM rankings (same weeks, same universe, same costs), ' + REPS + ' runs.');
  P('3 look-backs x 2 costs = 6 combinations. One passing by luck is possible: a pass is a lead, never proof.\n');
  /* build weekly universe */
  const getc = (d, day) => d.m.get(day);
  let anyPass = false;
  const grp = (id) => id % 2;
  LOOKS.forEach(L => {
    const weeks = [];
    for (let day = d0 + L + 1; day + HOLD + 1 <= d1; day += HOLD) {
      const rowsW = [];
      data.forEach((d, id) => { const c0 = getc(d, day), cp = getc(d, day - L), e = getc(d, day + 1), x = getc(d, day + 1 + HOLD);
        if (c0 && cp && e && x && c0.v > 0) rowsW.push({ id, score: c0.c / cp.c - 1, o0: e.o, o1: x.o, vol: c0.v }); });
      if (rowsW.length >= 40) weeks.push({ day, rows: rowsW });
    }
    const mid = weeks.length ? weeks[Math.floor(weeks.length / 2)].day : 0;
    COSTS.forEach(C => {
      const PL = +(process.env.TEST_PLANT_W || 0); const run = (rowsOf) => { const W = [], WA = [], LO = [], G = []; let prev = null;
        weeks.forEach(w => { const rs = rowsOf(w); if (rs.length < 20) return; const k = Math.max(2, Math.floor(rs.length * QF)), p = portfolio(rs), cost = turnoverCost(prev, p, C / 100, k); prev = p; W.push(p.ret - cost + PL); G.push(p.ret); WA.push(w.day); LO.push(p.longRet - p.allRet - cost * 0.5); });
        return { W, G, days: WA, excess: LO }; };
      const main = run(w => w.rows), sm = summary(main.W);
      const firstH = [], secondH = []; main.W.forEach((x, i) => (main.days[i] < mid ? firstH : secondH).push(x));
      const gA = run(w => w.rows.filter(r => grp(r.id) === 0)), gB = run(w => w.rows.filter(r => grp(r.id) === 1));
      /* random ranking control */
      const rm = [], rs_ = [];
      for (let r = 0; r < REPS; r++) { let prev = null; const W = [];
        weeks.forEach(w => { const rr = w.rows.map(x => Object.assign({}, x, { score: rnd() })); const k = Math.max(2, Math.floor(rr.length * QF)), p = portfolio(rr), cost = turnoverCost(prev, p, C / 100, k); prev = p; W.push(p.ret - cost); });
        const s = summary(W); rm.push(s.mean); rs_.push(s.t); }
      rm.sort((a, b) => a - b); rs_.sort((a, b) => a - b);
      const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
      const sA = summary(gA.W), sB = summary(gB.W), lowAll = bootLow(main.W, 0.0033, 3000), lowH2 = bootLow(secondH, 0.0033, 3000);
      const pc = x => (100 * x).toFixed(2) + '%';
      P('\n## Look-back ' + L + ' days, cost ' + C + '% round trip');
      P('Weeks tested: ' + sm.n + '. Average weekly return of the long-short portfolio: ' + pc(sm.mean) + ' (t-stat ' + sm.t.toFixed(2) + '). Winning weeks ' + sm.win.toFixed(0) + '%. Total ' + pc(sm.tot) + ' (sum of weekly returns). Worst drawdown ' + pc(sm.dd) + '. Sharpe ' + sm.sharpe.toFixed(2) + '.');
      P('First half: ' + pc(mean(firstH)) + ' per week (' + firstH.length + ' weeks). Second half: ' + pc(mean(secondH)) + ' per week (' + secondH.length + ' weeks). Coin group A: ' + pc(sA.mean) + ', group B: ' + pc(sB.mean) + '.');
      P('Information only: the long side alone beat the average coin by ' + pc(mean(main.excess)) + ' per week.');
      P('Random rankings with the same costs: median ' + pc(q(rm, 0.5)) + ' per week, 95th percentile ' + pc(q(rm, 0.95)) + '.');
      const checks = [
        ['at least 100 weeks', sm.n >= 100, sm.n], ['average weekly return above 0 after costs', sm.mean > 0, pc(sm.mean)],
        ['t-stat at least 3', sm.t >= 3, sm.t.toFixed(2)],
        ['positive in both time halves', mean(firstH) > 0 && mean(secondH) > 0, pc(mean(firstH)) + ' / ' + pc(mean(secondH))],
        ['positive in both coin groups', sA.mean > 0 && sB.mean > 0, pc(sA.mean) + ' / ' + pc(sB.mean)],
        ['lower 99.67% bound (whole weeks resampled) above 0', lowAll > 0, isFinite(lowAll) ? pc(lowAll) : 'n/a'],
        ['2nd half lower 99.67% bound above 0', lowH2 > 0, isFinite(lowH2) ? pc(lowH2) : 'n/a'],
        ['beats the 95th percentile of random rankings', sm.mean > q(rm, 0.95), pc(sm.mean) + ' vs ' + pc(q(rm, 0.95))]];
      const ok = checks.every(x => x[1]); if (ok) anyPass = true;
      P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
      const sg = summary(main.G); if (sg.t <= -3) P('Note: even BEFORE costs the portfolio loses significantly (t-stat ' + sg.t.toFixed(2) + '). That points to a REVERSAL effect (the weakest coins bounce). It was not part of the declared test, so it is a question for a new test, not a result.');
    });
  });
  P('\n**' + (anyPass ? 'At least one combination passed every check. That is a lead, not proof (6 combinations were tested, and dead coins are missing). Confirm it with a forward test before any real money.' : 'NO combination passed. Daily cross-sectional momentum did not show a real edge on this data. Do not trade it with real money.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main, portfolio, turnoverCost, summary };
