// Trend signal scanner: runs on GitHub Actions every ~5 min, sends strong signals to your phone via ntfy.
// Same Trend rules as the app (engine below is copied from the app file).
const fs = require('fs');
const TOPIC = process.env.NTFY_TOPIC || '';
const NTFY = process.env.NTFY_URL || 'https://ntfy.sh';
const APP_URL = process.env.APP_URL || '';
const LEGACY = process.env.LEGACY === '1';   // LEGACY=1 brings back the old breakout alerts (research said they lose money)
const TFLIST = (process.env.TFS || (LEGACY ? '15m,1h,4h' : '4h')).split(',');
const TOP = +(process.env.TOP || (LEGACY ? 60 : 100));
const MINSCORE = +(process.env.MINSCORE || (LEGACY ? 60 : 0));
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const TFMS = { '15m': 900000, '1h': 3600000, '4h': 14400000 };
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1 };

var K={cap:100,risk:2,don:20,ema:100,use4h:true,adx:20,sl:2,tp1:1.5,tp2:6,trail:3,dca:0,vol:0,body:0,coil:0,slm:false,swn:6,buf:0.25,slmin:0.8,slmax:2.5,slc:false,ext:0,run:0,wick:0,sup:0,cfm:0,rev:0,brain:0,strat:0};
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
var BR_H=['Over-extended (chasing)','Too fast a run','Rejection wick against','Opposite candle pattern','No room to run','Stop size odd','Weak coin record'];
var BR_S=['Volume surge','ADX rising','Strong close','EMA slope','BTC mood agrees','Coin record ok'];
/* the Brain: hard rules reject, soft checks need 4 of 6 */
function kVerdict(br,dir,btc,cn,cpf){
  var f=[],p=[],m=[],hf=br?br.hf:0,sp=br?br.sp:0,i;
  for(i=0;i<6;i++)if(hf&(1<<i))f.push(BR_H[i]);
  if(cn>=6&&cpf<0.85)f.push(BR_H[6]);
  for(i=0;i<4;i++)(sp&(1<<i)?p:m).push(BR_S[i]);
  (!btc||btc===dir?p:m).push(BR_S[4]);
  (cn<6||cpf>=1.1?p:m).push(BR_S[5]);
  return {ok:f.length===0&&p.length>=4,pts:p.length,max:6,fails:f,pass:p,miss:m};
}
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
  /* candle patterns from the classic books (Nison, Bulkowski, Brooks). Bit 1 engulfing, 2 pin bar (hammer / shooting star), 4 star (morning / evening), 8 three-candle (soldiers / crows, piercing / dark cloud) */
  var pbm=[],prm=[];
  for(var jp=0;jp<n;jp++){
    var bm=0,rm=0;
    if(jp>=2&&atr[jp]>0){
      var a0=atr[jp],pb=Math.abs(c[jp]-o[jp]),pr=h[jp]-l[jp],uw=h[jp]-Math.max(o[jp],c[jp]),lw=Math.min(o[jp],c[jp])-l[jp];
      var p1b=Math.abs(c[jp-1]-o[jp-1]),p2b=Math.abs(c[jp-2]-o[jp-2]),p1u=c[jp-1]>o[jp-1],p1d=c[jp-1]<o[jp-1],p2u=c[jp-2]>o[jp-2],p2d=c[jp-2]<o[jp-2],cu=c[jp]>o[jp],cd=c[jp]<o[jp];
      if(p1d&&cu&&o[jp]<=c[jp-1]&&c[jp]>=o[jp-1]&&pb>p1b&&pb>=0.5*a0)bm|=1;
      if(p1u&&cd&&o[jp]>=c[jp-1]&&c[jp]<=o[jp-1]&&pb>p1b&&pb>=0.5*a0)rm|=1;
      if(pr>=0.8*a0&&pb<=0.35*pr){if(lw>=0.6*pr)bm|=2;if(uw>=0.6*pr)rm|=2}
      if(p2d&&p2b>=0.6*a0&&p1b<=0.35*a0&&cu&&c[jp]>(o[jp-2]+c[jp-2])/2)bm|=4;
      if(p2u&&p2b>=0.6*a0&&p1b<=0.35*a0&&cd&&c[jp]<(o[jp-2]+c[jp-2])/2)rm|=4;
      if(p2u&&p1u&&cu&&c[jp]>c[jp-1]&&c[jp-1]>c[jp-2]&&p2b>=0.5*a0&&p1b>=0.5*a0&&pb>=0.5*a0&&o[jp-1]>=o[jp-2]&&o[jp-1]<=c[jp-2]&&o[jp]>=o[jp-1]&&o[jp]<=c[jp-1])bm|=8;
      if(p2d&&p1d&&cd&&c[jp]<c[jp-1]&&c[jp-1]<c[jp-2]&&p2b>=0.5*a0&&p1b>=0.5*a0&&pb>=0.5*a0&&o[jp-1]<=o[jp-2]&&o[jp-1]>=c[jp-2]&&o[jp]<=o[jp-1]&&o[jp]>=c[jp-1])rm|=8;
      if(p1d&&cu&&p1b>=0.6*a0&&o[jp]<=c[jp-1]&&c[jp]>(o[jp-1]+c[jp-1])/2&&c[jp]<o[jp-1])bm|=8;
      if(p1u&&cd&&p1b>=0.6*a0&&o[jp]>=c[jp-1]&&c[jp]<(o[jp-1]+c[jp-1])/2&&c[jp]>o[jp-1])rm|=8;
    }
    pbm.push(bm);prm.push(rm);
  }
  function brainCore(i,d){
    var hf=0,sp=0,a=atr[i],rg=h[i]-l[i],q;
    if(!(a>0))return {hf:63,sp:0};
    if(Math.abs(c[i]-ema[i])>6*a)hf|=1;
    if(i>=10&&(c[i]-c[i-10])*d>6*a)hf|=2;
    if(rg>0){var wk=d===1?(h[i]-Math.max(o[i],c[i])):(Math.min(o[i],c[i])-l[i]);if(wk/rg>=0.45)hf|=4}
    for(q=Math.max(0,i-2);q<=i;q++){if((d===1?prm[q]:pbm[q])!==0)hf|=8}
    if(i>=60){var ex=d===1?-Infinity:Infinity;for(q=i-60;q<i;q++){if(d===1){if(h[q]>ex)ex=h[q]}else{if(l[q]<ex)ex=l[q]}}var rm=(d===1?(ex-c[i]):(c[i]-ex))/a;if(rm>0&&rm<1)hf|=16}
    var sp0=K.sl*a/c[i]*100;if(sp0<0.35||sp0>5)hf|=32;
    if(vavg[i]>0&&v[i]>=1.2*vavg[i])sp|=1;
    if(adx[i]>=20&&i>=3&&adx[i]>adx[i-3])sp|=2;
    if(rg>0&&(c[i]-o[i])*d>=0.5*a&&((d===1?(c[i]-l[i]):(h[i]-c[i]))/rg)>=0.65)sp|=4;
    if(i>=10&&(ema[i]-ema[i-10])*d>0)sp|=8;
    return {hf:hf,sp:sp};
  }
  function fOK(i,d){
    if(K.brain>0){var br=brainCore(i,d);if(br.hf!==0)return false;var pc=0,sx=br.sp;while(sx){pc+=sx&1;sx>>=1}if(pc<K.brain)return false}
    if(K.vol>0&&!(vavg[i]>0&&v[i]>=K.vol*vavg[i]))return false;
    if(K.body>0&&!((c[i]-o[i])*d>0&&Math.abs(c[i]-o[i])>=K.body*atr[i]))return false;
    if(K.coil>0&&!((bu[i]-bl[i])/atr[i]<=K.coil))return false;
    /* chart reading: do not chase, do not enter into a wall, do not enter against a rejection wick */
    if(K.ext>0&&!(Math.abs(c[i]-ema[i])<=K.ext*atr[i]))return false;
    if(K.run>0&&i>=10&&!((c[i]-c[i-10])*d<=K.run*atr[i]))return false;
    if(K.wick>0){var rg=h[i]-l[i];if(rg>0){var wk=d===1?(h[i]-Math.max(o[i],c[i])):(Math.min(o[i],c[i])-l[i]);if(wk/rg>=K.wick)return false}}
    if(K.sup>0&&i>=60){var ex=d===1?-Infinity:Infinity;for(var q2=i-60;q2<i;q2++){if(d===1){if(h[q2]>ex)ex=h[q2]}else{if(l[q2]<ex)ex=l[q2]}}var room=(d===1?(ex-c[i]):(c[i]-ex))/atr[i];if(room>0&&room<K.sup)return false}
    if(K.cfm>0){var cfOk=false;for(var qc=Math.max(0,i-2);qc<=i;qc++){if(((d===1?pbm[qc]:prm[qc])&K.cfm)!==0)cfOk=true}if(!cfOk)return false}
    if(K.rev>0){for(var qr=Math.max(0,i-2);qr<=i;qr++){if(((d===1?prm[qr]:pbm[qr])&K.rev)!==0)return false}}
    return true;
  }
  /* strategy lab: other entry rules, picked with K.strat. 0 trend breakout (default), 1 = 1-2-3 reversal, 2 = EMA ribbon, 3 = volume-profile POC retest, 4 = range sweep + reclaim. Signals use only bars up to i. */
  var sg=K.strat|0,raw=null;
  if(sg>0){
    raw=[];for(i=0;i<n;i++)raw.push(0);
    var q9;
    if(sg===1){
      var PL=3,pv=[],pt=[],pi=[];
      for(i=0;i<n;i++){
        var j9=i-PL;
        if(j9>=PL){
          var isH=true,isL=true;
          for(q9=j9-PL;q9<=j9+PL;q9++){if(q9===j9)continue;if(h[q9]>=h[j9])isH=false;if(l[q9]<=l[j9])isL=false}
          var ty=isH?1:(isL?-1:0);
          if(ty){
            if(pt.length&&pt[pt.length-1]===ty){var lv=pv.length-1;if((ty===1&&h[j9]>pv[lv])||(ty===-1&&l[j9]<pv[lv])){pv[lv]=ty===1?h[j9]:l[j9];pi[lv]=j9}}
            else{pt.push(ty);pv.push(ty===1?h[j9]:l[j9]);pi.push(j9)}
          }
        }
        var m9=pt.length;
        if(m9>=3&&i>=1){
          var a1=pv[m9-3],a2=pv[m9-2],a3=pv[m9-1],p1=pi[m9-3];
          if(pt[m9-1]===-1&&a3>a1&&c[i]>a2&&c[i-1]<=a2&&i-pi[m9-1]<=25&&c[p1]<ema[p1])raw[i]=1;
          else if(pt[m9-1]===1&&a3<a1&&c[i]<a2&&c[i-1]>=a2&&i-pi[m9-1]<=25&&c[p1]>ema[p1])raw[i]=-1;
        }
      }
    }
    if(sg===2){
      var RE=[8,13,21,34,55].map(function(L9){return kEma(c,L9)}),rb=[],rs=[];
      for(i=0;i<n;i++){
        var okb=i>=60&&c[i]>RE[0][i]&&RE[0][i]>RE[1][i]&&RE[1][i]>RE[2][i]&&RE[2][i]>RE[3][i]&&RE[3][i]>RE[4][i]&&RE[4][i]>RE[4][i-3];
        var oks=i>=60&&c[i]<RE[0][i]&&RE[0][i]<RE[1][i]&&RE[1][i]<RE[2][i]&&RE[2][i]<RE[3][i]&&RE[3][i]<RE[4][i]&&RE[4][i]<RE[4][i-3];
        rb.push(okb);rs.push(oks);
        if(i>0&&adx[i]>=K.adx){if(okb&&!rb[i-1])raw[i]=1;else if(oks&&!rs[i-1])raw[i]=-1}
      }
    }
    if(sg===3){
      var W9=100,NB=30,poc=NaN,pocI=-99;
      for(i=W9;i<n;i++){
        if(i-pocI>=5){
          var lo2=Infinity,hi2=-Infinity;for(q9=i-W9;q9<i;q9++){if(l[q9]<lo2)lo2=l[q9];if(h[q9]>hi2)hi2=h[q9]}
          var bw=(hi2-lo2)/NB;
          if(bw>0){var vb=[],k9;for(k9=0;k9<NB;k9++)vb.push(0);for(q9=i-W9;q9<i;q9++){var bi=Math.min(NB-1,Math.floor(((h[q9]+l[q9]+c[q9])/3-lo2)/bw));vb[bi]+=v[q9]}var bm2=0;for(k9=1;k9<NB;k9++)if(vb[k9]>vb[bm2])bm2=k9;poc=lo2+(bm2+0.5)*bw;pocI=i}
        }
        if(poc===poc&&atr[i]>0){
          var mxh=-Infinity,mnl=Infinity;for(q9=i-12;q9<i;q9++){if(h[q9]>mxh)mxh=h[q9];if(l[q9]<mnl)mnl=l[q9]}
          if(c[i]>ema[i]&&mxh>poc+1.5*atr[i]&&l[i]<=poc+0.25*atr[i]&&c[i]>poc&&c[i]>o[i])raw[i]=1;
          else if(c[i]<ema[i]&&mnl<poc-1.5*atr[i]&&h[i]>=poc-0.25*atr[i]&&c[i]<poc&&c[i]<o[i])raw[i]=-1;
        }
      }
    }
    if(sg===4){
      for(i=1;i<n;i++){
        if(!(bu[i]===bu[i]&&atr[i]>0))continue;
        if((bu[i]-bl[i])>10*atr[i])continue;
        if(l[i]<bl[i]&&c[i]>bl[i]&&c[i]>o[i])raw[i]=1;
        else if(h[i]>bu[i]&&c[i]<bu[i]&&c[i]<o[i])raw[i]=-1;
      }
    }
  }
  var st={dir:0,avgEnt:NaN,dcaLvl:NaN,sl:NaN,tp1:NaN,tp2:NaN,totalQty:NaN,eBar:0,active:false,dcaDone:false,beLocked:false,wins:0,losses:0,lastBar:-1000,status:'SCANNING',atr:NaN,eObj:null,ext:NaN};
  var riskAmt=K.cap*(K.risk/100);
  for(i=0;i<n;i++){
    var bb=B[i];
    bb.kema=ema[i];bb.kbu=bu[i];bb.kbl=bl[i];bb.katr=atr[i];bb.kadx=adx[i];bb.kpb=pbm[i];bb.kpr=prm[i];bb.ksig=0;bb.klv=null;bb.kx=null;
    var key=Math.floor(bb.t/H4MS)*H4MS-H4MS,hb=H4x.bull[key]===true,hs=H4x.bear[key]===true;
    var bullS,bearS;
    if(raw){var tr4=(sg===2||sg===3);bullS=raw[i]===1&&(!tr4||!K.use4h||hb)&&fOK(i,1);bearS=raw[i]===-1&&(!tr4||!K.use4h||hs)&&fOK(i,-1)}
    else{
    bullS=adx[i]>=K.adx&&c[i]>bu[i]&&c[i]>ema[i]&&(!K.use4h||hb)&&fOK(i,1);
    bearS=adx[i]>=K.adx&&c[i]<bl[i]&&c[i]<ema[i]&&(!K.use4h||hs)&&fOK(i,-1);
    }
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
        bb.ksig=newBuy?1:-1;bb.kbr=brainCore(i,dr0);st.br=bb.kbr;bb.kdist=dist;bb.klv={sl:st.sl,tp2:st.tp2,e:c[i]};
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

let BTCMOOD = 0;
let BRAIN_ON = LEGACY ? process.env.BRAIN !== '0' : process.env.BRAIN === '1';
async function btcMood() {
  try {
    const now = Date.now(), k = await klines('BTCUSDT', '4h', 200), cl = k.map(x => +x[4]), e = kEma(cl, 50);
    let j = k.length - 1; if (k[j][6] >= now) j--;
    return cl[j] > e[j] ? 1 : cl[j] < e[j] ? -1 : 0;
  } catch (e) { return 0; }
}
// the coin's own past record on these candles (after 0.1% fee per side, in R)
function coinRecord(bars) {
  let n = 0, w = 0, l = 0;
  for (const b of bars) if (b.kx && b.kdist > 0) { const r = b.kx.r - 0.002 * b.c / b.kdist; n++; if (r > 0) w += r; else l -= r; }
  return { n, pf: l > 0 ? w / l : (w > 0 ? 9 : 0) };
}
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
  const rec = coinRecord(bars), bv = kVerdict(st.br, st.dir, BTCMOOD, rec.n, rec.pf);
  return { bv, rec, sym, base, tf, dir: st.dir, e: st.avgEnt, sl: st.sl, tp1: st.tp1, tp2: st.tp2, dist: st.dist, age, score, vr, adx, bt: bE.t };
}


