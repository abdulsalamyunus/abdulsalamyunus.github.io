/* Pesaner + andu OS — Service Worker (v3: Chat Push + Incoming Call Push)
 * - Cache ringan agar aplikasi Pesaner bisa dibuka cepat/offline
 * - Handler "push" menerima pesan FCM (data-message murni) dari code.gs walau aplikasi DITUTUP:
 *     1) Chat personal & grup + Info Gempa BMKG
 *     2) Panggilan Suara/Video Masuk andu OS (type === 'incoming_call') dengan tombol Terima/Tolak
 * Panggilan API (Google Apps Script) dan semua non-GET TIDAK pernah di-cache. */
const VERSION = 'pesaner-v3';
const APP_PATHS = ['/apps/pesaner/', '/apps/pesaner/index.html'];
const CORE = ['/apps/pesaner/', '/apps/pesaner/icons/icon-192.png', '/apps/pesaner/icons/icon-512.png', '/apps/pesaner/icons/badge-96.png'];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com'];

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

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req);
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {}); return res; }).catch(() => null);
    return cached || (await net) || Response.error();
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const action = event.action || '';

  // ===== KLIK NOTIFIKASI PANGGILAN MASUK (andu OS Telepon) =====
  if (data.type === 'incoming_call') {
    event.waitUntil((async () => {
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const osWin = wins.find(c => c.url && c.url.indexOf('/apps/') === -1) || wins[0];

      if (action === 'reject') {
        if (osWin) {
          try { osWin.postMessage({ type: 'andu-call-action', action: 'reject', caller: data.caller || '', video: data.video === '1' }); } catch (e) {}
        }
        return;
      }

      // Accept atau klik langsung notifikasi -> fokuskan OS & jawab panggilan
      if (osWin && 'focus' in osWin) {
        await osWin.focus();
        try {
          osWin.postMessage({
            type: 'andu-call-action',
            action: 'accept',
            caller: data.caller || '',
            callerName: data.callerName || data.caller || '',
            video: data.video === '1'
          });
        } catch (e) {}
        return;
      }

      // OS benar-benar tertutup -> buka jendela Telepon dengan auto-answer/callback
      const q = '?incoming=' + encodeURIComponent(data.caller || '') +
                '&video=' + (data.video === '1' ? '1' : '0') +
                '&auto=1';
      await self.clients.openWindow('/telepon/' + q);
    })());
    return;
  }

  // ===== KLIK NOTIFIKASI CHAT PESANER (EXIST) =====
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if ('focus' in c) {
        await c.focus();
        c.postMessage({ type: 'pesaner-open', data });
        return;
      }
    }
    const tab = data.tab ? ('?pwa=' + encodeURIComponent(data.tab)) : '';
    const w = await self.clients.openWindow('/pesan/' + tab);
    if (w) setTimeout(() => { try { w.postMessage({ type: 'pesaner-open', data }); } catch (e) {} }, 3500);
  })());
});

// ===== PUSH (FCM) =====
self.addEventListener('push', (event) => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; } catch (e) { p = { title: 'Pesaner', body: event.data ? event.data.text() : '' }; }
  const d = (p.data && typeof p.data === 'object') ? p.data : p;
  const n = (p.notification && typeof p.notification === 'object') ? p.notification : {};

  // ===== 1. PUSH KHUSUS PANGGILAN MASUK (andu OS Telepon) =====
  if (d.type === 'incoming_call') {
    event.waitUntil((async () => {
      const caller = d.caller || d.fromUsername || '';
      const callerName = d.callerName || d.senderName || caller || 'Pengguna andu';
      const isVideo = d.video === '1' || d.video === 'true';
      const callTag = d.tag || ('andu-call-' + caller);
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });

      if (d.callEvent === 'cancel') {
        // Tutup notifikasi dering lama & tampilkan panggilan tak terjawab
        const oldNotifs = await self.registration.getNotifications({ tag: callTag });
        oldNotifs.forEach(item => item.close());
        wins.forEach(c => { try { c.postMessage({ type: 'andu-call-push', callEvent: 'cancel', caller, callerName, video: isVideo }); } catch (e) {} });
        await self.registration.showNotification('📵 Panggilan Tak Terjawab', {
          body: `${callerName} (@${caller}) menelepon Anda di andu OS`,
          tag: 'andu-missed-' + caller,
          renotify: true,
          icon: '/icons/os-192.png',
          badge: '/apps/pesaner/icons/badge-96.png',
          data: { type: 'incoming_call', caller, callerName, video: isVideo ? '1' : '0', callEvent: 'missed' }
        });
        return;
      }

      // Beri tahu tab andu OS yang terbuka agar langsung memunculkan Fullscreen Overlay!
      wins.forEach(c => {
        try {
          c.postMessage({ type: 'andu-call-push', callEvent: 'ring', caller, callerName, video: isVideo });
        } catch (e) {}
      });

      // Selalu tampilkan Push Notification sistem (terutama saat layar dikunci / tab di latar belakang / OS ditutup)
      const isFocusedVisible = wins.some(c => c.visibilityState === 'visible' && c.focused);
      if (!isFocusedVisible) {
        await self.registration.showNotification(
          isVideo ? '📹 Panggilan Video Masuk — andu OS' : '📞 Panggilan Suara Masuk — andu OS',
          {
            body: `${callerName} (@${caller}) sedang menelepon Anda…`,
            tag: callTag,
            renotify: true,
            requireInteraction: true,
            icon: '/icons/os-192.png',
            badge: '/apps/pesaner/icons/badge-96.png',
            vibrate: [300, 150, 300, 150, 300],
            actions: [
              { action: 'accept', title: '✓ Terima' },
              { action: 'reject', title: '✕ Tolak' }
            ],
            data: {
              type: 'incoming_call',
              tab: 'telepon',
              caller,
              callerName,
              video: isVideo ? '1' : '0',
              callEvent: 'ring'
            }
          }
        );
      }
    })());
    return;
  }

  // ===== 2. PUSH CHAT PESANER & BMKG (EXIST) =====
  const title = d.title || n.title || d.senderName || 'Pesaner';
  const body = d.body || n.body || d.message || '';
  const tag = d.tag || n.tag || 'pesaner-push';

  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.some(c => c.visibilityState === 'visible' && c.focused)) return;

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
