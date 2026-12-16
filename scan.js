// Trend signal scanner: runs on GitHub Actions every ~5 min, sends strong signals to your phone via ntfy.
// Same Trend rules as the app (engine below is copied from the app file).
const fs = require('fs');
const TOPIC = process.env.NTFY_TOPIC || '';
const NTFY = process.env.NTFY_URL || 'https://ntfy.sh';
const APP_URL = process.env.APP_URL || '';
const TFLIST = (process.env.TFS || '15m,1h,4h').split(',');
const TOP = +(process.env.TOP || 60);
const MINSCORE = +(process.env.MINSCORE || 60);
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const TFMS = { '15m': 900000, '1h': 3600000, '4h': 14400000 };
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1 };

var K={cap:100,risk:2,don:20,ema:100,use4h:true,adx:20,sl:2,tp1:1.5,tp2:6,trail:3,dca:0,vol:0,body:0,coil:0,slm:false,swn:6,buf:0.25,slmin:0.8,slmax:2.5,slc:false};
var H4MS=14400000;
function kRma(src,len){
  var out=[],sum=0,cnt=0,prev=NaN;
  for(var i=0;i<src.length;i++){
    var v=src[i];
    if(v!==v){out.push(NaN);cnt=0;sum=0;prev=NaN;continue}
    if(prev!==prev){cnt++;sum+=v;if(cnt===len){prev=sum/len;out.push(prev)}else out.push(NaN)}
    else{prev=(prev*(len-1)+v)/len;out.push(prev)}
  }
  return out;
}
function kEma(src,len){
  var a=2/(len+1),out=[],prev=NaN;
  for(var i=0;i<src.length;i++){var v=src[i];if(v!==v){out.push(NaN);continue}prev=prev!==prev?v:a*v+(1-a)*prev;out.push(prev)}
  return out;
}
function kSma(src,len){
  var out=[];
  for(var i=0;i<src.length;i++){
    if(i<len-1){out.push(NaN);continue}
    var s0=0;for(var j=i-len+1;j<=i;j++)s0+=src[j];out.push(s0/len);
  }
  return out;
}
function kStdev(src,len){
  var out=[];
  for(var i=0;i<src.length;i++){
    if(i<len-1){out.push(NaN);continue}
    var s0=0,j;for(j=i-len+1;j<=i;j++)s0+=src[j];
    var m=s0/len,q=0;for(j=i-len+1;j<=i;j++)q+=(src[j]-m)*(src[j]-m);
    out.push(Math.sqrt(q/len));
  }
  return out;
}
function kFix(a){var last=NaN;return a.map(function(v){if(v===v)last=v;return last})}
function kuberCore(B,H4x){
  var n=B.length,i;
  if(n<30)return null;
  var o=[],v=[],h=[],l=[],c=[],tr=[],tr2=[],pdm=[],mdm=[];
  for(i=0;i<n;i++){
    var b=B[i];o.push(b.o);v.push(b.v||0);h.push(b.h);l.push(b.l);c.push(b.c);
    if(i===0){tr.push(NaN);tr2.push(b.h-b.l);pdm.push(NaN);mdm.push(NaN)}
    else{
      var pc=c[i-1],t0=Math.max(b.h-b.l,Math.abs(b.h-pc),Math.abs(b.l-pc)),uu=b.h-B[i-1].h,dd=B[i-1].l-b.l;
      tr.push(t0);tr2.push(t0);
      pdm.push(uu>dd&&uu>0?uu:0);mdm.push(dd>uu&&dd>0?dd:0);
    }
  }
  var atr=kRma(tr2,14),ema=kEma(c,K.ema);
  var trur=kRma(tr,14),pr=kRma(pdm,14),mr=kRma(mdm,14),plus=[],minus=[];
  for(i=0;i<n;i++){plus.push(100*pr[i]/trur[i]);minus.push(100*mr[i]/trur[i])}
  plus=kFix(plus);minus=kFix(minus);
  var dx=[];
  for(i=0;i<n;i++){var sum=plus[i]+minus[i];dx.push(Math.abs(plus[i]-minus[i])/(sum===0?1:sum))}
  var adx=kRma(dx,14).map(function(x){return 100*x});
  var N=Math.max(2,Math.round(K.don)),bu=[],bl=[];
  for(i=0;i<n;i++){
    if(i<N){bu.push(NaN);bl.push(NaN);continue}
    var hi=-Infinity,lo=Infinity;for(var q=i-N;q<i;q++){if(h[q]>hi)hi=h[q];if(l[q]<lo)lo=l[q]}
    bu.push(hi);bl.push(lo);
  }
  var vavg=[];
  for(i=0;i<n;i++){if(i<20){vavg.push(NaN);continue}var sv=0;for(var qv=i-20;qv<i;qv++)sv+=v[qv];vavg.push(sv/20)}
  function fOK(i,d){
    if(K.vol>0&&!(vavg[i]>0&&v[i]>=K.vol*vavg[i]))return false;
    if(K.body>0&&!((c[i]-o[i])*d>0&&Math.abs(c[i]-o[i])>=K.body*atr[i]))return false;
    if(K.coil>0&&!((bu[i]-bl[i])/atr[i]<=K.coil))return false;
    return true;
  }
  var st={dir:0,avgEnt:NaN,dcaLvl:NaN,sl:NaN,tp1:NaN,tp2:NaN,totalQty:NaN,eBar:0,active:false,dcaDone:false,beLocked:false,wins:0,losses:0,lastBar:-1000,status:'SCANNING',atr:NaN,eObj:null,ext:NaN};
  var riskAmt=K.cap*(K.risk/100);
  for(i=0;i<n;i++){
    var bb=B[i];
    bb.kema=ema[i];bb.kbu=bu[i];bb.kbl=bl[i];bb.katr=atr[i];bb.kadx=adx[i];bb.ksig=0;bb.klv=null;bb.kx=null;
    var key=Math.floor(bb.t/H4MS)*H4MS-H4MS,hb=H4x.bull[key]===true,hs=H4x.bear[key]===true;
    var bullS=adx[i]>=K.adx&&c[i]>bu[i]&&c[i]>ema[i]&&(!K.use4h||hb)&&fOK(i,1);
    var bearS=adx[i]>=K.adx&&c[i]<bl[i]&&c[i]<ema[i]&&(!K.use4h||hs)&&fOK(i,-1);
    var dir=st.dir;
    if(st.active&&i>st.eBar){
      var slHit,hit2,sx;
      if(K.slc){
        hit2=(dir===1&&h[i]>=st.tp2)||(dir===-1&&l[i]<=st.tp2);
        slHit=!hit2&&((dir===1&&c[i]<=st.sl)||(dir===-1&&c[i]>=st.sl));sx=c[i];
      }else{
        slHit=(dir===1&&l[i]<=st.sl)||(dir===-1&&h[i]>=st.sl);
        hit2=!slHit&&((dir===1&&h[i]>=st.tp2)||(dir===-1&&l[i]<=st.tp2));sx=st.sl;
      }
      var hit1=!slHit&&!hit2&&!st.beLocked&&((dir===1&&h[i]>=st.tp1)||(dir===-1&&l[i]<=st.tp1));
      if(slHit||hit2){
        var px=slHit?sx:st.tp2,pnl=(px-st.avgEnt)*dir;
        if(pnl>0)st.wins++;else if(pnl<0)st.losses++;
        st.status=hit2?'TARGET HIT 🎯':(st.beLocked?(pnl>0?'TRAIL STOP · PROFIT ✅':'STOPPED AT ENTRY 🛡️'):'STOP LOSS ❌');
        if(st.eObj)st.eObj.kx={i:bb.i,type:hit2?'TARGET':(st.beLocked?'TRAIL':'SL'),px:px,r:pnl/st.dist};
        st.active=false;
      }else{
        st.ext=dir===1?Math.max(st.ext,h[i]):Math.min(st.ext,l[i]);
        if(hit1){st.beLocked=true;st.sl=st.avgEnt;st.status='TP1 · STOP AT ENTRY ✅'}
        else if(st.beLocked){
          var tl=st.ext-dir*atr[i]*K.trail;
          if(dir===1?tl>st.sl:tl<st.sl)st.sl=tl;
          st.status='TRAILING 🛡️';
        }
      }
    }
    var canSig=(i-st.lastBar)>=3&&!st.active,newBuy=bullS&&canSig,newSell=bearS&&canSig&&!newBuy;
    if(newBuy||newSell){
      var dr0=newBuy?1:-1,dist=atr[i]*K.sl;
      if(K.slm){
        var ex=dr0===1?Infinity:-Infinity;
        for(var q3=Math.max(0,i-Math.round(K.swn)+1);q3<=i;q3++){if(dr0===1){if(l[q3]<ex)ex=l[q3]}else{if(h[q3]>ex)ex=h[q3]}}
        dist=Math.abs(c[i]-ex)+K.buf*atr[i];
        dist=Math.max(dist,K.slmin*atr[i]);
        if(dist>K.slmax*atr[i])dist=-1;
      }
      if(dist>0){
        st.dir=dr0;dir=st.dir;
        st.avgEnt=c[i];st.dcaLvl=NaN;st.sl=c[i]-dir*dist;
        st.tp1=c[i]+dir*(atr[i]*K.tp1);st.tp2=c[i]+dir*(atr[i]*K.tp2);
        st.totalQty=riskAmt/dist;st.dist=dist;
        st.eBar=i;st.lastBar=i;st.active=true;st.dcaDone=false;st.beLocked=false;st.status='ACTIVE 🚀';st.atr=atr[i];st.eObj=bb;st.ext=c[i];
        bb.ksig=newBuy?1:-1;bb.kdist=dist;bb.klv={sl:st.sl,tp2:st.tp2,e:c[i]};
      }
    }
  }
  return {st:st,n:n,warm:n<K.ema+30};
}


