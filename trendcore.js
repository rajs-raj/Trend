// Trend Core (rules "TC2"): a slow daily trend follower that runs as a PAPER test in Cloud Lab.
// NOT PROVEN. Paper only. Rules are frozen: if you change a rule, the trade count starts again.
// Runs once a day on GitHub Actions just after the daily candle closes (00:00 UTC = 05:30 IST).
// Reads/writes trendcore.json (state) and trendcore.md (report) in the current folder (or TC_DIR).
'use strict';
const fs = require('fs');
const path = require('path');

const RULES = 'TC2';
const DIR = process.env.TC_DIR || '.';
const STATE_F = path.join(DIR, 'trendcore.json');
const MD_F = path.join(DIR, 'trendcore.md');
const TOPIC = process.env.NTFY_TOPIC || '';
const NTFY = process.env.NTFY_URL || 'https://ntfy.sh';
const APP_URL = process.env.APP_URL || '';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const DAY = 86400000;
const nowMs = () => (process.env.TC_NOW ? +process.env.TC_NOW : Date.now());

// ---- the frozen rules (values come from the written strategy, nothing here was tuned on data) ----
const P = {
  equity0: +(process.env.TC_EQUITY || 10000),   // paper account, USDT
  top: 100,                                     // up to the top 100 coins by 30-day volume (v1.1; v1 used 15)
  minAgeBars: 180,                              // coin must be at least 180 days old
  minVol: +(process.env.TC_MINVOL || 30e6),     // every coin needs this 30-day average daily volume (USDT) to be in the list. PLACEHOLDER (v1.1), to be reviewed after the first runs
  btcMA: 100,                                   // BTC daily close above its 100-day average: BUY allowed
  models: [20, 55, 100],                        // 3 models vote: close above the highest high of the last 20 / 55 / 100 days
  atrN: 20,                                     // ATR (Wilder) over 20 days
  stopATR: 3,                                   // first stop and trailing stop: 3 ATR
  lowExit: 20,                                  // also exit when the close breaks the 20-day low
  riskBy: { 3: 0.005, 2: 0.0033, 1: 0.0017 },  // risk per trade by number of models that agree
  ddR: 5, ddMult: 0.5,                          // 5R below the peak: halve the risk
  maxPos: 4, maxRisk: 0.02, maxLev: 3,          // at most 4 positions, 2% open risk, 3x leverage
  fee: 0.001,                                   // 0.1% fee each side (Binance spot taker rate, on purpose a bit high)
  slip: 0.0015,                                 // TC2: 0.15% slippage each side, on top of the fee. Buys fill higher, sells fill lower.
  fundDay: +(process.env.TC_FUND || 0.0003),    // assumed funding cost per day held (0.01% every 8h). An assumption, not real data
  costMaxR: 0.10,                               // skip a trade if costs are more than 10% of 1R
  holdGuess: 10,                                // days used to guess funding when judging the cost rule
  killR: 15, killPF: 1.1, killN: 100,           // kill switch
  catchup: 10,                                  // process at most this many missed days
};
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,USDT:1 };

// ---------- small helpers ----------
const day = t => new Date(t).toISOString().slice(0, 10);
const r2 = x => Math.round(x * 100) / 100;
const fmt = p => (p >= 100 ? p.toFixed(2) : p >= 1 ? p.toFixed(3) : p.toFixed(6));

async function api(p) {
  let err;
  for (const h of HOSTS) {
    try {
      const r = await fetch(h + p, { signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h);
      return await r.json();
    } catch (e) { err = e; }
  }
  throw err;
}
async function pool(items, n, fn) {
  const out = new Array(items.length); let k = 0;
  async function w() { while (k < items.length) { const i = k++; out[i] = await fn(items[i], i); } }
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, w));
  return out;
}

