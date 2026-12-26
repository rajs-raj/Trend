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




const RDSRC = "/* ---------- RADAR indicator: trailing ATR band + BUY/SELL, Sideways mode, Reversal flags, Smart oscillator (-1..+1). NOT PROVEN. ----------\n   Pure maths. Input: bars B [{t,o,h,l,c,v}], cl = number of CLOSED bars (the last bar may still be forming).\n   Every marker is decided only from closed bars, so nothing on a closed bar changes later (no repaint). */\nvar RDP={atr:10,mult:2.0,warm:30,adx:14,adxLo:22,er:20,erLo:0.35,fl:20,flN:2,rg:20,rgMin:1.5,rgMax:7,osc:21,oscS:3,oscK:1.5,ext:0.6,rsi:14,rvX:0.75,gap:3,rgGap:6,rvGap:8,rgHold:20};\nfunction rdTanh(x){if(x>20)return 1;if(x<-20)return -1;var e=Math.exp(2*x);return (e-1)/(e+1)}\nfunction rdCompute(B,cl,fee){\n  var n=B.length,P=RDP,i,j;\n  if(!B||n<60)return null;\n  if(!(cl>0)||cl>n)cl=n;\n  fee=(fee>=0&&isFinite(fee))?fee:0.0005;\n  for(i=0;i<n;i++){var q=B[i];if(!q||!isFinite(q.o)||!isFinite(q.h)||!isFinite(q.l)||!isFinite(q.c)||!(q.h>=q.l))return null}\n  var atr=[],st=[],dr=[],tr=[],pdm=[],mdm=[],str=[],spd=[],smd=[],dx=[],adx=[],er=[],osc=[],eo=[],rsi=[],sw=[],rHi=[],rLo=[],flp=[];\n  var a=0,fu=0,fl=0,pd=1,e21=0,k21=2/(P.osc+1),kS=2/(P.oscS+1),so=0;\n  var ag=0,al=0,sT=0,sP=0,sM=0,ax=0;\n  for(i=0;i<n;i++){\n    var b=B[i],pc=i?B[i-1].c:b.c;\n    var t=i?Math.max(b.h-b.l,Math.abs(b.h-pc),Math.abs(b.l-pc)):b.h-b.l;tr.push(t);\n    a=i<P.atr?(a*i+t)/(i+1):(a*(P.atr-1)+t)/P.atr;atr.push(a);\n    /* trailing band (Supertrend maths) */\n    var hl=(b.h+b.l)/2,up=hl+P.mult*a,lo=hl-P.mult*a;\n    if(i===0){fu=up;fl=lo;pd=1}\n    else{\n      fu=(up<fu||pc>fu)?up:fu;fl=(lo>fl||pc<fl)?lo:fl;\n      if(pd<0&&b.c>fu)pd=1;else if(pd>0&&b.c<fl)pd=-1;\n    }\n    dr.push(pd);st.push(pd>0?fl:fu);\n    flp.push(i>0&&dr[i]!==dr[i-1]?1:0);\n    /* ADX (Wilder) */\n    var upm=i?b.h-B[i-1].h:0,dnm=i?B[i-1].l-b.l:0,pm=(upm>dnm&&upm>0)?upm:0,mm=(dnm>upm&&dnm>0)?dnm:0;\n    var m=i<P.adx?i+1:P.adx;\n    sT=i<P.adx?(sT*i+t)/(i+1):(sT*(P.adx-1)+t)/P.adx;\n    sP=i<P.adx?(sP*i+pm)/(i+1):(sP*(P.adx-1)+pm)/P.adx;\n    sM=i<P.adx?(sM*i+mm)/(i+1):(sM*(P.adx-1)+mm)/P.adx;\n    var pdi=sT>0?100*sP/sT:0,mdi=sT>0?100*sM/sT:0,sdi=pdi+mdi,d=sdi>0?100*Math.abs(pdi-mdi)/sdi:0;\n    ax=i<P.adx?(ax*i+d)/(i+1):(ax*(P.adx-1)+d)/P.adx;adx.push(ax);\n    /* efficiency ratio */\n    if(i>=P.er){var net=Math.abs(b.c-B[i-P.er].c),pa=0;for(j=i-P.er+1;j<=i;j++)pa+=Math.abs(B[j].c-B[j-1].c);er.push(pa>0?net/pa:0)}else er.push(1);\n    /* RSI (Wilder) */\n    var ch=i?b.c-pc:0;\n    if(i<P.rsi){ag=(ag*i+(ch>0?ch:0))/(i+1);al=(al*i+(ch<0?-ch:0))/(i+1)}\n    else{ag=(ag*(P.rsi-1)+(ch>0?ch:0))/P.rsi;al=(al*(P.rsi-1)+(ch<0?-ch:0))/P.rsi}\n    rsi.push(al>0?100-100/(1+ag/al):(ag>0?100:50));\n    /* Smart oscillator: distance from the 21 EMA in ATR units, squashed to -1..+1, smoothed */\n    e21=i?e21+k21*(b.c-e21):b.c;\n    var ro=a>0?rdTanh((b.c-e21)/(P.oscK*a)):0;\n    so=i?so+kS*(ro-so):ro;osc.push(so);\n  }\n  /* range of the previous rg bars (does not include the bar itself) */\n  for(i=0;i<n;i++){\n    if(i<P.rg){rHi.push(NaN);rLo.push(NaN);continue}\n    var hh=-Infinity,ll=Infinity;\n    for(j=i-P.rg;j<i;j++){if(B[j].h>hh)hh=B[j].h;if(B[j].l<ll)ll=B[j].l}\n    rHi.push(hh);rLo.push(ll);\n  }\n  /* sideways state, with memory so it does not flicker */\n  var prev=false,cnt=[];\n  for(i=0;i<n;i++){\n    if(i<P.warm){sw.push(false);cnt.push(0);continue}\n    var fc=0;for(j=Math.max(1,i-P.fl+1);j<=i;j++)fc+=flp[j];\n    var c3=(adx[i]<P.adxLo?1:0)+(er[i]<P.erLo?1:0)+(fc>=P.flN?1:0);\n    cnt.push(c3);\n    prev=prev?(c3>=1):(c3>=2);\n    sw.push(prev);\n  }\n  /* trend signals: band flips, filtered by Sideways mode (a close outside the old range is a breakout and always passes) */\n  var raw=[],sig=[],lastS=-99,lastR=-99;\n  for(i=P.warm;i<cl;i++){\n    if(!flp[i])continue;\n    var d2=dr[i],e=B[i].c,sl=st[i],risk=Math.abs(e-sl);\n    var brk=isFinite(rHi[i])&&(d2>0?e>rHi[i]:e<rLo[i]);\n    var rec={i:i,t:B[i].t,d:d2,e:e,sl:sl,risk:risk,sw:sw[i],brk:brk,pass:!(sw[i]&&!brk)};\n    raw.push(rec);\n  }\n  raw.forEach(function(r){if(r.pass&&r.i-lastS>=P.gap&&r.risk>0){lastS=r.i;r.ok=true;sig.push(r)}});\n  /* sideways strategy: fade the edge of a real range. Needs a range between rgMin and rgMax ATR and a candle that closes back inside */\n  var rs=[];\n  for(i=P.warm;i<cl;i++){\n    if(!sw[i]||i-lastR<P.rgGap)continue;\n    var hi=rHi[i],lo2=rLo[i],h2=hi-lo2,A=atr[i],b2=B[i];\n    if(!isFinite(h2)||!(A>0)||h2<P.rgMin*A||h2>P.rgMax*A)continue;\n    /* a real range: both edges were touched in the window and the window did not drift */\n    var th=0,tl=0,q2;for(q2=i-P.rg;q2<i;q2++){if(B[q2].h>=hi-0.2*h2)th++;if(B[q2].l<=lo2+0.2*h2)tl++}\n    if(th<1||tl<1||Math.abs(B[i-1].c-B[i-P.rg].c)>0.5*h2)continue;\n    var mid=(hi+lo2)/2,dd=0;\n    if(b2.l<=lo2+0.15*h2&&b2.c>b2.o&&b2.c>lo2&&b2.c<mid)dd=1;\n    else if(b2.h>=hi-0.15*h2&&b2.c<b2.o&&b2.c<hi&&b2.c>mid)dd=-1;\n    if(!dd)continue;\n    var sl2=dd>0?Math.min(b2.l,lo2)-0.5*A:Math.max(b2.h,hi)+0.5*A,ee=b2.c,rk=Math.abs(ee-sl2);\n    if(!(rk>0))continue;\n    lastR=i;rs.push({i:i,t:b2.t,d:dd,e:ee,sl:sl2,tp:mid,tp2:dd>0?hi:lo2,risk:rk,hi:hi,lo:lo2});\n  }\n  /* oscillator turning points (diamonds). Known one bar later, drawn on the peak bar. */\n  var dia=[];\n  for(i=2;i<cl;i++){\n    if(osc[i-1]>=P.ext&&osc[i-1]>osc[i-2]&&osc[i]<osc[i-1])dia.push({i:i-1,ci:i,d:-1,v:osc[i-1]});\n    else if(osc[i-1]<=-P.ext&&osc[i-1]<osc[i-2]&&osc[i]>osc[i-1])dia.push({i:i-1,ci:i,d:1,v:osc[i-1]});\n  }\n  /* reversal flags: need 2 of 3 (extreme oscillator, RSI divergence, reversal candle) and a closing candle in the new direction */\n  var rev=[],lastV={'1':-99,'-1':-99};\n  function pat(i,d){\n    var b=B[i],p=B[i-1],body=Math.abs(b.c-b.o),rg=b.h-b.l;if(!(rg>0))return false;\n    var lw=Math.min(b.o,b.c)-b.l,uw=b.h-Math.max(b.o,b.c);\n    if(d>0)return (p.c<p.o&&b.c>b.o&&b.o<=p.c&&b.c>=p.o)||(lw>=2*body&&uw<=Math.max(body,0.1*rg)&&b.c>=b.l+0.6*rg);\n    return (p.c>p.o&&b.c<b.o&&b.o>=p.c&&b.c<=p.o)||(uw>=2*body&&lw<=Math.max(body,0.1*rg)&&b.c<=b.l+0.4*rg);\n  }\n  function div(i,d){\n    if(i<24)return false;\n    var k,w1=i-4,w2=i-24;\n    for(k=i-3;k<=i;k++){if(d>0?B[k].l<B[w1].l:B[k].h>B[w1].h)w1=k}\n    for(k=i-23;k<=i-7;k++){if(d>0?B[k].l<B[w2].l:B[k].h>B[w2].h)w2=k}\n    if(d>0)return B[w1].l<B[w2].l&&rsi[w1]>rsi[w2]+2&&rsi[w2]<45;\n    return B[w1].h>B[w2].h&&rsi[w1]<rsi[w2]-2&&rsi[w2]>55;\n  }\n  for(i=P.warm;i<cl;i++){\n    for(var dv=1;dv>=-1;dv-=2){\n      var bb=B[i];if(dv>0?!(bb.c>bb.o):!(bb.c<bb.o))continue;\n      if(i-lastV[dv]<P.rvGap)continue;\n      var ex=(dv>0?Math.min(osc[i],osc[i-1],osc[i-2])<=-P.rvX:Math.max(osc[i],osc[i-1],osc[i-2])>=P.rvX);\n      var dg=div(i,dv),cd=pat(i,dv),sc=(ex?1:0)+(dg?1:0)+(cd?1:0);\n      if(sc>=2){lastV[dv]=i;rev.push({i:i,t:bb.t,d:dv,ex:ex,dg:dg,cd:cd,sc:sc})}\n    }\n  }\n  /* simulated stats (net of fees) so the user can see whether the filter helps on this chart. Not a proof. */\n  function ret(r,x){return ((x-r.e)*r.d/r.e-2*fee)*100}\n  function agg(L){var w=0,l=0,gw=0,gl=0,tot=0;L.forEach(function(x){tot+=x;if(x>0){w++;gw+=x}else{l++;gl+=-x}});return {n:L.length,win:L.length?100*w/L.length:0,pf:gl>0?gw/gl:(gw>0?9.99:0),net:tot}}\n  function exitFlip(r){for(var q=r.i+1;q<cl;q++)if(flp[q])return q;return -1}\n  var allR=[],fltR=[];\n  raw.forEach(function(r){var x=exitFlip(r);if(x<0)return;var v=ret(r,B[x].c);allR.push(v);if(r.ok)fltR.push(v)});\n  var rgR=[];\n  rs.forEach(function(r){\n    var xp=null,end=Math.min(cl-1,r.i+P.rgHold);\n    for(var q=r.i+1;q<=end;q++){\n      var bq=B[q];\n      if(r.d>0?bq.l<=r.sl:bq.h>=r.sl){xp=r.sl;break}\n      if(r.d>0?bq.h>=r.tp:bq.l<=r.tp){xp=r.tp;break}\n    }\n    if(xp==null){if(r.i+P.rgHold>cl-1)return;xp=B[end].c}\n    r.x=xp;rgR.push(ret(r,xp));\n  });\n  var rvH=0,rvN=0;\n  rev.forEach(function(r){\n    var A=atr[r.i];if(!(A>0)||r.i+10>cl-1)return;rvN++;\n    for(var q=r.i+1;q<=r.i+10;q++){\n      var up2=(B[q].h-B[r.i].c)/A,dn=(B[r.i].c-B[q].l)/A;\n      var good=r.d>0?up2:dn,bad=r.d>0?dn:up2;\n      if(good>=1&&bad<1){rvH++;break}if(bad>=1)break;\n    }\n  });\n  return {n:n,cl:cl,B:B,atr:atr,st:st,dr:dr,adx:adx,er:er,sw:sw,rHi:rHi,rLo:rLo,osc:osc,rsi:rsi,sig:sig,raw:raw,rs:rs,dia:dia,rev:rev,\n    stF:agg(fltR),stA:agg(allR),stR:agg(rgR),rv:{n:rvN,hit:rvN?100*rvH/rvN:0}};\n}\n";