// ---- follow-up: tells you when an alerted trade reaches TP1 (move stop to entry) or closes ----
function evalTrack(bars, H4x, bt) {
  const res = kuberCore(bars, H4x);
  if (!res) return null;
  const eb = bars.findIndex(b => b.t === bt);
  if (eb < 0) return null;
  const b = bars[eb];
  if (b.kx) return { closed: true, type: b.kx.type, px: b.kx.px, r: b.kx.r };
  const st = res.st;
  if (st.active && st.eObj && st.eObj.t === bt) return { closed: false, be: st.beLocked, sl: st.sl, tp1: st.tp1, tp2: st.tp2 };
  return null;
}
async function trackCoin(rec) {
  const now = Date.now();
  const [k, k4] = await Promise.all([klines(rec.sym, rec.tf, 600), klines(rec.sym, '4h', 500)]);
  const bars = k.filter(x => x[6] < now).map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5], bv: +x[9], i: 0 }));
  bars.forEach((b, i) => b.i = i);
  const cl = k4.map(x => +x[4]), e50 = kEma(cl, 50), bull = {}, bear = {};
  for (let i = 0; i < k4.length; i++) { if (k4[i][6] >= now) continue; bull[k4[i][0]] = cl[i] > e50[i]; bear[k4[i][0]] = cl[i] < e50[i]; }
  return evalTrack(bars, { bull, bear }, rec.bt);
}
async function ntfyUpdate(title, message, tags) {
  const body = { topic: TOPIC, title, message, priority: 3, tags: tags || ['bell'] };
  if (APP_URL) body.click = APP_URL;
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}
function updText(rec, ev) {
  const side = (rec.dir > 0 ? 'BUY ' : 'SELL ') + rec.base + ' · ' + rec.tf;
  if (ev.closed) {
    const lab = ev.type === 'TARGET' ? '🎯 target hit' : ev.type === 'TRAIL' ? (ev.r > 0.05 ? '✅ trailing stop, profit' : '🛡️ stopped near entry') : '❌ stop loss';
    return { title: side + ' closed: ' + lab + ' ' + (ev.r >= 0 ? '+' : '') + ev.r.toFixed(1) + 'R',
      message: 'Entry ' + fmt(rec.e) + ' → exit ' + fmt(ev.px) + '. If you are still in this trade, close it. The plan is over.', tags: [ev.r > 0.05 ? 'white_check_mark' : 'x'] };
  }
  return { title: '✅ ' + side + ': TP1 reached',
    message: 'Move your stop to entry (' + fmt(rec.e) + '). Trailing stop now ' + fmt(ev.sl) + '. Risk is now zero. Final target ' + fmt(ev.tp2) + '.', tags: ['white_check_mark'] };
}

