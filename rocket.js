// Rocket Singh: the all-in-one background worker (runs on GitHub Actions every 30 minutes, free).
//  - news:    reads crypto news feeds + Fear&Greed, scores headlines, pings your phone for big news   -> news.json
//  - diary:   watches 9 timeframes on the top coins, records Expert calls, checks how they ended, learns -> expert.json
//  - history: about once a month, measures ~9 years of BTC/ETH patterns honestly                          -> history.json
// No keys, no orders. Public data only.
const fs = require('fs');
const _fetch = globalThis.fetch;
globalThis.fetch = (u, o) => _fetch(u, Object.assign({ signal: AbortSignal.timeout(30000) }, o || {}));
const readJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };

const news = (function () {
// Rocket Singh news desk: reads public crypto news feeds (RSS), scores each headline with plain word lists,
// tags coins, keeps the last 3 days, adds the Fear & Greed index, and (optionally) pings your phone for big news.
// No keys needed. Writes news.json.
const fs = require('fs');
const OUT = process.env.NEWS_OUT || 'news.json';
const TOPIC = process.env.NTFY_TOPIC || '';
const NTFY = process.env.NTFY_URL || 'https://ntfy.sh';
const FEEDS = process.env.NEWS_FEEDS ? process.env.NEWS_FEEDS.split(',').map(x => x.split('|')) : [
  ['CoinDesk', 'https://www.coindesk.com/arc/outboundfeeds/rss/'],
  ['Cointelegraph', 'https://cointelegraph.com/rss'],
  ['Decrypt', 'https://decrypt.co/feed'],
  ['The Block', 'https://www.theblock.co/rss.xml'],
  ['Bitcoin Magazine', 'https://bitcoinmagazine.com/.rss/full/'],
  ['CryptoSlate', 'https://cryptoslate.com/feed/'],
  ['Bitcoinist', 'https://bitcoinist.com/feed/']
];
const MAXAGE = 3 * 86400000;
const BULL = ['surge', 'surges', 'surged', 'soar', 'soars', 'soared', 'rally', 'rallies', 'rallied', 'record high', 'all-time high', 'ath', 'breakout', 'breaks out', 'approved', 'approval', 'approves', 'adopt', 'adopts', 'adoption', 'inflow', 'inflows', 'bullish', 'gains', 'jumps', 'jumped', 'climbs', 'rebound', 'rebounds', 'accumulat', 'upgrade', 'partnership', 'launches', 'institutional', 'optimism', 'recovery', 'recovers', 'buys', 'buying', 'reserve'];
const BEAR = ['crash', 'crashes', 'crashed', 'plunge', 'plunges', 'plunged', 'plummet', 'slump', 'dump', 'dumps', 'hack', 'hacked', 'hacker', 'exploit', 'exploited', 'drained', 'stolen', 'theft', 'ban', 'bans', 'banned', 'lawsuit', 'sues', 'sued', 'charges', 'investigation', 'fraud', 'scam', 'bankrupt', 'bankruptcy', 'insolvency', 'outflow', 'outflows', 'bearish', 'falls', 'fell', 'drops', 'dropped', 'tumble', 'tumbles', 'liquidations', 'liquidated', 'delist', 'delists', 'crackdown', 'fined', 'warning', 'collapse', 'selloff', 'sell-off', 'fear', 'rug pull', 'depeg', 'depegs'];
const SEVERE = /\b(hack(ed|s)?|exploit(ed)?|drained|stolen|bankrupt(cy)?|insolven|delist|depeg|ban(s|ned)?|crash(es|ed)?|plunge[sd]?|collapse|sec (charges|sues)|rug pull)\b/i;
const HIGH = /\b(etf|sec|fed|fomc|interest rates?|rate cuts?|rate hikes?|cpi|inflation|hack(ed|s)?|exploit|drained|stolen|ban(s|ned)?|bankrupt(cy)?|halving|liquidations?|delist|lawsuit|sues|stablecoin|depeg|tether|regulat\w*|tariffs?|treasury|binance|coinbase|blackrock|rug pull|crash(es|ed)?|plunge[sd]?)\b/i;
const COINS = { BTC: /\b(bitcoin|btc)\b/i, ETH: /\b(ethereum|ether|eth)\b/i, SOL: /\b(solana|sol)\b/i, XRP: /\b(ripple|xrp)\b/i, BNB: /\b(bnb|binance coin|bnb chain)\b/i, DOGE: /\b(dogecoin|doge)\b/i, ADA: /\b(cardano|ada)\b/i, AVAX: /\b(avalanche|avax)\b/i, LINK: /\b(chainlink|link)\b/i, TON: /\b(toncoin|ton)\b/i, TRX: /\b(tron|trx)\b/i, DOT: /\b(polkadot|dot)\b/i, ENA: /\b(ethena|ena)\b/i, HYPE: /\b(hyperliquid|hype)\b/i, SUI: /\b(sui)\b/i, SHIB: /\b(shiba inu|shib)\b/i, LTC: /\b(litecoin|ltc)\b/i, PEPE: /\b(pepe)\b/i, NEAR: /\b(near protocol|near)\b/i, ARB: /\b(arbitrum|arb)\b/i, OP: /\b(optimism)\b/i, APT: /\b(aptos|apt)\b/i, UNI: /\b(uniswap|uni)\b/i, AAVE: /\b(aave)\b/i, BCH: /\b(bitcoin cash|bch)\b/i, XLM: /\b(stellar|xlm)\b/i, FIL: /\b(filecoin)\b/i, INJ: /\b(injective)\b/i, TIA: /\b(celestia)\b/i, WLD: /\b(worldcoin|wld)\b/i };

const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ');
const clean = s => decode(String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
function tag(x, names) {
  for (const n of names) { const m = x.match(new RegExp('<' + n + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + n + '>', 'i')); if (m) return m[1]; }
  return '';
}
function parse(xml) {
  const out = [], blocks = xml.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks) {
    const title = clean(tag(b, ['title'])); if (!title) continue;
    let link = clean(tag(b, ['link'])); if (!link) { const m = b.match(/<link[^>]*href=["']([^"']+)["']/i); link = m ? m[1] : ''; }
    const t = Date.parse(clean(tag(b, ['pubDate', 'published', 'updated', 'dc:date'])));
    const desc = clean(tag(b, ['description', 'summary', 'content:encoded', 'content'])).slice(0, 260);
    if (!t) continue;
    out.push({ title, link, t, desc });
  }
  return out;
}
const rxCache = {};
function count(text, words) {
  let n = 0;
  for (const w of words) { const rx = rxCache[w] || (rxCache[w] = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')); if (rx.test(text)) n++; }
  return n;
}
function score(title, desc) {
  const a = count(title, BULL) * 2 - count(title, BEAR) * 2 + count(desc, BULL) - count(desc, BEAR);
  return Math.max(-3, Math.min(3, Math.round(a / 2)));
}
function tagCoins(text) { const o = []; for (const k of Object.keys(COINS)) if (COINS[k].test(text)) o.push(k); return o.slice(0, 4); }
function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
async function get(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; RocketSingh/1.0)', accept: 'application/rss+xml, application/xml, text/xml, */*' }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}
const sameSite = (link, feedUrl) => { try { const a = new URL(link), b = new URL(feedUrl); const root = h => h.split('.').slice(-2).join('.'); return a.protocol === 'https:' && root(a.hostname) === root(b.hostname); } catch (e) { return false; } };

async function main() {
  let prev = null; try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch (e) {}
  const now = Date.now(), seen = new Map((prev && prev.items || []).map(x => [x.id, x])), fresh = [], feeds = {};
  for (const [name, url] of FEEDS) {
    try {
      const items = parse(await get(url)); let n = 0;
      for (const it of items) {
        if (now - it.t > MAXAGE || it.t > now + 3600000) continue;
        const id = hash(it.title); if (seen.has(id)) continue;
        const text = it.title + ' ' + it.desc, s = score(it.title, it.desc);
        const rec = { id, t: it.t, src: name, title: it.title.slice(0, 170), s, hi: HIGH.test(it.title), sev: SEVERE.test(it.title), coins: tagCoins(it.title) };
        if (it.link && sameSite(it.link, url)) rec.u = it.link;
        seen.set(id, rec); fresh.push(rec); n++;
      }
      feeds[name] = { ok: true, n };
    } catch (e) { feeds[name] = { ok: false, err: String(e.message).slice(0, 40) }; console.log('feed fail', name, e.message); }
  }
  const all = [...seen.values()].filter(x => now - x.t <= MAXAGE).sort((a, b) => b.t - a.t).slice(0, 150);
  /* mood: recent headlines count more (half-life 8h) */
  let ws = 0, wt = 0, pos = 0, neg = 0, n24 = 0;
  for (const x of all) { if (now - x.t > 86400000) continue; n24++; const w = Math.pow(0.5, (now - x.t) / 28800000); ws += x.s * w; wt += w; if (x.s > 0) pos++; if (x.s < 0) neg++; }
  const m = wt ? ws / wt : 0;
  const mood = { score: +m.toFixed(2), n24, pos, neg, label: n24 < 5 ? 'few news items' : m > 0.35 ? 'news positive' : m < -0.35 ? 'news negative' : 'news mixed' };
  /* fear & greed */
  let fng = prev && prev.fng || null;
  try { const j = JSON.parse(await get('https://api.alternative.me/fng/?limit=8')); const d = j.data || []; if (d.length) fng = { value: +d[0].value, label: d[0].value_classification, week: d.map(x => +x.value).reverse() }; } catch (e) { console.log('fng fail', e.message); }
  /* phone alerts for big fresh news (never on the very first run, never more than 3) */
  let sent = 0;
  if (prev && TOPIC) {
    for (const x of fresh.filter(y => y.hi && (y.sev || Math.abs(y.s) >= 2) && now - y.t < 4 * 3600000).slice(0, 3)) {
      try {
        const body = { topic: TOPIC, title: (x.s < 0 ? '🔴 ' : x.s > 0 ? '🟢 ' : '📰 ') + 'Crypto khabar' + (x.coins.length ? ' · ' + x.coins.join(',') : ''), message: x.title + ' (' + x.src + ')', tags: ['newspaper'], priority: x.sev ? 4 : 3 };
        const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (r.ok) sent++;
      } catch (e) { console.log('ntfy fail', e.message); }
    }
  }
  const D = { v: 1, updated: new Date(now).toISOString(), mood, fng, feeds, items: all };
  fs.writeFileSync(OUT, JSON.stringify(D));
  console.log('news: new', fresh.length, '| total', all.length, '|', mood.label, '| fng', fng && fng.value, '| alerts', sent);
  if (!Object.values(feeds).some(f => f.ok)) throw new Error('all feeds failed');
}
  return main;
})();

const diary = (function () {
// Expert diary: runs every hour on GitHub Actions.
// 1) looks at the top coins (1h + 4h candles), 2) records every clear Expert call,
// 3) checks how old calls ended (target 1.5R or stop), 4) keeps a track record and
// slowly adjusts how much each reason is trusted (only after enough calls).
// Writes expert.json. No keys, no orders, public data only.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com').split(',');
const OUT = process.env.OUT || 'expert.json';
const NCOINS = +(process.env.NCOINS || 25);
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1 };
// every timeframe the user cares about; htf = the bigger timeframe used for the "big picture" trend of that chart
const TFS = {
  '15m': { ms: 900000, htf: '1h', exp: 96 }, '30m': { ms: 1800000, htf: '2h', exp: 96 },
  '1h': { ms: 3600000, htf: '4h', exp: 48 }, '2h': { ms: 7200000, htf: '8h', exp: 48 },
  '4h': { ms: 14400000, htf: '1d', exp: 30 }, '8h': { ms: 28800000, htf: '1d', exp: 30 },
  '1d': { ms: 86400000, htf: '1w', exp: 20 }, '3d': { ms: 259200000, htf: '1w', exp: 12 },
  '1w': { ms: 604800000, htf: '1w', exp: 8 }
};
const TFL = Object.keys(TFS);
const TP_R = 1.5, FEE = 0.002, MIN_LEARN = 60, MIN_FEAT = 30;
const FEATS = ['ema200', 'short', 'struct', 'rsi', 'sweep', 't4', 't1'];
const BASEW = { ema200: 1, short: 1, struct: 2, rsi: 1, sweep: 1, t4: 2, t1: 1 };

let hostI = 0, cool = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) {
  if (Date.now() < cool) throw new Error('cooldown');
  let last;
  for (let k = 0; k < HOSTS.length; k++) {
    const h = HOSTS[(hostI + k) % HOSTS.length];
    try {
      const r = await fetch(h + path);
      if (r.status === 418 || r.status === 429) { cool = Date.now() + 90000; throw new Error('rate limit ' + r.status); }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      hostI = (hostI + k) % HOSTS.length;
      return await r.json();
    } catch (e) { last = e; if (/rate limit/.test(e.message)) throw e; }
  }
  throw last;
}
async function klines(sym, iv, n) {
  const k = await api('/api/v3/klines?symbol=' + sym + '&interval=' + iv + '&limit=' + n);
  k.pop(); // drop the candle that is still forming
  return k.map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] }));
}

