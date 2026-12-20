// attnscan.js: cloud version of the in-app "Attention" big-move warning (SIZE only, never direction).
// Uses the FROZEN model saved in attn.json. Logs flags in attnlog.json, checks every flag 24h later, and sends a phone alert (ntfy) for NEW flags.
const fs = require('fs');
const MOCK = process.env.MOCK || '';
const TOPIC = process.env.NTFY_TOPIC || '', NTFY = process.env.NTFY_URL || 'https://ntfy.sh', APP_URL = process.env.APP_URL || 'https://rajs-raj.github.io/Trend/';
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NCOINS = +(process.env.NCOINS || 24), HOUR = 3600000, MULT = 2.5;
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) { let err; for (let round = 0; round < 2; round++) for (const h of HOSTS) { try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); } catch (e) { err = e; await sleep(250); } } throw err; }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mockKlines(seed, n) { const r = mulberry(seed); const end = Math.floor(Date.now() / HOUR) * HOUR; let p = 100, reg = 1; const out = [];
  for (let i = 0; i < n; i++) { if (r() < 0.02) reg = r() < 0.3 ? 4 : 1; const vol = 0.004 * reg * (0.7 + r() * 0.6); const ret = (r() + r() + r() - 1.5) * 2 * vol; const op = p; p *= 1 + ret; const t = end - (n - i) * HOUR; out.push([t, op, Math.max(op, p) * (1 + r() * vol * 0.5), Math.min(op, p) * (1 - r() * vol * 0.5), p, 1000 * (0.5 + r()) * reg, t + HOUR - 1]); }
  return out; }
async function klines1h(sym, seed) { if (MOCK) return mockKlines(seed, 1000); return api('/api/v3/klines?symbol=' + sym + '&interval=1h&limit=1000'); }
function atrA(h, l, c, n) { const a = new Float64Array(c.length); let v = 0; for (let i = 0; i < c.length; i++) { const tr = i ? Math.max(h[i] - l[i], Math.abs(h[i] - c[i - 1]), Math.abs(l[i] - c[i - 1])) : h[i] - l[i]; v = i < n ? (v * i + tr) / (i + 1) : (v * (n - 1) + tr) / n; a[i] = v; } return a; }
function prep(k) { const now = Date.now(), t = [], h = [], l = [], c = [], v = []; for (const x of k) { if (x[6] > now) continue; t.push(+x[0]); h.push(+x[2]); l.push(+x[3]); c.push(+x[4]); v.push(+x[5]); }
  const n = c.length; if (n < 830) return null; const a14 = atrA(h, l, c, 14), a100 = atrA(h, l, c, 100), rr = new Float64Array(n), cs = new Float64Array(n + 1);
  for (let j = 0; j < n; j++) { if (j >= 23) { let hh = -Infinity, ll = Infinity; for (let q = j - 23; q <= j; q++) { if (h[q] > hh) hh = h[q]; if (l[q] < ll) ll = l[q]; } rr[j] = (hh - ll) / c[j]; } cs[j + 1] = cs[j] + rr[j]; }
  return { t, h, l, c, v, n, a14, a100, rr, m720: i => (cs[i + 1] - cs[i - 719]) / 720 }; }
function feat(d, i, br) { const m = d.m720(i); if (!(m > 0)) return null;
  const bb = k => { let s = 0, q = 0; for (let j = k - 19; j <= k; j++) { s += d.c[j]; q += d.c[j] * d.c[j]; } const mm = s / 20, sd = Math.sqrt(Math.max(0, q / 20 - mm * mm)); return mm > 0 ? 4 * sd / mm : 0; };
  const cur = bb(i); let below = 0, tot = 0; for (let k = i - 119; k < i; k += 4) { tot++; if (bb(k) <= cur) below++; }
  let vs = 0, vl = 0; for (let a = i - 5; a <= i; a++) vs += d.v[a]; for (let b = i - 99; b <= i; b++) vl += d.v[b]; const volr = vl > 0 ? (vs / 6) / (vl / 100) : 1;
  let h7 = -Infinity, l7 = Infinity; for (let e = i - 167; e <= i; e++) { if (d.h[e] > h7) h7 = d.h[e]; if (d.l[e] < l7) l7 = d.l[e]; }
  const near = Math.min(h7 - d.c[i], d.c[i] - l7) / Math.max(1e-12, d.a14[i]);
  return { x: [Math.log(Math.max(1e-6, d.a14[i] / d.a100[i])), below / tot, Math.log(Math.max(1e-3, volr)), Math.log(Math.max(1e-3, d.rr[i] / m)), Math.min(near, 30), Math.log(Math.max(1e-6, br))], m }; }