// ---------- indicators ----------
function trueRange(b, pc) { return Math.max(b.h - b.l, Math.abs(b.h - pc), Math.abs(b.l - pc)); }
function atrSeries(bars, n) {   // Wilder smoothing (the Turtle "N")
  const out = new Array(bars.length).fill(NaN);
  if (bars.length <= n) return out;
  let s = 0;
  for (let i = 1; i <= n; i++) s += trueRange(bars[i], bars[i - 1].c);
  let a = s / n; out[n] = a;
  for (let i = n + 1; i < bars.length; i++) { a = (a * (n - 1) + trueRange(bars[i], bars[i - 1].c)) / n; out[i] = a; }
  return out;
}
function highestHigh(bars, i, n) { if (i < n) return NaN; let m = -Infinity; for (let q = i - n; q < i; q++) if (bars[q].h > m) m = bars[q].h; return m; }
function lowestLow(bars, i, n) { if (i < n) return NaN; let m = Infinity; for (let q = i - n; q < i; q++) if (bars[q].l < m) m = bars[q].l; return m; }
function votesAt(bars, i) { let v = 0; for (const N of P.models) { if (i >= N && bars[i].c > highestHigh(bars, i, N)) v++; } return v; }
function smaClose(bars, i, n) { if (i < n - 1) return NaN; let s = 0; for (let q = i - n + 1; q <= i; q++) s += bars[q].c; return s / n; }
function mkCoin(bars) {
  const idx = new Map(); bars.forEach((b, i) => idx.set(b.t, i));
  return { bars, atr: atrSeries(bars, P.atrN), idx };
}

// ---------- data ----------
async function fetchDaily(sym, now) {
  const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=500');
  const bars = [];
  for (const x of k) {
    if (+x[6] >= now) continue;   // still forming: never use it
    bars.push({ t: +x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], qv: +x[7] });
  }
  return bars;
}
function vol30(bars) { const a = bars.slice(-30); return a.length ? a.reduce((s, b) => s + b.qv, 0) / a.length : 0; }

async function buildUniverse(now, extraSyms) {
  const tk = await api('/api/v3/ticker/24hr');
  const bases = new Set(); tk.forEach(x => { if (x.symbol.endsWith('USDT')) bases.add(x.symbol.slice(0, -4)); });
  let c = tk.filter(x => x.symbol.endsWith('USDT')).map(x => ({ sym: x.symbol, base: x.symbol.slice(0, -4), qv: +x.quoteVolume }))
    .filter(x => !STABLE[x.base] && !(x.base.endsWith('UP') && bases.has(x.base.slice(0, -2))) && !(x.base.endsWith('DOWN') && bases.has(x.base.slice(0, -4))) && x.qv > 0);
  c.sort((a, b) => b.qv - a.qv);
  c = c.slice(0, 140);   // candidates by 24h volume; the final list is cut by 30-day volume below
  if (!c.find(x => x.sym === 'BTCUSDT')) c.push({ sym: 'BTCUSDT', base: 'BTC', qv: 0 });
  if (!c.find(x => x.sym === 'ETHUSDT')) c.push({ sym: 'ETHUSDT', base: 'ETH', qv: 0 });
  const D = {}, meta = [];
  await pool(c, 5, async x => {
    try {
      const bars = await fetchDaily(x.sym, now);
      D[x.sym] = mkCoin(bars);
      meta.push({ sym: x.sym, base: x.base, v30: vol30(bars), n: bars.length });
    } catch (e) { console.log('skip coin', x.sym, String(e.message).slice(0, 80)); }
  });
  const elig = meta.filter(m => m.n > P.minAgeBars).sort((a, b) => b.v30 - a.v30);
  let uni = [];
  for (const m of elig) {
    if (uni.length >= P.top) break;
    if (m.v30 < P.minVol) continue;
    uni.push(m);
  }
  for (const must of ['BTCUSDT', 'ETHUSDT']) {   // BTC and ETH are always in
    if (!uni.find(u => u.sym === must)) { const m = meta.find(z => z.sym === must); if (m && m.n > P.minAgeBars) { if (uni.length >= P.top) uni.pop(); uni.push(m); } }
  }
  for (const s of extraSyms || []) {   // coins we hold must still be tracked
    if (!D[s]) { try { D[s] = mkCoin(await fetchDaily(s, now)); } catch (e) { console.log('held coin data fail', s, String(e.message).slice(0, 80)); } }
  }
  uni.forEach((u, i) => { u.rank = i + 1; });
  return { D, uni };
}

