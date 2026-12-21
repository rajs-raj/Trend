'use strict';
// Level Watch: finds key price levels (swing clusters, previous day/week high-low, high-volume prices) on 15m/1h/4h/1d,
// alerts when price rejects or breaks a level, and records every event as a paper trade so we can measure if levels have any edge.
// Rules below are fixed in advance and are not tuned. Paper only. Crypto spot data (works from GitHub servers).
const fs = require('fs');
const TOPIC = process.env.NTFY_TOPIC || '', NTFY = process.env.NTFY_URL || 'https://ntfy.sh', APP_URL = process.env.APP_URL || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const TFS = (process.env.LTFS || '15m,1h,4h,1d').split(','), PUSH = (process.env.PUSH_TFS || '4h,1d').split(',');
const TOP = +(process.env.TOP || 30), PUSHCAP = +(process.env.PUSHCAP || 4), PUSHDAY = +(process.env.PUSHDAY || 8);
const FILE = process.env.LV_FILE || 'levels.json', SENT = process.env.LV_SENT || 'levelsent.json', MD = process.env.LV_MD || 'levels.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,U:1 };
const EXPH = { '15m': 24, '1h': 72, '4h': 168, '1d': 336 };   // a paper trade is closed at market after this many hours
const FEE = 0.003, MINRISK = 0.004, SLATR = 0.5, RR = 1.5, PIV = 4, BARS = 500;

