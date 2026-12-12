
/* ======= PWA: pasang aplikasi, izin notifikasi, media latar belakang ======= */
(function () {
  'use strict';
  var L = {
    id: { it: 'Pasang Pesaner', ib: 'Tambahkan ke layar utama: buka lebih cepat, layar penuh, dan bisa menerima notifikasi.', ii: 'Di iPhone/iPad: ketuk ikon Bagikan lalu pilih “Tambah ke Layar Utama”.',
      go: 'Pasang', later: 'Nanti saja', nt: 'Aktifkan notifikasi', nb: 'Dapat pengingat dan pesan baru walau Pesaner di latar belakang.', ng: 'Aktifkan',
      on: 'Notifikasi aktif ✅', off: 'Izin notifikasi ditolak. Aktifkan lewat pengaturan situs/aplikasi di perangkatmu.', test: 'Notifikasi Pesaner sudah aktif 🎉',
      inst: 'Pesaner terpasang 🎉', unread: 'Pesan baru', unreadB: '{n} pesan baru · {t} belum dibaca', voice: 'Pesan suara', noSupport: 'Perangkat ini belum mendukung notifikasi web.' },
    en: { it: 'Install Pesaner', ib: 'Add to your home screen: faster launch, full screen, and notifications.', ii: 'On iPhone/iPad: tap the Share icon, then “Add to Home Screen”.',
      go: 'Install', later: 'Not now', nt: 'Turn on notifications', nb: 'Get reminders and new messages even when Pesaner is in the background.', ng: 'Enable',
      on: 'Notifications enabled ✅', off: 'Notification permission denied. Enable it in your device site/app settings.', test: 'Pesaner notifications are on 🎉',
      inst: 'Pesaner installed 🎉', unread: 'New messages', unreadB: '{n} new · {t} unread', voice: 'Voice message', noSupport: 'This device does not support web notifications.' }
  };
  function tx(k, v) {
    var lang = (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en' : 'id';
    var s = L[lang][k] || L.id[k] || k;
    if (v) Object.keys(v).forEach(function (x) { s = s.split('{' + x + '}').join(v[x]); });
    return s;
  }
  function toast(m, ty) { try { if (typeof showToast === 'function') showToast(m, ty); } catch (e) {} }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  var isStandalone = function () { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; };
  var isNativeApk = function () { try { return !!(window.AndroidBridge && typeof window.AndroidBridge.isNativeApp === 'function' && window.AndroidBridge.isNativeApp()); } catch (e) { return false; } };
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  var swReg = null, deferred = null;

  /* ---- Service worker ---- */
  if ('serviceWorker' in navigator && secure && !isNativeApk()) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/apps/pesaner/sw.js', { scope: '/apps/pesaner/' }).then(function (r) { swReg = r; }).catch(function () {});
    });
    navigator.serviceWorker.addEventListener('message', function (ev) {
      if (ev.data && ev.data.type === 'pesaner-open') openFromNotification(ev.data.data || {});
    });
  }
  function getReg() {
    if (swReg) return Promise.resolve(swReg);
    if (navigator.serviceWorker && secure) return navigator.serviceWorker.ready.then(function (r) { swReg = r; return r; }).catch(function () { return null; });
    return Promise.resolve(null);
  }

  /* ---- Buka layar tertentu dari notifikasi / shortcut ---- */
  function openFromNotification(d) {
    try {
      if (!d) return;
      if (d.chatKey && typeof switchTab === 'function') {
        switchTab('chat');
        if (d.chatType === 'group' && typeof openGroupThread === 'function') openGroupThread(d.chatKey, d.chatName || '');
        else if (typeof openChatThread === 'function') openChatThread(d.chatKey, d.chatName || d.chatKey, '');
      } else if (d.tab && typeof switchTab === 'function') switchTab(d.tab);
    } catch (e) {}
  }
  var pendingLink = (function () { try { return new URLSearchParams(location.search).get('pwa'); } catch (e) { return null; } })();

  /* ---- Notifikasi sistem (lewat service worker, wajib di Android) ---- */
  function notifGranted() { return 'Notification' in window && Notification.permission === 'granted'; }
  window.pwaNotify = function (title, opts) {
    opts = opts || {};
    if (!notifGranted()) return Promise.resolve(false);
    var o = Object.assign({ icon: '/apps/pesaner/icons/icon-192.png', badge: '/apps/pesaner/icons/badge-96.png', vibrate: [120, 60, 120] }, opts);
    return getReg().then(function (reg) {
      if (reg && reg.showNotification) return reg.showNotification(title, o).then(function () { return true; });
      try { new Notification(title, o); return true; } catch (e) { return false; }
    }).catch(function () { return false; });
  };
  window.pwaOnUnread = function (total, delta) {
    try {
      if (navigator.setAppBadge) { if (total > 0) navigator.setAppBadge(total).catch(function () {}); else if (navigator.clearAppBadge) navigator.clearAppBadge().catch(function () {}); }
    } catch (e) {}
    if (delta > 0 && (document.hidden || !document.hasFocus())) {
      window.pwaNotify(tx('unread'), { body: tx('unreadB', { n: delta, t: total }), tag: 'chat-unread', renotify: true, data: { tab: 'chat' } });
    }
  };

  /* ---- Kartu: pasang aplikasi & izin notifikasi ---- */
  function mkCard(id, html) {
    var el = document.getElementById(id);
    if (!el) { el = document.createElement('div'); el.id = id; el.className = 'pwa-card hidden'; document.body.appendChild(el); }
    el.innerHTML = html; return el;
  }
  function hide(id) { var e = document.getElementById(id); if (e) e.classList.add('hidden'); }
  function showInstall(ios) {
    var el = mkCard('pwa-install', '<img src="icons/pesaner-logo.png" alt="Pesaner"/><div class="tx"><b>' + tx('it') + '</b><p>' + (ios ? tx('ii') : tx('ib')) + '</p></div><div class="act">' +
      (ios ? '' : '<button class="go" id="pwa-go">' + tx('go') + '</button>') + '<button class="no" id="pwa-no">' + tx('later') + '</button></div>');
    el.classList.remove('hidden');
    document.getElementById('pwa-no').onclick = function () { ls('pesaner_pwa_install_dismiss', String(Date.now())); hide('pwa-install'); };
    var g = document.getElementById('pwa-go'); if (g) g.onclick = window.pwaInstall;
  }
  window.pwaInstall = function () {
    if (!deferred) { if (isIOS) showInstall(true); return; }
    hide('pwa-install');
    deferred.prompt();
    deferred.userChoice.then(function (c) { if (c && c.outcome === 'accepted') ls('pesaner_pwa_installed', '1'); else ls('pesaner_pwa_install_dismiss', String(Date.now())); deferred = null; }).catch(function () {});
  };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', function () {
    deferred = null; hide('pwa-install'); ls('pesaner_pwa_installed', '1'); toast(tx('inst'));
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  });

  function showNotif() {
    var el = mkCard('pwa-notif', '<div class="ico">🔔</div><div class="tx"><b>' + tx('nt') + '</b><p>' + tx('nb') + '</p></div><div class="act"><button class="go" id="pwa-ng">' + tx('ng') + '</button><button class="no" id="pwa-nn">' + tx('later') + '</button></div>');
    el.classList.remove('hidden');
    document.getElementById('pwa-nn').onclick = function () { ls('pesaner_pwa_notif_dismiss', String(Date.now())); hide('pwa-notif'); };
    document.getElementById('pwa-ng').onclick = window.pwaEnableNotifications;
  }
  var notifAsking = false;  // true selama popup izin browser masih terbuka
  window.pwaEnableNotifications = function () {
    hide('pwa-notif');
    if (!('Notification' in window)) { toast(tx('noSupport'), 'error'); return; }
    if (notifAsking) return;
    notifAsking = true;
    ls('pesaner_pwa_notif_dismiss', String(Date.now()));  // jangan tampilkan banner lagi sebelum ada keputusan
    var done = function (p) {
      notifAsking = false;
      hide('pwa-notif');
      if (p === 'granted') { if (window.pwaSyncFcm) window.pwaSyncFcm(true); toast(tx('on')); window.pwaNotify('Pesaner', { body: tx('test'), tag: 'pesaner-welcome' }); }
      else if (p === 'denied') toast(tx('off'), 'error');
    };
    try {
      var r = Notification.requestPermission(done); // varian callback (lama)
      if (r && r.then) r.then(done);
    } catch (e) { toast(tx('noSupport'), 'error'); }
  };

  function recent(key, days) { var v = parseInt(ls(key) || '0', 10); return v && (Date.now() - v) < days * 86400000; }
  function tick() {
    if (isNativeApk()) return;
    if (typeof currentUser === 'undefined' || !currentUser) return;
    // File lokal (file://) / HTTP biasa: PWA, service worker & izin notifikasi tidak bisa tersimpan -> jangan ganggu pengguna.
    if (!secure) return;
    if (window.pwaSyncFcm) window.pwaSyncFcm();
    if (isStandalone()) ls('pesaner_pwa_installed', '1');
    // Kartu yang sudah tidak relevan disembunyikan (sudah terpasang / izin sudah diputuskan).
    if (ls('pesaner_pwa_installed') === '1' || isStandalone()) hide('pwa-install');
    if (!('Notification' in window) || Notification.permission !== 'default') hide('pwa-notif');
    if (notifAsking) return;
    if (pendingLink && typeof switchTab === 'function') { var p = pendingLink; pendingLink = null; if (!window.__pesanerPwaConsumed) { try { switchTab(p); history.replaceState(null, '', location.pathname); } catch (e) {} } }
    var installShown = !!document.querySelector('#pwa-install:not(.hidden)');
    var notifShown = !!document.querySelector('#pwa-notif:not(.hidden)');
    if (installShown || notifShown) return;
    // 1) ajak pasang aplikasi (Android/desktop: setelah event browser; iOS: panduan manual)
    if (!isStandalone() && ls('pesaner_pwa_installed') !== '1' && !recent('pesaner_pwa_install_dismiss', 14)) {
      if (deferred) { showInstall(false); return; }
      if (isIOS && !ls('pesaner_pwa_ios_seen')) { ls('pesaner_pwa_ios_seen', '1'); showInstall(true); return; }
    }
    // 2) ajak aktifkan notifikasi
    if ('Notification' in window && Notification.permission === 'default' && !recent('pesaner_pwa_notif_dismiss', 14)) { showNotif(); return; }
    if (isStandalone()) { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} }
  }
  try {
    if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (a) { if (a && a.length) ls('pesaner_pwa_installed', '1'); }).catch(function () {});
  } catch (e) {}
  /* ---- Web Push (Firebase Cloud Messaging): notifikasi saat aplikasi DITUTUP ---- */
  // ISI 4 nilai di bawah dari Firebase Console > Project settings:
  //  - General > Your apps > Web app > SDK setup and configuration (apiKey, messagingSenderId, appId)
  //  - Cloud Messaging > Web configuration > Web Push certificates > Key pair (VAPID)
  var FCM_CFG = {
    apiKey: 'AIzaSyCVrVcLvFvVqJnduIFj-tVqjZE1or4D1Vc',
    authDomain: 'pesaner-996bc.firebaseapp.com',
    projectId: 'pesaner-996bc',
    messagingSenderId: '1030452407807',
    appId: '1:1030452407807:web:7d2b21f75953540046cbca'
  };
  var FCM_VAPID = 'BAEH3quYyIOW7JNJFd4wUDouxcUp45duekqNHO-gtle4x7UB3G7nptyY8F7Ym7IftgFoHpz7eYfqO1KD71cSKrE';
  var FCM_VER = '10.12.2';
  var fcmBusy = false, fcmSyncedFor = null;
  function fcmConfigured() {
    return [FCM_CFG.apiKey, FCM_CFG.messagingSenderId, FCM_CFG.appId, FCM_VAPID].every(function (v) { return v && v.indexOf('ISI_') !== 0; });
  }
  function loadScriptOnce(src) {
    return new Promise(function (ok, fail) {
      var ex = document.querySelector('script[data-fcm="' + src + '"]');
      if (ex) { if (ex.dataset.done) ok(); else { ex.addEventListener('load', ok); ex.addEventListener('error', fail); } return; }
      var s = document.createElement('script'); s.src = src; s.dataset.fcm = src;
      s.onload = function () { s.dataset.done = '1'; ok(); }; s.onerror = fail;
      document.head.appendChild(s);
    });
  }
  function fcmLoadSdk() {
    if (window.firebase && firebase.messaging) return Promise.resolve();
    var base = 'https://www.gstatic.com/firebasejs/' + FCM_VER + '/';
    return loadScriptOnce(base + 'firebase-app-compat.js').then(function () { return loadScriptOnce(base + 'firebase-messaging-compat.js'); });
  }
  // force=true dipakai tepat setelah izin diberikan; selain itu cukup sekali per sesi per user.
  window.pwaSyncFcm = function (force) {
    try {
      if (isNativeApk() || !secure || !notifGranted() || !fcmConfigured() || fcmBusy) return;
      if (typeof currentUser === 'undefined' || !currentUser) return;
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
      var uname = currentUser.username;
      if (!force && fcmSyncedFor === uname) return;
      fcmBusy = true;
      Promise.all([fcmLoadSdk(), navigator.serviceWorker.ready]).then(function (r) {
        if (!firebase.apps.length) firebase.initializeApp(FCM_CFG);
        return firebase.messaging().getToken({ vapidKey: FCM_VAPID, serviceWorkerRegistration: r[1] });
      }).then(function (token) {
        if (!token) return;
        var key = uname + '|' + token, last = parseInt(ls('pesaner_web_fcm_at') || '0', 10);
        // Kirim ke server kalau token/user berubah, atau sudah >7 hari (server bisa saja sudah membersihkannya).
        if (ls('pesaner_web_fcm') === key && last && (Date.now() - last) < 7 * 86400000) { fcmSyncedFor = uname; return; }
        return apiCall('updateWebFcmToken', { username: uname, token: token }).then(function (res) {
          if (res && res.success) { ls('pesaner_web_fcm', key); ls('pesaner_web_fcm_at', String(Date.now())); ls('pesaner_web_fcm_token', token); fcmSyncedFor = uname; }
        });
      }).catch(function () {}).then(function () { fcmBusy = false; });
    } catch (e) { fcmBusy = false; }
  };
  // Dipanggil saat logout: lepas token browser ini dari akun supaya tidak menerima notifikasi akun lama.
  window.pwaUnregisterFcm = function (uname) {
    try {
      var token = ls('pesaner_web_fcm_token');
      fcmSyncedFor = null;
      if (uname && token) apiCall('updateWebFcmToken', { username: uname, token: token, remove: '1' }).catch(function () {});
      try { localStorage.removeItem('pesaner_web_fcm'); localStorage.removeItem('pesaner_web_fcm_at'); localStorage.removeItem('pesaner_web_fcm_token'); } catch (e) {}
    } catch (e) {}
  };

  setInterval(tick, 6000);
  setTimeout(tick, 1500);

  /* ---- Pemutar di latar belakang: Media Session (kontrol layar kunci/notifikasi) ---- */
  var ms = ('mediaSession' in navigator) ? navigator.mediaSession : null;
  var art = [{ src: '/apps/pesaner/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/apps/pesaner/icons/icon-512.png', sizes: '512x512', type: 'image/png' }];
  var current = null;
  function setPos(a) {
    try { if (ms && ms.setPositionState && isFinite(a.duration) && a.duration > 0) ms.setPositionState({ duration: a.duration, playbackRate: a.playbackRate || 1, position: Math.min(a.currentTime, a.duration) }); } catch (e) {}
  }
  function label(a) {
    try { var box = a.closest('.att-media, .msg-bubble, [data-sender]'); var s = box && box.getAttribute && box.getAttribute('data-sender'); if (s) return s; } catch (e) {}
    return 'Pesaner';
  }
  document.addEventListener('play', function (e) {
    var a = e.target; if (!a || a.tagName !== 'AUDIO') return;
    // satu pemutar aktif saja
    document.querySelectorAll('audio').forEach(function (o) { if (o !== a && !o.paused) { try { o.pause(); } catch (x) {} } });
    current = a;
    if (!ms) return;
    try { ms.metadata = new MediaMetadata({ title: tx('voice'), artist: label(a), album: 'Pesaner', artwork: art }); ms.playbackState = 'playing'; } catch (x) {}
    var h = function (n, f) { try { ms.setActionHandler(n, f); } catch (x) {} };
    h('play', function () { if (current) current.play(); });
    h('pause', function () { if (current) current.pause(); });
    h('stop', function () { if (current) { current.pause(); current.currentTime = 0; } });
    h('seekbackward', function (d) { if (current) current.currentTime = Math.max(0, current.currentTime - ((d && d.seekOffset) || 10)); });
    h('seekforward', function (d) { if (current) current.currentTime = Math.min(current.duration || 1e9, current.currentTime + ((d && d.seekOffset) || 10)); });
    h('seekto', function (d) { if (current && d && d.seekTime != null) current.currentTime = d.seekTime; });
    setPos(a);
  }, true);
  document.addEventListener('pause', function (e) { if (ms && e.target === current) { try { ms.playbackState = 'paused'; } catch (x) {} } }, true);
  document.addEventListener('ended', function (e) { if (ms && e.target === current) { try { ms.playbackState = 'none'; } catch (x) {} } }, true);
  document.addEventListener('timeupdate', function (e) { if (e.target === current) setPos(current); }, true);
  document.addEventListener('ratechange', function (e) { if (e.target === current) setPos(current); }, true);
})();