// ---------- state ----------
function emptyState() {
  return { rules: RULES, created: nowMs(), lastDay: 0, realized: 0, cumR: 0, peakR: 0, pos: [], tr: [], lastSummary: 0, kill: null, log: [] };
}
function loadState() {
  try { const s = JSON.parse(fs.readFileSync(STATE_F, 'utf8')); if (s && Array.isArray(s.pos) && Array.isArray(s.tr)) { if (s.rules !== RULES) { console.log('rules changed', s.rules, '->', RULES, ': counter starts again (old closed trades:', s.tr.length, ')'); return emptyState(); } return s; } } catch (e) {}
  return emptyState();
}
const equityOf = S => P.equity0 + S.realized;
function openRisk(S) { const eq = equityOf(S); let r = 0; for (const p of S.pos) r += Math.max(0, p.entry - p.stop) * p.qty; return r / eq; }
function openNotional(S) { let n = 0; for (const p of S.pos) n += p.qty * (p.last || p.entry); return n; }
const halved = S => (S.peakR - S.cumR) >= P.ddR;

// ---------- one closed day ----------
function closePos(S, p, T, px, reason, evs) {
  const gross = p.qty * (px - p.entry);
  const fees = P.fee * p.qty * (p.entry + px);
  const fund = P.fundDay * p.days * p.qty * p.entry;
  const pnl = gross - fees - fund;
  const r = +(pnl / p.riskAmt).toFixed(4);   // the same rounded R is used everywhere
  S.realized += pnl; S.cumR += r; if (S.cumR > S.peakR) S.peakR = S.cumR;
  S.pos = S.pos.filter(z => z !== p);
  const t = { sym: p.sym, base: p.base, entryT: p.entryT, exitT: T, entry: p.entry, exit: px, votes: p.votes, days: p.days, r, pnl: +pnl.toFixed(2), reason, stop0: p.stop0 };
  S.tr.push(t); if (S.tr.length > 1000) S.tr = S.tr.slice(-1000);
  evs.push({ type: 'EXIT', t, T });
  return t;
}

