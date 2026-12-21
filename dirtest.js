// dirtest.js: AT the moment of a flag, can the DIRECTION of the next 24h be guessed from (D1) what BTC did in the last 6h, (D2) what BTC did in the last 24h, (D3) the coin's own 7-day trend, (D4) D1 and D3 agreeing?
// Uses the FROZEN model from attn.json. Judged only on flagged moments in the LATER 40% of time, on the first 100 coins and on 100 FRESH coins.
// Entry = close of the flag hour, exit = close 24 hours later, cost 0.16% per round trip, NO stop-loss modelled (a stop-loss only makes real results look different, not better on average).
// PASS needs, for the SAME rule: >= 300 trades in each group, average net return > 0 in both groups, and the day-block bootstrap lower bound (Bonferroni for 2 rules) > 0 in both. Otherwise NOT PROVEN.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 2), TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100);
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const COST = 0.0016, HOUR = 3600000, MULT = 2.5, TOPQ = 0.05, STEP = 6, MINFLAG = 300;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) { let err; for (let round = 0; round < 2; round++) for (const h of HOSTS) { try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); } catch (e) { err = e; await sleep(250); } } throw err; }
async function klines(sym, total) { let acc = [], end = 0, left = total; while (left > 0) { const lim = Math.min(1000, left); const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1h&limit=' + lim + (end ? '&endTime=' + end : '')); acc = k.concat(acc); left -= k.length; if (k.length < lim) break; end = k[0][0] - 1; } return acc; }
async function pickCoins(from, count) { const rows = await api('/api/v3/ticker/24hr'); return rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0 && r.symbol !== 'BTCUSDT').sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(from, from + count).map(r => r.symbol); }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mockCoin(seed, mode, n, t0) { const r = mulberry(seed), t = [], o = [], h = [], l = [], c = [], v = []; let p = 100, reg = 1, dr = 0;
  for (let i = 0; i < n; i++) { if (mode === 'mom' && r() < 0.04) dr = (r() < 0.5 ? -1 : 1) * 0.5; if (mode === 'cluster' || mode === 'mom') { if (r() < 0.02) reg = r() < 0.3 ? 4 : 1; } const vol = 0.004 * reg * (0.7 + r() * 0.6); const ret = (r() + r() + r() - 1.5) * 2 * vol + (mode === 'mom' ? dr * vol : 0); const op = p; p *= 1 + ret; t.push(t0 + i * HOUR); o.push(op); c.push(p); h.push(Math.max(op, p) * (1 + r() * vol * 0.5)); l.push(Math.min(op, p) * (1 - r() * vol * 0.5)); v.push(1000 * (0.5 + r()) * (mode === 'cluster' || mode === 'mom' ? reg : 1)); }
  return { t, o, h, l, c, v }; }
async function loadGroup(syms, base, total) { const out = []; if (MOCK) { for (let i = 0; i < syms.length; i++) out.push(Object.assign({ sym: 'M' + base + '_' + i }, mockCoin(base * 1000 + i + 1, MOCK, total, Date.UTC(2024, 11, 1)))); return out; }
  let ix = 0; async function worker() { while (ix < syms.length) { const s = syms[ix++]; try { const k = await klines(s, total); if (k.length > total * 0.5) out.push({ sym: s, t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }); } catch (e) { console.log('skip ' + s + ' ' + e.message); } } }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]); return out; }
function atrArr(d, n) { const a = new Float64Array(d.c.length); let v = 0; for (let i = 0; i < d.c.length; i++) { const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i]; v = i < n ? (v * i + tr) / (i + 1) : (v * (n - 1) + tr) / n; a[i] = v; } return a; }
function prep(d) { const n = d.c.length, a14 = atrArr(d, 14), a100 = atrArr(d, 100), rr = new Float64Array(n), cs = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) { if (i >= 23) { let hh = -Infinity, ll = Infinity; for (let j = i - 23; j <= i; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; } rr[i] = (hh - ll) / d.c[i]; } cs[i + 1] = cs[i] + rr[i]; }
  const mean720 = i => (cs[i + 1] - cs[i - 719]) / 720; d.a14 = a14; d.a100 = a100; d.rr = rr; d.mean720 = mean720; return d; }
