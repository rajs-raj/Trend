// vdir.js: AMONG flagged big-move moments (same warning model as vtest), can DIRECTION be predicted? Free data only. Research job for GitHub Actions (manual button). Writes vtest.md and vtest.json.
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

function sampleRows(d) { const n = d.c.length, rows = [];
  const sd20 = (i) => { let s = 0, q = 0; for (let j = i - 19; j <= i; j++) { s += d.c[j]; q += d.c[j] * d.c[j]; } const m = s / 20; return { m, sd: Math.sqrt(Math.max(0, q / 20 - m * m)) }; };
  const cs = new Float64Array(n + 1); for (let i = 0; i < n; i++) cs[i + 1] = cs[i] + d.c[i];
  for (let i = 800; i < n - 25; i += STEP) { const m720 = d.mean720(i); if (!(m720 > 0)) continue;
    let hh = -Infinity, ll = Infinity; for (let j = i + 1; j <= i + 24; j++) { if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; } const fwd = (hh - ll) / d.c[i], y = fwd >= MULT * m720 ? 1 : 0;
    const bb = (k) => { const s = sd20(k); return s.m > 0 ? 4 * s.sd / s.m : 0; }; const cur = bb(i); let below = 0, tot = 0; for (let k = i - 119; k < i; k += 4) { tot++; if (bb(k) <= cur) below++; }
    let vs = 0, vl = 0; for (let j = i - 5; j <= i; j++) vs += d.v[j]; for (let j = i - 99; j <= i; j++) vl += d.v[j]; const volr = vl > 0 ? (vs / 6) / (vl / 100) : 1;
    let h7 = -Infinity, l7 = Infinity; for (let j = i - 167; j <= i; j++) { if (d.h[j] > h7) h7 = d.h[j]; if (d.l[j] < l7) l7 = d.l[j]; } const near = Math.min(h7 - d.c[i], d.c[i] - l7) / Math.max(1e-12, d.a14[i]);
    const br = BTCR ? (BTCR.get(Math.floor(d.t[i] / HOUR)) || 1) : 1;
    const x = [Math.log(Math.max(1e-6, d.a14[i] / d.a100[i])), below / tot, Math.log(Math.max(1e-3, volr)), Math.log(Math.max(1e-3, d.rr[i] / m720)), Math.min(near, 30), Math.log(Math.max(1e-6, br))];
    // direction features (scaled by the coin normal daily range so coins are comparable)
    const ma200 = (cs[i + 1] - cs[i - 199]) / 200, bt = BTCRET ? (BTCRET.get(Math.floor(d.t[i] / HOUR)) || 0) : 0;
    const dx = [ (d.c[i] / d.c[i - 24] - 1) / m720, (d.c[i] / d.c[i - 168] - 1) / m720, (d.c[i] / ma200 - 1) / m720, (d.c[i] - l7) / Math.max(1e-12, h7 - l7) - 0.5, (d.c[i] / d.c[i - 3] - 1) / m720, bt / m720 ].map(v => Math.max(-6, Math.min(6, v)));
    rows.push({ t: d.t[i], x, dx, y, up: d.c[i + 24] > d.c[i] ? 1 : 0, fret: d.c[i + 24] / d.c[i] - 1 }); }
  return rows; }
const DN = ['last 24h return', 'last 7d return', 'price vs 200h average', 'position in 7d range', 'last 3h return', 'BTC last 24h return'];
let BTCRET = null;
function trainLogit(rows, key, lab, mu, sd) { const k = rows[0][key].length, w = new Float64Array(k), n = rows.length; let b = 0; const lr = 0.3, l2 = 1e-2; const Z = rows.map(r => r[key].map((v, j) => (v - mu[j]) / sd[j]));
  for (let it = 0; it < 250; it++) { const g = new Float64Array(k); let gb = 0; for (let i = 0; i < n; i++) { let z = b; for (let j = 0; j < k; j++) z += w[j] * Z[i][j]; const p = 1 / (1 + Math.exp(-z)), e = p - lab(rows[i]); for (let j = 0; j < k; j++) g[j] += e * Z[i][j]; gb += e; } for (let j = 0; j < k; j++) w[j] -= lr * (g[j] / n + l2 * w[j]); b -= lr * gb / n; }
  return { w, b }; }
