// Big-move pullback alerts. Runs on GitHub Actions (manual button). Writes bmbt.md.
// Idea: after a coin drops much more than its normal daily move, does it bounce? Buy at the NEXT day's open, hold 1 or 3 days, exit at an open.
// Honest design: the signal uses data up to the close only, full round-trip costs, trades are pooled but whole DAYS are resampled (crash days hit many coins at once),
// a random-entry control (same number of trades per coin, same holding time), two time halves, two coin groups. Four combinations were declared before the run.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 365);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'bmbt.md';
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
  for (let guard = 0; guard < 40; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1h&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const m = new Map(), now = Date.now();
  rows.forEach(x => { const t = +x[0]; if (t < start || +x[6] >= now) return; const o = +x[1], h = +x[2], l = +x[3], c = +x[4], q = +x[7]; if (!(o > 0) || !(c > 0)) return; m.set(Math.round(t / 3600000), { o, h, l, c, q }); });
  return m;
}

async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  let done = 0;
  const loaded = await pool(syms, PAR, async s => { let m = new Map(); try { m = await loadCoin(s); } catch (e) { console.log('load fail', s, e.message); } done++; if (done % 20 === 0) console.log('loaded', done, '/', syms.length); return { sym: s, m }; });
  const data = loaded.filter(d => d.m.size >= 1500);
  const hrs = new Set(); data.forEach(d => d.m.forEach((v, k) => hrs.add(k))); const Hh = Array.from(hrs).sort((a, b) => a - b), h0 = Hh[0], h1 = Hh[Hh.length - 1], T = h1 - h0 + 1;
  const C = data.map((d, ci) => { const o = new Array(T).fill(null), h = new Array(T).fill(null), l = new Array(T).fill(null), c = new Array(T).fill(null), q = new Array(T).fill(0);
    d.m.forEach((x, k) => { const i = k - h0; o[i] = x.o; h[i] = x.h; l[i] = x.l; c[i] = x.c; q[i] = x.q; }); return { sym: d.sym, o, h, l, c, q, g: ci % 2 }; });
  const F = (+(process.env.MV_PCT || 6)) / 6, NEED = [[1, 6 * F], [4, 10 * F], [24, 16 * F]];
  const VALID = 24, HOLD = 72, DAYMS = 86400000, pc = x => (100 * x).toFixed(2) + '%';
  const dstr = i => new Date((i + h0) * 3600000).toISOString().slice(0, 10);
  /* 1) find the alerts exactly as the scanner does: the biggest window score among 1h (6%), 4h (10%), 1d (16%); volume must be 1.5x normal for windows under a day; same coin and side only once per 3 hours */
  const alerts = [];
  C.forEach((x, ci) => { let last = { 1: -99, '-1': -99 };
    for (let t = 24; t < T - 2; t++) {
      let best = null;
      for (const [w, need] of NEED) {
        const a = t - w + 1; if (x.o[a] == null || x.c[t] == null) continue;
        let hi = -Infinity, lo = Infinity, qw = 0, ok = true;
        for (let j = a; j <= t; j++) { if (x.h[j] == null) { ok = false; break; } hi = Math.max(hi, x.h[j]); lo = Math.min(lo, x.l[j]); qw += x.q[j]; }
        if (!ok) continue;
        const pct = (x.c[t] / x.o[a] - 1) * 100; if (Math.abs(pct) < need) continue;
        if (w < 24) { let q24 = 0; for (let j = t - 23; j <= t; j++) q24 += x.q[j] || 0; const vr = q24 > 0 ? qw / (q24 * w / 24) : 0; if (vr < 1.5) continue; }
        const sc = Math.abs(pct) / need; if (!best || sc > best.sc) best = { w, a, hi, lo, pct, sc, op: x.o[a], px: x.c[t] };
      }
      if (!best) continue; const dir = best.pct > 0 ? 1 : -1;
      if (t - last[dir] < 3) continue; last[dir] = t;
      const ext = dir > 0 ? best.hi : best.lo, size = Math.abs(ext - best.op); if (!(size > 0)) continue;
      const z1 = ext - dir * 0.382 * size, z2 = ext - dir * 0.5 * size, sl = ext - dir * 0.7 * size;
      if (dir > 0 ? best.px < sl : best.px > sl) continue;                       // "the move has mostly reversed": the scanner gives no entry
      alerts.push({ ci, t, dir, sc: best.sc, ext, z1, z2, sl, w: best.w });
    } });
  /* 2) trade each alert: limit order at the zone edge nearest to price, valid for 24 hours; cancelled if the SL level or the target trades first; then SL / target / 72 hour time exit. Stop wins a tie. */
  const simFrom = (x, f, E, dir, sl, tp, startAt) => { let ex = null, why = '';
    for (let j = startAt; j <= Math.min(T - 1, f + HOLD); j++) { if (x.c[j] == null) continue;
      const hitSL = dir > 0 ? x.l[j] <= sl : x.h[j] >= sl, hitTP = dir > 0 ? x.h[j] >= tp : x.l[j] <= tp;
      if (hitSL) { ex = dir > 0 ? Math.min(sl, x.o[j]) : Math.max(sl, x.o[j]); why = 'SL'; break; }
      if (hitTP) { ex = dir > 0 ? Math.max(tp, x.o[j]) : Math.min(tp, x.o[j]); why = 'TP'; break; }
      if (j === f + HOLD || j === T - 1) { ex = x.c[j]; why = 'T'; break; } }
    return ex == null ? null : { ex, why, ret: dir * (ex / E - 1) }; };
  const trades = []; let cancelled = 0, nofill = 0;
  alerts.forEach(a => { const x = C[a.ci], { dir, z1, sl, ext } = a; let fill = null;
    for (let j = a.t + 1; j <= Math.min(T - 2, a.t + VALID); j++) { if (x.o[j] == null) continue;
      const inz = dir > 0 ? x.l[j] <= z1 : x.h[j] >= z1;
      if (inz) { const E = dir > 0 ? Math.min(x.o[j], z1) : Math.max(x.o[j], z1); if (dir > 0 ? E <= sl : E >= sl) { cancelled++; fill = 0; break; } fill = { j, E }; break; }
      if (dir > 0 ? x.h[j] >= ext : x.l[j] <= ext) { cancelled++; fill = 0; break; } }
    if (fill === 0) return; if (!fill) { nofill++; return; }
    const { j, E } = fill; const risk = Math.abs(E - sl) / E; if (!(risk > 0.001)) return;
    /* the fill candle itself: only the stop is checked (conservative) */
    const hitSL0 = dir > 0 ? x.l[j] <= sl : x.h[j] >= sl; let r;
    if (hitSL0) r = { ex: sl, why: 'SL', ret: dir * (sl / E - 1) }; else r = simFrom(x, j, E, dir, sl, ext, j + 1);
    if (!r) return; trades.push({ ...a, f: j, E, risk, tpd: Math.abs(ext - E) / E, why: r.why, g: r.ret, ci: a.ci, grp: x.g, day: Math.floor((j + h0) * 3600000 / DAYMS) }); });
  const half = Math.floor(T / 2), mk = (sel) => trades.filter(sel);
  P('# Big-move pullback alerts: what the scanner suggests, tested');
  P('Generated ' + new Date().toISOString() + '. ' + data.length + ' of ' + syms.length + ' coins, 1h candles, ' + dstr(0) + ' to ' + dstr(T - 1) + '. Top by volume today: dead coins are missing (flatters long ideas; shorts pay funding that is NOT counted).');
  P('The scanner rule, copied: a move is an alert when the coin moved at least 6% in 1h, 10% in 4h or 16% in 1d (the 1h/4h ones also need 1.5x normal volume). Move size = distance from the window open to its extreme. Pullback zone = 38.2% to 50% back from the extreme, SL at 70% back (move failed), target = the extreme. UP move: BUY the pullback. DOWN move: SELL the pullback.');
  P('Simulation: a limit order at the zone edge nearest to price, valid for 24 hours. Cancelled if the SL level or the target trades first (move failed, or missed). After a fill: SL, target or a 72 hour time exit; the stop wins a tie; on the fill candle only the stop is checked. Alerts where the move had already mostly reversed give no entry, as in the scanner. Alerts found: ' + alerts.length + '; cancelled before fill ' + cancelled + '; never filled ' + nofill + '; filled trades ' + trades.length + '.');
  P('Levels by score (the size of the move vs the alert bar): LARGE = score 2.5 or more (the format you asked for), MEDIUM+ = 1.5 or more, ALL = 1 or more. 3 levels x 2 cost levels (0.3% and 0.1% round trip) = 6 combinations, declared before the run.');
  P('Control: the same coin, a random hour, the same direction, the same SL and target distances, the same 72 hour limit, ' + REPS + ' runs.\n');
  let anyPass = false; const cmpR = (a, b) => a - b;
  [['LARGE', 2.5], ['MEDIUM+', 1.5], ['ALL', 1]].forEach(([nm, mn]) => [0.003, 0.001].forEach(cost => {
    const S = mk(t => t.sc >= mn), n = S.length, rs = S.map(t => t.g - cost);
    const avg = n ? mean(rs) : 0, win = n ? 100 * rs.filter(v => v > 0).length / n : 0, gp = rs.filter(v => v > 0).reduce((a, b) => a + b, 0), gl = -rs.filter(v => v < 0).reduce((a, b) => a + b, 0), pf = gl > 0 ? gp / gl : (gp > 0 ? 99 : 0);
    const ravg = n ? mean(S.map(t => (t.g - cost) / t.risk)) : 0;
    const why = { SL: 0, TP: 0, T: 0 }; S.forEach(t => why[t.why]++);
    const hv = (sel) => { const a = S.filter(sel).map(t => t.g - cost); return a.length ? mean(a) : NaN; };
    const a1 = hv(t => t.f < half), a2 = hv(t => t.f >= half), gA = hv(t => t.grp === 0), gB = hv(t => t.grp === 1), up = hv(t => t.dir > 0), dn = hv(t => t.dir < 0);
    let low = NaN; if (n >= 30) { const by = {}; S.forEach((t, i) => { (by[t.day] = by[t.day] || []).push(rs[i]); }); const Dd = Object.values(by), res = []; for (let r = 0; r < 2000; r++) { let s = 0, c = 0; for (let k = 0; k < Dd.length; k++) { const z = Dd[Math.floor(rnd() * Dd.length)]; for (let j = 0; j < z.length; j++) s += z[j]; c += z.length; } res.push(c ? s / c : 0); } res.sort(cmpR); low = res[Math.floor(0.0033 * res.length)]; }
    const cm = []; if (n) for (let r = 0; r < REPS; r++) { let s = 0, c = 0; S.forEach(t => { const x = C[t.ci]; for (let tries = 0; tries < 30; tries++) { const st = 30 + Math.floor(rnd() * (T - 130)); if (x.o[st + 1] == null) continue; const E = x.o[st + 1], sl = E * (1 - t.dir * t.risk), tp = E * (1 + t.dir * t.tpd); const rr = simFrom(x, st + 1, E, t.dir, sl, tp, st + 1); if (rr) { s += rr.ret - cost; c++; } break; } }); cm.push(c ? s / c : 0); } cm.sort(cmpR);
    const p95 = cm.length ? cm[Math.floor(0.95 * cm.length)] : NaN, med = cm.length ? cm[Math.floor(0.5 * cm.length)] : NaN;
    P('\n## ' + nm + ' moves, cost ' + (cost * 100).toFixed(1) + '% round trip');
    P('Filled trades ' + n + ', win ' + win.toFixed(0) + '%, PF ' + pf.toFixed(2) + ', average per trade ' + pc(avg) + ' (' + (n ? ravg.toFixed(2) : '0') + ' R), exits: target ' + why.TP + ', stop ' + why.SL + ', time ' + why.T + '.');
    P('First half ' + (isNaN(a1) ? 'none' : pc(a1)) + ', second half ' + (isNaN(a2) ? 'none' : pc(a2)) + '. Coin group A ' + (isNaN(gA) ? 'none' : pc(gA)) + ', group B ' + (isNaN(gB) ? 'none' : pc(gB)) + '. Information only: BUY (up moves) ' + (isNaN(up) ? 'none' : pc(up)) + ', SELL (down moves) ' + (isNaN(dn) ? 'none' : pc(dn)) + '.');
    P('Random entries with the same SL/target: median ' + (n ? pc(med) : 'n/a') + ', 95th percentile ' + (n ? pc(p95) : 'n/a') + '.');
    const checks = [['at least 100 filled trades', n >= 100, n], ['average per trade above 0 after costs', n > 0 && avg > 0, pc(avg)], ['profit factor at least 1.2', pf >= 1.2, pf.toFixed(2)], ['positive in both time halves', a1 > 0 && a2 > 0, (isNaN(a1) ? 'n/a' : pc(a1)) + ' / ' + (isNaN(a2) ? 'n/a' : pc(a2))],
      ['positive in both coin groups', gA > 0 && gB > 0, (isNaN(gA) ? 'n/a' : pc(gA)) + ' / ' + (isNaN(gB) ? 'n/a' : pc(gB))], ['lower 99.67% bound (whole days resampled) above 0', low > 0, isFinite(low) ? pc(low) : 'n/a'], ['beats the 95th percentile of random entries', n > 0 && avg > p95, pc(avg) + ' vs ' + (n ? pc(p95) : 'n/a')]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')')); }));
  P('\n**' + (anyPass ? 'At least one combination passed every check. A lead, not proof (6 combinations, dead coins missing, funding not counted): confirm with a forward test before any real money.' : 'NO combination passed. The pullback idea in the big-move alerts did not show a real edge on this data. Treat the alert as information only.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass, alerts: alerts.length, trades: trades.length };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main };