let BTCR = null; // btc atr ratio by timestamp
let BTCC = null; // btc close by hour
function sampleRows(d) { const n = d.c.length, rows = []; const sd20 = (i) => { let s = 0, q = 0; for (let j = i - 19; j <= i; j++) { s += d.c[j]; q += d.c[j] * d.c[j]; } const m = s / 20; return { m, sd: Math.sqrt(Math.max(0, q / 20 - m * m)) }; };
  for (let i = 800; i < n - 25; i += STEP) { const m720 = d.mean720(i); if (!(m720 > 0)) continue;
    let hh = -Infinity, ll = Infinity, hr = 0; for (let j = i + 1; j <= i + 24; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; if (!hr && (hh - ll) / d.c[i] >= MULT * m720) hr = j - i; } const y = hr ? 1 : 0;
    const bb = (k) => { const s = sd20(k); return s.m > 0 ? 4 * s.sd / s.m : 0; }; const cur = bb(i); let below = 0, tot = 0; for (let k = i - 119; k < i; k += 4) { tot++; if (bb(k) <= cur) below++; }
    let vs = 0, vl = 0; for (let j = i - 5; j <= i; j++) vs += d.v[j]; for (let j = i - 99; j <= i; j++) vl += d.v[j]; const volr = vl > 0 ? (vs / 6) / (vl / 100) : 1;
    let h7 = -Infinity, l7 = Infinity; for (let j = i - 167; j <= i; j++) { if (d.h[j] > h7) h7 = d.h[j]; if (d.l[j] < l7) l7 = d.l[j]; } const near = Math.min(h7 - d.c[i], d.c[i] - l7) / Math.max(1e-12, d.a14[i]);
    const br = BTCR ? (BTCR.get(Math.floor(d.t[i] / HOUR)) || 1) : 1;
    const x = [Math.log(Math.max(1e-6, d.a14[i] / d.a100[i])), below / tot, Math.log(Math.max(1e-3, volr)), Math.log(Math.max(1e-3, d.rr[i] / m720)), Math.min(near, 30), Math.log(Math.max(1e-6, br))];
    const hrI = Math.floor(d.t[i] / HOUR), bn = BTCC.get(hrI), b6 = BTCC.get(hrI - 6), b24 = BTCC.get(hrI - 24);
    let sm = 0; for (let j = i - 167; j <= i; j++) sm += d.c[j]; const s7 = Math.sign(d.c[i] - sm / 168), g = (d.c[i + 24] - d.c[i]) / d.c[i];
    const d1 = bn && b6 ? Math.sign(bn - b6) : 0, d2 = bn && b24 ? Math.sign(bn - b24) : 0, d4 = d1 && d1 === s7 ? d1 : 0;
    const mk = dd => ({ r: dd * g - COST, c: dd && Math.sign(g) === dd ? 1 : 0, n: dd ? 1 : 0 });
    const cp = { D1: mk(d1), D2: mk(d2), D3: mk(s7), D4: mk(d4), L: mk(1) };
    rows.push({ t: d.t[i], x, y, hr, cp }); }
  return rows; }
const FN = ['ATR14/ATR100 (compression)', 'Bollinger width rank', 'recent volume vs normal', 'last 24h range vs normal', 'distance to 7-day high/low', 'BTC ATR ratio'];
function trainLogit(rows, mu, sd) { const k = rows[0].x.length, w = new Float64Array(k), n = rows.length; let b = Math.log((rows.reduce((s, r) => s + r.y, 0) + 1) / (n + 1)); const lr = 0.3, l2 = 1e-3;
  const Z = rows.map(r => r.x.map((v, j) => (v - mu[j]) / sd[j]));
  for (let it = 0; it < 250; it++) { const g = new Float64Array(k); let gb = 0; for (let i = 0; i < n; i++) { let z = b; for (let j = 0; j < k; j++) z += w[j] * Z[i][j]; const p = 1 / (1 + Math.exp(-z)), e = p - rows[i].y; for (let j = 0; j < k; j++) g[j] += e * Z[i][j]; gb += e; } for (let j = 0; j < k; j++) w[j] -= lr * (g[j] / n + l2 * w[j]); b -= lr * gb / n; }
  return { w, b }; }
