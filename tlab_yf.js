// Cloud Lab for Forex / Commodity / Stock using Yahoo Finance data (Binance Futures is blocked on GitHub servers). Paper test only, runs on GitHub, the app can stay closed.
// Yahoo has no 4h candles, so 1h candles are grouped into 4h blocks (UTC). Stocks only trade in market hours, so a stock 4h block can be shorter.
// Same Trend engine and same settings as the crypto Cloud Lab (scan3.js). 4h signals only, 3 stars and above, fee and slippage included (forex 0.04%, commodities 0.08%, stocks 0.15% per round trip).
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

// ================= Forex / Stock Cloud Lab =================
const YH = ['https://query1.finance.yahoo.com', 'https://query2.finance.yahoo.com'];
const FILE = process.env.TLAB_FILE || 'cloudlab_yf.json', MDFILE = process.env.TLAB_MD || 'cloudlab_yf.md';
const LABFEE = 0.003, LABMAX = 20, LABDAYS = 7, LABMIN = +(process.env.LABMIN || 3);
const UNI = {
  forex: [['GC=F','GOLD','c'],['SI=F','SILVER','c'],['PL=F','PLATINUM','c'],['HG=F','COPPER','c'],['CL=F','WTI OIL','c'],['BZ=F','BRENT OIL','c'],['NG=F','NAT GAS','c'],
          ['EURUSD=X','EURUSD','f'],['GBPUSD=X','GBPUSD','f'],['USDJPY=X','USDJPY','f'],['AUDUSD=X','AUDUSD','f'],['USDCAD=X','USDCAD','f']],
  stock: ['AAPL','MSFT','NVDA','TSLA','AMZN','GOOGL','META','AMD','NFLX','SPY','QQQ','COIN','PLTR','JPM','XOM','BA','DIS','V','WMT','INTC'].map(x => [x, x, 's'])
};
const FEEK = { f: 0.0004, c: 0.0008, s: 0.0015 }, KIND = {};
Object.keys(UNI).forEach(m => UNI[m].forEach(u => KIND[u[0]] = u[2]));
const LASTPX = {}, LASTT = {};
let FERR = '';
async function yget(sym, qs) {
  const errs = [];
  for (const h of YH) {
    try {
      const r = await fetch(h + '/v8/finance/chart/' + encodeURIComponent(sym) + '?' + qs, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
      const txt = await r.text();
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + txt.replace(/\s+/g, ' ').slice(0, 70));
      const j = JSON.parse(txt), R = j && j.chart && j.chart.result && j.chart.result[0];
      if (!R || !R.timestamp) throw new Error('no data');
      return R;
    } catch (e) { errs.push(h.replace('https://', '') + ' ' + sym + ': ' + String(e && e.message || e).slice(0, 90)); }
  }
  FERR = errs.join(' | ').slice(0, 420);
  throw new Error(FERR);
}
function yrows(R) {   // [time ms, open, high, low, close, volume], skipping empty candles
  const ts = R.timestamp || [], q = (R.indicators && R.indicators.quote && R.indicators.quote[0]) || {}, out = [];
  for (let i = 0; i < ts.length; i++) {
    const o = q.open[i], h = q.high[i], l = q.low[i], c = q.close[i];
    if (o == null || h == null || l == null || c == null || !(c > 0)) continue;
    out.push([ts[i] * 1000, o, h, l, c, (q.volume && q.volume[i]) || 0]);
  }
  return out;
}
async function fklines(sym) {   // 1h candles grouped into 4h blocks (UTC), same shape as Binance klines
  const R = await yget(sym, 'interval=1h&range=2y'), r = yrows(R), H = 14400000, out = [];
  let cur = null;
  for (const x of r) {
    const b = Math.floor(x[0] / H) * H;
    if (!cur || cur[0] !== b) { cur = [b, x[1], x[2], x[3], x[4], x[5], b + H - 1, 0, 0, 0]; out.push(cur); }
    else { cur[2] = Math.max(cur[2], x[2]); cur[3] = Math.min(cur[3], x[3]); cur[4] = x[4]; cur[5] += x[5]; }
  }
  if (r.length) { LASTT[sym] = r[r.length - 1][0]; LASTPX[sym] = (R.meta && +R.meta.regularMarketPrice > 0) ? +R.meta.regularMarketPrice : r[r.length - 1][4]; }
  return out.slice(-600);
}
function starsOf(r) {   // same as the crypto Cloud Lab: only 4h is scanned, so agreement across timeframes is 1 and 7 stars cannot happen
  const b = r.score < 30 ? 1 : r.score < 45 ? 2 : r.score < 60 ? 3 : r.score < 75 ? 4 : 5;
  if (b < 5) return b;
  return (r.adx >= 25 && r.vr >= 1.5 && r.age <= 1) ? 6 : 5;
}
async function scanSym(sym, base, mk) {
  const now = Date.now(), k = await fklines(sym);
  const bars = k.filter(x => x[6] < now).map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5], bv: 0, i: 0 }));
  if (bars.length < 250) return null;
  bars.forEach((b, i) => b.i = i);
  const cl = k.map(x => +x[4]), e50 = kEma(cl, 50), bull = {}, bear = {};
  for (let i = 0; i < k.length; i++) { if (k[i][6] >= now) continue; bull[k[i][0]] = cl[i] > e50[i]; bear[k[i][0]] = cl[i] < e50[i]; }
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
  return { mk, sym, base, tf: '4h', dir: st.dir, e: st.avgEnt, sl: st.sl, tp1: st.tp1, age, score, vr, adx, bt: bE.t };
}

