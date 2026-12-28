// Funding carry. Runs on GitHub Actions (manual button). Writes carry.md.
// Idea: after a coin drops much more than its normal daily move, does it bounce? Buy at the NEXT day's open, hold 1 or 3 days, exit at an open.
// Honest design: the signal uses data up to the close only, full round-trip costs, trades are pooled but whole DAYS are resampled (crash days hit many coins at once),
// a random-entry control (same number of trades per coin, same holding time), two time halves, two coin groups. Four combinations were declared before the run.
const fs = require('fs'); const zlib = require('zlib');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const NEW = +(process.env.NEW || 150), SKIP = +(process.env.SKIP || 0), DAYS = +(process.env.DAYS || 1000);
const PAR = +(process.env.PAR || 4), SLEEP = +(process.env.SLEEP || 120), REPS = +(process.env.REPS || 300);
const OUT = process.env.OUT || 'carry.md';
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,RWUSD:1,USDT:1,GBP:1,TRY:1,BRL:1,ARS:1,PAXG:1 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let seed = 8642; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

function unzipFirst(buf) { let e = buf.length - 22; while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--; if (e < 0) throw new Error('bad zip'); const cd = buf.readUInt32LE(e + 16); const comp = buf.readUInt16LE(cd + 10), csz = buf.readUInt32LE(cd + 20), lo = buf.readUInt32LE(cd + 42); const nl = buf.readUInt16LE(lo + 26), el = buf.readUInt16LE(lo + 28), st = lo + 30 + nl + el; const data = buf.subarray(st, st + csz); return (comp === 0 ? data : zlib.inflateRawSync(data)).toString('utf8'); }
const VIS = process.env.VISION || 'https://data.binance.vision';
async function zipMonths(path, name, months) { const out = [], now = new Date(); for (let m = months; m >= 0; m--) { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - m, 1)); const ym = d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'); try { const r = await fetch(VIS + path + '/' + name + '-' + ym + '.zip'); if (!r.ok) continue; const txt = unzipFirst(Buffer.from(await r.arrayBuffer())); for (const ln of txt.split('\n')) { const p = ln.split(','); const t = +p[0]; if (t > 1e12) out.push(p); } } catch (e) { } } return out; }
async function api(path) {
  let last = null;
  for (let round = 0; round < 3; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (r.status === 429 || r.status === 418) { await sleep(3000 * (round + 1)); continue; } if (!r.ok) { last = new Error('http ' + r.status); continue; } return await r.json(); }
    catch (e) { last = e; await sleep(400); }
  }
  throw last || new Error('api failed');
}
async function loadCoin(sym) {
  const start = Date.now() - DAYS * 86400000; let end = Date.now(), rows = [];
  for (let guard = 0; guard < 4; guard++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=1000&endTime=' + end); await sleep(SLEEP);
    if (!Array.isArray(k) || !k.length) break;
    rows = k.concat(rows); end = k[0][0] - 1; if (k[0][0] <= start || k.length < 2) break;
  }
  const m = new Map(), now = Date.now();
  rows.forEach(x => { const t = +x[0]; if (t < start || +x[6] >= now) return; const o = +x[1], c = +x[4], v = +x[7]; if (!(o > 0) || !(c > 0)) return; m.set(Math.round(t / 86400000), { o, c, v }); });
  return m;
}
async function pool(items, n, fn) { let i = 0; const out = new Array(items.length); await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } })); return out; }
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
function stats(T) { const n = T.length; if (!n) return { n: 0, win: 0, pf: 0, avg: 0, tot: 0 }; let gp = 0, gl = 0, w = 0, s = 0; T.forEach(t => { if (t.r > 0) { gp += t.r; w++; } else gl -= t.r; s += t.r; }); return { n, win: 100 * w / n, pf: gl > 0 ? gp / gl : (gp > 0 ? 99 : 0), avg: s / n, tot: s }; }
function bootLow(T, q, reps) { if (T.length < 30) return NaN; const by = {}; T.forEach(t => { (by[t.day] = by[t.day] || []).push(t.r); }); const Dd = Object.values(by), res = []; for (let r = 0; r < reps; r++) { let s = 0, c = 0; for (let k = 0; k < Dd.length; k++) { const x = Dd[Math.floor(rnd() * Dd.length)]; for (let j = 0; j < x.length; j++) s += x[j]; c += x.length; } res.push(c ? s / c : 0); } res.sort((a, b) => a - b); return res[Math.floor(q * res.length)]; }

