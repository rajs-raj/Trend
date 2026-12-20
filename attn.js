// attn.js (same test as vtest, plus it SAVES the frozen model for the app): can a BIG MOVE be seen COMING (size, not direction)? Free data only. Research job for GitHub Actions (manual button). Writes attn.md and attn.json.
// Event: at a 1h bar close, will the NEXT 24 hours have a high-low range >= 2.5x that coin's normal 24h range (trailing 30-day average)?
// Model: a small logistic regression on 6 coin-relative features, trained ONLY on the early 60% of time of the first 100 coins. It flags the top 5% most "dangerous" moments.
// Judged on the LATER 40% of time, on BOTH the first 100 coins and 100 FRESH coins (ranks 101-200). PASS needs: >= 300 flags in each, precision >= 2.0x the base rate,
// and the 5th percentile of the lift (day-block bootstrap) >= 1.5. DIRECTION is reported separately (up or down after a flag) and is expected to be about 50/50.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 2), TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100);
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const HOUR = 3600000, MULT = 2.5, TOPQ = 0.05, STEP = 6, MINFLAG = 300;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) { let err; for (let round = 0; round < 2; round++) for (const h of HOSTS) { try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); } catch (e) { err = e; await sleep(250); } } throw err; }
async function klines(sym, total) { let acc = [], end = 0, left = total; while (left > 0) { const lim = Math.min(1000, left); const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1h&limit=' + lim + (end ? '&endTime=' + end : '')); acc = k.concat(acc); left -= k.length; if (k.length < lim) break; end = k[0][0] - 1; } return acc; }
async function pickCoins(from, count) { const rows = await api('/api/v3/ticker/24hr'); return rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0 && r.symbol !== 'BTCUSDT').sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(from, from + count).map(r => r.symbol); }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mockCoin(seed, mode, n, t0) { const r = mulberry(seed), t = [], o = [], h = [], l = [], c = [], v = []; let p = 100, reg = 1;
  for (let i = 0; i < n; i++) { if (mode === 'cluster') { if (r() < 0.02) reg = r() < 0.3 ? 4 : 1; } const vol = 0.004 * reg * (0.7 + r() * 0.6); const ret = (r() + r() + r() - 1.5) * 2 * vol; const op = p; p *= 1 + ret; t.push(t0 + i * HOUR); o.push(op); c.push(p); h.push(Math.max(op, p) * (1 + r() * vol * 0.5)); l.push(Math.min(op, p) * (1 - r() * vol * 0.5)); v.push(1000 * (0.5 + r()) * (mode === 'cluster' ? reg : 1)); }
  return { t, o, h, l, c, v }; }
async function loadGroup(syms, base, total) { const out = []; if (MOCK) { for (let i = 0; i < syms.length; i++) out.push(Object.assign({ sym: 'M' + base + '_' + i }, mockCoin(base * 1000 + i + 1, MOCK, total, Date.UTC(2024, 11, 1)))); return out; }
  let ix = 0; async function worker() { while (ix < syms.length) { const s = syms[ix++]; try { const k = await klines(s, total); if (k.length > total * 0.5) out.push({ sym: s, t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }); } catch (e) { console.log('skip ' + s + ' ' + e.message); } } }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]); return out; }
function atrArr(d, n) { const a = new Float64Array(d.c.length); let v = 0; for (let i = 0; i < d.c.length; i++) { const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i]; v = i < n ? (v * i + tr) / (i + 1) : (v * (n - 1) + tr) / n; a[i] = v; } return a; }
function prep(d) { const n = d.c.length, a14 = atrArr(d, 14), a100 = atrArr(d, 100), rr = new Float64Array(n), cs = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) { if (i >= 23) { let hh = -Infinity, ll = Infinity; for (let j = i - 23; j <= i; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; } rr[i] = (hh - ll) / d.c[i]; } cs[i + 1] = cs[i] + rr[i]; }
  const mean720 = i => (cs[i + 1] - cs[i - 719]) / 720; d.a14 = a14; d.a100 = a100; d.rr = rr; d.mean720 = mean720; return d; }
