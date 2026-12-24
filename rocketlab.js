// Rocket Singh's desk in the Paper Lab. Pretend money only, no keys, no orders, public candles only.
// It watches ONE fixed rule (4h POC retest, stop 2 ATR, trail 2 ATR, last target 12 ATR, only with the BTC trend) on a coin list that is
// frozen on the first day, books every trade by the same code as the "Find a better version" exam in the app, and writes notes.
// Rocket never changes the rule and never blocks a trade. His opinion is written down before the result and counted later.
// Started by scan3.js after each scan. Writes rocketlab.json and rocketlab.md.
const fs = require('fs');
const HOSTS = (process.env.BINANCE_HOSTS || 'https://data-api.binance.vision,https://api.binance.com,https://api1.binance.com,https://api2.binance.com').split(',');
const OUT = process.env.RK_OUT || 'rocketlab.json', MD = OUT.replace(/json$/, 'md');
const TOPIC = process.env.NTFY_TOPIC || '', NTFY = process.env.NTFY_URL || 'https://ntfy.sh', APP_URL = process.env.APP_URL || '';
const NOW = () => +(process.env.RK_NOW || Date.now());
const MS4 = 14400000, WARM = 1200, MAXC = +(process.env.RK_COINS || 80);
const EXAM = { n: 347, avg: 0.14 };   // what this rule made in the exam, 25 Dec 2026
const EXC = ['BTC','ETH','BNB','XRP','ADA','LTC','BCH','LINK','XLM','TRX','ETC','DOGE','ATOM','DOT','AVAX','SOL','NEAR','FIL','UNI','AAVE','ALGO','VET','HBAR','XTZ','THETA','SAND','MANA','AXS','ICP','ZEC','DASH','CRV'];
const STABLE = { USDC:1,FDUSD:1,TUSD:1,USDP:1,DAI:1,BUSD:1,AEUR:1,EURI:1,EUR:1,USD1:1,XUSD:1,USDE:1,PYUSD:1,RLUSD:1,USDS:1,BFUSD:1,UST:1,GBP:1,TRY:1,BRL:1,ARS:1,WBTC:1,WBETH:1,PAXG:1,XAUT:1,U:1 };
/* ---- the engine: copied by the build from the app (index.html), not retyped ---- */
var H4MS=14400000,LABFEE=0.003,LABDAYS=7,K={cap:100,risk:0.5,don:40,ema:200,use4h:false,adx:15,sl:3,tp1:1.5,tp2:12,trail:2,dca:0,vol:0,body:1,coil:0,slm:false,swn:6,buf:0.25,slmin:0.8,slmax:2.5,slc:false,ext:8,run:8,wick:0,sup:0,cfm:0,rev:2,brain:0,strat:3,lev:5,xt:0,btcf:0},KDEF=JSON.parse(JSON.stringify(K)),BTCM={m:null};
function kEma(src,len){
  var a=2/(len+1),out=[],prev=NaN;
  for(var i=0;i<src.length;i++){var v=src[i];if(v!==v){out.push(NaN);continue}prev=prev!==prev?v:a*v+(1-a)*prev;out.push(prev)}
  return out;
}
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
function kFix(a){var last=NaN;return a.map(function(v){if(v===v)last=v;return last})}
function btcMap(k){var c=[],M={},e,i;k=k.filter(function(x){return +x[0]+144e5<=Date.now()});c=k.map(function(x){return +x[4]});e=kEma(c,50);k.forEach(function(x,i){M[+x[0]+144e5]=i<50?0:c[i]>e[i]?1:-1});return M}
function btcWay(B,i){if(!BTCM.m)return 0;var end=i+1<B.length?B[i+1].t:B[i].t+(i?B[i].t-B[i-1].t:0);return BTCM.m[Math.floor(end/144e5)*144e5]||0}
function kuberNative(B,H4x){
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
    if(K.btcf&&(bullS||bearS)){var bw0=btcWay(B,i);if(bw0!==1)bullS=false;if(bw0!==-1)bearS=false}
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
      var tmo=K.xt&&!slHit&&!hit2&&B[i].t-B[st.eBar+1].t>=6048e5;
      if(slHit||hit2||tmo){
        var px=slHit?sx:tmo?c[i]:st.tp2,pnl=(px-st.avgEnt)*dir;
        if(pnl>0)st.wins++;else if(pnl<0)st.losses++;
        st.status=tmo?'CLOSED AFTER 7 DAYS':hit2?'TARGET HIT 🎯':(st.beLocked?(pnl>0?'TRAIL STOP · PROFIT ✅':'STOPPED AT ENTRY 🛡️'):'STOP LOSS ❌');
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
        st.tp1=c[i]+dir*(atr[i]*K.tp1);st.tp2=c[i]+dir*(atr[i]*(K.xt?K.tp1:K.tp2));
        st.totalQty=riskAmt/dist;st.dist=dist;
        st.eBar=i;st.lastBar=i;st.active=true;st.dcaDone=false;st.beLocked=false;st.status='ACTIVE 🚀';st.atr=atr[i];st.eObj=bb;st.ext=c[i];
        bb.ksig=newBuy?1:-1;bb.kbr=brainCore(i,dr0);st.br=bb.kbr;bb.kdist=dist;bb.klv={sl:st.sl,tp2:st.tp2,e:c[i]};
      }
    }
  }
  return {st:st,n:n,warm:n<K.ema+30};
}
function lcWith(o,f){var b={},k;for(k in o){b[k]=K[k];K[k]=o[k]}try{return f()}finally{for(k in b)K[k]=b[k]}}
function lcSet(v){var o={};if(v.d)Object.keys(KDEF).forEach(function(k){if(k!=='cap'&&k!=='risk'&&k!=='lev')o[k]=KDEF[k]});if(v.o)Object.keys(v.o).forEach(function(k){o[k]=v.o[k]});o.strat=v.s;o.xt=v.x==='tp'?1:0;o.btcf=v.b?1:0;o.use4h=false;o.brain=0;return o}
function lcCoin(B,v,M){
  var out=[],i,m0=BTCM.m;if(!lcWith(lcSet(v),function(){BTCM.m=M;B.pn=null;try{return kuberNative(B,{bull:{},bear:{},ok:false})}finally{BTCM.m=m0}}))return out;
  for(i=K.ema+30;i<B.length-1;i++){var g=B[i].ksig;if(!g)continue;var c=B[i].c,a=B[i].katr,ds=B[i].kdist,e=B[i+1].o,sl=c-g*ds,t1=c+g*a*K.tp1,t2=c+g*a*K.tp2;if(!((e-sl)*g>0)||!((t1-e)*g>0))continue;
    out.push({i:i+1,d:g,e:e,sl:sl,t1:t1,t2:t2,t:B[i+1].t})}
  return out;
}
function lcTrade(B,i,d,e,sl,tp1,tp2,x){
  var risk=Math.abs(e-sl),j,b,be=false,ext=e,s=sl,px=NaN,end=-1,t0=B[i].t;
  for(j=i;j<B.length;j++){b=B[j];
    if(d>0?b.l<=s:b.h>=s){px=d>0?Math.min(b.o,s):Math.max(b.o,s);if(j===i&&(d>0?b.o<s:b.o>s))px=s;end=j;break}
    if(x==='tp'){if(d>0?b.h>=tp1:b.l<=tp1){px=tp1;end=j;break}if(b.t-t0>=LABDAYS*864e5){px=b.c;end=j;break}}
    else{if(d>0?b.h>=tp2:b.l<=tp2){px=tp2;end=j;break}
      ext=d>0?Math.max(ext,b.h):Math.min(ext,b.l);
      if(!be&&(d>0?b.h>=tp1:b.l<=tp1)){be=true;s=e}else if(be){var q=ext-d*b.katr*K.trail;if(d>0?q>s:q<s)s=q}}
  }
  if(end<0)return null;return {j:end,R:(px-e)*d/risk-LABFEE*e/risk};
}
/* ---- end of the copied part ---- */
const RULE = { s: 3, x: 'tr', b: 1, d: 1, o: { sl: 2, trail: 2, tp2: 12, adx: 15 } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path) {
  let err;
  for (const h of HOSTS) {
    try {
      const r = await fetch(h + path, { signal: AbortSignal.timeout(15000) });
      if (r.status === 429 || r.status === 418) { const e = new Error('Binance asked to slow down'); e.stop = true; throw e; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { err = e; if (e.stop) throw e; }
  }
  throw err;
}
/* every run starts at the same first candle, so a signal can never move because the window moved */
async function candles(sym, from, now) {
  const out = []; let s = from;
  for (let p = 0; p < 40; p++) {
    const k = await api('/api/v3/klines?symbol=' + sym + '&interval=4h&startTime=' + s + '&limit=1000');
    if (!Array.isArray(k)) throw new Error('no candles');
    for (const x of k) if (+x[0] <= now) out.push(x);
    if (k.length < 1000) break;
    s = +k[k.length - 1][0] + 1; await sleep(40);
  }
  return out;
}
const bar = x => ({ t: +x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] });
/* finished candles, plus the opening price of the running one (a trade enters there) */
function split(k, now) {
  const B = k.filter(x => +x[0] + MS4 <= now).map(bar), r = k.filter(x => +x[0] + MS4 > now)[0];
  return { B, live: r ? +r[4] : B.length ? B[B.length - 1].c : NaN, next: r ? { t: +r[0], o: +r[1], h: +r[1], l: +r[1], c: +r[1], v: 0 } : null };
}
/* the exam's own trade walk (lcTrade), plus the state of a trade that is still running. Finished candles only. */
function walk(B, i, d, e, sl, t1, t2, end) {
  const risk = Math.abs(e - sl); let be = false, s = sl, ext = e, best = 0, worst = 0;
  for (let j = i; j < B.length; j++) {
    const b = B[j], was = best; worst = Math.min(worst, ((d > 0 ? b.l : b.h) - e) * d / risk); best = Math.max(best, ((d > 0 ? b.h : b.l) - e) * d / risk);
    if (d > 0 ? b.l <= s : b.h >= s) return { j, be, s, best: was, worst, why: be ? 'TRAIL' : 'SL' };   /* the best price of the stop candle does not count: nobody knows which came first */
    if (d > 0 ? b.h >= t2 : b.l <= t2) return { j, be, s, best, worst, why: 'TARGET' };
    ext = d > 0 ? Math.max(ext, b.h) : Math.min(ext, b.l);
    if (!be && (d > 0 ? b.h >= t1 : b.l <= t1)) { be = true; s = e; }
    else if (be) { const q = ext - d * b.katr * 2; if (d > 0 ? q > s : q < s) s = q; }
  }
  return { j: -1, be, s, best, worst, why: '' };
}
/* ---- Rocket's chart reading, copied from his diary job (expert.js), with every reason counted the same ---- */
const FEATS = ['ema200', 'short', 'struct', 'rsi', 'sweep', 't4', 't1'];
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
async function opinion(sym, B, i, d) {
  const S = B.slice(Math.max(0, i - 500), i), k = await api('/api/v3/klines?symbol=' + sym + '&interval=1d&limit=500&endTime=' + (B[i].t - 1));
  const D = k.filter(x => +x[0] + 86400000 <= B[i].t).map(x => +x[4]), r = read(S, trendOf(D), trendOf(S.map(b => b.c)), {});
  if (!r) return { k: 'none' };
  return { k: r.sc * d >= 4 ? 'for' : r.sc * d <= -4 ? 'against' : 'unsure', sc: +(r.sc * d).toFixed(1) };
}
/* ---- numbers ---- */
function stat(L) {
  const n = L.length; let s = 0, w = 0, gp = 0, gl = 0; const W = {}, C = {};
  for (const t of L) { s += t.R; if (t.R > 0) { w++; gp += t.R; } else gl -= t.R; const k = Math.floor(t.t / 6048e5); W[k] = (W[k] || 0) + t.R; C[t.c] = (C[t.c] || 0) + t.R; }
  let q = 0; const m = n ? s / n : 0; for (const t of L) q += (t.R - m) ** 2; const se = n > 1 ? Math.sqrt(q / (n - 1) / n) : 0;
  return { n, w, win: n ? Math.round(100 * w / n) : 0, avg: +m.toFixed(3), sum: +s.toFixed(2), pf: gl > 0 ? +(gp / gl).toFixed(2) : (gp > 0 ? 99 : 0), se, W, C };
}
/* strength by weeks, because coins move together. Empty weeks count too. */
function weekT(st, a, z) {
  const v = []; for (let k = Math.floor(a / 6048e5); k <= Math.floor(z / 6048e5); k++) v.push(st.W[k] || 0);
  if (v.length < 4) return { t: 0, wk: v.length };
  const m = v.reduce((x, y) => x + y, 0) / v.length, sd = Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1));
  return { t: sd > 0 ? m / (sd / Math.sqrt(v.length)) : 0, wk: v.length };
}
const sR = x => (x >= 0 ? '+' : '') + x.toFixed(2) + 'R';
/* these limits were written before the first trade and must not be moved later */
function verdict(cl, start, now) {
  const s = stat(cl), w = weekT(s, start, now), cs = Object.values(s.C), half = cs.filter(x => x > 0).length * 2 > cs.length;
  if (s.n >= 20 && (w.t <= -2 || s.avg + 2.6 * s.se < 0)) return { k: 'bad', x: 'Losing, and by more than bad luck: ' + sR(s.avg) + ' each after ' + s.n + ' trades. The exam made ' + sR(EXAM.avg) + '. Do not use this rule.' };
  if (s.n < 20) return { k: 'wait', x: s.n + ' closed trade' + (s.n === 1 ? '' : 's') + '. Too early to say anything.' };
  if (s.n < 100) return { k: 'wait', x: s.n + ' of 100 trades for a first look. So far ' + sR(s.avg) + ' each, the exam made ' + sR(EXAM.avg) + '. This can still change a lot.' };
  if (s.n < 300) return { k: s.avg > 0 ? 'wait' : 'low', x: 'First look, ' + s.n + ' trades: ' + sR(s.avg) + ' each, the exam made ' + sR(EXAM.avg) + '. The final answer comes at 300 trades.' };
  if (s.avg > 0 && w.t >= 2 && half) return { k: 'good', x: 'Passed on live prices: ' + sR(s.avg) + ' each after ' + s.n + ' trades. That is strong evidence, not a promise.' };
  return { k: 'low', x: 'Not proven after ' + s.n + ' trades: ' + sR(s.avg) + ' each. No real money on this rule.' };
}
/* ---- notes: only what the candles show ---- */
const BT = { 1: 'rising', '-1': 'falling', 0: 'unclear' }, held = h => h < 48 ? h + ' hours' : Math.round(h / 24) + ' days';
function noteOf(t) {
  const side = t.d > 0 ? 'BUY' : 'SELL', flip = t.b1 && t.b1 !== t.d, out = [];
  if (t.why === 'SL') {
    out.push(t.best < 0.3 ? 'Lost. Price never really moved our way and went straight to the stop.' : 'Lost. It was ' + sR(t.best) + ' ahead at best, but did not reach the first target before the stop.');
    if (flip) out.push('BTC turned against the trade while it was open.');
  } else if (t.why === 'TRAIL') {
    out.push(t.R > 0 ? 'Won. The stop followed the price and closed it.' : 'Closed near entry. The first target was reached, then price came back to the entry. The loss is only cost.');
    if (t.best - Math.max(0, t.R) >= 1.5) out.push('It was ' + sR(t.best) + ' ahead at best, so a good part was given back.');
  } else out.push('Won. It reached the last target.');
  out.push('Held ' + held(t.h) + '.');
  if (t.rk && t.rk.k !== 'none') { const good = t.R > 0; out.push(t.rk.k === 'unsure' ? 'My chart reading was undecided at the entry.' : t.rk.k === 'for' ? 'My chart reading agreed with this ' + side + ': ' + (good ? 'right this time.' : 'wrong this time.') : 'My chart reading was against this ' + side + ': ' + (good ? 'wrong this time.' : 'right this time.')); }
  return out.join(' ');
}
function watch(cl) {
  const out = [], by = {}; for (const t of cl) (by[t.c] = by[t.c] || []).push(t);
  const L = Object.keys(by).map(c => ({ c, s: stat(by[c]) })).filter(x => x.s.n >= 3 && x.s.avg < 0 && x.s.w * 3 <= x.s.n).sort((a, b) => a.s.sum - b.s.sum).slice(0, 3);
  if (L.length) out.push('Coins that keep losing: ' + L.map(x => x.c + ' (' + x.s.n + ' trades, ' + sR(x.s.sum) + ')').join(', ') + '. A few trades per coin can be chance, so nothing is blocked.');
  const a = stat(cl.filter(t => t.d > 0)), b = stat(cl.filter(t => t.d < 0));
  if (a.n >= 10 && b.n >= 10 && Math.abs(a.avg - b.avg) >= 0.3) out.push((a.avg > b.avg ? 'BUY' : 'SELL') + ' trades do better so far: BUY ' + sR(a.avg) + ' (' + a.n + '), SELL ' + sR(b.avg) + ' (' + b.n + ').');
  const f = stat(cl.filter(t => t.rk && t.rk.k === 'for')), g = stat(cl.filter(t => t.rk && t.rk.k !== 'for' && t.rk.k !== 'none'));
  if (f.n >= 30 && g.n >= 30) out.push(f.avg - g.avg > 2 * Math.sqrt(f.se ** 2 + g.se ** 2) ? 'My agreement has helped so far: ' + sR(f.avg) + ' when I agreed, ' + sR(g.avg) + ' otherwise.' : 'My agreement does not help so far: ' + sR(f.avg) + ' when I agreed, ' + sR(g.avg) + ' otherwise. Do not pick trades by it.');
  return out;
}
const dayOf = t => new Date(t + 19800000).toISOString().slice(0, 10);
async function push(title, message) {
  if (!TOPIC) return true;
  try { const b = { topic: TOPIC, title, message: message + '\nPaper test only.', priority: 3, tags: ['notebook'] }; if (APP_URL) b.click = APP_URL; const r = await fetch(NTFY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(10000) }); return r.ok; } catch (e) { return false; }
}
function load() {
  let s; try { s = fs.readFileSync(OUT, 'utf8'); } catch (e) { return null; }
  /* a damaged record must never be replaced by an empty one */
  const D = JSON.parse(s); if (!D || D.v !== 1 || !(D.start > 0) || !Array.isArray(D.coins) || !D.coins.length || !Array.isArray(D.tr)) throw new Error('rocketlab.json is damaged, nothing was changed');
  return D;
}
function save(D) { const w = (f, x) => { fs.writeFileSync(f + '.tmp', x); fs.renameSync(f + '.tmp', f); }; w(OUT, JSON.stringify(D)); w(MD, md(D)); }
function md(D) {
  const cl = D.tr.filter(t => t.st === 'closed'), op = D.tr.filter(t => t.st === 'open'), s = stat(cl);
  return ['# Rocket Singh\'s desk (paper test, no real money)', '', D.verdict ? D.verdict.x : '', '', 'Rule: 4h POC retest, stop 2 ATR, trail 2 ATR, last target 12 ATR, only with the BTC trend. ' + D.coins.length + ' coins, list fixed on ' + dayOf(D.start) + '. Costs 0.3% per trade. The rule is never changed during the test.', '',
    'Closed ' + s.n + ', won ' + s.win + '%, average ' + sR(s.avg) + ', total ' + sR(s.sum) + ', open ' + op.length + '.', '', '## Latest notes', '',
    ...cl.slice().sort((a, b) => b.tx - a.tx).slice(0, 30).map(t => '- **' + t.c + ' ' + (t.d > 0 ? 'BUY' : 'SELL') + ' ' + sR(t.R) + '** (' + dayOf(t.tx) + '): ' + t.note), ''].join('\n');
}
async function begin(now) {
  const tk = await api('/api/v3/ticker/24hr'), vol = tk.filter(r => /^[A-Z0-9]+USDT$/.test(r.symbol) && !/(UP|DOWN|BULL|BEAR)USDT$/.test(r.symbol) && !STABLE[r.symbol.slice(0, -4)] && +r.quoteVolume > 0).sort((a, b) => b.quoteVolume - a.quoteVolume).map(r => r.symbol.slice(0, -4));
  const from = Math.floor(now / MS4) * MS4 - WARM * MS4, coins = [], miss = [], want = EXC.concat(vol.filter(c => !EXC.includes(c)));
  for (const c of want) {
    if (coins.length >= MAXC) break; let ok = false;
    try { const k = await api('/api/v3/klines?symbol=' + c + 'USDT&interval=4h&startTime=' + from + '&limit=2'); ok = vol.includes(c) && Array.isArray(k) && k.length === 2 && +k[0][0] === from; } catch (e) { if (e.stop || EXC.includes(c)) throw e; }
    if (ok) coins.push(c); else if (EXC.includes(c)) miss.push(c); await sleep(40);
  }
  if (coins.length < 30 && coins.length < MAXC) throw new Error('coin list did not load');
  return { v: 1, start: now, from, coins, miss, tr: [], days: [], sent: {}, seen: 0, chk: 0 };
}
async function main() {
  const now = NOW(); let D = load(); if (!D) { D = await begin(now); save(D); }
  D.down = D.down || {}; D.gone = D.gone || [];
  const candle = Math.floor(now / MS4) * MS4, need = D.seen < candle || (D.fail || []).length > 0 && now - (D.tried || 0) > 9e5;
  if (!need && now - D.chk < 18e5) { console.log('rocket desk: nothing new'); return; }
  if (!need) {   // between candles: only refresh the running prices
    const op = D.tr.filter(t => t.st === 'open');
    if (op.length) { const P = await api('/api/v3/ticker/price?symbols=' + encodeURIComponent(JSON.stringify([...new Set(op.map(t => t.c + 'USDT'))]))), m = {}; P.forEach(x => m[x.symbol] = +x.price); op.forEach(t => { if (m[t.c + 'USDT'] > 0) t.last = m[t.c + 'USDT']; }); }
    D.chk = now; save(D); console.log('rocket desk: prices'); return;
  }
  D.tried = now; const M = btcMap(await candles('BTCUSDT', D.from, now)), fail = [], todo = (D.seen < candle ? D.coins : D.fail).filter(c => !D.gone.includes(c)); let added = 0, closed = 0;
  if (M[candle] === undefined) throw new Error('the last BTC candle is not there yet');
  for (const c of todo) {
    try {
      const S = split(await candles(c + 'USDT', D.from, now), now), B = S.B; if (B.length < WARM || !S.next || S.next.t !== candle || B[B.length - 1].t !== candle - MS4) throw new Error('candles not complete');
      if (S.next) B.push(S.next);
      const G = lcCoin(B, RULE, M), F = B.slice(0, S.next ? -1 : undefined), mine = D.tr.filter(t => t.c === c); let free = -1;
      /* a booked trade is followed by its own stop and targets, whatever the signals say later */
      const settle = t => {
        if (t.st !== 'open') return; const i = B.findIndex(b => b.t === t.t); if (i < 0) throw new Error('entry candle is missing');
        const z = walk(F, i, t.d, t.e, t.sl, t.t1, t.t2); t.last = S.live; t.be = z.be ? 1 : 0; t.s = z.s; t.best = +z.best.toFixed(2); t.worst = +z.worst.toFixed(2); if (z.j < 0) return;
        const r = lcWith(lcSet(RULE), () => lcTrade(F, i, t.d, t.e, t.sl, t.t1, t.t2, 'tr')); if (!r || r.j !== z.j) throw new Error('the two trade counts differ');
        t.st = 'closed'; t.R = +r.R.toFixed(4); t.why = z.why; t.tx = F[r.j].t + MS4; t.h = Math.round((t.tx - t.t) / 36e5); t.b1 = M[t.tx] || 0; t.note = noteOf(t); closed++;
      };
      for (const t of mine) settle(t);
      for (const g of G) {
        if (g.i <= free) continue; let t = mine.find(x => x.t === g.t); const z = walk(F, g.i, g.d, g.e, g.sl, g.t1, g.t2); free = z.j < 0 ? Infinity : z.j;
        if (g.t < D.start || t) continue; if (mine.some(x => x.t < g.t && (x.st === 'open' || x.tx > g.t))) continue;
        t = { c, d: g.d, t: g.t, e: g.e, sl: g.sl, t1: g.t1, t2: g.t2, st: 'open', b0: M[g.t] || 0, ex: EXC.includes(c) ? 1 : 0, last: S.live, late: now - g.t > MS4 ? 1 : undefined };
        t.rk = await opinion(c + 'USDT', B, g.i, g.d); settle(t); D.tr.push(t); mine.push(t); added++;   /* settled at once, so after a long pause the next trade of this coin is not missed */
      }
      delete D.down[c];
    } catch (e) { fail.push(c); if (!e.stop) D.down[c] = D.down[c] || now; console.log('rocket desk skip', c, e.message); if (e.stop) { for (const q of todo.slice(todo.indexOf(c) + 1)) fail.push(q); break; } }
    await sleep(60);
  }
  /* a coin that has had no candles for 3 days, while the others do, has left Binance: its open trade ends at the last known price */
  if (fail.length < todo.length) for (const c of Object.keys(D.down)) if (now - D.down[c] > 2592e5) {
    D.gone.push(c); delete D.down[c]; fail.splice(0, fail.length, ...fail.filter(x => x !== c));
    for (const t of D.tr) if (t.c === c && t.st === 'open') { const r = Math.abs(t.e - t.sl); t.st = 'closed'; t.why = 'GONE'; t.R = +((t.last - t.e) * t.d / r - LABFEE * t.e / r).toFixed(4); t.tx = now; t.h = Math.round((now - t.t) / 36e5); t.b1 = 0; t.note = 'Closed because Binance stopped sending candles for this coin. The last known price was used.'; }
  }
  if (fail.length < todo.length || !todo.length) D.seen = candle; D.fail = D.seen === candle ? fail : [];
  const cl = D.tr.filter(t => t.st === 'closed'), op = D.tr.filter(t => t.st === 'open'), s = stat(cl); D.verdict = verdict(cl, D.start, now); D.watch = watch(cl);
  const day = dayOf(now), td = stat(cl.filter(t => dayOf(t.tx) === day)); D.days = D.days.filter(x => x.d !== day).concat([{ d: day, n: td.n, r: td.sum, op: op.length, tot: s.n, avg: s.avg, btc: M[candle] || 0 }]).slice(-60);
  D.btc = M[candle] || 0; if (fail.length === todo.length && todo.length) { D.err = 'Candles did not load'; } else { D.err = ''; D.chk = now; }
  if (D.verdict.k === 'bad' && !D.sent.bad && await push('Rocket Singh: this rule is losing', D.verdict.x)) D.sent.bad = now;
  for (const q of [100, 300]) if (s.n >= q && !D.sent[q] && await push('Rocket Singh: ' + q + ' trades done', D.verdict.x)) D.sent[q] = now;
  save(D); console.log('rocket desk:', added, 'new,', closed, 'closed,', op.length, 'open,', fail.length, 'failed |', D.verdict.x);
}
if (require.main === module) main().catch(e => { console.error('rocket desk FAIL', e.message); process.exit(1); });
module.exports = { walk, stat, verdict, noteOf, watch, lcCoin, lcTrade, btcMap, RULE, lcWith, lcSet };