function stepDay(S, T, D, uniSyms, evs) {
  const closedToday = new Set();
  // 1) manage open positions with the data of this closed day
  for (const p of S.pos.slice()) {
    const d = D[p.sym], i = d ? d.idx.get(T) : undefined;
    if (i === undefined) { p.miss = (p.miss || 0) + 1; continue; }
    const b = d.bars[i];
    p.days++; p.last = b.c;
    let reason = null, xpx = 0;
    if (b.l <= p.stop) {   // TC2: the stop is a real stop order. It fires during the day; on a gap down it fills at the open (worse than the stop).
      reason = p.stop > p.stop0 + 1e-12 ? 'TRAIL' : 'STOP';
      xpx = Math.min(p.stop, b.o) * (1 - P.slip);
    } else if (i >= P.lowExit && b.c < lowestLow(d.bars, i, P.lowExit)) { reason = 'LOW20'; xpx = b.c * (1 - P.slip); }
    if (reason) { closePos(S, p, T, xpx, reason, evs); closedToday.add(p.sym); continue; }
    if (b.c > p.hc) p.hc = b.c;
    const ns = p.hc - P.stopATR * d.atr[i];
    if (ns > p.stop) { p.stop = ns; }
  }
  // 2) BTC filter
  const bd = D['BTCUSDT'], bi = bd ? bd.idx.get(T) : undefined;
  let btc = { ok: false, close: NaN, ma: NaN };
  if (bi !== undefined && bi >= P.btcMA - 1) { const ma = smaClose(bd.bars, bi, P.btcMA); btc = { ok: bd.bars[bi].c > ma, close: bd.bars[bi].c, ma }; }
  else if (bi !== undefined) btc = { ok: false, close: bd.bars[bi].c, ma: NaN };
  S.btc = { day: T, ok: btc.ok, close: btc.close, ma: btc.ma };
  // 3) new entries (BUY only)
  const skipped = [];
  if (btc.ok) {
    const held = new Set(S.pos.map(p => p.sym));
    const cands = [];
    uniSyms.forEach((sym, rank) => {
      const d = D[sym]; if (!d || held.has(sym) || closedToday.has(sym)) return;
      const i = d.idx.get(T); if (i === undefined || i < Math.max(...P.models)) return;
      const v = votesAt(d.bars, i); if (v < 1) return;
      const a = d.atr[i]; if (!(a > 0)) return;
      cands.push({ sym, d, i, v, rank, a });
    });
    cands.sort((x, y) => y.v - x.v || x.rank - y.rank);
    for (const c of cands) {
      const eq = equityOf(S), b = c.d.bars[c.i], entry = b.c * (1 + P.slip), stop0 = b.c - P.stopATR * c.a;
      const base = c.sym.slice(0, -4);
      if (S.pos.length >= P.maxPos) { skipped.push(base + ': max 4 positions'); continue; }
      if (!(stop0 > 0)) { skipped.push(base + ': stop below zero'); continue; }
      const dist = entry - stop0;
      const costR = (2 * (P.fee + P.slip) + P.fundDay * P.holdGuess) * entry / dist;
      if (costR > P.costMaxR) { skipped.push(base + ': costs ' + r2(costR * 100) + '% of 1R'); continue; }
      const rp = P.riskBy[c.v] * (halved(S) ? P.ddMult : 1);
      if (openRisk(S) + rp > P.maxRisk + 1e-12) { skipped.push(base + ': total open risk would pass 2%'); continue; }
      let qty = rp * eq / dist, capped = false;
      const room = P.maxLev * eq - openNotional(S);
      if (qty * entry > room) { qty = room / entry; capped = true; }
      if (!(qty * entry >= 10)) { skipped.push(base + ': leverage room 3x used up'); continue; }
      const riskAmt = qty * dist;
      const pos = { sym: c.sym, base, entryT: T, entry, qty, stop0, stop: stop0, hc: b.c, votes: c.v, riskPct: +(riskAmt / eq * 100).toFixed(3), riskAmt, notional: qty * entry, days: 0, last: entry, capped };
      S.pos.push(pos);
      evs.push({ type: 'ENTRY', p: pos, T, halved: halved(S) });
    }
  }
  S.lastDay = T;
  return { btc, skipped };
}

// ---------- stats ----------
function stats(S) {
  const t = S.tr, n = t.length;
  let w = 0, gw = 0, gl = 0, sum = 0, cum = 0, pk = 0, dd = 0;
  for (const x of t) { sum += x.r; if (x.r > 0) { w++; gw += x.r; } else gl -= x.r; cum += x.r; if (cum > pk) pk = cum; if (pk - cum > dd) dd = pk - cum; }
  return { n, wins: w, winPct: n ? w / n * 100 : 0, avgR: n ? sum / n : 0, totR: sum, pf: gl > 0 ? gw / gl : (gw > 0 ? 99 : 0), maxDD: dd };
}
function checkKill(S, evs, T) {
  if (S.kill) return;
  const st = stats(S);
  if (S.peakR - S.cumR >= P.killR) S.kill = { day: T, why: 'Down ' + r2(S.peakR - S.cumR) + 'R from the peak (limit ' + P.killR + 'R)' };
  else if (st.n >= P.killN && st.pf < P.killPF) S.kill = { day: T, why: 'After ' + st.n + ' trades the profit factor is ' + r2(st.pf) + ' (limit ' + P.killPF + ')' };
  if (S.kill) evs.push({ type: 'KILL', why: S.kill.why, T });
}