// ---- NEW RULE for alerts (same as the app and Cloud Lab): 1R = distance from entry to the stop. A third closes at 1R, 2R and 3R. After TP1 the stop moves to entry. ----
function ladLv(s) { const r = Math.abs(s.e - s.sl); return [1, 2, 3].map(m => s.e + s.dir * m * r); }
async function trackLad(rec) {   // replay 15m candles from the alert time (same engine as Cloud Lab)
  const k = await api('/api/v3/klines?symbol=' + rec.sym + '&interval=15m&startTime=' + rec.t + '&limit=800');
  if (!k || !k.length) return null;
  const r = labLadRun({ e: rec.e, dir: rec.dir, sl0: rec.sl0, t0: rec.t }, k);
  if (!(r.dist > 0)) return null;
  return { hit: r.hit, done: r.done, type: r.type, sl: r.sl, r: +(r.real - LABFEE * rec.e / r.dist).toFixed(2), px: r.type === 'TP' ? rec.e + rec.dir * 3 * r.dist : r.sl };
}
function updLad(rec, ev, prev) {
  const side = (rec.dir > 0 ? 'BUY ' : 'SELL ') + rec.base + ' · ' + rec.tf;
  if (ev.done) {
    const lab = ev.type === 'TP' ? '🎯 all 3 targets hit' : ev.type === 'TRAIL' ? (ev.r > 0.05 ? '✅ stopped at entry after profit taken' : '🛡️ stopped near entry') : '❌ stop loss';
    return { title: side + ' closed: ' + lab + ' ' + (ev.r >= 0 ? '+' : '') + ev.r.toFixed(1) + 'R',
      message: 'Entry ' + fmt(rec.e) + ' → exit ' + fmt(ev.px) + '. Result after fees, with a third closed at each target reached. If you are still in this trade, close the rest. The plan is over.', tags: [ev.r > 0.05 ? 'white_check_mark' : 'x'] };
  }
  const lv = ladLv({ e: rec.e, sl: rec.sl0, dir: rec.dir });
  return { title: '✅ ' + side + ': TP' + ev.hit + ' reached',
    message: (ev.hit - (prev || 0)) > 1 ? 'Price moved fast: TP1 and TP2 are both reached. Close two thirds now. Stop is at entry (' + fmt(rec.e) + '). Last target TP3 ' + fmt(lv[2]) + '.'
      : ev.hit === 1 ? 'Close one third now. Move your stop to entry (' + fmt(rec.e) + '). Risk is now zero. Next: TP2 ' + fmt(lv[1]) + ', TP3 ' + fmt(lv[2]) + '.'
      : 'Close another third. Stop stays at entry (' + fmt(rec.e) + '). Last target TP3 ' + fmt(lv[2]) + '.', tags: ['white_check_mark'] };
}
async function ntfy(s) {
  const slp = Math.abs(s.e - s.sl) / s.e * 100;
  const body = {
    topic: TOPIC,
    title: (s.dir > 0 ? '🟢 BUY ' : '🔴 SELL ') + s.base + ' · ' + s.tf + (LEGACY ? ' · strong signal' : ' · POC retest'),
    message: 'Entry ' + fmt(s.e) + '\nSL ' + fmt(s.sl) + ' (' + slp.toFixed(2) + '%)\nTP1 ' + fmt(ladLv(s)[0]) + ' · TP2 ' + fmt(ladLv(s)[1]) + ' · TP3 ' + fmt(ladLv(s)[2]) + '\nClose a third at each target. After TP1 move the stop to entry.' +
      (LEGACY ? '\nVolume ' + s.vr.toFixed(1) + 'x · ADX ' + Math.round(s.adx) + ' · strength ' + s.score + '/80\n🧠 Brain ' + s.bv.pts + '/6 passed' + (s.bv.miss.length ? ' (weak: ' + s.bv.miss.join(', ') + ')' : '')
        : '\nThe 3-target exit is still being tested in Cloud Lab: NOT proven. Risk at most 0.5% per trade.') + '\nPaper-test only. Not financial advice.',
    priority: 4,
    tags: [s.dir > 0 ? 'green_circle' : 'red_circle', 'chart_with_upwards_trend'],
  };
  if (APP_URL) body.click = APP_URL;
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}