// ===== STARS v3 DISCOVERY TEST (pre-registered: everything below was fixed BEFORE running) =====
// 15 yes/no checks with FIXED, untuned thresholds (no searching for a better threshold) + 4 PLACEBO checks (random coin flips that cannot predict anything).
// SELECTION data: group A coins AND trades from the first half of the 2 years.  CONFIRMATION data: group B coins AND trades from the second half. (No coin and no day is in both.)
// A check is SELECTED if on selection data: kept n>=100, kept PF>=1.15, kept avg R > removed avg R, bootstrap lower bound > 0 at 99.67% (because 15 checks are tested).
// A selected check is CONFIRMED only if on confirmation data: kept n>=60, kept PF>=1.15, kept avg R > removed avg R, and PF>1 in both halves of that data.
// Placebos show the false-alarm rate: if a placebo gets CONFIRMED, this test cannot be trusted.
// Stars v3 = 1 + number of CONFIRMED checks the trade passes; USEFUL only if avg R rises step by step on confirmation data and the top group has n>=40 and PF>=1.15.
const vm = require('vm');
const rdCtx = { Math, isFinite, Array, Object, Number }; vm.createContext(rdCtx);
vm.runInContext(RDSRC + '\nthis.rdCompute=rdCompute;', rdCtx);
const SKIP = +(process.env.SKIP || 140), NEW = +(process.env.NEW || 100);
const S3 = { adx:0,don:40,ema:200,use4h:false,sl:3,tp1:1.5,tp2:12,trail:2,vol:0,body:1,slc:false,ext:8,run:8,wick:0,sup:0,cfm:0,rev:2,brain:0,strat:3 };
const NAMES = ['C1 channel width >= 4.9', 'C2 ADX >= 15', 'C3 volume >= 1.5x average', 'C4 BTC 4h trend on trade side', 'C5 1D+4H+1H all on trade side', 'C6 at least 2 of 3 timeframes on trade side',
  'C7 RSI not stretched (long <= 65, short >= 35)', 'C8 signal candle body >= 60% of its range', 'C9 coin volatility ATR >= 1.5% of price', 'C10 price on trade side of EMA200', 'C11 not extended: within 3 ATR of EMA50',
  'C12 entry hour 12-20 UTC (US session)', 'C13 20-bar momentum on trade side', 'C14 weekday (not Sat/Sun UTC)', 'C15 volume rising (5-bar avg > 20-bar avg)', 'P1 placebo', 'P2 placebo', 'P3 placebo', 'P4 placebo'];