const score = (M, mu, sd, x) => { let z = M.b; for (let j = 0; j < x.length; j++) z += M.w[j] * (x[j] - mu[j]) / sd[j]; return z; };
function lift(rows, flag) { let n = 0, hit = 0, base = 0, up = 0; for (const r of rows) { base += r.y; if (flag(r)) { n++; hit += r.y; if (r.y) up += r.up; } } const br = base / rows.length, pr = n ? hit / n : 0; return { n, rows: rows.length, base: br, prec: pr, lift: br > 0 ? pr / br : 0, upPct: hit ? 100 * up / hit : 0 }; }
function bootLift(rows, flag, seed) { const days = {}; for (const r of rows) { const k = Math.floor(r.t / 86400000); (days[k] = days[k] || []).push(r); } const ks = Object.keys(days); if (ks.length < 20) return 0; const rnd = mulberry(seed), L = []; for (let b = 0; b < 400; b++) { let n = 0, hit = 0, base = 0, tot = 0; for (let i = 0; i < ks.length; i++) { const g = days[ks[(rnd() * ks.length) | 0]]; for (const r of g) { tot++; base += r.y; if (flag(r)) { n++; hit += r.y; } } } L.push(n && base ? (hit / n) / (base / tot) : 0); } L.sort((a, b) => a - b); return L[Math.floor(L.length * 0.05)]; }
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); };
  const total = Math.round(YEARS * 365 * 24);
  P('# Can the DIRECTION of a flagged big move be guessed? (BTC lead and 7-day trend, frozen model from attn.json)'); P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Only flagged moments in the LATER 40% of time. Checkpoint = first hour when the running 24h range reached 60% of the big-move target (2.5x normal). Entry at that hour close, exit at hour 24 close.');
  const MODEL = JSON.parse(fs.readFileSync('attn.json', 'utf8')).model; const mu = MODEL.mu, sd = MODEL.sd, W = MODEL.w, B = MODEL.b, thr = MODEL.thr;
  let btc = null; if (MOCK) btc = mockCoin(999, MOCK, total, Date.UTC(2024, 11, 1)); else { const k = await klines('BTCUSDT', total); btc = { t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }; }
  prep(btc); BTCC = new Map(); for (let i = 0; i < btc.t.length; i++) BTCC.set(Math.floor(btc.t[i] / HOUR), btc.c[i]); BTCR = new Map(); for (let i = 120; i < btc.t.length; i++) BTCR.set(Math.floor(btc.t[i] / HOUR), btc.a14[i] / btc.a100[i]);
  let trainSyms = [], freshSyms = []; if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); } else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  const A = (await loadGroup(trainSyms, 1, total)).map(prep), F = (await loadGroup(freshSyms, 2, total)).map(prep);
  let tmin = Infinity, tmax = -Infinity; for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); } const cut = tmin + (tmax - tmin) * 0.6;
  const sc = r => { let z = B; for (let j = 0; j < r.x.length; j++) z += W[j] * (r.x[j] - mu[j]) / sd[j]; return z; };
  const rowsA = [].concat(...A.map(sampleRows)).filter(r => r.t >= cut && sc(r) >= thr), rowsF = [].concat(...F.map(sampleRows)).filter(r => r.t >= cut && sc(r) >= thr);
  function stat(rows, rule, seed) { const tr = rows.filter(r => r.cp && r.cp[rule].n); const n = tr.length; if (!n) return { n: 0, mean: 0, pf: 0, cont: 0, lo: 0 };
    let sum = 0, gp = 0, gl = 0, ct = 0; for (const r of tr) { const v = r.cp[rule].r; sum += v; if (v > 0) gp += v; else gl -= v; ct += r.cp[rule].c; }
    const days = {}; for (const r of tr) { const k = Math.floor(r.t / 86400000); (days[k] = days[k] || []).push(r.cp[rule].r); } const ks = Object.keys(days), rnd = mulberry(seed), M = [];
    if (ks.length >= 20) { for (let b = 0; b < 2000; b++) { let s2 = 0, c2 = 0; for (let q = 0; q < ks.length; q++) { const a2 = days[ks[Math.floor(rnd() * ks.length)]]; for (const v of a2) s2 += v; c2 += a2.length; } M.push(s2 / c2); } M.sort((x, y) => x - y); }
    return { n, mean: sum / n, pf: gl > 0 ? gp / gl : 99, cont: ct / n, lo: M.length ? M[Math.floor(M.length * 0.00625)] : -1 }; }
  const pct = v => (100 * v).toFixed(2) + '%';
  P(''); P('Flags in LATER 40%: first 100 = ' + rowsA.length + ', FRESH = ' + rowsF.length + '.');
  P(''); P('| Rule | Set | trades | right direction | avg net per trade | PF | bootstrap low (0.625%) |'); P('|---|---|---|---|---|---|---|');
  const RULES = [['D1: follow BTC last 6h', 'D1'], ['D2: follow BTC last 24h', 'D2'], ['D3: follow coin 7-day trend', 'D3'], ['D4: BTC 6h and 7-day trend agree', 'D4'], ['(reference) always long', 'L']];
  const res = {}; for (const [nm, rk] of RULES) for (const [gn, rows, sd2] of [['first 100', rowsA, 11], ['FRESH', rowsF, 12]]) { const x = stat(rows, rk, sd2); res[nm + '|' + gn] = x;
    P('| ' + nm + ' | ' + gn + ' | ' + x.n + ' | ' + (100 * x.cont).toFixed(1) + '% | ' + pct(x.mean) + ' | ' + x.pf.toFixed(2) + ' | ' + pct(x.lo) + ' |'); }
  let pass = false, which = ''; for (const [nm] of RULES.slice(0, 4)) { const x = res[nm + '|first 100'], y = res[nm + '|FRESH']; if (x.n >= MINFLAG && y.n >= MINFLAG && x.mean > 0 && y.mean > 0 && x.lo > 0 && y.lo > 0) { pass = true; which = nm; } }
  P(''); P('## Verdict summary');
  P(pass ? '- PASS for ' + which + ': the guessed direction was right often enough to earn money after costs, in both groups. Still history only. A paper-test in the Lab must confirm before any real money.' : '- NOT PROVEN: none of the four direction guesses (BTC 6h, BTC 24h, coin 7-day trend, both agreeing) earned money reliably after costs in both groups. The big-move warning stays a SIZE warning only.');
  P('- Cost used: 0.16% per round trip. No stop-loss modelled. This says nothing about the Attention warning itself.');
  fs.writeFileSync('dirtest.md', lines.join('\n') + '\n'); fs.writeFileSync('dirtest.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, pass, which, res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
