/* Keeps a copy of the app pages on the phone, so the app opens even when the internet is slow, stuck or off.
   Newest version first; if it has not fully arrived after WAIT ms, the saved copy opens and the new one is saved for next time.
   Only whole, good pages are saved (never an error page), one copy per file. Live data (json) is never saved. */
const C = 'cofr-v2', WAIT = 4000, PAGES = ['./', './index.html', './jharokha-app.html'];
const clean = u => { const x = new URL(u); x.search = ''; x.hash = ''; if (x.pathname.endsWith('/')) x.pathname += 'index.html'; return x.href; };
const whole = async r => { const b = await r.arrayBuffer(); return new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers }); };
const keep = async (url, r) => { try { await (await caches.open(C)).put(clean(url), r); } catch (e) {} };
self.addEventListener('install', e => { e.waitUntil((async () => {
  await Promise.all(PAGES.slice(1).map(async p => { const u = new URL(p, self.registration.scope).href; try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await keep(u, await whole(r)); } catch (x) {} }));
  await self.skipWaiting();
})()); });
self.addEventListener('activate', e => { e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C && k.startsWith('cofr-')) await caches.delete(k);   /* the old store kept every data file for ever */
  await self.clients.claim();
})()); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || /\.(json|md)$/.test(u.pathname)) return;
  e.respondWith((async () => {
    let old; try { old = await (await caches.open(C)).match(clean(q.url)); } catch (x) {}
    const net = fetch(q).then(async r => { if (!r.ok || r.type !== 'basic') return r; const w = await whole(r); await keep(q.url, w.clone()); return w; });
    if (!old) return net;
    e.waitUntil(net.catch(() => {}));
    const r = await Promise.race([net.catch(() => null), new Promise(k => setTimeout(k, WAIT, null))]);
    return r && r.ok ? r : old;
  })());
});
