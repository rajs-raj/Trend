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
main().catch(e => { console.error('FAIL', e.message); process.exit(1); });