// ---------- messages ----------
const NOTE = 'Paper test. NOT PROVEN. Leverage 3x at most.';
function msgEntry(e) {
  const p = e.p;
  return { title: '🟢 Trend Core BUY ' + p.base + ' · ' + p.votes + '/3 models',
    message: 'Daily close about ' + fmt(p.entry) + '\nFirst stop ' + fmt(p.stop0) + ' (' + r2((p.entry - p.stop0) / p.entry * 100) + '% away)\nRisk ' + p.riskPct + '% of the account' + (e.halved ? ' (halved: account is 5R below its peak)' : '') + (p.capped ? ' (size cut by the 3x limit)' : '') +
      '\nNo profit target. Exit when the trailing stop or the 20-day low breaks.\n' + NOTE, tags: ['green_circle'] };
}
function msgExit(e) {
  const t = e.t, lab = { STOP: '❌ first stop hit', TRAIL: t.r > 0 ? '✅ trailing stop hit' : '🛡️ trailing stop hit', LOW20: t.r > 0 ? '✅ 20-day low broken' : '❌ 20-day low broken' }[t.reason] || t.reason;
  return { title: 'Trend Core ' + t.base + ' closed: ' + lab + ' ' + (t.r >= 0 ? '+' : '') + t.r.toFixed(2) + 'R',
    message: 'Entry ' + fmt(t.entry) + ' → exit ' + fmt(t.exit) + ' after ' + t.days + ' days (after 0.1% fee and 0.15% slippage each side, and assumed funding).\nIf you are in this trade, close it. The plan is over.\n' + NOTE, tags: [t.r > 0 ? 'white_check_mark' : 'x'] };
}
function msgSummary(S, T, info) {
  const lines = S.pos.map(p => p.base + ': close ' + fmt(p.last) + ' · stop ' + fmt(p.stop) + ' · ' + r2((p.last - p.entry) / (p.entry - p.stop0)) + 'R');
  const b = S.btc || {};
  return { title: 'Trend Core daily · ' + day(T) + ' · BTC ' + (b.ok ? 'OK to buy' : 'CASH (no new trades)'),
    message: 'BTC ' + (isFinite(b.close) ? fmt(b.close) : '?') + ' vs 100-day average ' + (isFinite(b.ma) ? fmt(b.ma) : '?') + '\n' + (lines.length ? 'Open (raise your stop to the number shown):\n' + lines.join('\n') : 'No open positions.') +
      (info && info.skipped && info.skipped.length ? '\nSkipped: ' + info.skipped.join('; ') : '') + (S.kill ? '\n⛔ KILL SWITCH: ' + S.kill.why : '') + '\n' + NOTE, tags: ['chart_with_upwards_trend'] };
}
async function ntfy(m, prio) {
  if (!TOPIC) { console.log('[no NTFY_TOPIC] ' + m.title); return; }
  const body = { topic: TOPIC, title: m.title, message: m.message, priority: prio || 3, tags: m.tags || ['bell'] };
  if (APP_URL) body.click = APP_URL;
  try {
    const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
    if (!r.ok) console.log('ntfy HTTP ' + r.status);
  } catch (e) { console.log('ntfy fail', String(e.message).slice(0, 80)); }
}

