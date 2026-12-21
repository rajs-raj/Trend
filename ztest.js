// ztest.js: "origin zones". A strong, high-volume push leaves a base (the origin). Do such origin zones stay UNTOUCHED for months more than an ordinary level at the same distance? And can the origin be used as a stop-loss for a profitable trade?
// Daily candles, ~5 years, first 100 coins by volume and 100 FRESH coins. Rules are FIXED in advance (nothing is fitted). Everything is decided with data up to the day of the push only.
// UP event on day i: the lowest low L of the last 10 days (not today) is followed by a close at least K=3 ATR above L, today is the FIRST such close, and volume during the push was >= 1.5x the 30-day average before the base.
// Zone = from L up to the top of the base candle body (at most 1 ATR). DOWN events are the mirror image. "Revisited" = a later candle trades back into the zone.
// CONTROL: the same distance (in ATR) below price (above for down events) on ordinary days, using the geometry of real events. Part 1 = not revisited in 90 days, event minus control.
// Part 2 = enter at the close of the push day, stop = the far edge of the origin (L), exit after 60 days or at the stop, cost 0.2% round trip. Compared with the same trade on ordinary days.
// PASS needs, in BOTH coin groups: >= 300 events, Part 1 difference > 0 with the month-block bootstrap lower bound (1.25%) > 0, AND Part 2 average R > 0 with its lower bound > 0 and also above the control. Otherwise NOT PROVEN.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 5), TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100), MINEV = +(process.env.MINEV || 300);
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const K = 3, WIN = 10, VOLM = 1.5, HOLD = 60, COST = 0.002, HZ = [30, 90, 180], PH = 90, DAY = 86400000;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) { let err; for (let round = 0; round < 2; round++) for (const h of HOSTS) { try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); } catch (e) { err = e; await sleep(250); } } throw err; }
async function klines(sym, total) { let acc = [], end = 0, left = total; while (left > 0) { const lim = Math.min(1000, left); const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=' + lim + (end ? '&endTime=' + end : '')); acc = k.concat(acc); left -= k.length; if (k.length < lim) break; end = k[0][0] - 1; } return acc.slice(0, -1); } // last candle is today, not finished
async function pickCoins(from, count) { const rows = await api('/api/v3/ticker/24hr'); return rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0).sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(from, from + count).map(r => r.symbol); }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mockCoin(seed, n) { const r = mulberry(seed), t = [], o = [], h = [], l = [], c = [], v = []; let p = 100, dr = 0, base = Date.UTC(2021, 0, 1);
  for (let i = 0; i < n; i++) { if (MOCK !== 'rw') { if (r() < 0.02) dr = (r() - 0.5) * 0.12; dr *= 0.8; } const vol = 0.03 * (0.6 + r()), ret = dr + (r() - 0.5) * vol * 2, op = p, cl = p * (1 + ret), hi = Math.max(op, cl) * (1 + r() * vol * 0.5), lo = Math.min(op, cl) * (1 - r() * vol * 0.5);
    t.push(base + i * DAY); o.push(op); h.push(hi); l.push(lo); c.push(cl); v.push(1000 * (0.5 + r()) * (1 + (MOCK === 'rw' ? 8 * Math.abs(ret) / vol : 6 * Math.abs(dr)))); p = cl; }
  return { t, o, h, l, c, v }; }
async function loadGroup(syms, base, total) { const out = []; if (MOCK) { for (let i = 0; i < syms.length; i++) out.push(Object.assign({ sym: 'M' + base + '_' + i }, mockCoin(base * 1000 + i + 1, total))); return out; }
  let ix = 0; async function worker() { while (ix < syms.length) { const s = syms[ix++]; try { const k = await klines(s, total); if (k.length > 500) out.push({ sym: s, t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }); } catch (e) { console.log('skip ' + s + ' ' + e.message); } } }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]); return out; }