const score = (M, mu, sd, x) => { let z = M.b; for (let j = 0; j < x.length; j++) z += M.w[j] * (x[j] - mu[j]) / sd[j]; return z; };
function stats(rows) { let g = 0, l = 0, s = 0, win = 0; for (const r of rows) { s += r; if (r > 0) { g += r; win++; } else l -= r; } return { n: rows.length, win: rows.length ? 100 * win / rows.length : 0, pf: l > 0 ? g / l : (g > 0 ? 9.99 : 0), avg: rows.length ? s / rows.length : 0 }; }
function bootAvg(items, seed) { const days = {}; for (const it of items) { const k = Math.floor(it.t / 86400000); (days[k] = days[k] || []).push(it.r); } const ks = Object.keys(days); if (ks.length < 15) return -1; const rnd = mulberry(seed), A = []; for (let b = 0; b < 400; b++) { let s = 0, c = 0; for (let i = 0; i < ks.length; i++) { const g = days[ks[(rnd() * ks.length) | 0]]; for (const v of g) { s += v; c++; } } A.push(s / c); } A.sort((a, b) => a - b); return A[Math.floor(A.length * 0.05)]; }
const COST = 0.0016;
(async () => {
  const lines = [], P = s => { lines.push(s); console.log(s); };
  const total = Math.round(YEARS * 365 * 24);
  P('# Direction test on flagged big-move moments'); P('');
  P('Generated ' + new Date().toISOString() + (MOCK ? ' (MOCK DATA: ' + MOCK + ')' : '') + '. Step 1: the same big-move warning as vtest picks flagged moments (top 5%). Step 2: a small model on 6 direction features (returns, trend, range position, BTC) is trained ONLY on early flagged moments to call up or down. Trade = enter at the flag, hold 24h, cost 0.16%. PASS needs, on the LATER 40% for BOTH first and FRESH coins: >= 300 trades, PF >= 1.2, avg net > 0, and the day-block bootstrap 5th percentile of avg net > 0. Compared with "always long" and "always short" on the same flags.');
  let btc = null; if (MOCK) btc = mockCoin(999, MOCK, total, Date.UTC(2024, 11, 1)); else { const k = await klines('BTCUSDT', total); btc = { t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]) }; }
  prep(btc); BTCR = new Map(); BTCRET = new Map(); for (let i = 120; i < btc.t.length; i++) { BTCR.set(Math.floor(btc.t[i] / HOUR), btc.a14[i] / btc.a100[i]); if (i >= 24) BTCRET.set(Math.floor(btc.t[i] / HOUR), btc.c[i] / btc.c[i - 24] - 1); }
  let trainSyms = [], freshSyms = []; if (MOCK) { trainSyms = new Array(TRAIN_N).fill(0); freshSyms = new Array(FRESH_N).fill(0); } else { trainSyms = await pickCoins(0, TRAIN_N); freshSyms = await pickCoins(TRAIN_N, FRESH_N); }
  const A = (await loadGroup(trainSyms, 1, total)).map(prep), F = (await loadGroup(freshSyms, 2, total)).map(prep);
  let tmin = Infinity, tmax = -Infinity; for (const d of A) { tmin = Math.min(tmin, d.t[0]); tmax = Math.max(tmax, d.t[d.t.length - 1]); } const cut = tmin + (tmax - tmin) * 0.6;
  const rowsA = [].concat(...A.map(sampleRows)), rowsF = [].concat(...F.map(sampleRows)); const trainAll = rowsA.filter(r => r.t < cut);
  const k = trainAll[0].x.length, mu = new Float64Array(k), sd = new Float64Array(k).fill(1); for (let j = 0; j < k; j++) { let s = 0; for (const r of trainAll) s += r.x[j]; mu[j] = s / trainAll.length; let q = 0; for (const r of trainAll) q += (r.x[j] - mu[j]) ** 2; sd[j] = Math.sqrt(q / trainAll.length) || 1; }
  const MV = trainLogit(trainAll, 'x', r => r.y, mu, sd), sc = trainAll.map(r => score(MV, mu, sd, r.x)).sort((a, b) => a - b), thr = sc[Math.floor(sc.length * (1 - TOPQ))];
  const isFlag = r => score(MV, mu, sd, r.x) >= thr;
  const trF = trainAll.filter(isFlag), laF = rowsA.filter(r => r.t >= cut && isFlag(r)), lfF = rowsF.filter(r => r.t >= cut && isFlag(r));
  P(''); P('Flagged moments: training ' + trF.length + ', LATER first group ' + laF.length + ', LATER fresh ' + lfF.length + '.');
  const dmu = new Float64Array(6), dsd = new Float64Array(6).fill(1); for (let j = 0; j < 6; j++) { let s = 0; for (const r of trF) s += r.dx[j]; dmu[j] = s / trF.length; let q = 0; for (const r of trF) q += (r.dx[j] - dmu[j]) ** 2; dsd[j] = Math.sqrt(q / trF.length) || 1; }
  const MD = trainLogit(trF, 'dx', r => r.up, dmu, dsd);
  const tradeOf = (r, mode) => { const dir = mode === 'long' ? 1 : mode === 'short' ? -1 : (score(MD, dmu, dsd, r.dx) >= 0 ? 1 : -1); return { t: r.t, r: dir * r.fret - COST }; };
  const res = {}; P(''); P('| Set | Rule | trades | win | PF | avg net % | avg 5th pct % |'); P('|---|---|---|---|---|---|---|');
  for (const [nm, set] of [['training (not judged)', trF], ['LATER first 100', laF], ['LATER FRESH', lfF]]) for (const mode of ['model', 'long', 'short']) { const T = set.map(r => tradeOf(r, mode)), st = stats(T.map(x => x.r)), bt = nm.startsWith('LATER') ? bootAvg(T, 77) : NaN; res[nm + '|' + mode] = { st, bt }; P('| ' + nm + ' | ' + mode + ' | ' + st.n + ' | ' + st.win.toFixed(0) + '% | ' + st.pf.toFixed(2) + ' | ' + (100 * st.avg).toFixed(2) + ' | ' + (isNaN(bt) ? '-' : (100 * bt).toFixed(2)) + ' |'); }
  const accA = laF.length ? 100 * laF.filter(r => (score(MD, dmu, dsd, r.dx) >= 0) === (r.up === 1)).length / laF.length : 0, accF = lfF.length ? 100 * lfF.filter(r => (score(MD, dmu, dsd, r.dx) >= 0) === (r.up === 1)).length / lfF.length : 0;
  P(''); P('Direction accuracy of the model on flagged LATER moments: ' + accA.toFixed(1) + '% (first group), ' + accF.toFixed(1) + '% (fresh). 50% = coin flip.');
  P(''); P('Direction model weights (scaled): ' + DN.map((n, j) => n + ' ' + MD.w[j].toFixed(2)).join('; '));
  const a = res['LATER first 100|model'], f = res['LATER FRESH|model'];
  const pass = a.st.n >= MINFLAG && f.st.n >= MINFLAG && a.st.pf >= 1.2 && f.st.pf >= 1.2 && a.st.avg > 0 && f.st.avg > 0 && a.bt > 0 && f.bt > 0;
  P(''); P('## Verdict summary');
  P('- Direction after a big-move warning: **' + (pass ? 'PASS' : 'NOT PROVEN') + '** (model rule LATER: first PF ' + a.st.pf.toFixed(2) + ' n=' + a.st.n + ', fresh PF ' + f.st.pf.toFixed(2) + ' n=' + f.st.n + '; accuracy ' + accA.toFixed(0) + '% / ' + accF.toFixed(0) + '%).');
  P(pass ? 'Direction held on later time and fresh coins. Forward-test in the Paper Lab before trusting it.' : 'Honest result: direction could not be predicted well enough to trade after costs, even among flagged moments.');
  fs.writeFileSync('vdir.md', lines.join('\n') + '\n'); fs.writeFileSync('vdir.json', JSON.stringify({ generated: new Date().toISOString(), mock: MOCK, pass, res }, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