/* ---- BIG MOVE alerts (1h, 4h and 1-day moves) among the top 100 coins. Info plus a careful pullback idea, not an entry signal. ---- */
const MVW = [['1h', +(process.env.MV_PCT || 6), 1], ['4h', 10, 4], ['1d', 16, 24]];   // window, % move needed, hours
async function bigMoves(sent, now, coins) {
  const mv = (sent._mv = sent._mv || {});
  for (const k in mv) if (now - mv[k].t > 8 * 3600000) delete mv[k];
  const top = coins.slice(0, 100), q24 = {}; top.forEach(c => { q24[c.symbol] = +c.quoteVolume || 0; });
  const syms = top.map(c => c.symbol), best = {};
  for (const [w, need, hrs] of MVW) {
    let rows; try { rows = await api('/api/v3/ticker?windowSize=' + w + '&type=FULL&symbols=' + encodeURIComponent(JSON.stringify(syms))); } catch (e) { console.log('mv window fail', w, e.message); continue; }
    for (const r of rows) {
      const x = { sym: r.symbol, base: r.symbol.slice(0, -4), w, hrs, pct: r.priceChangePercent != null ? +r.priceChangePercent : (+r.lastPrice / +r.openPrice - 1) * 100,
        px: +r.lastPrice, op: +r.openPrice, hi: +r.highPrice, lo: +r.lowPrice, q: +r.quoteVolume };
      if (!isFinite(x.pct) || Math.abs(x.pct) < need || !(x.px > 0)) continue;
      const vr = q24[x.sym] > 0 && hrs < 24 ? x.q / (q24[x.sym] * hrs / 24) : null;   // is volume really above normal during the move?
      if (vr !== null && vr < 1.5) continue;                                             // thin, illiquid spike: ignore
      x.vr = vr; x.score = Math.abs(x.pct) / need;
      if (!best[x.sym] || x.score > best[x.sym].score) best[x.sym] = x;
    }
  }
  const hits = Object.values(best).sort((a, b) => b.score - a.score);
  let n = 0;
  for (const x of hits) {
    if (n >= 3) break;
    const old = mv[x.sym], dir = x.pct > 0 ? 1 : -1;
    if (old && now - old.t < 3 * 3600000 && old.dir === dir) continue;       // same coin, same side: max once per 3 hours
    /* careful entry idea: never chase. Wait for a pullback of 38-50% of the move; stop beyond 70% (move failed); first target = the move's extreme. */
    let plan = '';
    const ext = dir > 0 ? x.hi : x.lo, mvSize = Math.abs(ext - x.op);
    if (mvSize > 0 && isFinite(mvSize)) {
      const z1 = ext - dir * 0.382 * mvSize, z2 = ext - dir * 0.5 * mvSize, slp = ext - dir * 0.7 * mvSize, ent = (z1 + z2) / 2;
      const risk = Math.abs(ent - slp), rew = Math.abs(ext - ent), inZone = dir > 0 ? x.px <= z1 && x.px >= slp : x.px >= z1 && x.px <= slp;
      const dead = dir > 0 ? x.px < slp : x.px > slp;
      if (dead) plan = '\n\nEntry: the move has mostly reversed, no entry. Skip this coin.';
      else if (x.score >= 2.5) {
        /* LARGE move: the action comes first and is short: direction, zone, SL, TP with the distance in % from the middle of the zone */
        const lo = Math.min(z1, z2), hi = Math.max(z1, z2), pc = v => (Math.abs(v) * 100).toFixed(1) + '%';
        plan = '\n\n' + (dir > 0 ? '\u27a1 BUY' : '\u27a1 SELL') + ' only after a pullback' +
          '\nZone: ' + fmt(lo) + ' to ' + fmt(hi) + (inZone ? ' (price is in the zone NOW)' : ' (price is not in the zone yet: wait, do not chase)') +
          '\nSL: ' + fmt(slp) + ' (' + pc((slp - ent) / ent) + ' away from the middle of the zone)' +
          '\nTP: ' + fmt(ext) + ' (' + pc((ext - ent) / ent) + ' away, R ~' + (rew / risk).toFixed(1) + ')' +
          '\nIf price does not come into the zone, do NOT trade. This idea has not been backtested: small size, always the SL.';
      }
      else plan = '\n\n' + (dir > 0 ? 'BUY' : 'SELL') + ' only if price comes back into the zone: ' + fmt(Math.min(z1, z2)) + ' to ' + fmt(Math.max(z1, z2)) + (inZone ? ' (price is in the zone now)' : '') +
        '\nSL ' + fmt(slp) + ' (outside the zone, move failed)\nTarget1 ' + fmt(ext) + ' (R ~' + (rew / risk).toFixed(1) + ')\nIf price does not come into the zone, do NOT trade. This idea has not been backtested.';
    }
    const lvl = x.score >= 2.5 ? 'LARGE' : (x.score >= 1.5 ? 'MEDIUM' : 'NORMAL');   // size of the move vs the alert bar (1h 6%, 4h 10%, 1d 16%)
    await ntfyUpdate((dir > 0 ? '🚀 ' + lvl + ' BIG MOVE UP ' : '🔻 ' + lvl + ' BIG MOVE DOWN ') + x.base + ' ' + (x.pct > 0 ? '+' : '') + x.pct.toFixed(1) + '% (' + x.w + ')',
      'Price ' + fmt(x.px) + (x.vr ? ' · volume ' + x.vr.toFixed(1) + 'x normal' : '') + (lvl === 'LARGE' && plan.indexOf('\u27a1') >= 0 ? plan + '\n\nThis coin made a big move in ' + x.w + '. This is NOT an entry signal: the move has already happened and chasing it is risky.' : '\nThis coin made a big move in ' + x.w + '. This is NOT an entry signal: the move has already happened and chasing it is risky. If you trade, use a small size and always a stop-loss.' + plan), [dir > 0 ? 'rocket' : 'small_red_triangle_down']);
    mv[x.sym] = { t: now, dir }; n++; console.log('BIGMOVE', x.sym, x.w, x.pct.toFixed(1));
  }
  return n;
}