async function main() {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  const rows = await api('/api/v3/ticker/24hr');
  const syms = process.env.SYMS ? process.env.SYMS.split(',') : rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  const months = Math.ceil(DAYS / 30) + 2; let done = 0, noperp = 0;
  const loaded = await pool(syms, PAR, async s => {
    let sp = new Map(), pk = new Map(), fd = new Map();
    try {
      const f = await zipMonths('/data/futures/um/monthly/fundingRate/' + s, s + '-fundingRate', months);
      if (f.length > 100) {
        f.forEach(p => { const t = +p[0], v = +p[p.length - 1]; if (isFinite(v)) { const k = Math.floor(t / 86400000); fd.set(k, (fd.get(k) || 0) + v); } });
        const k = await zipMonths('/data/futures/um/monthly/klines/' + s + '/1d', s + '-1d', months);
        k.forEach(p => { const c = +p[4]; if (c > 0) pk.set(Math.floor(+p[0] / 86400000), c); });
        sp = await loadCoin(s);
      } else noperp++;
    } catch (e) { console.log('load fail', s, e.message); }
    done++; if (done % 10 === 0) console.log('loaded', done, '/', syms.length);
    return { sym: s, sp, pk, fd };
  });
  const data = loaded.filter(d => d.sp.size >= 200 && d.pk.size >= 200 && d.fd.size >= 100);
  const days = new Set(); data.forEach(d => d.sp.forEach((v, k) => days.add(k))); const Dd = Array.from(days).sort((a, b) => a - b), d0 = Dd[0], d1 = Dd[Dd.length - 1], T = d1 - d0 + 1;
  const dstr = t => new Date((t + d0) * 86400000).toISOString().slice(0, 10);
  /* per coin daily pnl of the hedged pair: spot return - perp return + funding of that day */
  const coins = data.map(d => { const pnl = new Array(T).fill(null), fund = new Array(T).fill(null), jump = [];
    for (let t = 1; t < T; t++) { const k = t + d0, s0 = d.sp.get(k - 1), s1 = d.sp.get(k), p0 = d.pk.get(k - 1), p1 = d.pk.get(k), f = d.fd.get(k); if (s0 && s1 && p0 && p1 && f != null) { pnl[t] = (s1.c / s0.c - 1) - (p1 / p0 - 1) + f; fund[t] = f; if (p1 / p0 - 1 > 0.2) jump.push(t); } }
    return { sym: d.sym, pnl, fund, jump }; });
  const SW = 0.0015, VARS = [['ALWAYS', null], ['FILTER', 0.0002]], CAP = 1.2;
  P('# Funding carry (spot long + perpetual short), ' + coins.length + ' coins');
  P('Generated ' + new Date().toISOString() + '. ' + (process.env.SYMS ? 'Chosen coins only (' + process.env.SYMS + '). ' : '') + coins.length + ' of ' + syms.length + ' coins that have a perpetual (' + noperp + ' had none). Top by volume today: dead coins and delisted perps are missing, which flatters carry. Daily data, ' + dstr(0) + ' to ' + dstr(T - 1) + '.');
  P('What this is: hold 1 unit of the coin on spot and short 1 unit on the perpetual, so the price move cancels. You earn the funding the shorts receive (and pay it when funding is negative). This is a yield, not a prediction. Daily profit = spot return - perpetual return + the day\'s funding (3 payments). Equal weight across coins. Costs: 0.15% of the notional on every open and every close (all legs, conservative), so 0.3% for a full cycle.');
  P('Capital: 1 unit of spot plus margin for the short, taken as 1.2 units in total, so "on capital" return is the notional return divided by 1.2. Funding data comes from the monthly files on data.binance.vision.');
  P('FILTER variant: hold a coin only on days when its average daily funding over the previous 7 days is at least 0.02% (about 7% a year). ALWAYS: hold every coin the whole time. Two variants declared before the run, nothing tuned.');
  P('There is no random control: a carry earns a known payment, it does not time anything. The checks ask whether the payment is large, steady and survives costs.\n');
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / Math.max(1, a.length - 1)); };
  const bootLowD = (r, blk, q, reps) => { const nb = Math.ceil(r.length / blk), res = []; for (let k = 0; k < reps; k++) { let s = 0, c = 0; for (let b = 0; b < nb; b++) { const st = Math.floor(rnd() * Math.max(1, r.length - blk + 1)); for (let j = 0; j < blk && st + j < r.length; j++) { s += r[st + j]; c++; } } res.push(s / c); } res.sort((a, b) => a - b); return res[Math.floor(q * res.length)]; };
  const run = (set, V) => { const port = []; const thr = V[1];
    const pos = set.map(() => 0); const daily = [];
    for (let t = 8; t < T; t++) { let s = 0, cnt = 0, cost = 0;
      set.forEach((c, i) => { if (c.pnl[t] == null) return; cnt++; let want = 1;
        if (thr != null) { let fs = 0, n = 0; for (let j = t - 7; j < t; j++) if (c.fund[j] != null) { fs += c.fund[j]; n++; } want = n >= 5 && fs / n >= thr ? 1 : 0; }
        if (want !== pos[i]) { cost += SW; pos[i] = want; }
        if (pos[i]) s += c.pnl[t]; });
      if (cnt >= Math.max(1, Math.min(10, Math.floor(set.length / 2)))) daily.push({ t, r: (s - cost) / cnt }); }
    return daily; };
  let anyPass = false; const half = Math.floor(T / 2);
  VARS.forEach(V => {
    const dl = run(coins, V), r = dl.map(x => x.r); if (r.length < 50) { P('\n## ' + V[0] + ': not enough days'); return; }
    const ann = mean(r) * 365, sh = mean(r) / (sd(r) || 1) * Math.sqrt(365);
    let cum = 0, pk = 0, dd = 0; r.forEach(x => { cum += x; pk = Math.max(pk, cum); dd = Math.max(dd, pk - cum); });
    const h1 = dl.filter(x => x.t < half).map(x => x.r), h2 = dl.filter(x => x.t >= half).map(x => x.r);
    const gA = run(coins.filter((c, i) => i % 2 === 0), V).map(x => x.r), gB = run(coins.filter((c, i) => i % 2 === 1), V).map(x => x.r);
    const low = bootLowD(r, 10, 0.0033, 2000), pc = x => (100 * x).toFixed(2) + '%';
    const worst = Math.min(...r), jumps = coins.reduce((s, c) => s + c.jump.length, 0), cd = coins.reduce((s, c) => s + c.pnl.filter(x => x != null).length, 0);
    let fsum = 0, fn = 0; coins.forEach(c => c.fund.forEach(x => { if (x != null) { fsum += x; fn++; } })); const negd = coins.reduce((s, c) => s + c.fund.filter(x => x != null && x < 0).length, 0);
    P('\n## ' + V[0]);
    P('Days ' + r.length + '. Average funding received per coin-day (before costs and basis): ' + pc(fsum / fn) + ' (' + pc(fsum / fn * 365) + ' a year); coin-days with negative funding ' + (100 * negd / fn).toFixed(0) + '%.');
    P('Net result per 1 unit of notional: ' + pc(ann) + ' a year after costs, so ' + pc(ann / CAP) + ' a year on capital (1.2 units). Daily Sharpe-style ratio ' + sh.toFixed(2) + '. Worst day ' + pc(worst) + ', worst drawdown ' + pc(dd) + ' (sum of daily results).');
    P('First half ' + pc(mean(h1) * 365) + ' a year, second half ' + pc(mean(h2) * 365) + '. Coin group A ' + pc(mean(gA) * 365) + ', group B ' + pc(mean(gB) * 365) + '.');
    P('Risk not in the numbers: coin-days where the perpetual rose more than 20% in a day: ' + jumps + ' of ' + cd + '. A short that is not topped up with margin can be liquidated on such a spike while the spot gain sits in another account. Exchange failure, transfer limits and delisting are also not modelled.');
    const checks = [['at least 600 days', r.length >= 600, r.length], ['at least 5% a year on capital after costs', ann / CAP >= 0.05, pc(ann / CAP)], ['positive in both time halves', mean(h1) > 0 && mean(h2) > 0, pc(mean(h1) * 365) + ' / ' + pc(mean(h2) * 365)],
      ['positive in both coin groups', mean(gA) > 0 && mean(gB) > 0, pc(mean(gA) * 365) + ' / ' + pc(mean(gB) * 365)], ['lower 99.67% bound (10-day blocks) above 0', low > 0, pc(low * 365) + ' a year'], ['worst drawdown at most 5%', dd <= 0.05, pc(dd)]];
    const ok = checks.every(x => x[1]); if (ok) anyPass = true;
    P('\n**' + (ok ? 'ALL CHECKS PASSED' : 'NOT PROVEN') + '**'); checks.forEach(x => P((x[1] ? 'PASS' : 'FAIL') + ' · ' + x[0] + ' (' + x[2] + ')'));
  });
  P('\n**' + (anyPass ? 'At least one variant passed every check. That means the payment was real in this period, not that it will stay: funding can fall or turn negative, and the risks listed above are real. It needs money on spot and on futures, and it is a slow yield. Verify with a small live test before anything large.' : 'No variant passed every check. Carry did not clear the bar on this data. Do not rely on it.') + '**');
  fs.writeFileSync(OUT, lines.join('\n') + '\n');
  return { anyPass };
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { main };
