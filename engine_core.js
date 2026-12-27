/* ENGINE core. Shared by the backtest (engine.js) and the Signal Engine app, so both use exactly the same rules.
   Pure functions, no network. Every signal is decided on a CLOSED candle only and never changes afterwards.
   Rules (fixed before any test):
   1 Trend: 4h close vs EMA200 and 4h swing structure (higher low for long, lower high for short), plus 1h close on the same side of its EMA200.
   2 Smart money: a liquidity sweep (wick through a confirmed swing point, close back inside) in the last 8 candles, and price touching
     an open order block or fair value gap of the same side in the last 3 candles. The signal candle closes in the trade direction.
   3 Blocker: ADX(14) >= 25, no Bollinger squeeze (width in the lowest 20% of the last 100), ATR(14) at least 0.15% of price.
   4 Volume: volume at least 1.5x the average of the previous 20 candles, and taker buy/sell delta on the side of the trade.
   5 One signal per side per 20 candles (cooldown). Stop: 1.5 ATR or the sweep extreme, whichever is farther, at most 3 ATR.
     Targets 1.5R, 2.5R, 3.5R. The score is a checklist score, NOT a probability. */
(function (g) {
  var EP = { ema: 200, adx: 14, adxMin: 25, bb: 20, bbWin: 100, bbQ: 0.2, atr: 14, atrMinPct: 0.0015, volN: 20, volX: 1.5,
    sw: 5, htfSw: 3, sweepWin: 8, touchWin: 3, zoneAge: 150, cool: 20, slMult: 1.5, slMax: 3, rr: [1.5, 2.5, 3.5], impulse: 1.5, gapAtr: 0.1 };
  var ALL = { htf: true, sweep: true, zone: true, adx: true, sq: true, vol: true, delta: true };

  function ema(a, n) {
    var k = 2 / (n + 1), o = new Array(a.length), p = NaN, i;
    for (i = 0; i < a.length; i++) {
      var v = a[i]; if (!isFinite(v)) { o[i] = NaN; continue; }
      p = isFinite(p) ? p + k * (v - p) : v; o[i] = i < n - 1 ? NaN : p;
    }
    return o;
  }
  function atrW(B, n) {
    var o = new Array(B.length), p = NaN, s = 0, i;
    for (i = 0; i < B.length; i++) {
      var t = B[i].h - B[i].l; if (i > 0) t = Math.max(t, Math.abs(B[i].h - B[i - 1].c), Math.abs(B[i].l - B[i - 1].c));
      if (i < n - 1) { s += t; o[i] = NaN; continue; }
      if (i === n - 1) { s += t; p = s / n; o[i] = p; continue; }
      p = (p * (n - 1) + t) / n; o[i] = p;
    }
    return o;
  }
  function adxW(B, n) {
    var N = B.length, o = new Array(N), i, sT = 0, sP = 0, sM = 0, dxs = [], adx = NaN;
    for (i = 0; i < N; i++) o[i] = NaN;
    for (i = 1; i < N; i++) {
      var up = B[i].h - B[i - 1].h, dn = B[i - 1].l - B[i].l;
      var pdm = up > dn && up > 0 ? up : 0, mdm = dn > up && dn > 0 ? dn : 0;
      var tr = Math.max(B[i].h - B[i].l, Math.abs(B[i].h - B[i - 1].c), Math.abs(B[i].l - B[i - 1].c));
      if (i <= n) { sT += tr; sP += pdm; sM += mdm; if (i < n) continue; }
      else { sT = sT - sT / n + tr; sP = sP - sP / n + pdm; sM = sM - sM / n + mdm; }
      var pi = sT > 0 ? 100 * sP / sT : 0, mi = sT > 0 ? 100 * sM / sT : 0, dx = pi + mi > 0 ? 100 * Math.abs(pi - mi) / (pi + mi) : 0;
      if (!isFinite(adx)) { dxs.push(dx); if (dxs.length === n) { var q = 0, k; for (k = 0; k < n; k++) q += dxs[k]; adx = q / n; o[i] = adx; } }
      else { adx = (adx * (n - 1) + dx) / n; o[i] = adx; }
    }
    return o;
  }
  /* closed higher-timeframe candles from base candles. Only complete groups are returned. */
  function aggregate(B, ms) {
    var out = [], base = B.length > 1 ? B[1].t - B[0].t : 0, per = base > 0 ? Math.round(ms / base) : 0, i = 0;
    if (!(per > 1)) return out;
    while (i < B.length) {
      var g0 = Math.floor(B[i].t / ms) * ms, j = i, h = -Infinity, l = Infinity, v = 0, bv = 0;
      while (j < B.length && B[j].t < g0 + ms) { if (B[j].h > h) h = B[j].h; if (B[j].l < l) l = B[j].l; v += B[j].v || 0; bv += B[j].bv || 0; j++; }
      if (j - i === per && B[i].t === g0) out.push({ t: g0, o: B[i].o, h: h, l: l, c: B[j - 1].c, v: v, bv: bv });
      i = j;
    }
    return out;
  }
  /* trend state for each higher-timeframe candle. Swings are confirmed htfSw candles late, so nothing looks ahead. */
  function htfState(H) {
    var n = H.length, cl = H.map(function (x) { return x.c; }), e = ema(cl, EP.ema), up = new Array(n), dn = new Array(n), s = EP.htfSw;
    var lh = NaN, ph = NaN, ll = NaN, pl = NaN, i, j;
    for (i = 0; i < n; i++) {
      var k = i - s;
      if (k >= s) {
        var isH = true, isL = true;
        for (j = k - s; j <= k + s; j++) { if (j === k) continue; if (H[j].h >= H[k].h) isH = false; if (H[j].l <= H[k].l) isL = false; }
        if (isH) { ph = lh; lh = H[k].h; }
        if (isL) { pl = ll; ll = H[k].l; }
      }
      var okE = isFinite(e[i]);
      up[i] = okE && H[i].c > e[i] && isFinite(ll) && isFinite(pl) && ll > pl;
      dn[i] = okE && H[i].c < e[i] && isFinite(lh) && isFinite(ph) && lh < ph;
    }
    return { e: e, up: up, dn: dn, e1: e };
  }
  /* direction allowed by the trend at every base candle: +1, -1 or 0. Uses only higher-timeframe candles closed by then. */
  function trendDir(B, H1, H4) {
    var base = B.length > 1 ? B[1].t - B[0].t : 900000, n = B.length, out = new Array(n), s1 = htfState(H1), s4 = htfState(H4);
    var j1 = -1, j4 = -1, p1 = H1.length > 1 ? H1[1].t - H1[0].t : 3600000, p4 = H4.length > 1 ? H4[1].t - H4[0].t : 14400000, i;
    var s1ok = new Array(H1.length);
    for (i = 0; i < H1.length; i++) s1ok[i] = isFinite(s1.e[i]) ? (H1[i].c > s1.e[i] ? 1 : H1[i].c < s1.e[i] ? -1 : 0) : 0;
    for (i = 0; i < n; i++) {
      var T = B[i].t + base;
      while (j1 + 1 < H1.length && H1[j1 + 1].t + p1 <= T) j1++;
      while (j4 + 1 < H4.length && H4[j4 + 1].t + p4 <= T) j4++;
      var d = 0;
      if (j1 >= 0 && j4 >= 0) { if (s4.up[j4] && s1ok[j1] === 1) d = 1; else if (s4.dn[j4] && s1ok[j1] === -1) d = -1; }
      out[i] = d;
    }
    return out;
  }
  function prep(B, H1, H4) {
    var n = B.length, atr = atrW(B, EP.atr), adx = adxW(B, EP.adx), bbw = new Array(n), sq = new Array(n), volX = new Array(n), delta = new Array(n), i, j;
    for (i = 0; i < n; i++) {
      bbw[i] = NaN;
      if (i >= EP.bb - 1) {
        var s = 0, q = 0; for (j = i - EP.bb + 1; j <= i; j++) s += B[j].c; var m = s / EP.bb;
        for (j = i - EP.bb + 1; j <= i; j++) q += (B[j].c - m) * (B[j].c - m);
        bbw[i] = m > 0 ? 4 * Math.sqrt(q / EP.bb) / m : NaN;
      }
    }
    for (i = 0; i < n; i++) {
      sq[i] = false;
      if (i >= EP.bb - 1 + EP.bbWin && isFinite(bbw[i])) {
        var below = 0, cnt = 0; for (j = i - EP.bbWin; j < i; j++) { if (isFinite(bbw[j])) { cnt++; if (bbw[j] < bbw[i]) below++; } }
        sq[i] = cnt >= EP.bbWin * 0.8 ? below < EP.bbQ * cnt : true;
      } else sq[i] = true;
      volX[i] = NaN;
      if (i >= EP.volN) { var vs = 0; for (j = i - EP.volN; j < i; j++) vs += B[j].v; var av = vs / EP.volN; volX[i] = av > 0 ? B[i].v / av : NaN; }
      delta[i] = isFinite(B[i].bv) && B[i].v > 0 ? 2 * B[i].bv - B[i].v : NaN;
    }
    return { n: n, atr: atr, adx: adx, bbw: bbw, sq: sq, volX: volX, delta: delta, dir: trendDir(B, H1, H4) };
  }
  /* all signals for a series. o = which checks are on (all on by default). */
  function signals(B, F, o) {
    o = o || ALL; var n = B.length, out = [], i, j, k;
    var swL = [], swH = [], zb = [], zs = [], swB = null, swS = null, tchB = -99, tchS = -99, tchBo = -99, tchBf = -99, tchSo = -99, tchSf = -99;
    var lastB = -99, lastS = -99, ap = function (a, x) { a.push(x); };
    for (i = 0; i < n; i++) {
      var b = B[i], atr = F.atr[i];
      /* confirm a swing point sw candles late */
      k = i - EP.sw;
      if (k >= EP.sw) {
        var isH = true, isL = true;
        for (j = k - EP.sw; j <= k + EP.sw; j++) { if (j === k) continue; if (B[j].h >= B[k].h) isH = false; if (B[j].l <= B[k].l) isL = false; }
        if (isH) ap(swH, { k: k, v: B[k].h }); if (isL) ap(swL, { k: k, v: B[k].l });
      }
      /* sweeps: a wick through an unbroken swing point that closes back inside */
      for (j = swL.length - 1; j >= 0; j--) {
        var L = swL[j];
        if (i - L.k > 80 || b.c <= L.v) { swL.splice(j, 1); continue; }
        if (b.l < L.v) { swB = { i: i, x: b.l }; swL.splice(j, 1); }
      }
      for (j = swH.length - 1; j >= 0; j--) {
        var Hh = swH[j];
        if (i - Hh.k > 80 || b.c >= Hh.v) { swH.splice(j, 1); continue; }
        if (b.h > Hh.v) { swS = { i: i, x: b.h }; swH.splice(j, 1); }
      }
      /* zones: touch first (zones born earlier), then remove used up ones, then add the new ones */
      for (j = zb.length - 1; j >= 0; j--) {
        var Z = zb[j];
        if (b.l <= Z.top && b.h >= Z.bot) { tchB = i; if (Z.ob) tchBo = i; else tchBf = i; }
        if (b.c < Z.bot || i - Z.born > EP.zoneAge) zb.splice(j, 1);
      }
      for (j = zs.length - 1; j >= 0; j--) {
        var Z2 = zs[j];
        if (b.l <= Z2.top && b.h >= Z2.bot) { tchS = i; if (Z2.ob) tchSo = i; else tchSf = i; }
        if (b.c > Z2.top || i - Z2.born > EP.zoneAge) zs.splice(j, 1);
      }
      if (isFinite(atr)) {
        if (i >= 2) {
          if (B[i].l > B[i - 2].h && B[i].l - B[i - 2].h >= EP.gapAtr * atr) ap(zb, { top: B[i].l, bot: B[i - 2].h, born: i, ob: false });
          else if (B[i].h < B[i - 2].l && B[i - 2].l - B[i].h >= EP.gapAtr * atr) ap(zs, { top: B[i - 2].l, bot: B[i].h, born: i, ob: false });
        }
        if (i >= 12) {
          var body = Math.abs(b.c - b.o), hh = -Infinity, ll = Infinity;
          for (j = i - 10; j < i; j++) { if (B[j].h > hh) hh = B[j].h; if (B[j].l < ll) ll = B[j].l; }
          if (b.c > b.o && body >= EP.impulse * atr && b.c > hh) { for (j = i - 1; j >= i - 5; j--) if (B[j].c < B[j].o) { ap(zb, { top: B[j].h, bot: B[j].l, born: i, ob: true }); break; } }
          else if (b.c < b.o && body >= EP.impulse * atr && b.c < ll) { for (j = i - 1; j >= i - 5; j--) if (B[j].c > B[j].o) { ap(zs, { top: B[j].h, bot: B[j].l, born: i, ob: true }); break; } }
        }
      }
      if (!isFinite(atr) || !isFinite(F.adx[i]) || i < 30) continue;
      for (var d = 1; d >= -1; d -= 2) {
        if (d === 1 ? i - lastB < EP.cool : i - lastS < EP.cool) continue;
        if (o.htf && F.dir[i] !== d) continue;
        var sw = d === 1 ? swB : swS, tc = d === 1 ? tchB : tchS;
        if (o.sweep && !(sw && i - sw.i <= EP.sweepWin)) continue;
        if (o.zone && !(i - tc < EP.touchWin)) continue;
        if (d === 1 ? !(b.c > b.o) : !(b.c < b.o)) continue;
        if (o.adx && !(F.adx[i] >= EP.adxMin)) continue;
        if (o.sq && (F.sq[i] || !(atr / b.c >= EP.atrMinPct))) continue;
        if (o.vol && !(F.volX[i] >= EP.volX)) continue;
        if (o.delta && !(d === 1 ? F.delta[i] > 0 : F.delta[i] < 0)) continue;
        var ext = sw && i - sw.i <= EP.sweepWin ? sw.x : (d === 1 ? b.l : b.h);
        var sd = d === 1 ? b.c - (ext - 0.1 * atr) : (ext + 0.1 * atr) - b.c;
        var risk = Math.min(Math.max(EP.slMult * atr, sd), EP.slMax * atr);
        var sc = 50;
        if (F.adx[i] >= 35) sc += 10;
        if (F.volX[i] >= 2.5) sc += 10;
        if (d === 1 ? (i - tchBo < EP.touchWin && i - tchBf < EP.touchWin) : (i - tchSo < EP.touchWin && i - tchSf < EP.touchWin)) sc += 10;
        if (b.v > 0 && Math.abs(F.delta[i]) / b.v >= 0.3) sc += 10;
        if (sw && i - sw.i <= EP.sweepWin && i - sw.i <= 3) sc += 10;
        out.push({ i: i, t: b.t, d: d, e: b.c, sl: b.c - d * risk, tp: EP.rr.map(function (r) { return b.c + d * risk * r; }), risk: risk, atr: atr, score: Math.min(100, sc) });
        if (d === 1) lastB = i; else lastS = i;
      }
    }
    return out;
  }
  var API = { EP: EP, ALL: ALL, ema: ema, atrW: atrW, adxW: adxW, aggregate: aggregate, htfState: htfState, trendDir: trendDir, prep: prep, signals: signals };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else g.ENG = API;
})(typeof window !== 'undefined' ? window : globalThis);
