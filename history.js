// Rocket Singh history lab: downloads ~9 years of real BTC and ETH candles (daily + hourly),
// measures the usual "market patterns" with plain statistics, and says honestly which ones are real
// and which ones are just luck. Runs rarely (about once a month). Writes history.json.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com').split(',');
const OUT = process.env.HIST_OUT || 'history.json';
const START = Date.UTC(2017, 8, 1);
const SYMS = (process.env.HIST_SYMS || 'BTCUSDT,ETHUSDT').split(',');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let hostI = 0;
async function api(path) {
  let last;
  for (let k = 0; k < HOSTS.length; k++) {
    const h = HOSTS[(hostI + k) % HOSTS.length];
    try { const r = await fetch(h + path); if (r.status === 418 || r.status === 429) throw new Error('rate limit'); if (!r.ok) throw new Error('HTTP ' + r.status); hostI = (hostI + k) % HOSTS.length; return await r.json(); }
    catch (e) { last = e; if (/rate limit/.test(e.message)) throw e; }
  }
  throw last;
}
async function range(sym, iv, from) {
  const t = [], o = [], h = [], l = [], c = [], v = []; let s = from;
  for (let guard = 0; guard < 120; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&startTime=' + s + '&limit=1000');
    if (!k.length) break;
    for (const x of k) { t.push(x[0]); o.push(+x[1]); h.push(+x[2]); l.push(+x[3]); c.push(+x[4]); v.push(+x[5]); }
    s = k[k.length - 1][0] + 1; if (k.length < 1000) break; await sleep(120);
  }
  t.pop(); o.pop(); h.pop(); l.pop(); c.pop(); v.pop(); // drop the candle still forming
  return { t, o, h, l, c, v, n: t.length };
}
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const std = a => { if (a.length < 2) return 0; const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / (a.length - 1)); };
const median = a => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const r2 = x => (x == null || !isFinite(x)) ? null : +x.toFixed(2);
function grp(rets, keys, nk) { // rets in %, group by key
  const g = Array.from({ length: nk }, () => []);
  rets.forEach((r, i) => { const k = keys[i]; if (k != null && k >= 0 && k < nk) g[k].push(r); });
  return g.map(a => { const n = a.length, m = mean(a), sd = std(a); return { n, mean: r2(m), pos: n ? Math.round(100 * a.filter(x => x > 0).length / n) : null, t: n > 2 && sd > 0 ? r2(m / (sd / Math.sqrt(n))) : 0 }; });
}
function autocorr(a, lag) { const m = mean(a), d = a.map(x => x - m), den = d.reduce((x, y) => x + y * y, 0); let num = 0; for (let i = lag; i < d.length; i++) num += d[i] * d[i - lag]; return den ? num / den : 0; }

