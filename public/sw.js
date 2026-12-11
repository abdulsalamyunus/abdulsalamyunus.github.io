/* andu OS Root Service Worker (os.andu.my.id)
 * Secara ketat mengecualikan scope /apps/pesaner/ agar tidak bentrok
 * dengan Service Worker & FCM Push milik Pesaner.
 */
const OS_CACHE_NAME = 'andu-os-shell-v6.1.1';
const OS_ASSETS = [
  '/',
  '/css/os-shell.css',
  '/js/os-shell.js',
  '/manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(OS_CACHE_NAME)
      .then((cache) => cache.addAll(OS_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('andu-os-shell-') && k !== OS_CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // PENTING: Biarkan seluruh path /apps/pesaner/* ditangani oleh SW terisolasi Pesaner
  if (url.origin === self.location.origin && url.pathname.startsWith('/apps/pesaner/')) {
    return;
  }

  // Abaikan non-GET dan ekstensi browser
  if (event.request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && url.origin === self.location.origin) {
          const clone = response.clone();
          caches.open(OS_CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