/* ---- indicators (same maths as the app's Expert) ---- */
function ema(src, len) { const a = 2 / (len + 1), out = []; let p = NaN; for (const v of src) { p = p !== p ? v : a * v + (1 - a) * p; out.push(p); } return out; }
function atr(B, n) { let s = 0, c = 0; for (let i = Math.max(1, B.length - n); i < B.length; i++) { const p = B[i - 1].c; s += Math.max(B[i].h - B[i].l, Math.abs(B[i].h - p), Math.abs(B[i].l - p)); c++; } return c ? s / c : 0; }
function rsi(cl, n) { if (cl.length < n + 2) return 50; let g = 0, l = 0; for (let i = cl.length - n; i < cl.length; i++) { const d = cl[i] - cl[i - 1]; if (d > 0) g += d; else l -= d; } return l === 0 ? 100 : 100 - 100 / (1 + g / l); }
function trendOf(cl) {
  if (cl.length < 120) return 0;
  const e50 = ema(cl, 50), e2 = ema(cl, 200), n = cl.length - 1, c = cl[n];
  if (c > e50[n] && e50[n] > e2[n] && e50[n] > e50[n - 10]) return 1;
  if (c < e50[n] && e50[n] < e2[n] && e50[n] < e50[n - 10]) return -1;
  return 0;
}
function liq(B) {
  const n = B.length, PL = 3, from = Math.max(0, n - 400), lv = [], sw = [];
  for (let j = from + PL; j < n - PL; j++) {
    let isH = true, isL = true;
    for (let q = j - PL; q <= j + PL; q++) { if (q === j) continue; if (B[q].h >= B[j].h) isH = false; if (B[q].l <= B[j].l) isL = false; }
    if (!isH && !isL) continue;
    const hi = isH, p = hi ? B[j].h : B[j].l; let end = -1, kind = 0;
    for (let k = j + PL + 1; k < n; k++) { if (hi ? B[k].h > p : B[k].l < p) { end = k; kind = hi ? (B[k].c < p ? -1 : 0) : (B[k].c > p ? 1 : 0); break; } }
    lv.push({ p, hi, i0: j, i1: end, kind });
    if (kind !== 0) sw.push({ i: end, dir: kind, p, i0: j });
  }
  return { lv, sw };
}