async function api(path) {
  let err;
  for (const h of HOSTS) {
    try {
      const r = await fetch(h + path);
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h);
      return await r.json();
    } catch (e) { err = e; }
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
function fmt(p) { return p >= 100 ? p.toFixed(2) : p >= 1 ? p.toFixed(3) : p.toFixed(6); }

async function scanCoin(sym, base, tf) {
  const now = Date.now();
  const [k, k4] = await Promise.all([klines(sym, tf, 600), klines(sym, '4h', 500)]);
  const bars = k.filter(x => x[6] < now).map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5], bv: +x[9], i: 0 }));
  bars.forEach((b, i) => b.i = i);
  const cl = k4.map(x => +x[4]), e50 = kEma(cl, 50), bull = {}, bear = {};
  for (let i = 0; i < k4.length; i++) { if (k4[i][6] >= now) continue; bull[k4[i][0]] = cl[i] > e50[i]; bear[k4[i][0]] = cl[i] < e50[i]; }
  const res = kuberCore(bars, { bull, bear });
  if (!res || !res.st.active) return null;
  const st = res.st, n = bars.length, eb = st.eBar, age = n - 1 - eb, bE = bars[eb];
  let av = 0, cnt = 0;
  for (let q = Math.max(0, eb - 20); q < eb; q++) { av += bars[q].v; cnt++; }
  av = cnt ? av / cnt : 0;
  const vr = av > 0 ? bE.v / av : 0, adx = bE.kadx || 0;
  const mg = bE.katr > 0 ? (bE.c - (st.dir > 0 ? bE.kbu : bE.kbl)) * st.dir / bE.katr : 0;
  const bd = bE.katr > 0 ? Math.abs(bE.c - bE.o) / bE.katr : 0;
  const score = (vr >= 2.5 ? 30 : vr >= 1.5 ? 22 : vr >= 1.1 ? 12 : 0) + (adx >= 30 ? 20 : adx >= 25 ? 15 : adx >= 20 ? 9 : 3) +
    (mg >= 0.6 ? 15 : mg >= 0.3 ? 10 : mg >= 0.1 ? 5 : 0) + (bd >= 1 ? 15 : bd >= 0.7 ? 10 : bd >= 0.4 ? 5 : 0);
  return { sym, base, tf, dir: st.dir, e: st.avgEnt, sl: st.sl, tp1: st.tp1, tp2: st.tp2, age, score, vr, adx, bt: bE.t };
}