function atr14(d) { const n = d.c.length, a = new Float64Array(n); let v = 0; for (let i = 0; i < n; i++) { const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i]; v = i < 14 ? (v * i + tr) / (i + 1) : (v * 13 + tr) / 14; a[i] = v; } return a; }
// sd = +1 for an UP push (zone below price), -1 for a DOWN push (zone above price). Everything is mirrored with sd.
// first day at/after i+1 where price trades back into the zone; returns days or Infinity
function revisit(d, i, zt, sd) { const n = d.c.length; for (let j = i + 1; j < n; j++) { if (sd > 0 ? d.l[j] <= zt : d.h[j] >= zt) return j - i; } return Infinity; }
function surv(d, i, zt, sd, H) { const r = revisit(d, i, zt, sd); if (r <= H) return 0; return i + H <= d.c.length - 1 ? 1 : -1; } // 1 = still untouched after H days, 0 = touched, -1 = not known yet
function trade(d, i, entry, stop, sd) { const n = d.c.length, risk = Math.abs(entry - stop); if (!(risk > 0)) return null; let ex = null;
  for (let j = i + 1; j <= Math.min(i + HOLD, n - 1); j++) { if (sd > 0 ? d.l[j] <= stop : d.h[j] >= stop) { ex = sd > 0 ? Math.min(d.o[j], stop) : Math.max(d.o[j], stop); break; } }
  if (ex === null) { if (i + HOLD > n - 1) return null; ex = d.c[i + HOLD]; }
  return sd * (ex - entry) / risk - COST * entry / risk; }
function events(d) { const n = d.c.length, A = atr14(d), out = [], lastEv = { 1: -99, '-1': -99 };
  const lowIn = (a, b) => { let m = Infinity, k = -1; for (let j = a; j <= b; j++) if (d.l[j] < m) { m = d.l[j]; k = j; } return [m, k]; };
  const highIn = (a, b) => { let m = -Infinity, k = -1; for (let j = a; j <= b; j++) if (d.h[j] > m) { m = d.h[j]; k = j; } return [m, k]; };
  for (let i = 45; i < n; i++) { const a = A[i - 1], ap = A[i - 2]; if (!(a > 0) || !(ap > 0)) continue;
    for (const sd of [1, -1]) {
      let L, kL, Lp; if (sd > 0) { [L, kL] = lowIn(i - WIN, i - 1); Lp = lowIn(i - WIN - 1, i - 2)[0]; } else { [L, kL] = highIn(i - WIN, i - 1); Lp = highIn(i - WIN - 1, i - 2)[0]; }
      if (!(sd * (d.c[i] - L) >= K * a)) continue;                    // pushed at least K ATR away from the base extreme
      if (sd * (d.c[i - 1] - Lp) >= K * ap) continue;                 // first day only
      if (kL > i - 2) continue;                                       // the base must be at least 2 days old
      let vm = 0, vs = 0; for (let j = kL - 30; j < kL; j++) { if (j >= 0) { vs += d.v[j]; vm++; } } if (vm < 20) continue; vs /= vm;
      let vmax = 0; for (let j = kL; j <= i; j++) if (d.v[j] > vmax) vmax = d.v[j]; if (!(vmax >= VOLM * vs)) continue;
      if (i - lastEv[sd] < WIN) continue; lastEv[sd] = i;
      const body = sd > 0 ? Math.max(d.o[kL], d.c[kL]) : Math.min(d.o[kL], d.c[kL]);
      const zt = sd > 0 ? Math.min(body, L + a) : Math.max(body, L - a);
      out.push({ i, sd, t: d.t[i], L, zt, a, D: sd * (d.c[i] - zt) / a, S: sd * (d.c[i] - L) / a }); } }
  return out; }
function bootDiff(items, fa, fb, seed, q) { // month-block bootstrap of mean(fa over event items) - mean(fb over control items); items = {m, ev:[v...], ct:[v...]} by month
  const ms = Object.keys(items); if (ms.length < 12) return { lo: -1, diff: 0 }; const rnd = mulberry(seed), M = [];
  for (let b = 0; b < 1000; b++) { let sa = 0, na = 0, sb = 0, nb = 0; for (let k = 0; k < ms.length; k++) { const it = items[ms[Math.floor(rnd() * ms.length)]]; sa += it.es; na += it.en; sb += it.cs; nb += it.cn; } if (na && nb) M.push(sa / na - sb / nb); }
  M.sort((x, y) => x - y); return { lo: M.length ? M[Math.floor(M.length * q)] : -1 }; }