/* ---- one Expert read -> signed features ---- */
function read(B, t4, t1, mult) {
  const n = B.length; if (n < 210) return null;
  const cl = B.map(b => b.c), c = cl[n - 1], A = atr(B, 14);
  const e20 = ema(cl, 20), e50 = ema(cl, 50), e200 = ema(cl, 200), R = rsi(cl, 14), lq = liq(B);
  const f = { ema200: c > e200[n - 1] ? 1 : -1, short: 0, struct: 0, rsi: 0, sweep: 0, t4: t4 * 2, t1: t1 };
  if (e50[n - 1] > e20[n - 1] && c < e50[n - 1]) f.short = -1;
  else if (c > e20[n - 1] && e20[n - 1] > e50[n - 1]) f.short = 1;
  const H = lq.lv.filter(x => x.hi).slice(-2), L = lq.lv.filter(x => !x.hi).slice(-2);
  if (H.length === 2 && L.length === 2) {
    const hh = H[1].p > H[0].p, hl = L[1].p > L[0].p;
    if (hh && hl) f.struct = 2; else if (!hh && !hl) f.struct = -2;
  }
  if (R >= 70) { /* hot */ } else if (R <= 30) { /* cold */ } else if (R >= 55) f.rsi = 1; else if (R <= 45) f.rsi = -1;
  const rs = lq.sw.filter(s => s.i >= n - 6).slice(-1)[0];
  if (rs) f.sweep = rs.dir > 0 ? 1 : -1;
  let sc = 0; for (const k of FEATS) sc += f[k] * (mult[k] || 1);
  const sup = lq.lv.filter(x => !x.hi && x.i1 < 0 && x.p < c).sort((a, b) => b.p - a.p)[0];
  const res = lq.lv.filter(x => x.hi && x.i1 < 0 && x.p > c).sort((a, b) => a.p - b.p)[0];
  const ext = A > 0 ? (c - e50[n - 1]) / A : 0;
  return { c, A, R, sc, f, sup: sup ? sup.p : null, res: res ? res.p : null, ext, t: B[n - 1].t };
}

