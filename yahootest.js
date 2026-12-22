// Tests whether GitHub servers can read Yahoo Finance data (gold, oil, forex, stocks)
const fs = require('fs');
const S = ['GC=F','SI=F','CL=F','EURUSD=X','GBPUSD=X','USDJPY=X','AAPL','NVDA','TSLA','SPY'];
const H = ['https://query1.finance.yahoo.com','https://query2.finance.yahoo.com'];
(async () => {
  const out = ['# Yahoo data test', '', 'Time: ' + new Date().toISOString(), '', '| Symbol | Result | 15m candles | Last close |', '|---|---|---|---|'];
  let ok = 0;
  for (const s of S) {
    let row = null;
    for (const h of H) {
      try {
        const r = await fetch(h + '/v8/finance/chart/' + encodeURIComponent(s) + '?interval=15m&range=5d', { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (!r.ok) { row = '| ' + s + ' | HTTP ' + r.status + ' | - | - |'; continue; }
        const j = await r.json();
        const R = j.chart.result[0], c = R.indicators.quote[0].close.filter(x => x != null);
        row = '| ' + s + ' | OK | ' + c.length + ' | ' + c[c.length - 1] + ' |'; ok++; break;
      } catch (e) { row = '| ' + s + ' | ERROR ' + String(e.message).slice(0, 40) + ' | - | - |'; }
    }
    out.push(row);
  }
  out.push('', '**Verdict: ' + ok + ' of ' + S.length + ' symbols worked.**');
  fs.writeFileSync('yahootest.md', out.join('\n') + '\n');
  console.log(out.join('\n'));
})();