/* ---- WATCH alerts (12h, 1D, 1W, 1M): (1) BIG CANDLE UP or DOWN: one closed candle of at least +/-20% (12h), 25% (1D), 30% (1W), 40% (1M) on 3x volume;
   (2) WATCH: the special case of a big green candle after a crash of 70% or more.
   Same rule as the backtest in bounce.js (1M has too few candles to test). Information plus two "if / if" ideas, NOT an entry signal.
   A coin with a short history uses the history it has. Each closed candle is checked once. WATCH=0 turns this off. ---- */
const WTOP = +(process.env.WATCHTOP || 300), WON = process.env.WATCH !== '0';
const WTF = [
  { tf: '12h', iv: '12h', need: 0.20, N: 180, LB: 20, min: 40, tested: true },
  { tf: '1D', iv: '1d', need: 0.25, N: 180, LB: 20, min: 40, tested: true },
  { tf: '1W', iv: '1w', need: 0.30, N: 52, LB: 20, min: 20, tested: true },
  { tf: '1M', iv: '1M', need: 0.40, N: 24, LB: 6, min: 30, tested: false }];
function wLastOpen(iv, now) {   // open time of the most recent CLOSED candle
  if (iv === '12h') return Math.floor(now / 43200000) * 43200000 - 43200000;
  if (iv === '1d') return Math.floor(now / 86400000) * 86400000 - 86400000;
  if (iv === '1w') { const W = 604800000, OFF = 345600000; return Math.floor((now - OFF) / W) * W + OFF - W; }   // weeks start on Monday 00:00 UTC
  const d = new Date(now); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1);
}
function wCheck(k, cfg, now) {
  const cs = k.filter(x => +x[6] < now).map(x => ({ t: +x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], q: +x[7] }));
  const t = cs.length - 1; if (t < cfg.min) return null;
  const x = cs[t]; if (!(x.o > 0) || !(x.c > 0)) return null;
  const pct = x.c / x.o - 1; if (Math.abs(pct) < cfg.need) return null;         // a big candle, up or down
  const N = Math.min(cfg.N, t), LB = Math.min(cfg.LB, t - 1);
  let H = 0, mn = Infinity, qv = 0;
  for (let j = t - N; j <= t; j++) H = Math.max(H, cs[j].h);
  for (let j = t - LB; j < t; j++) { mn = Math.min(mn, cs[j].l); qv += cs[j].q; } qv /= LB;
  if (!(qv > 0) || x.q < 3 * qv) return null;                                   // volume at least 3x normal
  const bounce = pct > 0 && mn <= 0.3 * H && cs[t - 1].c <= 1.6 * mn;           // fell 70% or more, and the candle before was still near the lows
  return { x, H, mn, vr: x.q / qv, t: x.t, pct, kind: bounce ? 'bounce' : pct > 0 ? 'up' : 'down' };
}
function wBig(h, cfg) {
  const x = h.x, up = h.pct > 0, below = (1 - x.c / h.H) * 100;
  return (up ? 'Up ' : 'Down ') + Math.abs(h.pct * 100).toFixed(0) + '% in one ' + cfg.tf + ' candle, on ' + h.vr.toFixed(1) + 'x normal volume.' +
    '\nCandle: open ' + fmt(x.o) + ' · high ' + fmt(x.h) + ' · low ' + fmt(x.l) + ' · close ' + fmt(x.c) + '\nPrice now ' + fmt(h.px) + (below > 1 ? ' · ' + below.toFixed(0) + '% below its recent high (' + fmt(h.H) + ')' : ' · at its recent high') +
    '\n\nInformation only, NOT an entry signal. Big candles often reverse: never chase, small size, never high leverage.';
}
function wText(h, cfg) {
  const x = h.x, up = (x.c / x.o - 1) * 100, fall = (1 - h.mn / h.H) * 100, mid = x.o + 0.5 * (x.h - x.o), rng = h.H - h.mn;
  const res = [0.382, 0.5, 0.618].map(f => h.mn + f * rng).filter(v => v > x.h * 1.02).slice(0, 2);
  return 'Fell ' + fall.toFixed(0) + '% from the high (' + fmt(h.H) + '), then one ' + cfg.tf + ' candle +' + up.toFixed(0) + '% on ' + h.vr.toFixed(1) + 'x volume.' +
    '\nBounce candle: ' + fmt(x.o) + ' to ' + fmt(x.h) + ' · price now ' + fmt(h.px) + ' · earlier low ' + fmt(h.mn) +
    '\n\nIF IT HOLDS: BUY idea only after a ' + cfg.tf + ' close above ' + fmt(x.h) + '. SL ' + fmt(mid) + ' (middle of the bounce). ' + (res.length ? 'First targets ' + res.map(fmt).join(' / ') + ' (old levels from the fall).' : 'No old level close above: no target.') +
    '\nIF IT FAILS: SELL idea only after a ' + cfg.tf + ' close below ' + fmt(mid) + '. SL ' + fmt(x.h) + ' (top of the bounce). Target ' + fmt(h.mn) + ' (earlier low). Shorts pay funding.' +
    '\n\n' + (cfg.tested ? 'Backtest (288 coins, 12h/1D/1W): after such a candle only 17-36% were higher after 3-14 candles; most fell back, and the two ideas above were NOT tested.' : '1M: too few monthly candles to backtest. Not tested.') +
    '\nInformation only, NOT an entry signal. Small size, never high leverage.';
}
async function watchMoves(sent, now, tick) {
  if (!WON) return 0;
  const wt = (sent._wt = sent._wt || { done: {}, sent: {} });
  for (const k in wt.sent) if (now - wt.sent[k] > 10 * 86400000) delete wt.sent[k];
  const list = tick.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, WTOP);
  let n = 0;
  for (const cfg of WTF) {
    const open = wLastOpen(cfg.iv, now); if (wt.done[cfg.tf] === open) continue;       // this candle was already checked
    const hits = []; let ix = 0, fails = 0;
    const worker = async () => { while (ix < list.length) { const c = list[ix++]; try {
      const k = await klines(c.symbol, cfg.iv, cfg.N + cfg.LB + 6), r = wCheck(k, cfg, now);
      if (r && r.t === open) hits.push(Object.assign({ sym: c.symbol, base: c.symbol.slice(0, -4), px: +c.lastPrice }, r)); } catch (e) { fails++; } } };
    await Promise.all(Array.from({ length: 5 }, worker));
    if (fails > list.length / 2) { console.log('watch', cfg.tf, 'too many failed requests, will try again'); continue; }
    wt.done[cfg.tf] = open;
    hits.sort((a, b) => b.vr - a.vr);
    for (const h of hits.slice(0, 6)) {
      const key = h.sym + '|' + cfg.tf + '|' + open; if (wt.sent[key]) continue;
      if (h.kind === 'bounce') await ntfyUpdate('👀 WATCH ' + cfg.tf + ' ' + h.base + ' bounce +' + (h.pct * 100).toFixed(0) + '% from the lows', wText(h, cfg), ['eyes']);
      else await ntfyUpdate((h.kind === 'up' ? '🟢 BIG ' + cfg.tf + ' CANDLE UP ' : '🔴 BIG ' + cfg.tf + ' CANDLE DOWN ') + h.base + ' ' + (h.pct > 0 ? '+' : '') + (h.pct * 100).toFixed(0) + '%', wBig(h, cfg), [h.kind === 'up' ? 'green_circle' : 'red_circle']);
      wt.sent[key] = now; n++; console.log('WATCH', h.sym, cfg.tf);
    }
    console.log('watch', cfg.tf, 'checked', list.length, 'hits', hits.length);
  }
  return n;
}