function bootMean(byMonth, seed, q) { const ms = Object.keys(byMonth); if (ms.length < 12) return -1; const rnd = mulberry(seed), M = [];
  for (let b = 0; b < 1000; b++) { let s = 0, n = 0; for (let k = 0; k < ms.length; k++) { const it = byMonth[ms[Math.floor(rnd() * ms.length)]]; s += it.s; n += it.n; } if (n) M.push(s / n); } M.sort((x, y) => x - y); return M.length ? M[Math.floor(M.length * q)] : -1; }
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); }, pct = v => (100 * v).toFixed(1) + '%', f2 = v => (v >= 0 ? '+' : '') + v.toFixed(2);
  const total = Math.round(YEARS * 365);
  P('# Origin zones: do they stay untouched for months, and can they work as a stop-loss?'); P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA)' : '') + '. Daily candles, about ' + YEARS + ' years. Rules fixed in advance: push >= ' + K + ' ATR within ' + WIN + ' days, volume >= ' + VOLM + 'x normal, zone = base extreme up to the base candle body (max 1 ATR). Nothing is fitted. Control = ordinary days with the same zone distance and stop distance (real event geometry), same coins.'); P('');
  let trainSyms, freshSyms; if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); } else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  const G = [['first 100', (await loadGroup(trainSyms, 1, total)), 11], ['FRESH', (await loadGroup(freshSyms, 2, total)), 22]];
  const res = {};
  P('| Set | Side | events | untouched 30d (event / control) | untouched 90d (event / control) | untouched 180d (event / control) |'); P('|---|---|---|---|---|---|');
  const part2 = [];
  for (const [gn, coins, seed] of G) {
    const evAll = []; for (const d of coins) { const ev = events(d); ev.forEach(e => { e.d = d; }); evAll.push(...ev); }
    const rnd = mulberry(seed * 7 + 3);
    // control: for every coin, sample days (every 3rd day) and attach a real event geometry (D,S) drawn at random from the events of the same side
    const bySide = { 1: evAll.filter(e => e.sd > 0), '-1': evAll.filter(e => e.sd < 0) };
    const ctl = []; for (const d of coins) { const A = atr14(d); for (let j = 45; j < d.c.length; j += 3) for (const sd of [1, -1]) { const pool = bySide[sd]; if (!pool.length) continue; const g = pool[Math.floor(rnd() * pool.length)], a = A[j - 1]; if (!(a > 0)) continue; ctl.push({ d, i: j, sd, t: d.t[j], zt: d.c[j] - sd * g.D * a, L: d.c[j] - sd * g.S * a }); } }
    const sideRows = {};
    for (const [sn, sdv] of [['UP zones (below price)', 1], ['DOWN zones (above price)', -1], ['both', 0]]) {
      const E = evAll.filter(e => !sdv || e.sd === sdv), C = ctl.filter(e => !sdv || e.sd === sdv); const cells = [];
      for (const H of HZ) { let es = 0, en = 0, cs = 0, cn = 0; const bm = {};
        for (const e of E) { const s = surv(e.d, e.i, e.zt, e.sd, H); if (s < 0) continue; es += s; en++; const k = Math.floor(e.t / (30 * DAY)); (bm[k] = bm[k] || { es: 0, en: 0, cs: 0, cn: 0 }); bm[k].es += s; bm[k].en++; }
        for (const e of C) { const s = surv(e.d, e.i, e.zt, e.sd, H); if (s < 0) continue; cs += s; cn++; const k = Math.floor(e.t / (30 * DAY)); (bm[k] = bm[k] || { es: 0, en: 0, cs: 0, cn: 0 }); bm[k].cs += s; bm[k].cn++; }
        const bd = H === PH ? bootDiff(bm, 0, 0, seed + H, 0.0125) : { lo: 0 };
        cells.push({ H, ev: en ? es / en : 0, ct: cn ? cs / cn : 0, en, cn, lo: bd.lo }); }
      sideRows[sn] = { n: E.length, cells };
      P('| ' + gn + ' | ' + sn + ' | ' + E.length + ' | ' + cells.map(c => c.H === 30 ? pct(c.ev) + ' / ' + pct(c.ct) : '').join('') + ' | ' + pct(cells[1].ev) + ' / ' + pct(cells[1].ct) + ' | ' + pct(cells[2].ev) + ' / ' + pct(cells[2].ct) + ' |'); }
    res[gn] = { sideRows };
    // part 2
    const run = (list, sg) => { const r = [], bm = {}; for (const e of list) { const R = trade(e.d, e.i, e.d.c[e.i], e.L, e.sd); if (R === null) continue; r.push(R); const k = Math.floor(e.t / (30 * DAY)); (bm[k] = bm[k] || { s: 0, n: 0 }); bm[k].s += R; bm[k].n++; } let sum = 0, gp = 0, gl = 0, w = 0; r.forEach(x => { sum += x; if (x > 0) { gp += x; w++; } else gl -= x; }); return { n: r.length, mean: r.length ? sum / r.length : 0, win: r.length ? w / r.length : 0, pf: gl > 0 ? gp / gl : 99, lo: bootMean(bm, sg, 0.0125), bm }; };
    const pe = run(evAll, seed + 1), pc = run(ctl, seed + 2);
    // bootstrap of the DIFFERENCE (event mean R minus control mean R)
    const keys = new Set([...Object.keys(pe.bm), ...Object.keys(pc.bm)]), items = {}; keys.forEach(k => { const a = pe.bm[k] || { s: 0, n: 0 }, b = pc.bm[k] || { s: 0, n: 0 }; items[k] = { es: a.s, en: a.n, cs: b.s, cn: b.n }; });
    const bd = bootDiff(items, 0, 0, seed + 3, 0.0125);
    part2.push({ gn, pe, pc, bdlo: bd.lo }); res[gn].p2 = { event: { n: pe.n, mean: pe.mean, win: pe.win, pf: pe.pf, lo: pe.lo }, control: { n: pc.n, mean: pc.mean }, diffLo: bd.lo };
  }
  P(''); P('## Part 2: enter at the close of the push day, stop at the far edge of the origin, exit after ' + HOLD + ' days or at the stop (cost 0.2%)'); P('');
  P('| Set | trades | win | avg R | PF | avg R lower bound (1.25%) | control avg R | difference lower bound (1.25%) |'); P('|---|---|---|---|---|---|---|---|');
  part2.forEach(x => P('| ' + x.gn + ' | ' + x.pe.n + ' | ' + pct(x.pe.win) + ' | ' + f2(x.pe.mean) + 'R | ' + x.pe.pf.toFixed(2) + ' | ' + f2(x.pe.lo) + ' | ' + f2(x.pc.mean) + 'R | ' + f2(x.bdlo) + ' |'));
  let ok = true; const why = [];
  for (const [gn] of G) { const b = res[gn].sideRows['both'], c90 = b.cells[1], p = res[gn].p2;
    if (b.n < MINEV) { ok = false; why.push(gn + ': only ' + b.n + ' events'); }
    if (!(c90.ev > c90.ct && c90.lo > 0)) { ok = false; why.push(gn + ': zones are not clearly more protected than ordinary levels (90 days)'); }
    if (!(p.event.mean > 0 && p.event.lo > 0 && p.diffLo > 0)) { ok = false; why.push(gn + ': using the origin as a stop-loss does not earn money after costs'); } }
  P(''); P('## Verdict summary');
  P(ok ? '- PASS: origin zones stayed untouched more often than ordinary levels, and the stop-loss trade earned money after costs, in both coin groups. Still history only. A paper-test in the Lab must confirm before any real money.' : '- NOT PROVEN: ' + why.join('; ') + '.');
  P('- Daily candles only. Events are found with data up to the push day, nothing from the future. This does not say anything about weekly zones or about stocks.');
  fs.writeFileSync('ztest.md', lines.join('\n') + '\n'); fs.writeFileSync('ztest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, ok, why, res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
