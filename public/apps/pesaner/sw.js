/* Pesaner + andu OS — Service Worker (v5.1: Ultra-Reliable Incoming Call Push + Chat Push) */
const VERSION = 'pesaner-v5.6';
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

// Antrean notifikasi untuk Pusat Notifikasi andu OS: disiarkan langsung + disimpan di cache agar tetap muncul bila OS sedang tertutup
const OS_PENDING_CACHE = 'andu-os-pending-notifs-v1';
async function queueOsNotif(n) {
  const msg = Object.assign({ type: 'andu-notif', nid: 'n' + n.ts + '-' + n.kind + '-' + String(n.tag || n.caller || '').slice(0, 40) }, n);
  try {
    const c = await caches.open(OS_PENDING_CACHE);
    await c.put('/__andu_notif/' + encodeURIComponent(msg.nid), new Response(JSON.stringify(msg), { headers: { 'Content-Type': 'application/json' } }));
  } catch (e) {}
  broadcastPhone(msg);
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
  const isOwnAsset = url.origin === self.location.origin && (url.pathname.indexOf('/apps/pesaner/icons/') === 0 || url.pathname.indexOf('/apps/pesaner/assets/') === 0);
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

  // ===== 1. KLIK NOTIFIKASI PANGGILAN MASUK (ZERO REDIRECT KE /pesan/) =====
  if (data.type === 'incoming_call' || data.targetRoute === '/telepon/') {
    const caller = String(data.caller || '');
    const toUsername = String(data.toUsername || '');
    const callerName = String(data.callerName || caller || 'Pengguna andu');
    const callId = String(data.callId || '');
    const isVideo = data.video === '1' || data.video === true;
    const isMissedOrTest = data.callEvent === 'missed' || data.callEvent === 'test';

    event.waitUntil((async () => {
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      // Hanya jendela OS tingkat atas; iframe aplikasi tidak bisa dipakai membuka layar
      const osWin = wins.find(c => {
        try { return c.frameType !== 'nested' && new URL(c.url).pathname.indexOf('/apps/') === -1; } catch (e) { return false; }
      });
      const focusOs = async () => {
        if (!osWin || !('focus' in osWin)) return false;
        try { await osWin.focus(); return true; } catch (e) { return false; }
      };

      // Aksi TOLAK langsung dari notifikasi (bekerja bahkan jika OS sedang tutup!)
      if (action === 'reject') {
        const rejMsg = { type: 'andu-call-action', action: 'reject', callId, caller, toUsername, video: isVideo };
        broadcastPhone(rejMsg);
        if (osWin) { try { osWin.postMessage(rejMsg); } catch (e) {} }
        if (caller && toUsername) {
          try {
            await fetch(PESANER_API, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                action: 'notifyWebCall',
                fromUsername: caller,
                toUsername: toUsername,
                callId: callId,
                callEvent: 'reject',
                video: isVideo ? '1' : '0'
              })
            });
          } catch (e) {}
        }
        return;
      }

      // Notifikasi Tak Terjawab / Tes Push -> langsung buka /telepon/
      if (isMissedOrTest) {
        if (await focusOs()) {
          const msg = { type: 'andu-open-telepon', caller: data.callEvent === 'missed' ? caller : '' };
          broadcastPhone(msg);
          try { osWin.postMessage(msg); } catch (e) {}
          return;
        }
        await self.clients.openWindow('/telepon/');
        return;
      }

      // Aksi TERIMA atau klik notifikasi panggilan masuk -> LANGSUNG ke /telepon/
      const acceptPayload = {
        type: 'andu-call-action',
        action: 'accept',
        callId,
        caller,
        toUsername,
        callerName,
        video: isVideo
      };

      // Notifikasi lama yang baru diketuk: jangan mencoba menerima panggilan yang sudah lewat
      if (data.sentAt && Date.now() - data.sentAt > 60000) {
        if (!(await focusOs())) await self.clients.openWindow('/telepon/');
        return;
      }

      if (await focusOs()) {
        // Kirim berulang singkat untuk antisipasi tab HP yang baru bangun dari freeze
        broadcastPhone(acceptPayload);
        try { osWin.postMessage(acceptPayload); } catch (e) {}
        setTimeout(() => {
          broadcastPhone(acceptPayload);
          try { osWin.postMessage(acceptPayload); } catch (e) {}
        }, 450);
        return;
      }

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
      const toUsername = String(d.toUsername || '');
      const callerName = String(d.callerName || d.senderName || caller || 'Pengguna andu');
      const callId = String(d.callId || '');
      const isVideo = d.video === '1' || d.video === 'true';
      const callEvent = String(d.callEvent || 'ring');
      const callTag = d.tag || ('andu-call-' + caller);
      const sentAt = Number(d.sentAt || d.timestamp || 0);
      const ageMs = sentAt > 0 ? (Date.now() - sentAt) : 0;
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });

      // Tes Push Diagnostic (SELALU tampilkan walau jendela sedang fokus!)
      if (callEvent === 'test') {
        await self.registration.showNotification('✅ Tes Push Telepon Berhasil!', {
          body: 'Notifikasi panggilan andu OS di perangkat ini aktif & siap menerima telepon.',
          tag: 'andu-test-push',
          renotify: true,
          icon: '/icons/os-192.png',
          badge: '/apps/pesaner/icons/badge-96.png',
          data: { type: 'incoming_call', targetRoute: '/telepon/', callEvent: 'test', caller, toUsername }
        });
        return;
      }

      // Pembatalan panggilan atau push basi (> 50 detik)
      if (callEvent === 'cancel' || (callEvent === 'ring' && ageMs > 50000)) {
        const oldNotifs = await self.registration.getNotifications({ tag: callTag });
        oldNotifs.forEach(item => item.close());
        const cancelMsg = { type: 'andu-call-push', callEvent: 'cancel', callId, caller, toUsername, callerName, video: isVideo };
        broadcastPhone(cancelMsg);
        wins.forEach(c => { try { c.postMessage(cancelMsg); } catch (e) {} });

        await queueOsNotif({ kind: 'missed', caller, callerName, ts: sentAt || Date.now() });
        const timeLabel = sentAt > 0 ? (' (pukul ' + fmtClock(sentAt) + ')') : '';
        await self.registration.showNotification('📵 Panggilan Tak Terjawab', {
          body: `${callerName} (@${caller}) menelepon Anda di andu OS${timeLabel}`,
          tag: 'andu-missed-' + (callId || caller),
          renotify: true,
          icon: '/icons/os-192.png',
          badge: '/apps/pesaner/icons/badge-96.png',
          data: { type: 'incoming_call', targetRoute: '/telepon/', caller, toUsername, callerName, callId, video: isVideo ? '1' : '0', callEvent: 'missed' }
        });
        return;
      }

      // Kabar terima/tolak BUKAN panggilan baru: teruskan saja, jangan berdering
      if (callEvent !== 'ring') {
        const msg = { type: 'andu-call-push', callEvent, callId, caller, toUsername, callerName, video: isVideo };
        broadcastPhone(msg);
        wins.forEach(c => { try { c.postMessage(msg); } catch (e) {} });
        if (!wins.some(c => c.visibilityState === 'visible')) {
          // Browser mewajibkan notifikasi untuk tiap push: tampilkan senyap lalu langsung tutup
          const tag = 'andu-status-' + callId;
          await self.registration.showNotification('Telepon andu', { tag, silent: true, icon: '/icons/os-192.png' });
          (await self.registration.getNotifications({ tag })).forEach(item => item.close());
        }
        return;
      }

      // Panggilan aktif: siarkan ke semua tab OS via BroadcastChannel + postMessage
      const ringMsg = { type: 'andu-call-push', callEvent: 'ring', callId, caller, toUsername, callerName, video: isVideo, sentAt };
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
              toUsername,
              callerName,
              video: isVideo ? '1' : '0',
              callEvent: 'ring',
              sentAt: sentAt || Date.now()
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
    // v5.3: beri tahu halaman Pesaner yang terbuka agar langsung mengambil pesan baru (tanpa menunggu polling)
    const pingMsg = { type: 'pesaner-chat-push', chatKey: d.chatKey || '', chatType: d.chatType || 'personal', tab: d.tab || 'chat', ts: Date.now() };
    if (d.chatKey) wins.forEach(c => { try { c.postMessage(pingMsg); } catch (e) {} });
    // Gempa BMKG: catat di Pusat Notifikasi OS dengan waktu kejadian sebenarnya (eventTime BMKG), bila tak ada pakai waktu kirim/terima
    if (String(tag) === 'bmkg') {
      const evt = Date.parse(d.eventTime || ''), sent = Number(d.sentAt) || 0;
      await queueOsNotif({ kind: 'gempa', tag, title, body, tab: d.tab || 'feed', ts: evt > 0 ? evt : (sent > 0 ? sent : Date.now()) });
    }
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