/* ---- stats ---- */
function stat(list) {
  const n = list.length; if (!n) return { n: 0, win: null, avgR: null, pf: null };
  let w = 0, s = 0, gp = 0, gl = 0;
  for (const x of list) { if (x.R > 0) { w++; gp += x.R; } else gl -= x.R; s += x.R; }
  return { n, win: +(100 * w / n).toFixed(1), avgR: +(s / n).toFixed(3), pf: gl > 0 ? +(gp / gl).toFixed(2) : (gp > 0 ? 99 : null) };
}
function learn(closed) {
  const mult = {}; for (const k of FEATS) mult[k] = 1;
  const all = stat(closed), res = { mult, active: false, n: closed.length, need: MIN_LEARN, feat: {} };
  for (const k of FEATS) {
    const sup = closed.filter(x => x.f && x.f[k] * x.side > 0), st = stat(sup);
    res.feat[k] = st;
    if (closed.length >= MIN_LEARN && st.n >= MIN_FEAT) {
      const lift = st.avgR - all.avgR, shrink = st.n / (st.n + 60);
      mult[k] = +Math.max(0.6, Math.min(1.4, 1 + shrink * Math.tanh(lift / 0.4) * 0.5)).toFixed(2);
      res.active = true;
    }
  }
  return res;
}