async function ntfy(s) {
  const slp = Math.abs(s.e - s.sl) / s.e * 100;
  const body = {
    topic: TOPIC,
    title: (s.dir > 0 ? '🟢 BUY ' : '🔴 SELL ') + s.base + ' · ' + s.tf + ' · strong signal',
    message: 'Entry ' + fmt(s.e) + '\nSL ' + fmt(s.sl) + ' (' + slp.toFixed(2) + '%)\nTP1 ' + fmt(s.tp1) + ' · Final ' + fmt(s.tp2) +
      '\nVolume ' + s.vr.toFixed(1) + 'x · ADX ' + Math.round(s.adx) + ' · strength ' + s.score + '/80\nPaper-test only. Not financial advice.',
    priority: 4,
    tags: [s.dir > 0 ? 'green_circle' : 'red_circle', 'chart_with_upwards_trend'],
  };
  if (APP_URL) body.click = APP_URL;
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}

(async () => {
  if (!TOPIC) { console.error('NTFY_TOPIC is not set'); process.exit(1); }
  let sent = {};
  try { sent = JSON.parse(fs.readFileSync('sent.json', 'utf8')); } catch (e) {}
  const now = Date.now();
  for (const k in sent) if (now - sent[k] > 3 * 86400000) delete sent[k];
  const tick = await api('/api/v3/ticker/24hr');
  const coins = tick.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, TOP);
  console.log('coins', coins.length, 'timeframes', TFLIST.join(','));
  let found = 0, pushed = 0, fails = 0;
  const jobs = [];
  for (const c of coins) for (const tf of TFLIST) jobs.push([c.symbol, c.symbol.slice(0, -4), tf]);
  let ix = 0;
  async function worker() {
    while (ix < jobs.length) {
      const [sym, base, tf] = jobs[ix++];
      try {
        const s = await scanCoin(sym, base, tf);
        if (!s) continue;
        found++;
        const key = sym + '|' + tf + '|' + s.bt;
        if (s.age <= 1 && s.score >= MINSCORE && !sent[key]) {
          await ntfy(s); sent[key] = now; pushed++;
          console.log('SENT', key, s.score);
        }
      } catch (e) { fails++; if (fails < 5) console.log('fail', sym, tf, e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  fs.writeFileSync('sent.json', JSON.stringify(sent));
  console.log('open signals', found, 'pushed', pushed, 'failed', fails);
  if (fails > jobs.length / 2) process.exit(1);
})();