async function api(path) {
  let err;
  for (const h of HOSTS) {
    try {
      const r = await fetch(h + path, { signal: AbortSignal.timeout(20000) });
      const txt = await r.text();
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h);
      return JSON.parse(txt);
    } catch (e) { err = e; }
  }
  throw err;
}
async function closedBars(sym, iv, n) {
  const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=' + n), now = Date.now();
  if (!Array.isArray(k)) throw new Error('bad klines');
  return k.filter(x => x[6] < now).map(x => ({ t: +x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] })).filter(b => b.h >= b.l && b.c > 0);
}
function atrOf(B, len) {
  len = len || 14; if (B.length < len + 2) return 0;
  let a = 0;
  for (let i = 1; i <= len; i++) a += Math.max(B[i].h - B[i].l, Math.abs(B[i].h - B[i - 1].c), Math.abs(B[i].l - B[i - 1].c));
  a /= len;
  for (let i = len + 1; i < B.length; i++) a = (a * (len - 1) + Math.max(B[i].h - B[i].l, Math.abs(B[i].h - B[i - 1].c), Math.abs(B[i].l - B[i - 1].c))) / len;
  return a;
}
// ---- key levels ----
function pivots(B) {
  const out = [];
  for (let i = PIV; i < B.length - PIV; i++) {
    let hi = true, lo = true;
    for (let j = 1; j <= PIV; j++) {
      if (!(B[i].h > B[i - j].h && B[i].h >= B[i + j].h)) hi = false;
      if (!(B[i].l < B[i - j].l && B[i].l <= B[i + j].l)) lo = false;
    }
    if (hi) out.push({ p: B[i].h, i }); if (lo) out.push({ p: B[i].l, i });
  }
  return out;
}
function cluster(pv, tol) {
  const s = pv.slice().sort((a, b) => a.p - b.p), out = [];
  let g = null;
  for (const x of s) {
    if (g && x.p - g.sum / g.n <= tol) { g.sum += x.p; g.n++; g.last = Math.max(g.last, x.i); }
    else { if (g) out.push(g); g = { sum: x.p, n: 1, last: x.i }; }
  }
  if (g) out.push(g);
  return out.map(g => ({ p: g.sum / g.n, touches: g.n, last: g.last, kind: 'SWING' }));
}
function hvn(B) {   // prices where a lot of volume traded (last 300 bars)
  const W = B.slice(-300); if (W.length < 60) return [];
  let lo = Infinity, hi = -Infinity; W.forEach(b => { lo = Math.min(lo, b.l); hi = Math.max(hi, b.h); });
  if (!(hi > lo)) return [];
  const N = 50, bin = new Array(N).fill(0), w = (hi - lo) / N;
  W.forEach(b => { const tp = (b.h + b.l + b.c) / 3, k = Math.min(N - 1, Math.max(0, Math.floor((tp - lo) / w))); bin[k] += b.v; });
  const mean = bin.reduce((a, b) => a + b, 0) / N, out = [];
  for (let k = 1; k < N - 1; k++) if (bin[k] > 1.6 * mean && bin[k] >= bin[k - 1] && bin[k] > bin[k + 1]) out.push({ p: lo + (k + 0.5) * w, touches: 3, last: W.length, kind: 'HVN' });
  return out;
}
function findLevels(B, D, minT) {   // B: bars of this timeframe, D: daily bars (closed)
  const atr = atrOf(B), px = B[B.length - 1].c;
  if (!(atr > 0)) return [];
  const tol = Math.max(0.5 * atr, px * 0.0015);
  let L = cluster(pivots(B), tol).filter(l => l.touches >= minT);
  L = L.concat(hvn(B));
  if (D && D.length >= 9) {
    const pd = D[D.length - 1], w = D.slice(-7);
    L.push({ p: pd.h, touches: 3, last: B.length, kind: 'PDH' }, { p: pd.l, touches: 3, last: B.length, kind: 'PDL' },
      { p: Math.max.apply(null, w.map(b => b.h)), touches: 3, last: B.length, kind: 'PWH' }, { p: Math.min.apply(null, w.map(b => b.l)), touches: 3, last: B.length, kind: 'PWL' });
  }
  L.sort((a, b) => a.p - b.p);
  const out = [];   // merge levels that sit within tol, keep the stronger one
  for (const l of L) {
    const q = out[out.length - 1];
    if (q && l.p - q.p <= tol) { if (l.touches > q.touches || (l.touches === q.touches && l.kind !== 'SWING')) out[out.length - 1] = l; } else out.push(l);
  }
  return out;
}
// ---- events on the last two closed bars ----
function events(B, levels) {
  const n = B.length, atr = atrOf(B), out = [];
  if (n < 60 || !(atr > 0)) return out;
  for (let age = 0; age <= 1; age++) {
    const j = n - 1 - age, b = B[j], pv = B[j - 1], rng = b.h - b.l;
    let av = 0; for (let q = Math.max(0, j - 20); q < j; q++) av += B[q].v; av = j > 0 ? av / Math.min(20, j) : 0;
    const vr = av > 0 ? b.v / av : 0;
    let best = {};
    for (const L of levels) {
      let ev = null, dir = 0;
      if (pv.c <= L.p && b.c > L.p + 0.25 * atr) { ev = 'BRK'; dir = 1; }
      else if (pv.c >= L.p && b.c < L.p - 0.25 * atr) { ev = 'BRK'; dir = -1; }
      else if (rng > 0 && pv.c > L.p && b.l <= L.p + 0.3 * atr && b.l >= L.p - 1.0 * atr && b.c > L.p + 0.3 * atr && (b.c - b.l) >= 0.6 * rng) { ev = 'REJ'; dir = 1; }
      else if (rng > 0 && pv.c < L.p && b.h >= L.p - 0.3 * atr && b.h <= L.p + 1.0 * atr && b.c < L.p - 0.3 * atr && (b.h - b.c) >= 0.6 * rng) { ev = 'REJ'; dir = -1; }
      if (!ev) continue;
      const k = ev + dir, d = Math.abs(b.c - L.p);
      if (!best[k] || d < best[k].d) best[k] = { d, ev, dir, L };
    }
    Object.keys(best).forEach(k => { const x = best[k]; out.push({ ev: x.ev, dir: x.dir, lvl: x.L.p, kind: x.L.kind, touches: x.L.touches, bt: b.t, close: b.c, atr, age, vr }); });
  }
  return out;
}
// ---- forward paper test ----
let LAB = { tr: [], status: {} };
function ok(t) {
  return t && typeof t === 'object' && (t.dir === 1 || t.dir === -1) && t.e > 0 && t.sl > 0 && t.tp > 0 && isFinite(t.e + t.sl + t.tp + t.t0 + t.ex) && typeof t.sym === 'string' && TFMS_OK(t.tf) && (t.ev === 'REJ' || t.ev === 'BRK') &&
    (t.st !== 'closed' || (typeof t.R === 'number' && isFinite(t.R) && isFinite(t.t1)));
}
function TFMS_OK(tf) { return !!EXPH[tf]; }
const VER = 2;   // rules version: an older file (other rules) is not mixed into this test
function load() { try { const z = JSON.parse(fs.readFileSync(FILE, 'utf8')); if (z && z.v === VER && Array.isArray(z.tr)) LAB = { tr: z.tr.filter(ok), status: z.status || {} }; } catch (e) {} }
function labAdd(e, sym, tf, px, have) {
  const key = [sym, tf, e.ev, e.dir, e.lvl.toPrecision(6), e.bt].join('|'), bar = 'B|' + [sym, tf, e.dir, e.bt].join('|');
  if (have[key] || have[bar]) return 0;   // one paper trade per coin, timeframe, direction and candle (two levels on one candle are the same bet)
  if (Math.abs(px - e.close) > e.atr) return -1;   // price already ran away from the event
  const sl = e.dir > 0 ? e.lvl - SLATR * e.atr : e.lvl + SLATR * e.atr, risk = Math.abs(px - sl);
  if (!(px > 0) || !(sl > 0) || (e.dir > 0 ? px <= sl : px >= sl)) return -1;
  if (risk / px < MINRISK) return -2;   // stop too tight: the 0.3% fee would eat the trade, so it is not tracked
  const tp = px + e.dir * RR * risk;
  LAB.tr.push({ key, sym, tf, ev: e.ev, dir: e.dir, lvl: e.lvl, kind: e.kind, touches: e.touches, e: px, sl, tp, t0: Date.now(), ex: Date.now() + EXPH[tf] * 3600000, st: 'open', last: px });
  have[key] = 1; have[bar] = 1; return 1;
}
function labClose(t, why, xp) {
  const g = (xp - t.e) * t.dir, risk = Math.abs(t.e - t.sl);
  t.st = 'closed'; t.why = why; t.x = xp; t.R = +(g / risk - FEE * t.e / risk).toFixed(3); t.t1 = Date.now();
}
async function labCheck() {
  const open = LAB.tr.filter(t => t.st === 'open'), by = {}; let closed = 0;
  open.forEach(t => (by[t.sym] = by[t.sym] || []).push(t));
  for (const sym of Object.keys(by)) {
    const ts = by[sym]; let t0 = Math.min.apply(null, ts.map(t => t.t0)), k = [], fine = true;
    try {
      for (let pg = 0; pg < 3; pg++) {
        const r = await api('/api/v3/klines?symbol=' + sym + '&interval=15m&startTime=' + t0 + '&limit=1000');
        if (!Array.isArray(r) || !r.length) break;
        k = k.concat(r); if (r.length < 1000) break; t0 = +r[r.length - 1][0] + 1;
      }
    } catch (e) { fine = false; }
    if (!fine || !k.length) { for (const t of ts) if (Date.now() > t.ex + 2 * 86400000) { labClose(t, 'TIME', t.last); closed++; } continue; }
    for (const t of ts) {
      let done = false;
      for (const c of k) {
        if (+c[0] < t.t0) continue;
        const op = +c[1], hi = +c[2], lo = +c[3];   // a gap through the stop fills at the open (worse), never at the stop price
        if (t.dir > 0) { if (lo <= t.sl) { labClose(t, 'SL', op > 0 && op < t.sl ? op : t.sl); done = true; break; } if (hi >= t.tp) { labClose(t, 'TP', t.tp); done = true; break; } }
        else { if (hi >= t.sl) { labClose(t, 'SL', op > t.sl ? op : t.sl); done = true; break; } if (lo <= t.tp) { labClose(t, 'TP', t.tp); done = true; break; } }
      }
      if (done) { closed++; continue; }
      const lc = +k[k.length - 1][4]; if (isFinite(lc) && lc > 0) t.last = lc;
      if (Date.now() > t.ex) { labClose(t, 'TIME', t.last); closed++; }
    }
  }
  return closed;
}
function stat(a) {
  const n = a.length; let w = 0, s = 0, gp = 0, gl = 0;
  a.forEach(t => { s += t.R; if (t.R > 0) { w++; gp += t.R; } else gl -= t.R; });
  const avg = n ? s / n : 0;
  // trades opened on the same day move together (one market move), so the safe lower bound is computed on DAY averages, not on trades
  const day = {}; a.forEach(t => { if (isFinite(t.t0)) { const k = Math.floor(t.t0 / 86400000); (day[k] = day[k] || []).push(t.R); } });
  const dm = Object.keys(day).map(k => day[k].reduce((x, y) => x + y, 0) / day[k].length), nd = dm.length, mu = nd ? dm.reduce((x, y) => x + y, 0) / nd : 0;
  let sd = 0; dm.forEach(x => sd += (x - mu) * (x - mu)); sd = nd > 1 ? Math.sqrt(sd / (nd - 1)) : 0;
  return { n, nd, win: n ? Math.round(100 * w / n) : 0, avg, sum: s, pf: gl > 0 ? gp / gl : (gp > 0 ? 99 : 0), lb: nd > 1 ? mu - 1.96 * sd / Math.sqrt(nd) : -9 };
}
function verdict(o) {   // strict: 100+ trades and a safe lower bound above zero (events on different coins move together)
  if (o.n < 100 || o.nd < 15) return 'Only ' + o.n + ' closed trades on ' + (o.nd || 0) + ' different days. Too few to conclude anything. Need 100+ trades and 15+ different days.';
  if (o.pf >= 1.15 && o.lb > 0) return 'Positive after fees (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R, safe lower bound ' + o.lb.toFixed(2) + 'R). Still paper only.';
  return 'NOT proven (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R, safe lower bound ' + o.lb.toFixed(2) + 'R).';
}
function mdOut(info) {
  const f = v => (v >= 0 ? '+' : '') + v.toFixed(2), cl = LAB.tr.filter(t => t.st === 'closed'), op = LAB.tr.filter(t => t.st === 'open');
  let m = '# Level Watch (paper test, no real money)\n\n';
  const S = LAB.status || {};
  m += S.ok ? 'Last run OK: ' + S.coins + ' coins, ' + S.events + ' level events, ' + S.added + ' new paper trades.\n\n' : 'Last run FAILED: ' + (S.err || 'unknown') + '\n\n';
  m += 'Rules (fixed before testing, never tuned): levels = swing clusters, previous day/week high-low, high-volume prices. REJ = price touches a level and closes back away from it. BRK = a close beyond a level. Paper trade enters at the current price, stop 0.5 ATR beyond the level, target 1.5R, fee and slippage 0.3% included, closed at market after a time limit per timeframe. Trades with a stop tighter than 0.4% are not tracked (the fee would eat them).\n\n';
  m += '## Verdict (all closed trades)\n\n' + verdict(stat(cl)) + '\n\n| Group | Closed | Days | Win | Avg R | PF |\n|---|---|---|---|---|---|\n';
  const row = (l, a) => { const q = stat(a); return '| ' + l + ' | ' + q.n + ' | ' + q.nd + ' | ' + (q.n ? q.win + '%' : '-') + ' | ' + (q.n ? f(q.avg) + 'R' : '-') + ' | ' + (q.n ? (q.pf >= 99 ? 'inf' : q.pf.toFixed(2)) : '-') + ' |\n'; };
  m += row('**All**', cl);
  TFS.forEach(tf => ['REJ', 'BRK'].forEach(ev => { const a = cl.filter(t => t.tf === tf && t.ev === ev); if (a.length) m += row(tf + ' ' + ev, a); }));
  m += '\n## Open (' + op.length + ')\n\n';
  if (!op.length) m += 'None.\n'; else { m += '| Coin | TF | Event | Side | Now |\n|---|---|---|---|---|\n'; op.slice().reverse().slice(0, 30).forEach(t => { const r = (t.last - t.e) * t.dir / Math.abs(t.e - t.sl); m += '| ' + t.sym.replace('USDT', '') + ' | ' + t.tf + ' | ' + t.ev + ' | ' + (t.dir > 0 ? 'BUY' : 'SELL') + ' | ' + f(r) + 'R |\n'; }); }
  m += '\n## Closed (latest 30)\n\n';
  if (!cl.length) m += 'None yet.\n'; else { m += '| Coin | TF | Event | Side | Result |\n|---|---|---|---|---|\n'; cl.slice().reverse().slice(0, 30).forEach(t => { m += '| ' + t.sym.replace('USDT', '') + ' | ' + t.tf + ' | ' + t.ev + ' | ' + (t.dir > 0 ? 'BUY' : 'SELL') + ' | ' + f(t.R) + 'R ' + t.why + ' |\n'; }); }
  return m + '\nLevels are NOT proven to work. No real money until 100+ closed trades are profitable after fees.\n';
}
async function ntfy(title, message) {
  if (!TOPIC) return;
  const body = { topic: TOPIC, title, message, priority: 3, tags: ['mag'] }; if (APP_URL) body.click = APP_URL;
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}
const TFN = { '15m': '15 min', '1h': '1 hour', '4h': '4 hour', '1d': 'daily' };
// only strong events are pushed to the phone: a level touched 4+ times (or previous day/week high-low) AND a volume surge. Everything is still recorded in the paper test.
function pushable(e) { return ((e.kind === 'SWING' && e.touches >= 4) || /^P[DW][HL]$/.test(e.kind)) && e.vr >= 1.3; }
function fmt(p) { return p >= 100 ? p.toFixed(2) : p >= 1 ? p.toFixed(3) : p.toFixed(6); }
function msgOf(sym, tf, e, px) {
  const what = e.ev === 'REJ' ? (e.dir > 0 ? 'held support' : 'was rejected at resistance') : (e.dir > 0 ? 'broke above' : 'broke below');
  return sym.replace('USDT', '') + ' ' + TFN[tf] + ': price ' + what + ' ' + fmt(e.lvl) + ' (' + e.kind + (e.kind === 'SWING' ? ', ' + e.touches + ' touches' : '') + '). Now ' + fmt(px) + '. Possible move ' + (e.dir > 0 ? 'UP' : 'DOWN') + '. Not proven, paper-tracked. No real money.';
}
async function runOnce() {
  load();
  const now = Date.now(); let sent = {}; try { sent = JSON.parse(fs.readFileSync(SENT, 'utf8')); } catch (e) {}
  for (const k in sent) if (k[0] !== '_' && now - sent[k] > 3 * 86400000) delete sent[k];
  for (const k in sent) if (k[0] === '_' && k < '_d' + new Date(now + 19800000 - 3 * 86400000).toISOString().slice(0, 10)) delete sent[k];
  let coins = 0, nEv = 0, added = 0, skipped = 0, pushed = 0, fails = 0;
  try {
    const tick = await api('/api/v3/ticker/24hr');
    const L = tick.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0 && +r.lastPrice > 0)
      .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, TOP);
    coins = L.length; if (!coins) throw new Error('no coins');
    const have = {}; LAB.tr.forEach(t => { have[t.key] = 1; const q = t.key.split('|'); have['B|' + [q[0], q[1], q[3], q[5]].join('|')] = 1; });
    const found = [];
    let ix = 0;
    async function worker() {
      while (ix < L.length) {
        const c = L[ix++];
        try {
          const D = await closedBars(c.symbol, '1d', 60);
          for (const tf of TFS) {
            const B = tf === '1d' ? D.slice() : await closedBars(c.symbol, tf, BARS);
            if (B.length < 120) continue;
            const lv = findLevels(B, D, (tf === '4h' || tf === '1d') ? 2 : 3);
            events(B, lv).forEach(e => found.push({ sym: c.symbol, tf, px: +c.lastPrice, e }));
          }
        } catch (err) { fails++; }
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()]);
    nEv = found.length;
    found.sort((a, b) => (b.e.touches - a.e.touches));
    for (const f of found) {
      const key = [f.sym, f.tf, f.e.ev, f.e.dir, f.e.lvl.toPrecision(6), f.e.bt].join('|');
      const isNew = !sent[key] && !have[key];
      const r = labAdd(f.e, f.sym, f.tf, f.px, have);
      if (r === 1) added++; else if (r === -2) skipped++;
      const day = '_d' + new Date(now + 19800000).toISOString().slice(0, 10);
      if (isNew && PUSH.includes(f.tf) && r !== -1 && pushable(f.e) && pushed < PUSHCAP && (sent[day] || 0) < PUSHDAY) {
        try { await ntfy('Level Watch', msgOf(f.sym, f.tf, f.e, f.px)); pushed++; sent[day] = (sent[day] || 0) + 1; } catch (err) { console.log('ntfy fail', err.message); }
      }
      if (isNew) sent[key] = now;
    }
    LAB.status = { ok: fails <= L.length / 2, t: now, coins, events: nEv, added, err: fails > L.length / 2 ? 'too many failed requests ' + fails : '' };
  } catch (e) { LAB.status = { ok: false, t: now, coins, events: 0, added: 0, err: String(e && e.message || e).slice(0, 200) }; console.log('scan failed:', LAB.status.err); }
  const closed = await labCheck();
  fs.writeFileSync(FILE, JSON.stringify({ v: VER, status: LAB.status, tr: LAB.tr.slice(-1500) }));
  fs.writeFileSync(SENT, JSON.stringify(sent));
  fs.writeFileSync(MD, mdOut());
  console.log('level watch: coins', coins, 'events', nEv, 'new paper trades', added, 'skipped(tight stop)', skipped, 'pushed', pushed, 'closed', closed, 'open', LAB.tr.filter(t => t.st === 'open').length, 'fails', fails, LAB.status.ok ? 'OK' : 'FAILED');
}
module.exports = { pushable, findLevels, events, pivots, cluster, hvn, atrOf, labAdd, labCheck, labClose, stat, verdict, runOnce, ok, mdOut, get LAB() { return LAB; }, set LAB(v) { LAB = v; } };
if (require.main === module) runOnce().then(() => process.exit(0), e => { console.error(e.message); process.exit(0); });
