/* Pesaner — Service Worker
 * - Cache ringan agar aplikasi bisa dibuka cepat/offline (network-first untuk halaman, stale-while-revalidate untuk aset)
 * - Menampilkan notifikasi lewat registration.showNotification (wajib di Android) + menangani klik notifikasi
 * - Handler "push" menerima pesan Firebase Cloud Messaging (FCM) dari Apps Script (code.gs) walau aplikasi DITUTUP.
 *   Backend mengirim data-message murni (tanpa blok "notification"), jadi SW inilah yang menampilkan notifikasinya
 *   -> tidak ada notifikasi ganda, dan klik notifikasi langsung membuka chat yang tepat (termasuk di dalam andu OS).
 * Panggilan API (Google Apps Script) dan semua non-GET TIDAK pernah di-cache. */
const VERSION = 'pesaner-v3';
const APP_PATHS = ['/apps/pesaner/', '/apps/pesaner/index.html'];  // hanya halaman Pesaner yang disentuh SW; blog & halaman lain andu.my.id lewat normal
const CORE = [
  '/apps/pesaner/',
  '/apps/pesaner/icons/icon-192.png',
  '/apps/pesaner/icons/icon-512.png',
  '/apps/pesaner/icons/badge-96.png'
];
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'unpkg.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all(CORE.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('pesaner-') && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.indexOf('script.google.com') !== -1 || url.hostname.indexOf('googleusercontent.com') !== -1) return;

  const isApp = APP_PATHS.indexOf(url.pathname) !== -1;
  const isOwnAsset = url.origin === self.location.origin && (url.pathname.indexOf('/apps/pesaner/icons/') === 0);
  const isCdn = CDN_HOSTS.indexOf(url.hostname) !== -1;
  if (!(isApp || isOwnAsset || isCdn)) return;

  // Halaman utama: network-first, fallback ke cache saat offline
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        const cache = await caches.open(VERSION);
        cache.put(req, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        const cache = await caches.open(VERSION);
        return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('/apps/pesaner/')) || Response.error();
      }
    })());
    return;
  }

  // Aset statis Pesaner & CDN: stale-while-revalidate
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req);
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
      return res;
    }).catch(() => null);
    return cached || (await net) || Response.error();
  })());
});

function buildOpenUrl(data) {
  const params = new URLSearchParams();
  if (data.tab) params.set('pwa', String(data.tab));
  if (data.chatKey) params.set('chatKey', String(data.chatKey));
  if (data.chatType) params.set('chatType', String(data.chatType));
  if (data.chatName) params.set('chatName', String(data.chatName));
  const qs = params.toString();
  return '/pesan/' + (qs ? ('?' + qs) : '');
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (list.length > 0) {
      // Prioritaskan jendela Pesan/Pesaner jika ada, kalau tidak fokuskan jendela OS pertama.
      const preferred = list.find(c => c.url && (c.url.indexOf('/pesan') !== -1 || c.url.indexOf('/apps/pesaner') !== -1)) || list[0];
      try { if (preferred && 'focus' in preferred) await preferred.focus(); } catch (e) {}
      // Kirim ke semua client (parent andu OS maupun iframe Pesaner) agar pesan pasti sampai.
      for (const c of list) {
        try { c.postMessage({ type: 'pesaner-open', data }); } catch (e) {}
      }
      return;
    }
    // Aplikasi benar-benar tertutup: buka /pesan/ lengkap dengan query agar cold-start tetap langsung buka chat target.
    const w = await self.clients.openWindow(buildOpenUrl(data));
    if (w) setTimeout(() => { try { w.postMessage({ type: 'pesaner-open', data }); } catch (e) {} }, 2500);
  })());
});

// ===== PUSH (FCM) =====
self.addEventListener('push', (event) => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; } catch (e) { p = { title: 'Pesaner', body: event.data ? event.data.text() : '' }; }
  const d = (p.data && typeof p.data === 'object') ? p.data : p;
  const n = (p.notification && typeof p.notification === 'object') ? p.notification : {};

  const title = d.title || n.title || d.senderName || 'Pesaner';
  const body = d.body || n.body || d.message || '';
  const tag = d.tag || n.tag || 'pesaner-push';

  event.waitUntil((async () => {
    // Tahan notifikasi hanya jika jendela/frame Pesan atau Pesaner sendiri sedang terlihat & fokus.
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const pesanFocused = wins.some(c =>
      c.visibilityState === 'visible' &&
      c.focused &&
      c.url &&
      (c.url.indexOf('/apps/pesaner') !== -1 || c.url.indexOf('/pesan') !== -1)
    );
    if (pesanFocused) return;

    await self.registration.showNotification(title, {
      body,
      tag,
      renotify: true,
      icon: '/apps/pesaner/icons/icon-192.png',
      badge: '/apps/pesaner/icons/badge-96.png',
      vibrate: [120, 60, 120],
      data: {
        tab: d.tab || 'chat',
        chatKey: d.chatKey || '',
        chatType: d.chatType || 'personal',
        chatName: d.chatName || ''
      }
    });
  })());
});
