/* Capata — Service Worker (scope /apps/capata/)
 * 1) Cache agar Cuaca & Gempa tetap tampil saat offline (halaman network-first, aset stale-while-revalidate).
 * Tidak ada push di sini: notifikasi gempa dikirim oleh Pesaner; Capata hanya menampilkan data di halaman Gempa.
 * Data BMKG (api/data.bmkg.go.id) TIDAK di-cache di sini: cache datanya sudah dikelola Capata di IndexedDB. */
const VERSION = 'capata-v2';
const CORE = ['/apps/capata/', '/apps/capata/capata.css'];
const ASSET_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(CORE.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('capata-') && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin && url.pathname.indexOf('/apps/capata/') === 0;
  const font = ASSET_HOSTS.indexOf(url.hostname) !== -1;
  if (!own && !font) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      try { const r = await fetch(req); c.put('/apps/capata/', r.clone()).catch(() => {}); return r; }
      catch (err) { return (await c.match('/apps/capata/')) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()).catch(() => {}); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