let LAB = { tr: [], sumDay: '', chk: 0, status: {} };
function tlOk(t) {
  return t && typeof t === 'object' && (t.mk === 'forex' || t.mk === 'stock') && (t.dir === 1 || t.dir === -1) && t.e > 0 && t.sl > 0 && t.tp > 0 &&
    isFinite(t.e + t.sl + t.tp + t.t0) && typeof t.sym === 'string' && (t.st !== 'closed' || (typeof t.R === 'number' && isFinite(t.R) && isFinite(t.t1)));
}
function load() {
  try { const z = JSON.parse(fs.readFileSync(FILE, 'utf8')); if (z && Array.isArray(z.tr)) LAB = { tr: z.tr.filter(tlOk), sumDay: z.sumDay || '', chk: +z.chk || 0, status: z.status || {} }; } catch (e) {}
}
function labLog(cands) {
  const have = {}, openN = { forex: 0, stock: 0 }; let added = 0;
  LAB.tr.forEach(t => { have[t.key] = 1; if (t.st === 'open') openN[t.mk]++; });
  for (const s of cands) {
    if (s.age > 1 || openN[s.mk] >= LABMAX) continue;
    const st = starsOf(s);
    if (st < LABMIN) continue;
    const key = s.mk + '|' + s.sym + '|' + s.dir + '|' + s.tf + '|' + s.bt;
    if (have[key]) continue;
    const px = s.px, risk = Math.abs(px - s.sl), rew = Math.abs(s.tp1 - px);
    if (!(px > 0) || !(risk > 0) || !(rew > 0)) continue;
    if (s.dir > 0 ? (px <= s.sl || px >= s.tp1) : (px >= s.sl || px <= s.tp1)) continue;
    LAB.tr.push({ fee: FEEK[KIND[s.sym]] || LABFEE, key, mk: s.mk, sym: s.sym, coin: s.base, tf: s.tf, dir: s.dir, e: px, sl: s.sl, tp: s.tp1, stars: st, score: Math.round(s.score), t0: Date.now(), st: 'open', last: px });
    have[key] = 1; openN[s.mk]++; added++;
  }
  return added;
}
function labClose(t, why, xp) {
  const g = (xp - t.e) * t.dir, risk = Math.abs(t.e - t.sl);
  t.st = 'closed'; t.why = why; t.x = xp; t.R = +(g / risk - (t.fee || LABFEE) * t.e / risk).toFixed(3); t.t1 = Date.now();
}
async function labCheck() {
  const open = LAB.tr.filter(t => t.st === 'open'), bySym = {};
  open.forEach(t => (bySym[t.sym] = bySym[t.sym] || []).push(t));
  let closed = 0;
  for (const sym of Object.keys(bySym)) {
    const ts = bySym[sym], t0 = Math.min(...ts.map(t => t.t0));
    let k, ok = true; try { k = yrows(await yget(sym, 'interval=15m&period1=' + Math.floor(t0 / 1000) + '&period2=' + (Math.floor(Date.now() / 1000) + 3600))); } catch (e) { ok = false; }
    if (!ok || !Array.isArray(k) || !k.length) {   // no data: keep the trade open, but never forever
      for (const t of ts) if (Date.now() - t.t0 > (LABDAYS + 2) * 864e5) { labClose(t, 'TIME', t.last); closed++; }
      continue;
    }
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
function labVerdict(o, cl) {   // strict: 100+ trades and a safe lower bound above zero (trades on correlated stocks are not independent)
  const n = o.n; let sd = 0; (cl || []).forEach(x => sd += (x.R - o.avg) * (x.R - o.avg)); sd = n > 1 ? Math.sqrt(sd / (n - 1)) : 0;
  const lb = o.avg - 1.96 * sd / Math.sqrt(Math.max(n, 1));
  if (n < 100) return 'Only ' + n + ' closed trade' + (n === 1 ? '' : 's') + '. Too few to conclude anything. Need 100+, and many trades are related (stocks move together).';
  if (o.pf >= 1.15 && lb > 0) return 'Positive after fees (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R, safe lower bound ' + lb.toFixed(2) + 'R). Still only paper. Test more before any real money.';
  return 'NOT proven (PF ' + o.pf.toFixed(2) + ', avg ' + o.avg.toFixed(2) + 'R, safe lower bound ' + lb.toFixed(2) + 'R). Do not trade real money on this.';
}
function labMd() {
  const f = v => (v >= 0 ? '+' : '') + v.toFixed(2);
  let m = '# Cloud Lab: Forex, Commodity and Stock (Yahoo data, paper trades, no real money)\n\n';
  const S = LAB.status || {};
  m += S.ok ? 'Last run OK: ' + S.nForex + ' Forex/Commodity and ' + S.nStock + ' Stock symbols scanned. Stocks trade only in market hours.\n\n' : 'Last run FAILED: ' + (S.err || 'unknown') + '\n\n';
  for (const mk of ['forex', 'stock']) {
    const cl = LAB.tr.filter(t => t.mk === mk && t.st === 'closed'), op = LAB.tr.filter(t => t.mk === mk && t.st === 'open'), o = labStat(cl);
    m += '## ' + (mk === 'forex' ? 'Forex' : 'Stock') + '\n\n' + labVerdict(o, cl) + '\n\n| Closed | Win | Avg R | PF | Open |\n|---|---|---|---|---|\n| ' + o.n + ' | ' + (o.n ? o.win + '%' : '-') + ' | ' + (o.n ? f(o.avg) : '-') + ' | ' + (o.n ? (o.pf >= 99 ? 'inf' : o.pf.toFixed(2)) : '-') + ' | ' + op.length + ' |\n\n';
  }
  return m + 'Fees are included. Not tested before. No real money until 100+ closed trades are profitable after fees.\n';
}
async function ntfyUpdate(title, message, tags) {
  if (!TOPIC) return;
  const body = { topic: TOPIC, title, message, priority: 3, tags: tags || ['bell'] };
  if (APP_URL) body.click = APP_URL;
  const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}
async function labSummary(now) {
  const ist = new Date(now + 19800000), day = ist.toISOString().slice(0, 10);
  if (LAB.sumDay === day || ist.getUTCHours() < 23) return;
  const cl = LAB.tr.filter(t => t.st === 'closed'), today = cl.filter(t => new Date(t.t1 + 19800000).toISOString().slice(0, 10) === day), q = labStat(today), o = labStat(cl);
  const msg = 'Forex/Stock Cloud Lab (Yahoo). Today: ' + today.length + ' closed' + (today.length ? ', ' + (q.sum >= 0 ? '+' : '') + q.sum.toFixed(2) + 'R' : '') + '. Open: ' + LAB.tr.filter(t => t.st === 'open').length + '.\nAll time: ' + o.n + ' closed' + (o.n ? ', win ' + o.win + '%, avg ' + (o.avg >= 0 ? '+' : '') + o.avg.toFixed(2) + 'R' : '') + '.\n' + labVerdict(o, cl) + '\nPaper only. No real money.';
  await ntfyUpdate('Cloud Lab Forex/Stock summary', msg, ['chart_with_upwards_trend']);
  LAB.sumDay = day;
}
function save() {
  fs.writeFileSync(FILE, JSON.stringify({ sumDay: LAB.sumDay, chk: LAB.chk, status: LAB.status, tr: LAB.tr.slice(-600) }));
  fs.writeFileSync(MDFILE, labMd());
}
async function runOnce() {
  const S3 = { adx:15,don:40,ema:200,use4h:false,sl:3,tp1:1.5,tp2:12,trail:2,vol:0,body:1,slc:false,ext:8,run:8,wick:0,sup:0,cfm:0,rev:2,brain:0,strat:3 };   // same as the crypto Cloud Lab
  Object.keys(S3).forEach(k => K[k] = S3[k]);
  load();
  const now = Date.now(); let nF = 0, nS = 0, found = 0, fails = 0, cands = [];
  try {
    const pick = { forex: UNI.forex.map(u => ({ sym: u[0], base: u[1] })), stock: UNI.stock.map(u => ({ sym: u[0], base: u[1] })) };
    nF = pick.forex.length; nS = pick.stock.length;
    console.log('forex', nF, 'stock', nS);
    const jobs = []; ['forex', 'stock'].forEach(m => pick[m].forEach(c => jobs.push([m, c])));
    let ix = 0;
    async function worker() {
      while (ix < jobs.length) {
        const [m, c] = jobs[ix++];
        try { const s = await scanSym(c.sym, c.base, m); if (s) { s.px = LASTPX[c.sym]; s.fresh = now - LASTT[c.sym] < 45 * 60000 && now - (s.bt + 14400000) < 10 * 3600000; if (s.fresh) { found++; cands.push(s); } } }
        catch (e) { fails++; if (fails < 5) console.log('fail', c.sym, e.message); }
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    console.log('open signals', found, 'failed', fails);
    LAB.status = { ok: fails <= jobs.length / 2, t: now, nForex: nF, nStock: nS, err: fails > jobs.length / 2 ? 'too many failed requests ' + fails + '/' + jobs.length + ' ' + FERR : '' };
  } catch (e) {
    LAB.status = { ok: false, t: now, nForex: 0, nStock: 0, err: String(e && e.message || e).slice(0, 420) };
    console.log('scan failed:', LAB.status.err);
  }
  const added = labLog(cands), closed = await labCheck();
  if (!LAB.status.ok && FERR && !LAB.status.err.includes(FERR)) LAB.status.err += ' | ' + FERR;
  try { await labSummary(now); } catch (e) { console.log('summary fail', e.message); }
  LAB.chk = now; save();
  console.log('cloud lab fx: added', added, 'closed', closed, 'open', LAB.tr.filter(t => t.st === 'open').length, 'total closed', LAB.tr.filter(t => t.st === 'closed').length, 'status', LAB.status.ok ? 'OK' : 'FAILED');
}
module.exports = { labLog, labCheck, labClose, labStat, starsOf, tlOk, runOnce, scanSym, get LAB() { return LAB; }, set LAB(v) { LAB = v; } };
if (require.main === module) runOnce().then(() => process.exit(0), e => { console.error(e.message); process.exit(0); });