// ===================== CLOUD LAB (paper trades, no real money) =====================
// Works like the app's Paper Lab, but runs here on GitHub, so the app can stay closed.
// Every fresh 4h Trend signal with 3+ stars is "bought" on paper at the current price, with its own SL and first target.
// Closed fully at SL or target (SL first if both are hit in one 15m candle). Fee + slippage 0.3% included.
const LABFEE = 0.003, LABMAX = 40, LABDAYS = 7, LABMIN = +(process.env.LABMIN || 3);
// NEW RULE (same as the app): a third of the trade closes at each of 3 targets (1R, 2R, 3R). R = distance from entry to the first stop.
// After TP1 the stop moves to entry. SL is checked before targets inside one 15m candle (cautious). New trades carry lad:1; older trades keep the old rule and are shown apart.
const LADM = [1, 2, 3];
function labLadRun(t, k) {
  const e = t.e, d = t.dir, dist = Math.abs(e - t.sl0);
  let sl = t.sl0, hit = 0, real = 0, done = false, type = '';
  if (!(dist > 0)) return { hit: 0, real: 0, done: false, type: '', sl, dist: 0 };
  for (const c of k) {
    if (+c[0] < t.t0) continue;
    const hi = +c[2], lo = +c[3];
    if (d > 0 ? lo <= sl : hi >= sl) { real += (3 - hit) / 3 * ((sl - e) * d / dist); done = true; type = hit ? 'TRAIL' : 'SL'; break; }
    while (hit < 3 && (d > 0 ? hi >= e + d * LADM[hit] * dist : lo <= e + d * LADM[hit] * dist)) { real += LADM[hit] / 3; hit++; if (hit === 1) sl = e; }
    if (hit >= 3) { done = true; type = 'TP'; break; }
  }
  return { hit, real, done, type, sl, dist };
}
function labSet(a) { return LAB.tr.some(t => t.lad) ? a.filter(t => t.lad) : a; }   // once the new rule has trades, results count only those
function starsOf(r) {   // same rule as the app; only 4h is scanned here, so "agreement across timeframes" is 1 and 7 stars cannot happen
  const b = r.score < 30 ? 1 : r.score < 45 ? 2 : r.score < 60 ? 3 : r.score < 75 ? 4 : 5;
  if (b < 5) return b;
  return (r.adx >= 25 && r.vr >= 1.5 && r.age <= 1) ? 6 : 5;
}
let LAB = { tr: [], sumDay: '', chk: 0 };
try { const z = JSON.parse(fs.readFileSync('cloudlab.json', 'utf8')); if (z && Array.isArray(z.tr)) LAB = z; } catch (e) {}
function labLog(cands, prices) {
  const have = {}; LAB.tr.forEach(t => have[t.key] = 1);
  let open = LAB.tr.filter(t => t.st === 'open').length, added = 0;
  for (const s of cands) {
    if (open >= LABMAX || s.age > 1) continue;
    const st = starsOf(s);
    if (st < LABMIN) continue;
    const key = s.sym + '|' + s.dir + '|' + s.tf + '|' + s.bt;
    if (have[key]) continue;
    const px = prices[s.sym], risk = Math.abs(px - s.sl), rew = Math.abs(s.tp1 - px);
    if (!(px > 0) || !(risk > 0) || !(rew > 0)) continue;
    if (s.dir > 0 ? (px <= s.sl || px >= s.tp1) : (px >= s.sl || px <= s.tp1)) continue;
    LAB.tr.push({ key, sym: s.sym, coin: s.base, tf: s.tf, dir: s.dir, e: px, sl: s.sl, sl0: s.sl, tp: px + s.dir * risk, lad: 1, hit: 0, stars: st, score: Math.round(s.score), t0: Date.now(), st: 'open', last: px });
    have[key] = 1; open++; added++;
  }
  return added;
}
function labCloseLad(t, why, real, dist) {
  t.st = 'closed'; t.why = why; t.hit = t.hit || 0; t.x = +(t.e + t.dir * real * dist).toPrecision(8);
  t.R = +(real - LABFEE * t.e / dist).toFixed(3); t.t1 = Date.now();
}
function labClose(t, why, xp) {
  const g = (xp - t.e) * t.dir, risk = Math.abs(t.e - t.sl);
  t.st = 'closed'; t.why = why; t.x = xp; t.R = +(g / risk - LABFEE * t.e / risk).toFixed(3); t.t1 = Date.now();
}
async function labCheck() {
  const open = LAB.tr.filter(t => t.st === 'open'), bySym = {};
  open.forEach(t => (bySym[t.sym] = bySym[t.sym] || []).push(t));
  let closed = 0;
  for (const sym of Object.keys(bySym)) {
    const ts = bySym[sym], t0 = Math.min(...ts.map(t => t.t0));
    let k; try { k = await api('/api/v3/klines?symbol=' + sym + '&interval=15m&startTime=' + t0 + '&limit=800'); } catch (e) { continue; }
    if (!k || !k.length) continue;
    for (const t of ts) {
      let done = false;
      if (t.lad) {
        const L = labLadRun(t, k);
        t.hit = L.hit; t.slNow = L.sl;
        if (L.done) { labCloseLad(t, L.type, L.real, L.dist); closed++; continue; }
        t.last = +k[k.length - 1][4];
        if (Date.now() - t.t0 > LABDAYS * 864e5) { labCloseLad(t, 'TIME', L.real + (3 - L.hit) / 3 * (t.last - t.e) * t.dir / L.dist, L.dist); closed++; }
        continue;
      }
      for (const c of k) {
        if (+c[0] < t.t0) continue;
        const hi = +c[2], lo = +c[3];
        if (t.dir > 0) { if (lo <= t.sl) { labClose(t, 'SL', t.sl); done = true; break; } if (hi >= t.tp) { labClose(t, 'TP', t.tp); done = true; break; } }
        else { if (hi >= t.sl) { labClose(t, 'SL', t.sl); done = true; break; } if (lo <= t.tp) { labClose(t, 'TP', t.tp); done = true; break; } }
      }
      if (done) { closed++; continue; }
      t.last = +k[k.length - 1][4];
      if (Date.now() - t.t0 > LABDAYS * 864e5) { labClose(t, 'TIME', t.last); closed++; }
    }
  }
  return closed;
}
function labStat(a) {
  const n = a.length; let w = 0, s = 0, gp = 0, gl = 0;
  a.forEach(t => { s += t.R; if (t.R > 0) { w++; gp += t.R; } else gl -= t.R; });
  return { n, win: n ? Math.round(100 * w / n) : 0, avg: n ? s / n : 0, sum: s, pf: gl > 0 ? gp / gl : (gp > 0 ? 99 : 0) };
}
function labVerdict(o) {
  if (o.n < 30) return 'Only ' + o.n + ' closed trade' + (o.n === 1 ? '' : 's') + '. Too few to conclude anything. Need 30+, better 100+.';
  if (o.pf >= 1.15 && o.avg > 0) return 'Positive so far (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R). Keep testing before any real money.';
  return 'NOT proven (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R). Do not trade real money on this.';
}
function labMd() {
  const nOld = LAB.tr.filter(t => t.st === 'closed' && !t.lad).length, hasL = LAB.tr.some(t => t.lad);
  const cl = labSet(LAB.tr.filter(t => t.st === 'closed')), op = LAB.tr.filter(t => t.st === 'open'), o = labStat(cl);
  const f = v => (v >= 0 ? '+' : '') + v.toFixed(2);
  const row = (lbl, a) => { const q = labStat(a); return '| ' + lbl + ' | ' + q.n + ' | ' + (q.n ? q.win + '%' : '-') + ' | ' + (q.n ? f(q.avg) + 'R' : '-') + ' | ' + (q.n ? (q.pf >= 99 ? 'inf' : q.pf.toFixed(2)) : '-') + ' |'; };
  let m = '# Cloud Lab (paper trades, no real money)\n\n## Verdict summary\n\n' + labVerdict(o) + '\n\n';
  m += '4h Trend signals only, ' + LABMIN + ' stars and above, fee and slippage 0.3% included. Runs on GitHub, the app can stay closed.\n\n';
  m += 'Rule: one third closes at each of 3 targets (1R, 2R, 3R). After TP1 the stop moves to entry. ' + (hasL ? 'Results below count only trades under this rule' + (nOld ? ' (' + nOld + ' older closed trades with the old rule are not counted).' : '.') : 'No trade under this rule has closed yet.') + '\n\n';
  m += '## Results by stars (closed)\n\n| Stars | Trades | Win | Avg R | PF |\n|---|---|---|---|---|\n';
  [6, 5, 4, 3].forEach(n => { const a = cl.filter(t => t.stars === n); if (a.length) m += row(n + ' stars', a) + '\n'; });
  m += row('**All**', cl) + '\n\n## Open (' + op.length + ')\n\n';
  if (!op.length) m += 'None.\n'; else { m += '| Coin | Side | Stars | Now |\n|---|---|---|---|\n'; op.slice().reverse().slice(0, 40).forEach(t => { const r = (t.last - t.e) * t.dir / Math.abs(t.e - t.sl); m += '| ' + t.coin + ' | ' + (t.dir > 0 ? 'BUY' : 'SELL') + ' | ' + t.stars + ' | ' + f(r) + 'R |\n'; }); }
  m += '\n## Closed (latest 30)\n\n';
  if (!cl.length) m += 'None yet.\n'; else { m += '| Coin | Side | Stars | Result |\n|---|---|---|---|\n'; cl.slice().reverse().slice(0, 30).forEach(t => { m += '| ' + t.coin + ' | ' + (t.dir > 0 ? 'BUY' : 'SELL') + ' | ' + t.stars + ' | ' + f(t.R) + 'R ' + t.why + ' |\n'; }); }
  return m + '\nNo real money until 100+ closed trades are profitable after fees.\n';
}
async function labSummary(now) {
  const ist = new Date(now + 19800000), day = ist.toISOString().slice(0, 10);
  if (LAB.sumDay === day || ist.getUTCHours() < 23) return;   // once a day, after 23:00 India time
  const cl = labSet(LAB.tr.filter(t => t.st === 'closed')), today = cl.filter(t => new Date(t.t1 + 19800000).toISOString().slice(0, 10) === day);
  const q = labStat(today), o = labStat(cl), op = LAB.tr.filter(t => t.st === 'open').length;
  const best = today.slice().sort((a, b) => b.R - a.R)[0], worst = today.slice().sort((a, b) => a.R - b.R)[0];
  let msg = 'Today: ' + today.length + ' closed, ' + (today.length ? (q.sum >= 0 ? '+' : '') + q.sum.toFixed(2) + 'R total, ' + q.win + '% wins' : 'nothing closed') + '. Open now: ' + op + '.';
  if (best && worst && today.length > 1) msg += '\nBest ' + best.coin + ' ' + (best.R >= 0 ? '+' : '') + best.R.toFixed(2) + 'R, worst ' + worst.coin + ' ' + (worst.R >= 0 ? '+' : '') + worst.R.toFixed(2) + 'R.';
  msg += '\nAll time: ' + o.n + ' closed' + (o.n ? ', win ' + o.win + '%, avg ' + (o.avg >= 0 ? '+' : '') + o.avg.toFixed(2) + 'R, PF ' + (o.pf >= 99 ? 'inf' : o.pf.toFixed(2)) : '') + '.\n' + labVerdict(o) + '\nPaper only. No real money until the Lab shows proof.';
  await ntfyUpdate('Cloud Lab daily summary', msg, ['chart_with_upwards_trend']);
  LAB.sumDay = day;
}
async function labStep(cands, prices) {
  const now = Date.now();
  const closed = await labCheck();
  const added = labLog(cands, prices);
  try { await labSummary(now); } catch (e) { console.log('lab summary fail', e.message); }
  LAB.chk = now;
  fs.writeFileSync('cloudlab.json', JSON.stringify({ sumDay: LAB.sumDay, tr: LAB.tr.slice(-600) }));
  fs.writeFileSync('cloudlab.md', labMd());
  try { require('child_process').execSync('git add cloudlab.json cloudlab.md', { stdio: 'ignore' }); } catch (e) {}   // the existing save step commits what is staged
  console.log('cloud lab: added', added, 'closed', closed, 'open', LAB.tr.filter(t => t.st === 'open').length, 'total closed', LAB.tr.filter(t => t.st === 'closed').length);
}