/* ---- proposals: Rocket suggests pausing a setup that keeps losing. Only suggests; the user approves in the app. ---- */
const MIN_REV = 30;
function segStat(list) {
  const n = list.length; if (n < MIN_REV) return null;
  let s = 0, q = 0, w = 0, gp = 0, gl = 0;
  for (const x of list) { s += x.R; q += x.R * x.R; if (x.R > 0) { w++; gp += x.R; } else gl -= x.R; }
  const m = s / n, sd = Math.sqrt(Math.max(0, q / n - m * m)) * Math.sqrt(n / (n - 1)), up = m + 1.28 * sd / Math.sqrt(n);
  return { n, win: +(100 * w / n).toFixed(0), avgR: +m.toFixed(2), pf: gl > 0 ? +(gp / gl).toFixed(2) : null, up: +up.toFixed(2) };
}
function review(closed, prev) {
  const out = [], segs = [];
  for (const tf of TFL) { segs.push({ id: 'tf:' + tf, tf, side: 0, label: tf + ' timeframe (dono side)' }); for (const sd of [1, -1]) segs.push({ id: 'tf:' + tf + '|side:' + sd, tf, side: sd, label: tf + (sd > 0 ? ' LONG' : ' SHORT') }); }
  for (const sd of [1, -1]) segs.push({ id: 'side:' + sd, tf: null, side: sd, label: 'Har timeframe par ' + (sd > 0 ? 'LONG' : 'SHORT') });
  for (const g of segs) {
    const st = segStat(closed.filter(c => (!g.tf || c.tf === g.tf) && (!g.side || c.side === g.side)));
    if (!st) continue;
    if (st.avgR < -0.1 && st.up < 0) { // losing, and even the optimistic 90% bound is below zero
      const old = (prev || []).find(p => p.id === g.id);
      out.push({ id: g.id, tf: g.tf, side: g.side, label: g.label, n: st.n, win: st.win, avgR: st.avgR, pf: st.pf, first: old ? old.first : Date.now(), text: g.label + ': ' + st.n + ' closed calls: only ' + st.win + '% won, average ' + st.avgR + 'R (after fees). Block new trades on this setup?' });
    }
  }
  return out.sort((a, b) => a.avgR - b.avgR).slice(0, 5);
}

