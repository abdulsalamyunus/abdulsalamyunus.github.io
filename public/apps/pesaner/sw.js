/* Pesaner Isolated Service Worker (Scope: /apps/pesaner/)
 * Berjalan terpisah dari Service Worker utama os.andu.my.id.
 * Mendukung offline cache terbatas pada /apps/pesaner/ dan Web Push / FCM.
 */
const PESANER_CACHE = 'pesaner-isolated-v1.0.0';
const PESANER_ASSETS = [
  '/apps/pesaner/',
  '/apps/pesaner/index.html',
  '/apps/pesaner/pesaner-os-bridge.js',
  '/apps/pesaner/manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PESANER_CACHE)
      .then((cache) => cache.addAll(PESANER_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('pesaner-isolated-') && k !== PESANER_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.pathname.startsWith('/apps/pesaner/')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(PESANER_CACHE).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

/* Push / FCM Notification Handler terisolasi */
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Pesaner',
    body: 'Ada pesan baru untuk Anda.',
    url: '/apps/pesaner/'
  };

  if (event.data) {
    try {
      const json = event.data.json();
      const notif = json.notification || json.data || json;
      payload.title = notif.title || payload.title;
      payload.body = notif.body || notif.message || payload.body;
      payload.url = (json.data && json.data.url) || notif.click_action || payload.url;
    } catch (_) {
      payload.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      tag: 'pesaner-push',
      renotify: true,
      data: { url: payload.url }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/apps/pesaner/';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.includes('/apps/pesaner/') && 'focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