let BTCR = null; // btc atr ratio by timestamp
function sampleRows(d) { const n = d.c.length, rows = []; const sd20 = (i) => { let s = 0, q = 0; for (let j = i - 19; j <= i; j++) { s += d.c[j]; q += d.c[j] * d.c[j]; } const m = s / 20; return { m, sd: Math.sqrt(Math.max(0, q / 20 - m * m)) }; };
  for (let i = 800; i < n - 25; i += STEP) { const m720 = d.mean720(i); if (!(m720 > 0)) continue;
    let hh = -Infinity, ll = Infinity; for (let j = i + 1; j <= i + 24; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; } const fwd = (hh - ll) / d.c[i], y = fwd >= MULT * m720 ? 1 : 0;
    const bb = (k) => { const s = sd20(k); return s.m > 0 ? 4 * s.sd / s.m : 0; }; const cur = bb(i); let below = 0, tot = 0; for (let k = i - 119; k < i; k += 4) { tot++; if (bb(k) <= cur) below++; }
    let vs = 0, vl = 0; for (let j = i - 5; j <= i; j++) vs += d.v[j]; for (let j = i - 99; j <= i; j++) vl += d.v[j]; const volr = vl > 0 ? (vs / 6) / (vl / 100) : 1;
    let h7 = -Infinity, l7 = Infinity; for (let j = i - 167; j <= i; j++) { if (d.h[j] > h7) h7 = d.h[j]; if (d.l[j] < l7) l7 = d.l[j]; } const near = Math.min(h7 - d.c[i], d.c[i] - l7) / Math.max(1e-12, d.a14[i]);
    const br = BTCR ? (BTCR.get(Math.floor(d.t[i] / HOUR)) || 1) : 1;
    const x = [Math.log(Math.max(1e-6, d.a14[i] / d.a100[i])), below / tot, Math.log(Math.max(1e-3, volr)), Math.log(Math.max(1e-3, d.rr[i] / m720)), Math.min(near, 30), Math.log(Math.max(1e-6, br))];
    rows.push({ t: d.t[i], x, y, up: d.c[i + 24] > d.c[i] ? 1 : 0 }); }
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
  P('# Big move early-warning test (SIZE of the next 24h move, not direction)'); P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Event: next 24h high-low range >= ' + MULT + 'x the coin trailing 30-day normal. Flags = top ' + (TOPQ * 100) + '% of model scores (threshold set on the training period only). PASS = LATER lift >= 2.0 on BOTH groups, >= ' + MINFLAG + ' flags each, and the 5th percentile of the lift >= 1.5.');
  let btc = null; if (MOCK) btc = mockCoin(999, MOCK, total, Date.UTC(2024, 11, 1)); else { const k = await klines('BTCUSDT', total); btc = { t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }; }
  prep(btc); BTCR = new Map(); for (let i = 120; i < btc.t.length; i++) BTCR.set(Math.floor(btc.t[i] / HOUR), btc.a14[i] / btc.a100[i]);
  let trainSyms = [], freshSyms = []; if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); } else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  const A = (await loadGroup(trainSyms, 1, total)).map(prep), F = (await loadGroup(freshSyms, 2, total)).map(prep);
  let tmin = Infinity, tmax = -Infinity; for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); } const cut = tmin + (tmax - tmin) * 0.6;
  const rowsA = [].concat(...A.map(sampleRows)), rowsF = [].concat(...F.map(sampleRows));
  const trainRows = rowsA.filter(r => r.t < cut), laterA = rowsA.filter(r => r.t >= cut), laterF = rowsF.filter(r => r.t >= cut);
  P(''); P('Coins loaded: ' + A.length + ' first group, ' + F.length + ' fresh. Training rows ' + trainRows.length + ', LATER rows ' + laterA.length + ' (first group) and ' + laterF.length + ' (fresh).');
  const k = trainRows[0].x.length, mu = new Float64Array(k), sd = new Float64Array(k).fill(1); for (let j = 0; j < k; j++) { let s = 0; for (const r of trainRows) s += r.x[j]; mu[j] = s / trainRows.length; let q = 0; for (const r of trainRows) q += (r.x[j] - mu[j]) * (r.x[j] - mu[j]); sd[j] = Math.sqrt(q / trainRows.length) || 1; }
  const M = trainLogit(trainRows, mu, sd), trScores = trainRows.map(r => score(M, mu, sd, r.x)).sort((a, b) => a - b), thr = trScores[Math.floor(trScores.length * (1 - TOPQ))];
  const flag = r => score(M, mu, sd, r.x) >= thr;
  const la = lift(laterA, flag), lf = lift(laterF, flag), ba = bootLift(laterA, flag, 31), bf = bootLift(laterF, flag, 32), tr = lift(trainRows, flag);
  P(''); P('| Set | rows | base rate | flags | precision | lift | lift 5th pct | up% after a hit |'); P('|---|---|---|---|---|---|---|---|');
  P('| training (not judged) | ' + tr.rows + ' | ' + (100 * tr.base).toFixed(1) + '% | ' + tr.n + ' | ' + (100 * tr.prec).toFixed(1) + '% | ' + tr.lift.toFixed(2) + ' | - | ' + tr.upPct.toFixed(0) + '% |');
  P('| LATER, first 100 coins | ' + la.rows + ' | ' + (100 * la.base).toFixed(1) + '% | ' + la.n + ' | ' + (100 * la.prec).toFixed(1) + '% | ' + la.lift.toFixed(2) + ' | ' + ba.toFixed(2) + ' | ' + la.upPct.toFixed(0) + '% |');
  P('| LATER, FRESH coins | ' + lf.rows + ' | ' + (100 * lf.base).toFixed(1) + '% | ' + lf.n + ' | ' + (100 * lf.prec).toFixed(1) + '% | ' + lf.lift.toFixed(2) + ' | ' + bf.toFixed(2) + ' | ' + lf.upPct.toFixed(0) + '% |');
  P(''); P('Single features, top 5% only, LATER fresh coins (for information, not judged):'); P(''); P('| Feature | lift | direction of weight |'); P('|---|---|---|');
  for (let j = 0; j < k; j++) { const th = trainRows.map(r => r.x[j]).sort((a, b) => a - b); const sgn = M.w[j] >= 0 ? 1 : -1; const t2 = sgn > 0 ? th[Math.floor(th.length * (1 - TOPQ))] : th[Math.floor(th.length * TOPQ)]; const li = lift(laterF, r => sgn > 0 ? r.x[j] >= t2 : r.x[j] <= t2); P('| ' + FN[j] + ' | ' + li.lift.toFixed(2) + ' | ' + (sgn > 0 ? 'high = danger' : 'low = danger') + ' |'); }
  const pass = la.n >= MINFLAG && lf.n >= MINFLAG && la.lift >= 2 && lf.lift >= 2 && ba >= 1.5 && bf >= 1.5;
  P(''); P('## Verdict summary');
  P('- Early warning of a big 24h move: **' + (pass ? 'PASS' : 'NOT PROVEN') + '** (LATER lift ' + la.lift.toFixed(2) + ' first group, ' + lf.lift.toFixed(2) + ' fresh; base rate ' + (100 * lf.base).toFixed(1) + '%, hit rate after a flag ' + (100 * lf.prec).toFixed(1) + '%).');
  P('- Direction after a flagged big move: up in ' + lf.upPct.toFixed(0) + '% of cases (fresh coins). Close to 50% means the warning says nothing about direction.');
  P(''); P(pass ? 'The size warning held on later time and fresh coins. It is a "pay attention" alert only. It does not say up or down and is not a trade signal. Forward-test it before trusting it.' : 'No proven early warning. Honest result: with these free features the warning is not strong enough to rely on.');
  P('Lift = hit rate after a flag divided by the normal hit rate. 1.0 means no skill. Up% near 50 means no direction skill.');
  fs.writeFileSync('attn.md', lines.join('\n') + '\n'); fs.writeFileSync('attn.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, pass, model: { mu: Array.from(mu), sd: Array.from(sd), w: Array.from(M.w), b: M.b, thr, fn: FN, mult: MULT, trainBase: tr.base, laterBase: lf.base, laterPrec: lf.prec, lift: lf.lift },  later: { first: la, fresh: lf }, p5: { first: ba, fresh: bf }, weights: Array.from(M.w) }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
