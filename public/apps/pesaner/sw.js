/* Pesaner + andu OS — Service Worker (v5: Zero-Lag Incoming Call Push + Chat Push)
 * - Cache ringan agar aplikasi Pesaner bisa dibuka cepat/offline
 * - Handler "push" menerima pesan FCM (data-message murni) dari code.gs walau aplikasi DITUTUP:
 *     1) Panggilan Suara/Video Masuk andu OS (type === 'incoming_call'):
 *        - Validasi anti-basi (sentAt <= 50 detik) agar tidak berdering terlambat di Windows/HP
 *        - Siarkan lewat BroadcastChannel('andu-phone-bus-v5') + postMessage ke tab OS
 *        - Klik notifikasi / Terima -> LANGSUNG buka /telepon/?incoming=...&auto=1 (TIDAK PERNAH ke /pesan/)
 *        - Tolak -> kirim sinyal reject langsung ke backend walau aplikasi tertutup
 *     2) Chat personal & grup + Info Gempa BMKG
 * Panggilan API (Google Apps Script) dan semua non-GET TIDAK pernah di-cache. */
const VERSION = 'pesaner-v5';
const PESANER_API = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';
const PHONE_BUS_NAME = 'andu-phone-bus-v5';
const APP_PATHS = ['/apps/pesaner/', '/apps/pesaner/index.html'];
const CORE = ['/apps/pesaner/', '/apps/pesaner/icons/icon-192.png', '/apps/pesaner/icons/icon-512.png', '/apps/pesaner/icons/badge-96.png'];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com'];

function broadcastPhone(msg) {
  try {
    if ('BroadcastChannel' in self) {
      const bc = new BroadcastChannel(PHONE_BUS_NAME);
      bc.postMessage(Object.assign({ source: 'andu-sw', ts: Date.now() }, msg));
      bc.close();
    }
  } catch (e) {}
}