// ---------- report ----------
function mdReport(S, uni, info, T) {
  const st = stats(S), eq = equityOf(S), b = S.btc || {};
  const L = [];
  L.push('# Trend Core (paper test, rules ' + RULES + ')');
  L.push('');
  L.push('**NOT PROVEN. Paper only.** Real money only after 100+ closed paper trades (better 200-300) that stay positive after costs, with the rules unchanged. Leverage 3x at most.');
  L.push('');
  L.push('Last daily candle processed: **' + (S.lastDay ? day(S.lastDay) : 'none yet') + '**');
  L.push('');
  L.push('## Market filter');
  L.push('BTC close ' + (isFinite(b.close) ? fmt(b.close) : '?') + ' vs 100-day average ' + (isFinite(b.ma) ? fmt(b.ma) : '?') + ' → **' + (b.ok ? 'BUY allowed' : 'CASH: no new trades') + '**');
  L.push('');
  L.push('## Progress');
  L.push('| Closed trades | Win rate | Avg R | Total R | Profit factor | Max drawdown (R) | Cum R | Peak R |');
  L.push('|---|---|---|---|---|---|---|---|');
  L.push('| ' + st.n + ' / 100 | ' + r2(st.winPct) + '% | ' + r2(st.avgR) + ' | ' + r2(st.totR) + ' | ' + r2(st.pf) + ' | ' + r2(st.maxDD) + ' | ' + r2(S.cumR) + ' | ' + r2(S.peakR) + ' |');
  L.push('');
  L.push('Paper account: ' + r2(eq) + ' USDT (start ' + P.equity0 + '). Risk now: ' + (halved(S) ? '**HALVED** (5R below peak)' : 'normal') + '.');
  if (S.kill) L.push('\n⛔ **KILL SWITCH since ' + day(S.kill.day) + ': ' + S.kill.why + '.** Stop and look before adding any new money.');
  L.push('');
  L.push('## Open positions (' + S.pos.length + ')');
  if (S.pos.length) {
    L.push('| Coin | Since | Models | Entry | Now | Stop | R now | Risk % |');
    L.push('|---|---|---|---|---|---|---|---|');
    for (const p of S.pos) L.push('| ' + p.base + ' | ' + day(p.entryT) + ' | ' + p.votes + '/3 | ' + fmt(p.entry) + ' | ' + fmt(p.last) + ' | ' + fmt(p.stop) + ' | ' + r2((p.last - p.entry) / (p.entry - p.stop0)) + ' | ' + p.riskPct + ' |');
  } else L.push('None.');
  L.push('');
  L.push('## Last 20 closed trades');
  if (S.tr.length) {
    L.push('| Coin | In | Out | Days | Models | Result R | Why |');
    L.push('|---|---|---|---|---|---|---|');
    for (const t of S.tr.slice(-20).reverse()) L.push('| ' + t.base + ' | ' + day(t.entryT) + ' | ' + day(t.exitT) + ' | ' + t.days + ' | ' + t.votes + '/3 | ' + (t.r >= 0 ? '+' : '') + t.r.toFixed(2) + ' | ' + t.reason + ' |');
  } else L.push('None yet.');
  if (info && info.skipped && info.skipped.length) { L.push(''); L.push('Skipped today: ' + info.skipped.join('; ')); }
  L.push('');
  L.push('## Coins watched today' + (uni && uni.length ? ' (' + uni.length + ')' : ''));
  L.push(uni && uni.length ? uni.map(u => '#' + u.rank + ' ' + u.base + ' ($' + Math.round(u.v30 / 1e6) + 'M/day)').join(' · ') : 'none');
  L.push('');
  L.push('## What this test assumes (read this)');
  L.push('- Prices are Binance spot daily candles (00:00 UTC close) as a stand-in for the perpetual futures. Futures prices and real funding are not used.');
  L.push('- Entry is filled at the daily close plus 0.15% slippage. A close-based exit (20-day low) is filled at the close minus 0.15%. Crypto trades 24/7, so the next open is almost the same price as the close.');
  L.push('- Costs: 0.1% fee plus 0.15% slippage each side (0.5% round trip). Funding is a fixed guess (0.03% per day held), not real data.');
  L.push('- Risk per trade: 0.5% when all 3 models agree, 0.33% for 2, 0.17% for 1. Max 4 positions, 2% open risk, 3x leverage. Risk halves when 5R below the peak.');
  L.push('- Up to the top ' + P.top + ' coins by 30-day volume are used, but only if their 30-day average daily volume is at least $' + Math.round(P.minVol / 1e6) + 'M. This number is a placeholder. (Version 1 used the top 15.)');
  L.push('- When BTC falls below its 100-day average: no new trades. Open trades follow their own exits (trailing stop or 20-day low).');
  L.push('- The stop is treated as a real stop order: if the day low touches it, the trade exits at the stop (or at the open if the price gapped below it), minus 0.15% slippage. The trailing stop is raised once a day after the close.');
  L.push('- Expect long losing streaks. Even a good trend system has 9 losses in a row about half of the time and 15 in a row in bad runs. Never risk more than 1% of your account per trade.');
  L.push('- TC2 replaced TC1 on 2026-12-31 (more realistic costs and stops). The trade counter started again at 0.');
  L.push('- Missed days are replayed in order when the scan runs again (up to ' + P.catchup + ' days).');
  return L.join('\n') + '\n';
}