function analyse(sym, D, H) {
  const out = { sym, days: D.n, hours: H.n, from: new Date(D.t[0]).toISOString().slice(0, 10) };
  const ret = []; for (let i = 1; i < D.n; i++) ret.push(100 * (D.c[i] / D.c[i - 1] - 1));
  /* weekday (daily candles open 00:00 UTC) */
  const wd = D.t.slice(1).map(t => new Date(t).getUTCDay());
  out.weekday = grp(ret, wd, 7);
  /* hour of day in IST from hourly candles */
  const hr = [], hret = []; for (let i = 1; i < H.n; i++) { hret.push(100 * (H.c[i] / H.o[i] - 1)); hr.push(((Math.floor((H.t[i] + 19800000) / 3600000)) % 24 + 24) % 24); }
  out.hourIST = grp(hret, hr, 24);
  /* month of year (monthly returns from daily closes) */
  const mret = [], mk = []; let lastM = -1, startC = D.c[0];
  for (let i = 1; i < D.n; i++) { const d = new Date(D.t[i]), key = d.getUTCFullYear() * 12 + d.getUTCMonth(); if (lastM !== -1 && key !== lastM) { mret.push(100 * (D.c[i - 1] / startC - 1)); mk.push(lastM % 12); startC = D.c[i - 1]; } lastM = key; }
  out.month = grp(mret, mk, 12);
  /* after big days */
  const sd = std(ret), fwd = (cond, h) => { const x = []; for (let i = 1; i + h < D.n; i++) if (cond(ret[i - 1])) x.push(100 * (D.c[i + h] / D.c[i] - 1)); return { n: x.length, mean: r2(mean(x)), pos: x.length ? Math.round(100 * x.filter(y => y > 0).length / x.length) : null }; };
  out.bigUp = { thr: 8, f1: fwd(r => r >= 8, 1), f3: fwd(r => r >= 8, 3), f7: fwd(r => r >= 8, 7) };
  out.bigDown = { thr: -8, f1: fwd(r => r <= -8, 1), f3: fwd(r => r <= -8, 3), f7: fwd(r => r <= -8, 7) };
  out.allDays = { f1: fwd(() => true, 1), f7: fwd(() => true, 7) };
  /* nature of daily moves */
  const lr = ret.map(x => x / 100); const v1 = std(lr) ** 2; const r5 = []; for (let i = 5; i < D.n; i += 1) r5.push(Math.log(D.c[i] / D.c[i - 5]));
  out.vr5 = r2(std(r5) ** 2 / (5 * v1 || 1)); out.ac1 = r2(autocorr(ret, 1)); out.acAbs = r2(autocorr(ret.map(Math.abs), 1));
  out.dayStd = r2(sd); out.tail3 = r2(100 * ret.filter(x => Math.abs(x - mean(ret)) > 3 * sd).length / ret.length);
  /* drawdowns */
  let peak = D.c[0], pi = 0, tr = D.c[0], ti = 0; const eps = [];
  for (let i = 1; i < D.n; i++) {
    if (D.c[i] >= peak) { const depth = 100 * (tr / peak - 1); if (depth <= -30) eps.push({ depth, down: ti - pi, rec: i - ti }); peak = D.c[i]; pi = i; tr = D.c[i]; ti = i; }
    else if (D.c[i] < tr) { tr = D.c[i]; ti = i; }
  }
  const deep = eps.filter(e => e.depth <= -30);
  out.dd = { n: deep.length, medDepth: r2(median(deep.map(e => e.depth))), medDown: median(deep.map(e => e.down)), medRec: median(deep.map(e => e.rec)), now: r2(100 * (D.c[D.n - 1] / Math.max(...D.c) - 1)) };
  /* halvings (only 2 samples) */
  out.halving = [['2020-05-11', Date.UTC(2020, 4, 11)], ['2024-04-20', Date.UTC(2024, 3, 20)]].map(([name, ts]) => { const i = D.t.findIndex(t => t >= ts); if (i < 0) return null; const g = d => (i + d < D.n ? r2(100 * (D.c[i + d] / D.c[i] - 1)) : null); return { name, d30: g(30), d90: g(90), d180: g(180), d365: g(365) }; }).filter(Boolean);
  /* volatility by year */
  const by = {}; for (let i = 0; i < D.n; i++) { const y = new Date(D.t[i]).getUTCFullYear(); (by[y] = by[y] || []).push(100 * (D.h[i] - D.l[i]) / D.c[i]); }
  out.rangeByYear = Object.fromEntries(Object.keys(by).map(y => [y, r2(mean(by[y]))]));
  return out;
}
function words(a) {
  const S = [], W = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const best = (arr, names, thr, what) => { const ok = arr.map((x, i) => ({ x, i })).filter(z => z.x.n >= 30); const top = ok.sort((p, q) => Math.abs(q.x.t) - Math.abs(p.x.t))[0]; if (!top) return; S.push(Math.abs(top.x.t) >= thr ? what + ': ' + names(top.i) + ' effect looks real (' + (top.x.mean >= 0 ? '+' : '') + top.x.mean + '%, t=' + top.x.t + '), but it is still small, do not trade on this alone.' : what + ': no solid pattern. The most different one, ' + names(top.i) + ' (t=' + top.x.t + '), can also be pure chance.'); };
  best(a.hourIST, i => String(i).padStart(2, '0') + ':00 IST hour', 3.2, 'Hour of day');
  best(a.weekday, i => W[i], 2.8, 'Day of week');
  const mm = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mo = a.month.map((x, i) => ({ x, i })).filter(z => z.x.n >= 5).sort((p, q) => Math.abs(q.x.t) - Math.abs(p.x.t))[0]; if (mo) S.push('Month pattern: only ' + (a.days / 365).toFixed(0) + ' years of data (' + mo.x.n + ' samples per month), ' + mm[mo.i] + ' stands out (' + (mo.x.mean >= 0 ? '+' : '') + mo.x.mean + '%), but with so few samples it is not conclusive.');
  const bu = a.bigUp, bd = a.bigDown; if (bu.f7.n >= 5) S.push('When ' + a.sym.replace('USDT', '') + ' rose more than +8% in one day (' + bu.f7.n + ' times), the next 7 days averaged ' + (bu.f7.mean >= 0 ? '+' : '') + bu.f7.mean + '%, positive ' + bu.f7.pos + '% of the time. A normal 7 days averages ' + (a.allDays.f7.mean >= 0 ? '+' : '') + a.allDays.f7.mean + '%.');
  if (bd.f7.n >= 5) S.push('When it fell more than -8% in one day (' + bd.f7.n + ' times), the next 7 days averaged ' + (bd.f7.mean >= 0 ? '+' : '') + bd.f7.mean + '%, positive ' + bd.f7.pos + '% of the time.' + (bd.f7.n < 30 ? ' Few samples.' : ''));
  S.push('Daily behaviour: variance ratio ' + a.vr5 + ' (' + (a.vr5 > 1.15 ? 'leans trending' : a.vr5 < 0.85 ? 'leans mean-reverting' : 'close to random') + '), correlation with the previous day ' + a.ac1 + ' (near 0 = the previous day says nothing about the next).');
  S.push('Shocks: ' + a.tail3 + '% of days moved more than 3 sigma (0.27% in a normal world).' + (a.tail3 > 0.5 ? ' So big moves come more often than normal, which makes high leverage dangerous.' : ''));
  if (a.dd.n) S.push('Drops of more than 30% happened ' + a.dd.n + ' times, median depth ' + a.dd.medDepth + '%, taking about ' + Math.round(a.dd.medDown) + ' days to fall. Right now ' + a.dd.now + '% from the all-time high.');
  if (a.halving.length) S.push('After halving (only ' + a.halving.length + ' samples, not conclusive): ' + a.halving.map(h => h.name + ' 90 days later ' + (h.d90 == null ? '?' : (h.d90 >= 0 ? '+' : '') + h.d90 + '%')).join(', ') + '.');
  return S;
}
async function main() {
  const res = {};
  for (const sym of SYMS) {
    const D = await range(sym, '1d', START); await sleep(150);
    const H = await range(sym, '1h', START);
    console.log(sym, 'days', D.n, 'hours', H.n);
    if (D.n < 400 || H.n < 5000) { console.log('skip, too little data', sym); continue; }
    const a = analyse(sym, D, H); a.say = words(a); res[sym.replace('USDT', '')] = a;
  }
  if (!Object.keys(res).length) throw new Error('no history');
  fs.writeFileSync(OUT, JSON.stringify({ v: 1, updated: new Date().toISOString(), note: 'This is a count of past data. It does not guarantee the future.', res }));
  console.log('history saved:', Object.keys(res).join(','));
}
main().catch(e => { console.error('FAIL', e.message); process.exit(1); });
