const C = 'arkan-v2';
const STATIC = ['/style.css', '/icon.png', '/logo.png'];
const FRESH = ['/', '/index.html', '/devs.js', '/pro.css'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(STATIC.concat(FRESH).map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const had = (await caches.keys()).filter(x => x !== C);
    await Promise.all(had.map(x => caches.delete(x)));
    await self.clients.claim();
    if (had.length) { const cl = await self.clients.matchAll({ type: 'window' }); cl.forEach(w => { try { w.navigate(w.url); } catch (x) {} }); }
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api') || u.pathname.startsWith('/admin')) return;
  const fresh = r.mode === 'navigate' || FRESH.includes(u.pathname);
  if (fresh) {
    e.respondWith(caches.open(C).then(async c => {
      try {
        const res = await fetch(r, { cache: 'no-store' });
        if (res && res.ok) c.put(r.mode === 'navigate' ? '/' : r, res.clone());
        return res;
      } catch (x) {
        return (await c.match(r.mode === 'navigate' ? '/' : r, { ignoreSearch: true })) || Response.error();
      }
    }));
    return;
  }
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || Response.error();
  }));
});
