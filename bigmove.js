// bigmove.js: can anything seen BEFORE a big move warn us about it, on coins we did not tune on?
// Research job for GitHub Actions (manual button). Writes bigmove.md and bigmove.json.
// Event: within the next 24 hourly candles price moves 8% or more away from the close (up or down).
// Rule fixed before looking at any result (see the Verdict section).
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const YEARS = +(process.env.YEARS || 2);
const TRAIN_N = +(process.env.TRAIN_N || 100), FRESH_N = +(process.env.FRESH_N || 100);
const H = 24, BIG = 0.08, STRIDE = 6;
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };

async function api(path) {
  let err;
  for (let round = 0; round < 2; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); }
    catch (e) { err = e; await new Promise(r => setTimeout(r, 300)); }
  }
  throw err;
}
async function klines(sym, iv, total) {
  let acc = [], end = 0, left = total;
  while (left > 0) {
    const lim = Math.min(1000, left);
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=' + lim + (end ? '&endTime=' + end : ''));
    acc = k.concat(acc); left -= k.length;
    if (k.length < lim) break;
    end = k[0][0] - 1;
  }
  return acc;
}
async function pickCoins(from, count) {
  const rows = await api('/api/v3/ticker/24hr');
  return rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(from, from + count).map(r => r.symbol);
}
async function loadData(syms) {
  const total = Math.round(YEARS * 365 * 24), out = [];
  let ix = 0;
  async function worker() {
    while (ix < syms.length) {
      const s = syms[ix++];
      try {
        const k = await klines(s, '1h', total);
        if (k.length > 2000) out.push({ sym: s, t: k.map(x => x[0]), o: k.map(x => +x[1]), h: k.map(x => +x[2]), l: k.map(x => +x[3]), c: k.map(x => +x[4]), v: k.map(x => +x[5]), tb: k.map(x => +x[9]) });
      } catch (e) { console.log('skip ' + s + ' ' + e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  return out;
}

/* ---------- features: each uses only candles up to and including bar i ---------- */
const FEATS = ['bbw_pct', 'atr_ratio', 'vol_dry', 'vol_surge', 'range_pos', 'taker_bias', 'absorb12', 'move24', 'tight12', 'weekend'];
function prep(d) {
  const n = d.c.length, sma = new Float64Array(n), sd = new Float64Array(n), atr = new Float64Array(n), atr100 = new Float64Array(n), bbw = new Float64Array(n);
  let a14 = 0, a100 = 0;
  for (let i = 0; i < n; i++) {
    const tr = i ? Math.max(d.h[i] - d.l[i], Math.abs(d.h[i] - d.c[i - 1]), Math.abs(d.l[i] - d.c[i - 1])) : d.h[i] - d.l[i];
    a14 = i < 14 ? (a14 * i + tr) / (i + 1) : (a14 * 13 + tr) / 14;
    a100 = i < 100 ? (a100 * i + tr) / (i + 1) : (a100 * 99 + tr) / 100;
    atr[i] = a14; atr100[i] = a100;
    if (i >= 19) {
      let s = 0, q = 0;
      for (let j = i - 19; j <= i; j++) s += d.c[j];
      const m = s / 20;
      for (let j = i - 19; j <= i; j++) q += (d.c[j] - m) * (d.c[j] - m);
      sma[i] = m; sd[i] = Math.sqrt(q / 20); bbw[i] = 4 * sd[i] / m;
    }
  }
  d.atr = atr; d.atr100 = atr100; d.bbw = bbw;
}
function mean(a, i0, i1) { let s = 0; for (let j = i0; j <= i1; j++) s += a[j]; return s / (i1 - i0 + 1); }
function feat(d, i) {
  const c = d.c[i], f = new Float64Array(FEATS.length);
  // bbw percentile over the last 240 bars
  let lower = 0, cnt = 0;
  for (let j = i - 239; j <= i; j++) { cnt++; if (d.bbw[j] <= d.bbw[i]) lower++; }
  f[0] = lower / cnt;
  f[1] = d.atr[i] / d.atr100[i];
  f[2] = mean(d.v, i - 5, i) / mean(d.v, i - 100, i);
  f[3] = d.v[i] / mean(d.v, i - 20, i - 1);
  let hi = -Infinity, lo = Infinity;
  for (let j = i - 47; j <= i; j++) { if (d.h[j] > hi) hi = d.h[j]; if (d.l[j] < lo) lo = d.l[j]; }
  f[4] = hi > lo ? (c - lo) / (hi - lo) : 0.5;
  let sv = 0, st = 0;
  for (let j = i - 5; j <= i; j++) { sv += d.v[j]; st += d.tb[j]; }
  f[5] = sv > 0 ? st / sv - 0.5 : 0;
  let ab = 0;
  for (let j = i - 11; j <= i; j++) {
    const rg = d.h[j] - d.l[j], av = mean(d.v, j - 20, j - 1);
    if (rg > 0 && d.v[j] >= 1.5 * av) {
      const lw = (Math.min(d.o[j], d.c[j]) - d.l[j]) / rg, uw = (d.h[j] - Math.max(d.o[j], d.c[j])) / rg;
      if (lw >= 0.4 || uw >= 0.4) ab++;
    }
  }
  f[6] = ab;
  f[7] = Math.abs(c / d.c[i - 24] - 1);
  let h12 = -Infinity, l12 = Infinity, h96 = -Infinity, l96 = Infinity;
  for (let j = i - 95; j <= i; j++) { if (d.h[j] > h96) h96 = d.h[j]; if (d.l[j] < l96) l96 = d.l[j]; if (j > i - 12) { if (d.h[j] > h12) h12 = d.h[j]; if (d.l[j] < l12) l12 = d.l[j]; } }
  f[8] = h96 > l96 ? (h12 - l12) / (h96 - l96) : 1;
  const dow = new Date(d.t[i]).getUTCDay();
  f[9] = dow === 0 || dow === 6 ? 1 : 0;
  return f;
}
function sample(data) {
  const S = [];
  for (const d of data) {
    prep(d);
    const n = d.c.length;
    for (let i = 250; i < n - H; i += STRIDE) {
      let mx = 0;
      const c = d.c[i];
      for (let j = i + 1; j <= i + H; j++) { const up = d.h[j] / c - 1, dn = 1 - d.l[j] / c; if (up > mx) mx = up; if (dn > mx) mx = dn; }
      S.push({ t: d.t[i], coin: d.sym, f: feat(d, i), y: mx >= BIG ? 1 : 0 });
    }
  }
  return S;
}
function quantile(a, q) { const s = Float64Array.from(a).sort(); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; }
/* a rule is a list of conditions {k: feature index, op: 'le'|'ge'|'eq', th} */
function buildRules(thr) {
  const conds = [];
  for (let k = 0; k < FEATS.length; k++) {
    if (FEATS[k] === 'weekend') { conds.push({ k, op: 'eq', th: 1, name: 'weekend' }); continue; }
    conds.push({ k, op: 'le', th: thr[k][0], name: FEATS[k] + ' <= ' + thr[k][0].toPrecision(3) + ' (bottom quarter)' });
    conds.push({ k, op: 'ge', th: thr[k][1], name: FEATS[k] + ' >= ' + thr[k][1].toPrecision(3) + ' (top quarter)' });
  }
  const rules = conds.map(c => [c]);
  for (let a = 0; a < conds.length; a++) for (let b = a + 1; b < conds.length; b++) if (conds[a].k !== conds[b].k) rules.push([conds[a], conds[b]]);
  return rules;
}
function test(c, f) { return c.op === 'le' ? f[c.k] <= c.th : c.op === 'ge' ? f[c.k] >= c.th : f[c.k] === c.th; }
function ruleName(r) { return r.map(c => c.name).join('  AND  '); }
function stat(S, rule) {
  let n = 0, hit = 0, all = 0, hall = 0;
  for (const s of S) { all++; hall += s.y; if (rule.every(c => test(c, s.f))) { n++; hit += s.y; } }
  const base = hall / all, prec = n ? hit / n : 0;
  return { n, hit, prec, base, lift: base > 0 ? prec / base : 0, all };
}
function shuffle(a, rnd) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

(async () => {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  P('# Big-move warning research: does anything visible BEFORE a big move warn us, on coins we did not tune on?');
  P('Generated ' + new Date().toISOString() + '. Data: ' + YEARS + ' years of 1-hour candles. Event = within the next ' + H + ' hours price goes ' + (BIG * 100) + '% or more away from the close (up or down). Coins ranked by today\'s volume (survivorship caveat: coins that died are missing).');
  P('Rule fixed before looking: a warning rule PASSES only if (1) on the LATER 40% of time its hit rate is at least 1.5 times the normal rate, with at least 300 cases, (2) the same on FRESH coins (ranks ' + (TRAIN_N + 1) + '-' + (TRAIN_N + FRESH_N) + ', never used to pick the rule), (3) the chance test gives p < 0.10. Thresholds and rule choice use only the EARLIER 60% of time on the first ' + TRAIN_N + ' coins.');
  let dTrain, dFresh;
  if (process.env.MOCK) { const M = require('./bigmove_mock.js'); dTrain = M(1, process.env.MOCK); dFresh = M(2, process.env.MOCK); }
  else { dTrain = await loadData(await pickCoins(0, TRAIN_N)); dFresh = await loadData(await pickCoins(TRAIN_N, FRESH_N)); }
  P('Coins loaded: ' + dTrain.length + ' train, ' + dFresh.length + ' fresh.');
  const A0 = sample(dTrain), F0 = sample(dFresh);
  A0.sort((x, y) => x.t - y.t);
  const cut = A0[Math.floor(A0.length * 0.6)].t;
  const results = {};
  function run(label, filt, explain) {
    P('');
    P('# PART: ' + label);
    P(explain);
    const A = A0.filter(filt), F = F0.filter(filt);
    const early = A.filter(s => s.t < cut), later = A.filter(s => s.t >= cut), fresh = F.filter(s => s.t >= cut);
    const rate = a => (100 * a.reduce((s, x) => s + x.y, 0) / Math.max(1, a.length)).toFixed(1) + '%';
    P('Cases: early ' + early.length + ', later ' + later.length + ', fresh coins (later period) ' + fresh.length + '. Normal rate of a big move in 24h: early ' + rate(early) + ', later ' + rate(later) + ', fresh ' + rate(fresh) + '.');
    if (early.length < 2000 || later.length < 1000 || fresh.length < 1000) { P('Too few cases. Verdict: NOT PROVEN.'); results[label] = { verdict: 'NOT PROVEN', top: [] }; return; }
    const thr = FEATS.map((_, k) => { const v = early.map(s => s.f[k]); return [quantile(v, 0.25), quantile(v, 0.75)]; });
    const rules = buildRules(thr);
    P('Rules tested: ' + rules.length + ' (single and pairs of quarter-cut conditions).');
    const res = rules.map(r => ({ r, tr: stat(early, r), lt: stat(later, r), fr: stat(fresh, r) })).filter(x => x.tr.n >= 300);
    res.sort((a, b) => b.tr.lift - a.tr.lift);
    const idx = res.map(x => { const L = []; for (let i = 0; i < early.length; i++) if (x.r.every(c => test(c, early[i].f))) L.push(i); return L; });
    const y0 = early.map(s => s.y), base = y0.reduce((a, b) => a + b, 0) / y0.length, rnd = mulberry(12345), NS = 150, bests = [];
    for (let s = 0; s < NS; s++) {
      const y = y0.slice(); shuffle(y, rnd);
      let best = 0;
      for (const L of idx) { let h = 0; for (const i of L) h += y[i]; const lf = L.length ? (h / L.length) / base : 0; if (lf > best) best = lf; }
      bests.push(best);
    }
    P('');
    P('Top 15 rules by lift on the EARLIER period (what the data suggested):');
    P('| Rule | early n | early lift | LATER n | LATER hit rate | LATER lift | FRESH n | FRESH hit rate | FRESH lift | chance p | PASS |');
    P('|---|---|---|---|---|---|---|---|---|---|---|');
    const out = [];
    res.slice(0, 15).forEach(x => {
      const p = bests.filter(b => b >= x.tr.lift).length / NS;
      const pass = x.lt.n >= 300 && x.fr.n >= 300 && x.lt.lift >= 1.5 && x.fr.lift >= 1.5 && p < 0.10;
      out.push({ rule: ruleName(x.r), early: x.tr, later: x.lt, fresh: x.fr, p, pass });
      P('| ' + ruleName(x.r) + ' | ' + x.tr.n + ' | ' + x.tr.lift.toFixed(2) + ' | ' + x.lt.n + ' | ' + (100 * x.lt.prec).toFixed(1) + '% | ' + x.lt.lift.toFixed(2) + ' | ' + x.fr.n + ' | ' + (100 * x.fr.prec).toFixed(1) + '% | ' + x.fr.lift.toFixed(2) + ' | ' + p.toFixed(2) + ' | ' + (pass ? 'YES' : 'no') + ' |');
    });
    const passed = out.filter(o => o.pass);
    P('');
    P('Chance test: the best lift among all rules on shuffled labels averages ' + (bests.reduce((a, b) => a + b, 0) / NS).toFixed(2) + ' (a lift near that is what luck alone gives).');
    if (passed.length) {
      const q = passed[0], days = (later.length / (new Set(later.map(s => s.coin)).size)) * STRIDE / 24;
      const perCoinDay = q.later.n / (new Set(later.map(s => s.coin)).size) / days;
      P('**' + label + ' verdict: ' + passed.length + ' rule(s) PASSED.** Best: ' + q.rule + '. Later hit rate ' + (100 * q.later.prec).toFixed(1) + '% vs normal ' + (100 * q.later.base).toFixed(1) + '%; fresh coins ' + (100 * q.fresh.prec).toFixed(1) + '% vs ' + (100 * q.fresh.base).toFixed(1) + '%. About ' + (perCoinDay * 100).toFixed(1) + ' alerts per day across 100 coins.');
    } else P('**' + label + ' verdict: NOT PROVEN.** No rule reached 1.5x the normal rate on both later time and fresh coins with the chance test passed.');
    results[label] = { verdict: passed.length ? 'PASS' : 'NOT PROVEN', top: out, chanceAvgBest: bests.reduce((a, b) => a + b, 0) / NS };
  }
  run('WARNING BEFORE (calm market)', s => s.f[7] < 0.03,
    'Only cases where the last 24 hours were calm (price moved less than 3%). This is the real "warn me before it starts" question.');
  run('CATCH EARLY (move already started)', s => s.f[7] >= 0.03,
    'Only cases where the last 24 hours already moved 3% or more. This asks: once a move has started, can we tell it will become BIG (8%+ from here)? It is later than a true warning but can still be useful.');
  P('');
  P('## Verdict summary');
  Object.keys(results).forEach(k => P('- ' + k + ': **' + results[k].verdict + '**'));
  P('A PASS is only a statistical warning that a big move (direction unknown) is more likely in the next 24 hours. It is NOT a buy or sell signal, it is still only history, and it needs a forward test before any trust.');
  const passed = Object.keys(results).filter(k => results[k].verdict === 'PASS');
  fs.writeFileSync('bigmove.json', JSON.stringify({ generated: new Date().toISOString(), results }, null, 1));
  fs.writeFileSync('bigmove.md', lines.join('\n') + '\n');
})().catch(e => { console.error(e); process.exit(1); });