async function runOnce() {
  if (LEGACY) K.strat = +(process.env.STRAT || 0);
  else {   // the one setting that held on 98 never-used coins (2 years, fee included): POC retest on the 4h chart
    const S3 = { adx:15,don:40,ema:200,use4h:false,sl:3,tp1:1.5,tp2:12,trail:2,vol:0,body:1,slc:false,ext:8,run:8,wick:0,sup:0,cfm:0,rev:2,brain:0,strat:3 };
    Object.keys(S3).forEach(k => K[k] = S3[k]);
  }
  if (!TOPIC) { console.error('NTFY_TOPIC is not set'); process.exit(1); }
  let sent = {};
  try { sent = JSON.parse(fs.readFileSync('sent.json', 'utf8')); } catch (e) {}
  const now = Date.now();
  for (const k in sent) if (now - sent[k] > 3 * 86400000) delete sent[k];
  const tick = await api('/api/v3/ticker/24hr');
  const coins = tick.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, TOP);
  console.log('coins', coins.length, 'timeframes', TFLIST.join(','));
  try { await bigMoves(sent, now, coins); } catch (e) { console.log('bigmove fail', e.message); }
  try { await watchMoves(sent, now, tick); } catch (e) { console.log('watch fail', e.message); }
  BTCMOOD = await btcMood();
  console.log('BTC 4h mood', BTCMOOD);
  let found = 0, pushed = 0, fails = 0, rejected = 0;
  const labCands = [], labPx = {};
  coins.forEach(c => labPx[c.symbol] = +c.lastPrice);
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
        if (s.age <= 1) labCands.push(s);
        const key = sym + '|' + tf + '|' + s.bt;
        if (s.age <= 1 && s.score >= MINSCORE && !sent[key] && BRAIN_ON && !s.bv.ok) { rejected++; console.log('BRAIN REJECT', key, s.bv.fails.join('|') || ('only ' + s.bv.pts + '/6')); continue; }
        const cd = (sent._cool = sent._cool || {}), ck = sym + '|' + tf, lc = cd[ck], bars = TFMS[tf] || 14400000;
        const coolBlock = lc && now - lc.t < (lc.dir === s.dir ? 3 : 6) * bars;   // same side: 3 bars, flip: 6 bars (no whipsaw spam)
        if (s.age <= 1 && s.score >= MINSCORE && !sent[key] && (coolBlock || pushed >= 8)) { console.log('COOLDOWN', key, coolBlock ? 'recent alert' : 'run cap'); continue; }
        if (s.age <= 1 && s.score >= MINSCORE && !sent[key]) {
          await ntfy(s); sent[key] = now; pushed++; cd[ck] = { t: now, dir: s.dir };
          (sent._track = sent._track || {})[key] = { sym: s.sym, base: s.base, tf: s.tf, dir: s.dir, e: s.e, bt: s.bt, t: now, be: false, sl0: s.sl, lad: 1, hit: 0 };
          console.log('SENT', key, s.score);
        }
      } catch (e) { fails++; if (fails < 5) console.log('fail', sym, tf, e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
  const track = sent._track || {};
  let upd = 0;
  for (const key of Object.keys(track)) {
    const rec = track[key];
    if (rec.t === now) continue;
    if (now - rec.t > 5 * 86400000) { delete track[key]; continue; }
    try {
      if (rec.lad) {
        const lv = await trackLad(rec);
        if (!lv) continue;
        if (lv.done) { const m = updLad(rec, lv); await ntfyUpdate(m.title, m.message, m.tags); delete track[key]; upd++; console.log('CLOSED', key, lv.type); }
        else if (lv.hit > (rec.hit || 0)) { const m = updLad(rec, lv, rec.hit); await ntfyUpdate(m.title, m.message, m.tags); rec.hit = lv.hit; upd++; console.log('TP' + lv.hit, key); }
        continue;
      }
      const ev = await trackCoin(rec);
      if (!ev) continue;
      if (ev.closed) { const m = updText(rec, ev); await ntfyUpdate(m.title, m.message, m.tags); delete track[key]; upd++; console.log('CLOSED', key, ev.type); }
      else if (ev.be && !rec.be) { const m = updText(rec, ev); await ntfyUpdate(m.title, m.message, m.tags); rec.be = true; upd++; console.log('TP1', key); }
    } catch (e) { console.log('track fail', key, e.message); }
  }
  sent._track = track;
  console.log('follow-ups sent', upd, 'tracked', Object.keys(track).length);
  try { await labStep(labCands, labPx); } catch (e) { console.log('cloud lab fail', e.message); }
  fs.writeFileSync('sent.json', JSON.stringify(sent));
  console.log('brain rejected', rejected, '| open signals', found, 'pushed', pushed, 'failed', fails);
  if (fails > jobs.length / 2) throw new Error('too many failed requests: ' + fails + '/' + jobs.length);
}

// ---- main: one scan, or (LOOPMIN set) a scan every 5 minutes for up to LOOPMIN minutes, saving to GitHub after each scan ----
const LOOPMIN = +(process.env.LOOPMIN || 0), STEPMIN = +(process.env.STEPMIN || 5);
function sh(c) { return require('child_process').execSync(c, { stdio: 'pipe' }).toString(); }
function saveToGit() {   // only used in loop mode; the normal run is saved by the workflow's own save step
  try {
    sh('git config user.name "scanner" && git config user.email "scanner@users.noreply.github.com"');
    sh('git add sent.json cloudlab.json cloudlab.md');
    try { sh('git diff --cached --quiet'); return; } catch (e) {}
    sh('git commit -m "scan update"');
    for (let i = 0; i < 4; i++) { try { sh('git pull --rebase'); sh('git push'); return; } catch (e) { try { sh('git rebase --abort'); } catch (x) {} } }
    console.log('git push failed, will retry next scan');
  } catch (e) { console.log('git save fail', String(e.message).slice(0, 120)); }
}
(async () => {
  const t0 = Date.now();
  if (!LOOPMIN) {
    try { await runOnce(); } catch (e) { console.error(e.message); process.exit(1); }
    return;
  }
  let n = 0, bad = 0;
  while (true) {
    const a = Date.now();
    try { await runOnce(); bad = 0; } catch (e) { bad++; console.log('scan failed:', e.message); }
    n++; saveToGit();
    if (bad >= 5) { console.log('5 failed scans in a row, stopping'); process.exit(1); }
    const wait = Math.max(30000, STEPMIN * 60000 - (Date.now() - a));
    if (Date.now() + wait + 90000 > t0 + LOOPMIN * 60000) break;
    await new Promise(r => setTimeout(r, wait));
  }
  console.log('loop done, scans:', n, 'minutes:', Math.round((Date.now() - t0) / 60000));
  // a healthy long run may start the next one (see the workflow); a quick crash must never do that
  if (Date.now() - t0 > 60 * 60000) fs.writeFileSync('.chain_ok', '1');
})();