async function notify(title, message) { if (!TOPIC) { console.log('(no NTFY_TOPIC, alert skipped) ' + title); return; } const body = { topic: TOPIC, title, message, priority: 3, tags: ['eyes'], click: APP_URL }; const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw new Error('ntfy HTTP ' + r.status); }
(async () => {
  const J = JSON.parse(fs.readFileSync('attn.json', 'utf8')); if (!J.pass || !J.model) { console.log('attn.json says the warning did not pass; nothing to do'); return; } const M = J.model;
  let LOG = { flags: [] }; try { LOG = JSON.parse(fs.readFileSync('attnlog.json', 'utf8')); if (!Array.isArray(LOG.flags)) LOG = { flags: [] }; } catch (e) {}
  const before = JSON.stringify(LOG.flags), now = Date.now();
  let coins = []; if (MOCK) coins = Array.from({ length: 12 }, (_, i) => 'MOCK' + i + 'USDT'); else { const rows = await api('/api/v3/ticker/24hr'); coins = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && r.symbol !== 'BTCUSDT' && +r.quoteVolume > 0).sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, NCOINS).map(r => r.symbol); }
  const pend = LOG.flags.filter(f => f.ev == null).map(f => f.y); for (const y of pend) if (coins.indexOf(y) < 0) coins.push(y);
  const bk = await klines1h('BTCUSDT', 999), bd = prep(bk), br = bd ? bd.a14[bd.n - 1] / bd.a100[bd.n - 1] : 1;
  const fresh = []; let seed = 1;
  for (const y of coins) { seed++; let d = null; try { d = prep(await klines1h(y, seed)); } catch (e) { console.log('skip ' + y + ' ' + e.message); continue; } await sleep(MOCK ? 0 : 300); if (!d) continue; const base = y.slice(0, -4);
    for (const f of LOG.flags) { if (f.y !== y || f.ev != null) continue; const i = d.t.indexOf(f.t); if (i < 0) { if (now - f.t > 5 * 86400000) f.ev = -1; continue; } if (i + 24 >= d.n) continue;
      let hh = -Infinity, ll = Infinity, hit = 0, hrs = 0; const need = MULT * f.m; for (let k = 1; k <= 24; k++) { const j = i + k; if (d.h[j] > hh) hh = d.h[j]; if (d.l[j] < ll) ll = d.l[j]; if (!hit && (hh - ll) / d.c[i] >= need) { hit = 1; hrs = k; } }
      f.ev = hit; f.hr = hrs; f.up = (hh - d.c[i]) / d.c[i]; f.dn = (d.c[i] - ll) / d.c[i]; f.mp = (hh - ll) / d.c[i] / need; }
    if (y === 'BTCUSDT') continue; const i = d.n - 1, F = feat(d, i, br); if (!F) continue; let z = M.b; for (let j = 0; j < 6; j++) z += M.w[j] * (F.x[j] - M.mu[j]) / M.sd[j];
    if (z >= M.thr && !LOG.flags.some(f => f.y === y && Math.abs(d.t[i] - f.t) < 24 * HOUR)) { const f = { s: base, y, t: d.t[i], m: F.m, c: d.c[i], z: +z.toFixed(3), ev: null, notified: false }; LOG.flags.push(f); fresh.push(f); } }
  LOG.flags = LOG.flags.slice(-600);
  for (const f of fresh) { try { await notify('🟡 ATTENTION ' + f.s + ': a big move is more likely in the next 24h', 'Warning only. NOT a buy or sell signal. It says nothing about up or down. Roughly ' + Math.round(100 * M.laterPrec) + '% of flags are followed by a big move, so most are false alarms. Look at the chart yourself.'); f.notified = true; } catch (e) { console.log('ntfy failed: ' + e.message); } }
  const done = LOG.flags.filter(f => f.ev === 0 || f.ev === 1), hits = done.filter(f => f.ev === 1); LOG.updated = new Date().toISOString(); LOG.summary = { checked: done.length, hits: hits.length, active: LOG.flags.filter(f => f.ev == null).length };
  console.log('coins ' + coins.length + ', new flags ' + fresh.map(f => f.s).join(',') + ', checked ' + done.length + ', hits ' + hits.length);
  if (JSON.stringify(LOG.flags) !== before || !fs.existsSync('attnlog.json')) fs.writeFileSync('attnlog.json', JSON.stringify(LOG));
})().catch(e => { console.error(e); process.exit(1); });