async function main() {
  let D = { v: 1, open: [], closed: [], moodLog: [], days: [] };
  try { D = Object.assign(D, JSON.parse(fs.readFileSync(OUT, 'utf8'))); } catch (e) {}
  const mult = (D.learn && D.learn.mult) || Object.fromEntries(FEATS.map(k => [k, 1]));
  const now = Date.now();

  /* coin list */
  const tk = await api('/api/v3/ticker/24hr');
  let list = tk.filter(r => /USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, NCOINS).map(r => r.symbol);
  if (!list.includes('BTCUSDT')) list.unshift('BTCUSDT');

  const newCalls = [], tfUp = {}, tfDn = {}, tfN = {}; let up200 = 0, n200 = 0, btcTr = {}, fails = 0;
  for (const t of TFL) { tfUp[t] = 0; tfDn[t] = 0; tfN[t] = 0; }
  for (const sym of list) {
    try {
      const bars = {}, tr = {};
      for (const tf of TFL) {
        try { bars[tf] = await klines(sym, tf, 500); tr[tf] = trendOf(bars[tf].map(b => b.c)); } catch (e) { if (/rate limit|cooldown/.test(e.message)) throw e; bars[tf] = []; tr[tf] = null; }
        await sleep(100);
      }
      for (const tf of TFL) if (tr[tf] !== null && bars[tf].length >= 120) { tfN[tf]++; if (tr[tf] > 0) tfUp[tf]++; if (tr[tf] < 0) tfDn[tf]++; }
      if (sym === 'BTCUSDT') for (const tf of TFL) btcTr[tf] = tr[tf];
      if (bars['4h'].length > 200) { n200++; const e = ema(bars['4h'].map(b => b.c), 200); if (bars['4h'][bars['4h'].length - 1].c > e[e.length - 1]) up200++; }
      /* resolve old calls of this coin */
      for (const c of D.open.filter(x => x.sym === sym && !x.done)) {
        const B = bars[c.tf]; if (!B || !B.length) continue; let out = null, R = 0, bi = 0;
        for (const b of B) {
          if (b.t < c.t) continue; bi++;
          const slHit = c.side > 0 ? b.l <= c.sl : b.h >= c.sl, tpHit = c.side > 0 ? b.h >= c.tp : b.l <= c.tp;
          if (slHit) { out = 'SL'; R = -1; break; }
          if (tpHit) { out = 'TP'; R = TP_R; break; }
          if (bi >= TFS[c.tf].exp) { out = 'EXP'; R = Math.max(-1, Math.min(TP_R, (b.c - c.entry) * c.side / c.risk)); break; }
        }
        if (out) { c.out = out; c.R = +(R - FEE * c.entry / c.risk).toFixed(3); c.closedAt = now; c.done = true; }
      }
      /* new calls on every timeframe */
      for (const tf of TFL) {
        const B = bars[tf]; if (B.length < 210) continue;
        const t4 = tr[TFS[tf].htf], t1 = tr[tf]; if (t4 === null || t1 === null) continue;
        const r = read(B, t4, t1, mult); if (!r) continue;
        const side = r.sc >= 4 ? 1 : r.sc <= -4 ? -1 : 0; if (!side) continue;
        if ((side > 0 && (r.R >= 70 || r.ext > 4)) || (side < 0 && (r.R <= 30 || r.ext < -4))) continue; // too stretched: Expert says wait
        const lvl = side > 0 ? r.sup : r.res; if (lvl == null) continue;
        const sl = side > 0 ? lvl - 0.25 * r.A : lvl + 0.25 * r.A, risk = Math.abs(r.c - sl);
        if (risk < 0.3 * r.A || risk > 3 * r.A) continue;
        if (D.open.some(x => !x.done && x.sym === sym && x.tf === tf)) continue;
        const tCall = r.t + TFS[tf].ms;
        newCalls.push({ id: sym + '|' + tf + '|' + tCall, sym, tf, side, t: tCall, entry: r.c, sl: +sl.toPrecision(8), risk: +risk.toPrecision(6), tp: +(r.c + side * TP_R * risk).toPrecision(8), score: +r.sc.toFixed(1), f: r.f });
      }
    } catch (e) { fails++; console.log('skip', sym, e.message); if (/rate limit|cooldown/.test(e.message)) break; }
  }
  const stillOpen = D.open.filter(c => !c.done);
  D.closed = D.closed.concat(D.open.filter(c => c.done)).slice(-600);
  D.open = stillOpen.concat(newCalls).slice(-300);
  console.log('resolved', D.open.length, 'open', newCalls.length, 'new calls', fails, 'fails');

  /* learning + stats */
  D.learn = learn(D.closed);
  D.proposals = review(D.closed, D.proposals);
  const last30 = D.closed.filter(c => c.closedAt > now - 30 * 86400000);
  D.stats = { all: stat(D.closed), byTf: Object.fromEntries(TFL.map(t => [t, stat(D.closed.filter(c => c.tf === t))])), long: stat(D.closed.filter(c => c.side > 0)), short: stat(D.closed.filter(c => c.side < 0)), last30: stat(last30) };

  /* market mood */
  const b200 = n200 ? Math.round(100 * up200 / n200) : null;
  const nl = D.open.filter(c => !c.done && c.side > 0).length, ns = D.open.filter(c => !c.done && c.side < 0).length;
  const word = { 1: 'up', '-1': 'down', 0: 'sideways' };
  const tfmap = {}; for (const t of TFL) tfmap[t] = { n: tfN[t], up: tfN[t] ? Math.round(100 * tfUp[t] / tfN[t]) : null, down: tfN[t] ? Math.round(100 * tfDn[t] / tfN[t]) : null };
  let text = 'Not enough data.';
  if (b200 !== null) text = (b200 >= 65 ? 'Market strong: most coins are above the 4h 200-EMA.' : b200 <= 35 ? 'Market weak: most coins are below the 4h 200-EMA.' : 'Market mixed: some coins above, some below.') + ' BTC 4h ' + word[btcTr['4h']] + ', 1h ' + word[btcTr['1h']] + ', 1d ' + word[btcTr['1d']] + '.';
  D.mood = { t: now, btc: btcTr, b200, open_long: nl, open_short: ns, tfmap, text };
  D.moodLog = (D.moodLog || []).concat([{ t: now, btc4h: btcTr['4h'], b200, nl, ns }]).slice(-96);
  const day = new Date(now + 19800000).toISOString().slice(0, 10);
  const dd = (D.days || []).filter(x => x.d !== day);
  dd.push({ d: day, btc4h: btcTr['4h'], b200, closed_today: D.closed.filter(c => new Date(c.closedAt + 19800000).toISOString().slice(0, 10) === day).length, stats: D.stats.last30 });
  D.days = dd.slice(-30);
  D.updated = new Date(now).toISOString(); D.coins = list.length;
  fs.writeFileSync(OUT, JSON.stringify(D));
  console.log('mood:', text, '| calls closed', D.closed.length, '| learning active', D.learn.active);
}
  return main;
})();

