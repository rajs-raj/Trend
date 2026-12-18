// (quick check file, built from backtest.js)
// Research job: tests the Trend strategy on ~2 years of REAL Binance candles, many setting combinations,
// judged on 3 separate time periods AND on coins that were not used to pick the settings.
// Runs on GitHub Actions (manual button). Writes results.md and results.json to the repo.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com,https://api3.binance.com').split(',');
const TFLIST = (process.env.TFS || '4h,1h').split(',');
const NCOINS = +(process.env.NCOINS || 40);
const YEARS = +(process.env.YEARS || 2);
const NCOMBO = +(process.env.NCOMBO || 700);
const FEE = +(process.env.FEE || 0.15);          // percent per side, standard Binance spot fee
const TFMS = { '15m': 900000, '1h': 3600000, '4h': 14400000 };
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1 };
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
    if(sg===5){
      /* liquidity: sweep of a swing low/high, then structure break (BOS), with a fair value gap in between. Only bars <= i. */
      var PL5=3,sLv=NaN,sHv=NaN,slA=[],shA=[];
      for(i=0;i<n;i++){
        var j5=i-PL5;
        if(j5>=PL5){var iH=true,iL=true;for(q9=j5-PL5;q9<=j5+PL5;q9++){if(q9===j5)continue;if(h[q9]>=h[j5])iH=false;if(l[q9]<=l[j5])iL=false}
          if(iH)sHv=h[j5];if(iL)sLv=l[j5]}
        slA.push(sLv);shA.push(sHv);
      }
      for(i=12;i<n;i++){
        if(!(atr[i]>0))continue;
        var swB=-1,swS=-1,mx5,mn5,k5,fvB=false,fvS=false;
        for(q9=i-6;q9<i;q9++){
          if(slA[q9-1]===slA[q9-1]&&l[q9]<slA[q9-1]&&c[q9]>slA[q9-1])swB=q9;
          if(shA[q9-1]===shA[q9-1]&&h[q9]>shA[q9-1]&&c[q9]<shA[q9-1])swS=q9;
        }
        var bu5=false,be5=false;
        if(swB>=0){mx5=-Infinity;for(k5=swB;k5<i;k5++)if(h[k5]>mx5)mx5=h[k5];for(k5=swB+1;k5<=i;k5++)if(k5>=2&&l[k5]>h[k5-2])fvB=true;bu5=c[i]>mx5&&fvB&&c[i]>o[i]}
        if(swS>=0){mn5=Infinity;for(k5=swS;k5<i;k5++)if(l[k5]<mn5)mn5=l[k5];for(k5=swS+1;k5<=i;k5++)if(k5>=2&&h[k5]<l[k5-2])fvS=true;be5=c[i]<mn5&&fvS&&c[i]<o[i]}
        if(bu5&&!be5)raw[i]=1;else if(be5&&!bu5)raw[i]=-1;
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



const DEF = JSON.parse(JSON.stringify(K));
async function api(path) {
  let err;
  for (let round = 0; round < 2; round++) for (const h of HOSTS) {
    try { const r = await fetch(h + path); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + h); return await r.json(); }
    catch (e) { err = e; await new Promise(r => setTimeout(r, 300)); }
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
function btSim(B, feePct, coin) {
  var tr = [], t = null, ri = K.cap * K.risk / 100, fr = feePct / 100, i;
  function close(i, px, type) {
    var pnl = (px - t.avg) * t.dir * t.q, fees = (t.fin + px * t.q) * fr;
    tr.push({ coin: coin, eb: t.eb, et: B[t.eb].t, hold: i - t.eb, type: type, net: pnl - fees, r: (pnl - fees) / ri });
    t = null;
  }
  for (i = 0; i < B.length; i++) {
    var b = B[i];
    if (t && i > t.eb) {
      var d = t.dir, hi = b.h, lo = b.l, slHit, h2, sx;
      if (K.slc) {
        h2 = (d === 1 && hi >= t.tp2) || (d === -1 && lo <= t.tp2);
        slHit = !h2 && ((d === 1 && b.c <= t.sl) || (d === -1 && b.c >= t.sl)); sx = b.c;
      } else {
        slHit = (d === 1 && lo <= t.sl) || (d === -1 && hi >= t.sl);
        h2 = !slHit && ((d === 1 && hi >= t.tp2) || (d === -1 && lo <= t.tp2)); sx = t.sl;
      }
      var h1 = !slHit && !h2 && !t.be && ((d === 1 && hi >= t.tp1) || (d === -1 && lo <= t.tp1));
      if (slHit) close(i, sx, t.be ? 'TRAIL' : 'SL');
      else if (h2) close(i, t.tp2, 'TARGET');
      else {
        t.ext = d === 1 ? Math.max(t.ext, hi) : Math.min(t.ext, lo);
        if (h1) { t.be = true; t.sl = t.avg; }
        else if (t.be) { var tl = t.ext - d * b.katr * K.trail; if (d === 1 ? tl > t.sl : tl < t.sl) t.sl = tl; }
      }
    }
    if (b.ksig && !t) {
      var a = b.katr, dr = b.ksig, dist = b.kdist;
      if (!(dist > 0)) continue;
      var tq = ri / dist;
      t = { dir: dr, eb: i, avg: b.c, sl: b.c - dr * dist, tp1: b.c + dr * a * K.tp1, tp2: b.c + dr * a * K.tp2, q: tq, fin: b.c * tq, be: false, ext: b.c };
    }
  }
  return tr;
}
function stats(tr) {
  tr = tr.slice().sort((a, b) => a.et - b.et);
  var n = tr.length, net = 0, gw = 0, gl = 0, w = 0, eq = 0, pk = 0, dd = 0;
  for (const x of tr) {
    net += x.r; if (x.r > 0) { w++; gw += x.r; } else gl += -x.r;
    eq += x.r; if (eq > pk) pk = eq; if (pk - eq > dd) dd = pk - eq;
  }
  return { n, netR: +net.toFixed(1), pf: +(gl > 0 ? gw / gl : (gw > 0 ? 99 : 0)).toFixed(2), win: +(n ? w / n * 100 : 0).toFixed(1), ddR: +dd.toFixed(1), avgR: +(n ? net / n : 0).toFixed(3) };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const SPACE = {
  adx: [15, 20, 25, 30], don: [10, 20, 30, 40], ema: [50, 100, 200], use4h: [true, false],
  sl: [1.5, 2, 2.5, 3, 4], tp1: [0.75, 1, 1.5, 2, 3], tp2: [4, 6, 8, 12], trail: [2, 3, 4, 5],
  vol: [0, 1.2, 1.5, 2], body: [0, 0.6, 1.0], slc: [false, true],
  ext: [0, 0, 4, 6, 8], run: [0, 0, 4, 6, 8], wick: [0, 0, 0.35, 0.5], sup: [0, 0, 1, 2],
  cfm: [0, 0, 0, 1, 2, 4, 8, 15], rev: [0, 0, 0, 1, 2, 4, 8, 15], brain: [0, 0, 2, 3, 4], strat: [0, 0, 1, 2, 3, 4]
};
const PRESETS = {
  'Default (what the app uses now)': {},
  'Higher win rate preset': { vol: 1.2, adx: 25, tp1: 1 },
  'Candle confirm preset (any book pattern)': { cfm: 15 },
  'Candle warning preset (skip opposite pattern)': { rev: 15 },
  'Strategy 1: 1-2-3 reversal': { strat: 1 },
  'Strategy 2: EMA ribbon': { strat: 2 },
  'Strategy 3: POC retest': { strat: 3 },
  'Strategy 4: Sweep + reclaim': { strat: 4 },
  'Brain gate preset (hard rules + 3 of 4 soft checks)': { brain: 3 },
  'Brain gate strict (4 of 4)': { brain: 4 },
  'Chart-reading preset (no chasing, room to run, no rejection wick)': { ext: 5, run: 6, wick: 0.35, sup: 1.5 },
  'Big-move preset': { vol: 1.5, body: 0.8, adx: 22, sl: 3, tp1: 2.5, trail: 4, tp2: 12 },
  'Fewer stop-outs preset': { sl: 3.5, tp1: 2, trail: 4, tp2: 8 }
};
function setK(o) { Object.keys(DEF).forEach(k => K[k] = DEF[k]); Object.keys(o).forEach(k => K[k] = o[k]); }
function short(o) { return Object.keys(o).map(k => k + '=' + o[k]).join(' '); }

async function loadCoins() {
  const rows = await api('/api/v3/ticker/24hr');
  return rows.filter(r => /USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(0, NCOINS).map(r => r.symbol);
}
async function loadData(tf, syms) {
  const ms = TFMS[tf], total = Math.round(YEARS * 365 * 864e5 / ms), now = Date.now(), out = [];
  let qi = 0, fails = 0;
  async function worker() {
    while (qi < syms.length) {
      const sym = syms[qi++];
      try {
        const [k, k4] = await Promise.all([klines(sym, tf, total), klines(sym, '4h', Math.round(YEARS * 365 * 6 + 300))]);
        const bars = k.filter(x => x[6] < now).map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5], bv: +x[9], i: 0 }));
        bars.forEach((b, i) => b.i = i);
        const cl = k4.map(x => +x[4]), e50 = kEma(cl, 50), bull = {}, bear = {};
        for (let i = 0; i < k4.length; i++) { if (k4[i][6] >= now) continue; bull[k4[i][0]] = cl[i] > e50[i]; bear[k4[i][0]] = cl[i] < e50[i]; }
        if (bars.length > 300) out.push({ sym, bars, h4: { bull, bear } });
      } catch (e) { fails++; console.log('fail', sym, e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  console.log(tf + ': loaded ' + out.length + ' coins, ' + fails + ' failed');
  return out;
}
function runCombo(o, data) {
  setK(o);
  const trades = [];
  data.forEach((d, idx) => {
    if (!kuberCore(d.bars, d.h4)) return;
    const tr = btSim(d.bars, FEE, d.sym);   // FEE percent per side
    tr.forEach(t => { t.g = idx % 2; trades.push(t); });
  });
  setK({});
  return trades;
}
function evalTrades(trades, T0, T1) {
  const cut1 = T0 + (T1 - T0) / 3, cut2 = T0 + 2 * (T1 - T0) / 3;
  const sl = [[], [], []], A = [], B = [];
  trades.forEach(t => { (t.g === 0 ? A : B).push(t); });
  const slice = arr => { const s = [[], [], []]; arr.forEach(t => s[t.et < cut1 ? 0 : t.et < cut2 ? 1 : 2].push(t)); return s; };
  const sa = slice(A), sb = slice(B);
  return { all: stats(trades), A: stats(A), B: stats(B), sA: sa.map(stats), sB: sb.map(stats) };
}
const row = (n, r) => n + ' | all ' + r.all.n + ' trades, PF ' + r.all.pf + ', ' + r.all.netR + 'R, win ' + r.all.win + '%, DD ' + r.all.ddR + 'R';



// ===== SIGNAL QUALITY CHECK: do the app's score and stars really separate good signals from bad ones? =====
// Same score formula as the app (volume 30 + trend 20 + breakout size 15 + candle body 15 + coin record 20).
// Coin record uses ONLY trades of that coin that had already closed before the entry (no peeking).
// Question fixed in advance: do higher stars give better results? One test, no tuning.
const SKIP = +(process.env.SKIP || 40), NEW = +(process.env.NEW || 100);
const S3 = { adx:0,don:40,ema:200,use4h:false,sl:3,tp1:1.5,tp2:12,trail:2,vol:0,body:1,slc:false,ext:8,run:8,wick:0,sup:0,cfm:0,rev:2,brain:0,strat:3 };
function parts(b, B, i, dir, prior) {
  let avv = 0, c4 = 0; for (let q = Math.max(0, i - 20); q < i; q++) { avv += B[q].v; c4++; } avv = c4 ? avv / c4 : 0;
  const vr = avv > 0 ? b.v / avv : 0, adx = b.kadx || 0;
  const mg = b.katr > 0 ? (b.c - (dir > 0 ? b.kbu : b.kbl)) * dir / b.katr : 0, bd = b.katr > 0 ? Math.abs(b.c - b.o) / b.katr : 0;
  let gp = 0, gl = 0; prior.forEach(x => { if (x.r > 0) gp += x.r; else gl -= x.r; });
  const cn = prior.length, cpf = gl > 0 ? gp / gl : (gp > 0 ? 99 : 0);
  const pv = vr >= 2.5 ? 30 : vr >= 1.5 ? 22 : vr >= 1.1 ? 12 : 0, pa = adx >= 30 ? 20 : adx >= 25 ? 15 : adx >= 20 ? 9 : 3, pm = mg >= .6 ? 15 : mg >= .3 ? 10 : mg >= .1 ? 5 : 0, pb = bd >= 1 ? 15 : bd >= .7 ? 10 : bd >= .4 ? 5 : 0, pc = cn >= 5 ? (cpf >= 1.5 ? 20 : cpf >= 1.1 ? 12 : cpf >= 1 ? 6 : 0) : 6;
  const score = Math.max(0, Math.min(100, Math.round(pv + pa + pm + pb + pc)));
  return { score, vr, adx, mg, bd, cn, cpf, pv, pa, pm, pb, pc };
}
function starsOf(m) { const b = m.score < 30 ? 1 : m.score < 45 ? 2 : m.score < 60 ? 3 : m.score < 75 ? 4 : 5; if (b < 5) return b; return (m.adx >= 25 && m.vr >= 1.5) ? 6 : 5; }
function corr(x, y) { const n = x.length; if (n < 10) return 0; const mx = x.reduce((a, b) => a + b, 0) / n, my = y.reduce((a, b) => a + b, 0) / n; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; } return sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0; }
(async () => {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  P('# Signal quality check: do more stars mean better trades?');
  P('Generated ' + new Date().toISOString() + '. 4h POC-retest, hard stop 3 ATR, fee+slippage ' + FEE + '% per side, ' + YEARS + ' years. Coins ranked ' + (SKIP + 1) + ' to ' + (SKIP + NEW) + ' by volume today (never used for picking). Dead coins are missing, so results look a bit better than real.');
  P('Stars 1-5 come from the score (under 30, 30-44, 45-59, 60-74, 75+). 6 stars = 5 stars + ADX 25+ + volume 1.5x+. The 7-star rule needs 3 timeframes to agree and CANNOT be tested here.');
  P('Pass rule (fixed before looking): stars are useful only if (a) 4+ star trades have n >= 100, PF >= 1.15, and PF > 1 in all 3 periods, (b) their avg R is above the 1-2 star trades, and (c) score and result correlate positively by more than 2/sqrt(n).');
  let syms;
  if (process.env.MOCK) syms = null; else {
    const rows = await api('/api/v3/ticker/24hr');
    syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
      .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  }
  const data = process.env.MOCK ? require('./regime_mock.js')() : await loadData('4h', syms);
  P('Coins loaded: ' + data.length);
  let T0 = Infinity, T1 = 0; data.forEach(d => { T0 = Math.min(T0, d.bars[0].t); T1 = Math.max(T1, d.bars[d.bars.length - 1].t); });
  const cut1 = T0 + (T1 - T0) / 3, cut2 = T0 + 2 * (T1 - T0) / 3, per = t => t.et < cut1 ? 0 : t.et < cut2 ? 1 : 2;
  setK(S3);
  const all = []; let nodir = 0;
  data.forEach(d => {
    if (!kuberCore(d.bars, d.h4)) return;
    const tr = btSim(d.bars, FEE, d.sym).sort((a, b) => a.eb - b.eb);
    tr.forEach(t => {
      const b = d.bars[t.eb], dir = b.ksig; if (!dir) { nodir++; return; }
      const prior = tr.filter(x => x.eb + x.hold < t.eb);
      t.m = parts(b, d.bars, t.eb, dir, prior); t.stars = starsOf(t.m); all.push(t);
    });
  });
  setK({});
  if (process.env.MOCK === 'fake') { all.forEach((t, i) => { t.r = (t.m.score >= 60 ? 0.3 : -0.1) + ((i * 7919) % 100 - 50) / 100; }); }
  P('Trades: ' + all.length + (nodir ? ' (' + nodir + ' skipped, no direction)' : ''));
  const fmt = s => s.n + ' tr, PF ' + s.pf + ', avg ' + s.avgR + 'R, win ' + s.win + '%';
  const base = stats(all); P('\nAll trades: ' + fmt(base) + ', drawdown ' + base.ddR + 'R');
  P('\n## By stars');
  for (const n of [1, 2, 3, 4, 5, 6]) { const a = all.filter(t => t.stars === n); P('- ' + n + ' star: ' + fmt(stats(a)) + ' | periods PF ' + [0, 1, 2].map(p => stats(a.filter(t => per(t) === p)).pf).join(' / ')); }
  const hi = all.filter(t => t.stars >= 4), lo = all.filter(t => t.stars <= 2), sh = stats(hi), sl = stats(lo), ph = [0, 1, 2].map(p => stats(hi.filter(t => per(t) === p)));
  P('\n4+ stars: ' + fmt(sh) + ' | periods PF ' + ph.map(s => s.pf).join(' / '));
  P('1-2 stars: ' + fmt(sl));
  const c = corr(all.map(t => t.m.score), all.map(t => t.r)), thr = 2 / Math.sqrt(all.length);
  P('Correlation score vs result (R): ' + c.toFixed(3) + ' (needs > ' + thr.toFixed(3) + ' to count)');
  P('\n## Which parts of the score carry information? (avg R by part)');
  const comp = [['Volume points', 'pv'], ['Trend (ADX) points', 'pa'], ['Breakout size points', 'pm'], ['Candle body points', 'pb'], ['Coin record points', 'pc']];
  for (const [nm, k] of comp) {
    const vals = [...new Set(all.map(t => t.m[k]))].sort((a, b) => a - b);
    P('- ' + nm + ': ' + vals.map(v => { const a = all.filter(t => t.m[k] === v); return v + 'pt: n' + a.length + ' avg ' + stats(a).avgR + 'R'; }).join(' | ') + ' | corr ' + corr(all.map(t => t.m[k]), all.map(t => t.r)).toFixed(3));
  }
  const pass = sh.n >= 100 && sh.pf >= 1.15 && ph.every(s => s.pf > 1) && sh.avgR > sl.avgR && c > thr;
  P('\n## Verdict');
  P(pass ? 'PASS: higher stars did separate better trades from worse ones on this data. Still not proof for the future, and the 7-star rule is untested. Keep the Paper Lab running.' : 'FAIL or unclear: stars did NOT clearly separate good trades from bad ones. Treat stars as a rough checklist only, not as a reason to take bigger risk.');
  fs.writeFileSync('quality.md', lines.join('\n') + '\n');
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