// ---------- main ----------
async function main() {
  const now = nowMs();
  const S = loadState();
  const held = S.pos.map(p => p.sym);
  const { D, uni } = await buildUniverse(now, held.concat(['BTCUSDT']));
  const bd = D['BTCUSDT'];
  if (!bd || !bd.bars.length) throw new Error('no BTC data');
  const latest = bd.bars[bd.bars.length - 1].t;
  if (!S.lastDay) S.lastDay = latest - DAY;   // first run: start from the latest closed day only (paper from now, no history replay)
  let days = bd.bars.filter(b => b.t > S.lastDay).map(b => b.t);
  if (days.length > P.catchup) { console.log('many days missed, replaying only the last', P.catchup); days = days.slice(-P.catchup); }
  const uniSyms = uni.map(u => u.sym);
  let info = { skipped: [] };
  const evs = [];
  for (const T of days) {
    const e1 = [];
    info = stepDay(S, T, D, uniSyms, e1);
    checkKill(S, e1, T);
    for (const e of e1) { e.late = T !== latest; evs.push(e); }
    for (const p of S.pos) if (p.miss > 3) { console.log('no data for held coin', p.sym, 'for', p.miss, 'days'); }
  }
  S.uni = uni.map(u => ({ sym: u.sym, rank: u.rank, v30: Math.round(u.v30) }));
  fs.writeFileSync(STATE_F, JSON.stringify(S));
  fs.writeFileSync(MD_F, mdReport(S, uni, info, latest));
  try { require('child_process').execSync('git add trendcore.json trendcore.md', { stdio: 'ignore', cwd: DIR }); } catch (e) {}
  // alerts: only for events on the latest day (older replayed days are in the report only)
  for (const e of evs) {
    if (e.late) continue;
    if (e.type === 'ENTRY') await ntfy(msgEntry(e), 4);
    else if (e.type === 'EXIT') await ntfy(msgExit(e), 4);
    else if (e.type === 'KILL') await ntfy({ title: '⛔ Trend Core KILL SWITCH', message: e.why + '\nStop and look. Do not add new money. ' + NOTE, tags: ['rotating_light'] }, 5);
  }
  if (days.length && S.lastSummary !== latest) { await ntfy(msgSummary(S, latest, info), 3); S.lastSummary = latest; fs.writeFileSync(STATE_F, JSON.stringify(S)); try { require('child_process').execSync('git add trendcore.json', { stdio: 'ignore', cwd: DIR }); } catch (e) {} }
  console.log('Trend Core done. days processed:', days.length, 'open:', S.pos.length, 'closed:', S.tr.length, 'BTC filter:', S.btc && S.btc.ok);
}

if (require.main === module) main().catch(e => { console.error('Trend Core failed:', e.message); process.exit(1); });
module.exports = { P, atrSeries, highestHigh, lowestLow, votesAt, smaClose, mkCoin, stepDay, emptyState, stats, closePos, equityOf, openRisk, halved, checkKill, mdReport };
