/* andu OS — Service Worker bersama untuk sub-aplikasi (scope /apps/)
 * - Pesaner & Capata TIDAK disentuh: keduanya punya SW sendiri (scope lebih spesifik selalu menang),
 *   dan path-nya juga dikecualikan di sini untuk berjaga-jaga.
 * - Halaman (HTML): jaringan diberi waktu 900 ms; jika lambat/offline, tampilkan salinan cache
 *   sambil tetap memperbarui cache di belakang. Jadi biasanya selalu versi terbaru, tetapi tidak pernah "menunggu lama".
 * - Aset (JS/CSS/gambar/font/CDN): stale-while-revalidate → instan dari cache, diperbarui diam-diam.
 * - Panggilan data ke Apps Script/API TIDAK pernah di-cache di sini.
 */
const VERSION = 'andu-apps-v6';
const SKIP_PREFIX = ['/apps/pesaner/', '/apps/capata/'];
const CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
const NAV_TIMEOUT = 900;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('andu-apps-') && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function putSafe(cache, req, res) {
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  if (own) {
    if (url.pathname.indexOf('/apps/') !== 0 && url.pathname.indexOf('/assets/piner/') !== 0) return;
    if (SKIP_PREFIX.some(p => url.pathname.indexOf(p) === 0)) return;
  } else if (CDN_HOSTS.indexOf(url.hostname) === -1) {
    return; // termasuk script.google.com: data selalu langsung ke server
  }

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const cached = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(r => putSafe(cache, req, r)).catch(() => null);
      e.waitUntil(net);
      if (!cached) return (await net) || Response.error();
      const fast = await Promise.race([net, new Promise(r => setTimeout(() => r(null), NAV_TIMEOUT))]);
      return (fast && fast.ok) ? fast : cached;
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req);
    const net = fetch(req).then(r => putSafe(cache, req, r)).catch(() => null);
    if (cached) { e.waitUntil(net); return cached; }
    return (await net) || Response.error();
  })());
});