const history = (function () {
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
  return main;
})();


const report = async () => {
  const TOPIC = process.env.NTFY_TOPIC || '', NTFY = process.env.NTFY_URL || 'https://ntfy.sh';
  const now = Date.now(), ist = new Date(now + 19800000);
  const h = ist.getUTCHours(), day = ist.toISOString().slice(0, 10);
  const slot = process.env.FORCE_REPORT || (h >= 8 && h < 11 ? 'AM' : h >= 20 && h < 23 ? 'PM' : '');
  if (!slot) return;
  const key = day + '-' + slot, H0 = readJ('history.json'), st = { last: H0 && H0.reportLast };
  if (!H0) return;
  if (st.last === key && !process.env.FORCE_REPORT) { console.log('report already sent', key); return; }
  const E = readJ('expert.json'), N = readJ('news.json');
  if (!E || !N) return;
  const L = [];
  const btc = E.mood && E.mood.btc ? Object.entries(E.mood.btc) : [];
  const up = btc.filter(x => x[1] > 0).length, dn = btc.filter(x => x[1] < 0).length;
  L.push('BTC: ' + btc.length + ' timeframes: ' + up + ' up, ' + dn + ' down' + (up === dn ? ' (unclear)' : up > dn ? ' (leaning up)' : ' (leaning down)') + '.');
  if (E.mood && E.mood.text) L.push(E.mood.text);
  if (N.fng) L.push('Fear & Greed: ' + N.fng.value + ' (' + N.fng.label + ').');
  if (N.mood) L.push('News mood: ' + N.mood.label + '.');
  (N.items || []).filter(x => now - x.t < 12 * 3600000 && (x.sev || x.hi)).slice(0, 2).forEach(x => L.push((x.s < 0 ? '🔴 ' : x.s > 0 ? '🟢 ' : '📰 ') + x.title));
  const a = (E.stats && E.stats.all) || {};
  if (a.n >= 1) L.push('Rocket closed calls: ' + a.n + ', won ' + (a.win == null ? '?' : Math.round(a.win) + '%') + ', average ' + (a.avgR == null ? '?' : a.avgR) + 'R (after fees). ' + (a.n < 30 ? 'Too little data yet, do not rely on it.' : ''));
  else L.push('No Rocket calls have closed yet, the record is still being built.');
  L.push((E.open || []).length + ' calls are open now.');
  if ((E.proposals || []).length) L.push('💡 Rocket advice: ' + E.proposals.length + ' proposal(s) to block a setup. Open Rocket Singh in the app and press Approve or No.');
  L.push('Remember: always use a stop-loss, leverage 3-5x, nothing is guaranteed.');
  if (!TOPIC) { console.log('no topic'); return; }
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic: TOPIC, title: slot === 'AM' ? '🚀 Rocket Singh: morning report' : '🚀 Rocket Singh: evening report', message: L.join('\n'), tags: ['rocket'], priority: 3 }) });
  if (!r.ok) throw new Error('ntfy ' + r.status);
  if (H0) { H0.reportLast = key; fs.writeFileSync('history.json', JSON.stringify(H0)); }
  console.log('report sent', key);
};
(async () => {
  const now = Date.now(), ok = {};
  const old = (f, ms) => { const d = readJ(f); return !d || !d.updated || now - Date.parse(d.updated) > ms; };
  const jobs = [
    ['news', true, news],
    ['diary', process.env.FORCE_DIARY === '1' || old('expert.json', 50 * 60000), diary],
    ['history', process.env.FORCE_HISTORY === '1' || old('history.json', 35 * 86400000), history]
  ];
  for (const [n, run, fn] of jobs) {
    if (!run) { console.log('skip', n, '(recent enough)'); continue; }
    try { await fn(); ok[n] = true; } catch (e) { ok[n] = false; console.log('JOB FAILED', n, e.message); }
  }
  try { await report(); } catch (e) { console.log('report fail', e.message); }
  if (Object.values(ok).length && !Object.values(ok).some(Boolean)) process.exit(1);
})();