function fmtClock(ms) {
  try {
    const d = new Date(Number(ms) || Date.now());
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  } catch (e) {
    return '';
  }
}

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

  // ===== 1. KLIK NOTIFIKASI PANGGILAN MASUK (andu OS Telepon — ZERO REDIRECT KE /pesan/) =====
  if (data.type === 'incoming_call' || data.targetRoute === '/telepon/') {
    const caller = String(data.caller || '');
    const callerName = String(data.callerName || caller || 'Pengguna andu');
    const callId = String(data.callId || '');
    const isVideo = data.video === '1' || data.video === true;
    const isMissedOrTest = data.callEvent === 'missed' || data.callEvent === 'test';

    event.waitUntil((async () => {
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const osWin = wins.find(c => {
        try {
          const p = new URL(c.url).pathname;
          return p.indexOf('/apps/') === -1;
        } catch (e) { return false; }
      }) || wins[0];

      // Aksi TOLAK langsung dari notifikasi (bekerja bahkan jika OS sedang tutup!)
      if (action === 'reject') {
        broadcastPhone({ type: 'andu-call-action', action: 'reject', callId, caller, video: isVideo });
        if (osWin) {
          try { osWin.postMessage({ type: 'andu-call-action', action: 'reject', callId, caller, video: isVideo }); } catch (e) {}
        }
        if (caller && callId) {
          try {
            await fetch(PESANER_API, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                action: 'notifyWebCall',
                fromUsername: caller,
                toUsername: data.toUsername || '',
                callId: callId,
                callEvent: 'reject',
                video: isVideo ? '1' : '0'
              })
            });
          } catch (e) {}
        }
        return;
      }

      // Jika notifikasi Panggilan Tak Terjawab atau Tes Push -> buka /telepon/
      if (isMissedOrTest) {
        if (osWin && 'focus' in osWin) {
          await osWin.focus();
          const msg = { type: 'andu-open-telepon', caller: isMissedOrTest && data.callEvent === 'missed' ? caller : '' };
          broadcastPhone(msg);
          try { osWin.postMessage(msg); } catch (e) {}
          return;
        }
        await self.clients.openWindow('/telepon/');
        return;
      }

      // Aksi TERIMA atau klik langsung notifikasi panggilan masuk -> LANGSUNG ke /telepon/
      const acceptPayload = {
        type: 'andu-call-action',
        action: 'accept',
        callId,
        caller,
        callerName,
        video: isVideo
      };

      if (osWin && 'focus' in osWin) {
        await osWin.focus();
        broadcastPhone(acceptPayload);
        try { osWin.postMessage(acceptPayload); } catch (e) {}
        return;
      }

      // Aplikasi benar-benar tertutup (Cold Start di HP / Windows) -> buka langsung /telepon/?incoming=...&auto=1
      const targetUrl = '/telepon/?incoming=' + encodeURIComponent(caller) +
                        '&callId=' + encodeURIComponent(callId) +
                        '&name=' + encodeURIComponent(callerName) +
                        '&video=' + (isVideo ? '1' : '0') +
                        '&auto=1';
      await self.clients.openWindow(targetUrl);
    })());
    return;
  }

  // ===== 2. KLIK NOTIFIKASI CHAT PESANER (EXIST) =====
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

  // ===== 1. PUSH PANGGILAN MASUK & TES PUSH (andu OS Telepon) =====
  if (d.type === 'incoming_call') {
    event.waitUntil((async () => {
      const caller = String(d.caller || d.fromUsername || '');
      const callerName = String(d.callerName || d.senderName || caller || 'Pengguna andu');
      const callId = String(d.callId || '');
      const isVideo = d.video === '1' || d.video === 'true';
      const callEvent = String(d.callEvent || 'ring');
      const callTag = d.tag || ('andu-call-' + caller);
      const sentAt = Number(d.sentAt || d.timestamp || 0);
      const ageMs = sentAt > 0 ? (Date.now() - sentAt) : 0;
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });

      // Tes Push Diagnostic dari menu Telepon
      if (callEvent === 'test') {
        await self.registration.showNotification('✅ Tes Push Telepon Berhasil!', {
          body: 'Notifikasi panggilan andu OS di perangkat ini aktif & siap menerima telepon.',
          tag: 'andu-test-push',
          renotify: true,
          icon: '/icons/os-192.png',
          badge: '/apps/pesaner/icons/badge-96.png',
          data: { type: 'incoming_call', targetRoute: '/telepon/', callEvent: 'test', caller }
        });
        return;
      }

      // Pembatalan panggilan atau push basi (> 50 detik, mis. Windows baru menyala)
      if (callEvent === 'cancel' || (callEvent === 'ring' && ageMs > 50000)) {
        const oldNotifs = await self.registration.getNotifications({ tag: callTag });
        oldNotifs.forEach(item => item.close());
        const cancelMsg = { type: 'andu-call-push', callEvent: 'cancel', callId, caller, callerName, video: isVideo };
        broadcastPhone(cancelMsg);
        wins.forEach(c => { try { c.postMessage(cancelMsg); } catch (e) {} });

        const timeLabel = sentAt > 0 ? (' (pukul ' + fmtClock(sentAt) + ')') : '';
        await self.registration.showNotification('📵 Panggilan Tak Terjawab', {
          body: `${callerName} (@${caller}) menelepon Anda di andu OS${timeLabel}`,
          tag: 'andu-missed-' + (callId || caller),
          renotify: true,
          icon: '/icons/os-192.png',
          badge: '/apps/pesaner/icons/badge-96.png',
          data: { type: 'incoming_call', targetRoute: '/telepon/', caller, callerName, callId, video: isVideo ? '1' : '0', callEvent: 'missed' }
        });
        return;
      }

      // Panggilan aktif (< 50 detik): siarkan langsung ke semua tab OS via BroadcastChannel + postMessage
      const ringMsg = { type: 'andu-call-push', callEvent: 'ring', callId, caller, callerName, video: isVideo, sentAt };
      broadcastPhone(ringMsg);
      wins.forEach(c => { try { c.postMessage(ringMsg); } catch (e) {} });

      // Tampilkan Push Notification sistem jika jendela OS tidak sedang fokus & terlihat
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
              targetRoute: '/telepon/',
              callId,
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