const NREAL = 15;
let sd = 12345; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
function boot(a, b, N) { const out = []; for (let k = 0; k < N; k++) { let sa = 0, sb = 0; for (let i = 0; i < a.length; i++) sa += a[(rnd() * a.length) | 0]; for (let i = 0; i < b.length; i++) sb += b[(rnd() * b.length) | 0]; out.push(sa / a.length - sb / b.length); } return out.sort((x, y) => x - y); }
// causal side lookup: direction of the Radar band on the last candle of this timeframe that was CLOSED by time T
function sideSeries(bars) {
  const clean = bars.filter(x => x && isFinite(x.o) && isFinite(x.h) && isFinite(x.l) && isFinite(x.c) && x.h >= x.l);
  if (clean.length < 80 || clean.length !== bars.length) return null;
  const rd = rdCtx.rdCompute(bars, bars.length, 0.0005); if (!rd || !rd.dr) return null;
  return rd.dr;
}
function sideAt(bars, dr, ms, T) { // last bar with open+ms <= T
  if (!dr) return 0; let lo = 0, hi = bars.length - 1, ix = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (bars[m].t + ms <= T) { ix = m; lo = m + 1; } else hi = m - 1; }
  if (ix < 0) return 0; const d = dr[ix]; return d > 0 ? 1 : d < 0 ? -1 : 0;
}
async function loadExtra(sym) {
  const mk = k => k.filter(x => x[6] < Date.now()).map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] }));
  const d1 = await klines(sym, '1d', Math.round(YEARS * 365 + 200));
  const h1 = await klines(sym, '1h', Math.round(YEARS * 365 * 24 + 200));
  const h4 = await klines(sym, '4h', Math.round(YEARS * 365 * 6 + 200));
  const o = { d1: mk(d1), h1: mk(h1), h4: mk(h4) };
  o.d1d = sideSeries(o.d1); o.h1d = sideSeries(o.h1); o.h4d = sideSeries(o.h4);
  return o;
}
function rsiArr(cl, n) { const g = [NaN], l = [NaN]; for (let i = 1; i < cl.length; i++) { const d = cl[i] - cl[i - 1]; g.push(d > 0 ? d : 0); l.push(d < 0 ? -d : 0); } const ag = kRma(g, n), al = kRma(l, n); return cl.map((_, i) => { if (!(ag[i] === ag[i]) || !(al[i] === al[i])) return NaN; return al[i] === 0 ? 100 : 100 - 100 / (1 + ag[i] / al[i]); }); }
(async () => {
  const lines = [], P = s => { console.log(s); lines.push(s); };
  P('# Stars v3 discovery test');
  P('Generated ' + new Date().toISOString() + '. 4h POC-retest strategy, stop 3 ATR, fee+slippage ' + FEE + '% per side, ' + YEARS + ' years, coins ranked ' + (SKIP + 1) + ' to ' + (SKIP + NEW) + ' by volume today (never used for picking anything). Dead coins are missing and thin coins cost more slippage in real life, so real results can be worse.');
  P('Rules fixed before running. Selection = group A coins in the first half of time. Confirmation = group B coins in the second half. 15 real checks + 4 placebos.');
  const rows = await api('/api/v3/ticker/24hr');
  const syms = rows.filter(r => /USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0)
    .sort((a, b) => +b.quoteVolume - +a.quoteVolume).slice(SKIP, SKIP + NEW).map(r => r.symbol);
  const data = await loadData('4h', syms);
  P('Coins loaded: ' + data.length + ' of ' + syms.length + (data.length < 100 ? '  (SMALL SAMPLE: treat results with extra caution)' : ''));
  const btc = await loadExtra('BTCUSDT'); const bcl = btc.h4.map(x => x.c), be = kEma(bcl, 50);
  const btcSide = T => { let lo = 0, hi = btc.h4.length - 1, ix = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (btc.h4[m].t + H4MS <= T) { ix = m; lo = m + 1; } else hi = m - 1; } if (ix < 0 || !(be[ix] === be[ix])) return 0; return bcl[ix] > be[ix] ? 1 : bcl[ix] < be[ix] ? -1 : 0; };
  let T0 = Infinity, T1 = 0; data.forEach(d => { T0 = Math.min(T0, d.bars[0].t); T1 = Math.max(T1, d.bars[d.bars.length - 1].t); });
  const mid = T0 + (T1 - T0) / 2, q3 = mid + (T1 - mid) / 2, half = t => t.et < mid ? 0 : 1;
  setK(S3); const all = []; let ci = 0, exFail = 0;
  for (const d of data) {
    const idx = ci++; if (!kuberCore(d.bars, d.h4)) continue;
    const tr = btSim(d.bars, FEE, d.sym); if (!tr.length) continue;
    let ex = null; try { ex = await loadExtra(d.sym); } catch (e) { exFail++; console.log('extra fail', d.sym, e.message); }
    const B = d.bars, cl = B.map(x => x.c), e50 = kEma(cl, 50), e200 = kEma(cl, 200), rs = rsiArr(cl, 14);
    tr.forEach(t => {
      const b = B[t.eb], dir = b.ksig; if (!dir) return;
      t.g = idx % 2; const T = b.t + H4MS, i = t.eb, m = [];
      let w = NaN; if (i >= 40 && b.katr > 0) { let hi = -Infinity, lo = Infinity; for (let j = i - 40; j < i; j++) { hi = Math.max(hi, B[j].h); lo = Math.min(lo, B[j].l); } w = (hi - lo) / b.katr >= 4.9 ? 1 : 0; } m.push(w);
      m.push(b.kadx === b.kadx ? (b.kadx >= 15 ? 1 : 0) : NaN);
      let va = NaN; if (i >= 20) { let s = 0; for (let j = i - 20; j < i; j++) s += B[j].v; const av = s / 20; if (av > 0) va = b.v / av >= 1.5 ? 1 : 0; } m.push(va);
      const bs = btcSide(T); m.push(bs === 0 ? NaN : (bs === dir ? 1 : 0));
      if (ex && ex.d1d && ex.h1d && ex.h4d) {
        const s3 = [sideAt(ex.d1, ex.d1d, 86400000, T), sideAt(ex.h4, ex.h4d, H4MS, T), sideAt(ex.h1, ex.h1d, 3600000, T)];
        const cnt = s3.filter(x => x === dir).length, unk = s3.some(x => x === 0);
        m.push(unk ? NaN : (cnt === 3 ? 1 : 0)); m.push(unk ? NaN : (cnt >= 2 ? 1 : 0));
      } else { m.push(NaN); m.push(NaN); }
      m.push(rs[i] === rs[i] ? ((dir === 1 ? rs[i] <= 65 : rs[i] >= 35) ? 1 : 0) : NaN);                         // C7
      const rg = b.h - b.l; m.push(rg > 0 ? ((Math.abs(b.c - b.o) / rg >= 0.6 && (b.c - b.o) * dir > 0) ? 1 : 0) : NaN); // C8
      m.push(b.katr > 0 && b.c > 0 ? (b.katr / b.c >= 0.015 ? 1 : 0) : NaN);                                      // C9
      m.push(e200[i] === e200[i] && i >= 200 ? ((b.c - e200[i]) * dir > 0 ? 1 : 0) : NaN);                         // C10
      m.push(e50[i] === e50[i] && b.katr > 0 ? (Math.abs(b.c - e50[i]) / b.katr <= 3 ? 1 : 0) : NaN);             // C11
      const hr = new Date(b.t + H4MS).getUTCHours(); m.push(hr >= 12 && hr < 20 ? 1 : 0);                         // C12
      m.push(i >= 20 ? ((b.c - B[i - 20].c) * dir > 0 ? 1 : 0) : NaN);                                             // C13
      const wd = new Date(b.t + H4MS).getUTCDay(); m.push(wd === 0 || wd === 6 ? 0 : 1);                           // C14
      if (i >= 20) { let s5 = 0, s20 = 0; for (let j = i - 4; j <= i; j++) s5 += B[j].v; for (let j = i - 19; j <= i; j++) s20 += B[j].v; m.push(s5 / 5 > s20 / 20 ? 1 : 0); } else m.push(NaN); // C15
      for (let q = 0; q < 4; q++) m.push(rnd() < 0.5 ? 1 : 0);                                                     // placebos
      t.m = m; all.push(t);
    });
  }
  setK({});
  P('Extra data failures (1d/1h): ' + exFail);
  const fmt = s => s.n + ' tr, PF ' + s.pf + ', avg ' + s.avgR + 'R, win ' + s.win + '%';
  const SEL = all.filter(t => t.g === 0 && half(t) === 0), CON = all.filter(t => t.g === 1 && half(t) === 1);
  P('\nAll trades: ' + fmt(stats(all)));
  P('Selection data (A coins, first half): ' + fmt(stats(SEL)));
  P('Confirmation data (B coins, second half): ' + fmt(stats(CON)));
  const confirmed = [], placeboHits = [];
  NAMES.forEach((nm, k) => {
    const part = g => { const ok = g.filter(t => t.m[k] === t.m[k]); return { keep: ok.filter(t => t.m[k] === 1), drop: ok.filter(t => t.m[k] === 0) }; };
    const a = part(SEL), b = part(CON), ska = stats(a.keep), sra = stats(a.drop), skb = stats(b.keep), srb = stats(b.drop);
    let lo = NaN; if (a.keep.length > 20 && a.drop.length > 20) { const d = boot(a.keep.map(t => t.r), a.drop.map(t => t.r), 5000); lo = d[Math.floor(0.0033 * d.length)]; }
    const sel = ska.n >= 100 && ska.pf >= 1.15 && ska.avgR > sra.avgR && lo > 0;
    const ph = [0, 1].map(h => stats(b.keep.filter(t => (t.et < q3) === (h === 0))));
    const conf = sel && skb.n >= 60 && skb.pf >= 1.15 && skb.avgR > srb.avgR && ph.every(s => s.pf > 1);
    P('\n## ' + nm);
    P('- selection keeps: ' + fmt(ska) + ' | removes: ' + fmt(sra) + ' | gain lower bound (99.67%): ' + (lo === lo ? lo.toFixed(3) : 'n/a') + 'R -> ' + (sel ? 'selected' : 'not selected'));
    P('- confirmation keeps: ' + fmt(skb) + ' | removes: ' + fmt(srb) + ' -> ' + (conf ? 'CONFIRMED' : (sel ? 'not confirmed' : 'n/a')));
    if (conf) { if (k < NREAL) confirmed.push(k); else placeboHits.push(k); }
  });
  P('\n## Placebo control');
  P(placeboHits.length ? 'WARNING: ' + placeboHits.length + ' placebo check(s) got CONFIRMED. This test is NOT reliable. Ignore any result below.' : 'No placebo passed (good: the test is not handing out false passes).');
  P('\n## Stars v3 (1 + number of confirmed checks passed), confirmation data only');
  if (!confirmed.length) P('No real check was confirmed, so there is nothing to build stars from.');
  else {
    P('Confirmed checks: ' + confirmed.map(k => NAMES[k]).join(' ; '));
    const grp = {}; CON.forEach(t => { if (!confirmed.every(k => t.m[k] === t.m[k])) return; const s = 1 + confirmed.filter(k => t.m[k] === 1).length; (grp[s] = grp[s] || []).push(t); });
    const keys = Object.keys(grp).map(Number).sort((a, b) => a - b), st = keys.map(k => stats(grp[k]));
    keys.forEach((k, i) => P('- ' + k + ' star: ' + fmt(st[i])));
    let mono = true; for (let i = 1; i < st.length; i++) if (!(st[i].avgR > st[i - 1].avgR)) mono = false;
    const top = st[st.length - 1];
    P('\nStars v3 USEFUL: ' + (keys.length >= 2 && mono && top.n >= 40 && top.pf >= 1.15 && !placeboHits.length ? 'YES' : 'NO') + ' (needs avg R rising step by step, top group n>=40 and PF>=1.15, no placebo pass).');
  }
  P('\n## Verdict');
  P(confirmed.length && !placeboHits.length ? 'CONFIRMED on different coins AND a different time period: ' + confirmed.map(k => NAMES[k]).join(' ; ') + '. This is the best evidence the past can give. The Paper Lab must still confirm it going forward. No real money until then.' : 'NOT proven: no real check passed both selection and confirmation. Stars stay a rough checklist only.');
  fs.writeFileSync('stars3.md', lines.join('\n') + '\n');
  console.log('done');
})().catch(e => { console.error(e); process.exit(1); });
