const C='cofr-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* open instantly from the saved copy, then fetch the newest copy in the background */
self.addEventListener('fetch',e=>{
  const r0=e.request,u=new URL(r0.url);
  if(r0.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r0,{ignoreSearch:true});
    const net=fetch(r0).then(r=>{
      if(r&&r.ok){
        const old=hit&&hit.headers.get('etag'),nw=r.headers.get('etag');
        c.put(r0,r.clone());
        if(old&&nw&&old!==nw&&/(\/|index\.html)$/.test(u.pathname))self.clients.matchAll().then(cl=>cl.forEach(x=>x.postMessage({t:'upd'})));
      }
      return r;
    }).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||Response.error();
  }));
});
