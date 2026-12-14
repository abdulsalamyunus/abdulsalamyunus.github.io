(function () {
    const __bootEl = document.getElementById('anduBootData');
    const __boot = __bootEl ? JSON.parse(__bootEl.textContent || '{}') : {};
    const ALL_APPS = Array.isArray(__boot.ALL_APPS) ? __boot.ALL_APPS : [];
    const base = typeof __boot.base === 'string' ? __boot.base : '/';
    const initialAppId = __boot.initialAppId || null;

    // Backend Pesaner (Google Apps Script) — sama dengan SCRIPT_URL di apps/pesaner/index.html
    const PESANER_API = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';

    const WEATHERS = [
      { city: 'Bekasi', temp: '31°', desc: 'Cerah Berawan • H:33° L:25°', icon: 'sun', color: '#fde047' },
      { city: 'Jakarta', temp: '30°', desc: 'Berawan Sebagian • H:32° L:24°', icon: 'cloud-sun', color: '#bae6fd' },
      { city: 'Bandung', temp: '22°', desc: 'Sejuk Berkabut • H:24° L:17°', icon: 'cloud', color: '#e2e8f0' },
      { city: 'Bali', temp: '29°', desc: 'Cerah Tropis • H:31° L:25°', icon: 'sun', color: '#facc15' }
    ];

    const WALLPAPERS = [
      { id: 0, name: 'andu Nebula', cls: 'wp-0' },
      { id: 1, name: 'Sunset Glow', cls: 'wp-1' },
      { id: 2, name: 'Emerald Ocean', cls: 'wp-2' },
      { id: 3, name: 'Sky Aurora', cls: 'wp-3' },
      { id: 4, name: 'Obsidian Pro', cls: 'wp-4' },
      { id: 5, name: 'Pastel Dream', cls: 'wp-5' }
    ];


    const state = {
      viewMode: 'desktop',
      currentPage: 0,
      trackIndex: 0,
      isPlaying: false,
      progress: 42,
      weatherIndex: 0,
      wallpaperIndex: 0,
      theme: 'dark',
      brightness: 100,
      volume: 65,
      silent: false,
      locked: false,
      wifi: typeof navigator !== 'undefined' ? !!navigator.onLine : true, cellular: false, dnd: false, charging: null, batteryLevel: null, netLabel: 'Online', netSpeedText: 'Online', pingText: '—',
      notifDrawerOpen: false,
      lastToastAppId: null,
      notifications: (function () {
        try {
          const saved = JSON.parse(localStorage.getItem('andu_os_notifs_v1') || 'null');
          if (Array.isArray(saved)) return saved.map(function (n) { if (!(Number(n.ts) > 1e12)) { var t = Math.floor(Number(n.id)); n.ts = t > 1e12 ? t : Date.now(); } return n; });
        } catch (e) {}
        return [];
      })(),
      activeApp: initialAppId || null,
      settingsView: 'main',
      profileUser: '',
      logoutConfirm: false,
      appMaximized: false,
      calcBuf: '', calcTop: '', calcDone: false, calcAns: 0, calcMode: 'basic', calcDeg: true, calcInv: false,
      calcHistory: ['125 × 8 = 1000', '45000 + 12500 = 57500'],
      notes: JSON.parse(localStorage.getItem('andu_notes') || 'null') || [
        { id: 1, title: 'Selamat Datang di andu OS', body: 'Setiap aplikasi memiliki URL statis tersendiri agar ter-crawl mesin pencari, sambil tetap halus seperti aplikasi native.', date: 'Hari ini, 09:41' },
        { id: 2, title: 'Ide Desain UI/UX', body: 'Kombinasi mesh gradient, glassmorphism blur(26px), dan layout desktop bento auto-fit.', date: 'Kemarin' }
      ],
    };

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function syncViewportHeight() {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    }

    function init() {
      syncViewportHeight();
      restoreV4Prefs();
      loadMusicStore();
      window.addEventListener('resize', syncViewportHeight);
      updateClock();
      setInterval(updateClock, 1000);
      setupSwipeGestures();
      setupKeyboardShortcuts();
      renderNotifications();
      if (state.activeApp) dismissAppNotifications(state.activeApp);
      updateSystemIndicatorsUI();

      // Close dynamic island when clicking outside
      const screenEl = document.getElementById('phoneScreen');
      if (screenEl) {
        screenEl.addEventListener('click', (e) => {
          const di = document.getElementById('dynamicIsland');
          if (di && di.classList.contains('expanded') && !di.contains(e.target)) {
            closeDynamicIsland();
          }
        });
      }

      // Hydrate interactive app content when visiting /kalkulator/ etc. directly
      if (state.activeApp) {
        const bodyEl = document.getElementById('appBody');
        const activeObj = ALL_APPS.find(a => a.id === state.activeApp);
        if (activeObj && (activeObj.embedPath || activeObj.embedUrl || state.activeApp === 'camera' || state.activeApp === 'gallery')) applyAppView(state.activeApp);
        else if (bodyEl && !bodyEl.querySelector('[data-hydrated]')) {
          bodyEl.innerHTML = renderInteractiveAppHTML(state.activeApp);
          if (state.activeApp === 'music') { updateMusicAppDynamic(); startYtLayoutLoop(); }
          if (state.activeApp === 'clock') clkTick();
        }
      }
      [
        restorePesanerBadge,
        restoreMarketBadge,
        restoreWallpaper,
        preloadPesaner,
        preloadPhone,
        initMusic,
        initCapataWeather,
        initPwa,
        handleLaunchParams,
        drainPendingNotifs,
        initDrive,
        maybeShowPinerOnboarding,
        refreshIcons
      ].forEach(fn => { try { fn(); } catch (err) { console.error('[andu OS]', fn.name, err); } });
    }

    /* ===== Aplikasi embed (Pesan = Pesaner) =====
       Satu iframe Pesaner dipakai bersama: konteks 'pesan' (Chat) di menu Pesan, konteks 'settings' (Profil) di menu Pengaturan. */
    const PES = { ready: false, queue: [] };
    let pendingSettingsView = null;

    /* Loader Piner untuk aplikasi iframe: tampil sampai iframe selesai dimuat (maks. 15 dtk). */
    (function initEmbedLoader() {
      const el = document.getElementById('embedLoader');
      const frames = [document.getElementById('appEmbed'), document.getElementById('appEmbedExt'), document.getElementById('appEmbedPhone')].filter(Boolean);
      if (!el || !frames.length) return;
      let tm = 0;
      const update = () => {
        const fg = frames.find(f => f.classList.contains('is-fg'));
        const show = !!fg && fg.dataset.ready !== '1';
        if (show) { const h = document.querySelector('.app-window .app-header'); el.style.top = (h ? h.offsetHeight : 52) + 'px'; }
        el.classList.toggle('show', show);
        clearTimeout(tm);
        if (show) tm = setTimeout(() => { fg.dataset.ready = '1'; update(); }, 15000);
      };
      // v6.2: sembunyikan loader begitu DOM sub-aplikasi siap (sinyal app-ready / bridge Pesaner), tanpa menunggu semua aset CDN.
      window.addEventListener('message', (ev) => {
        if (ev.origin !== window.location.origin) return;
        const d = ev.data;
        if (!d || typeof d !== 'object') return;
        const ready = (d.source === 'andu-app' && d.type === 'app-ready') || d.type === 'PESANER_BRIDGE_READY';
        if (!ready) return;
        const f = frames.find(x => x.contentWindow === ev.source);
        if (f && f.getAttribute('src') && f.dataset.ready !== '1') { f.dataset.ready = '1'; update(); }
      });
      frames.forEach(f => {
        f.addEventListener('load', () => { if (f.getAttribute('src')) f.dataset.ready = '1'; update(); });
        new MutationObserver(list => { list.forEach(r => { if (r.attributeName === 'data-app') f.dataset.ready = '0'; }); update(); })
          .observe(f, { attributes: true, attributeFilter: ['class', 'data-app'] });
      });
    })();

    function ensureEmbedLoaded(appObj) {
      const frame = document.getElementById('appEmbed');
      if (!frame || !appObj || !appObj.embedPath) return frame;
      if (frame.getAttribute('data-app') !== appObj.id) {
        frame.setAttribute('data-app', appObj.id);
        frame.title = appObj.name;
        frame.src = `${base}${appObj.embedPath}`;
      }
      return frame;
    }
    function messagesApp() { return ALL_APPS.find(a => a.id === 'messages'); }
    // Alamat iframe: embedUrl (situs lain, mis. andu.my.id/market/) atau embedPath (berkas di situs OS ini).
    function embedSrc(a) { return a.embedUrl || `${base}${a.embedPath}`; }

    /* ===== App Market (andu.my.id/market/) =====
       Dimuat di iframe kedua (#appEmbedExt). andu.my.id dan os.andu.my.id satu situs (same-site), jadi sesi login market di
       localStorage andu.my.id tetap dipakai bersama. Market (mode "di dalam OS") mengirim jumlah pesan belum dibaca. */
    const MARKET_ORIGIN = (() => { try { const a = ALL_APPS.find(x => x.id === 'store'); return a && a.embedUrl ? new URL(a.embedUrl).origin : ''; } catch (e) { return ''; } })();
    window.addEventListener('message', (ev) => {
      if (!MARKET_ORIGIN || ev.origin !== MARKET_ORIGIN) return;
      const ext = document.getElementById('appEmbedExt');
      if (!ext || ev.source !== ext.contentWindow) return;
      const d = ev.data;
      if (!d || d.source !== 'andu-market' || d.type !== 'badge' || typeof d.unread !== 'number') return;
      const n = Math.max(0, Math.min(999, d.unread | 0));
      try { localStorage.setItem('andu_market_unread', String(n)); } catch (e) {}
      setAppBadge('store', n);
    });
    function restoreMarketBadge() {
      let n = 0;
      try { n = parseInt(localStorage.getItem('andu_market_unread') || '0', 10) || 0; } catch (e) {}
      setAppBadge('store', n);
    }

    // Kirim pesan ke iframe; kalau belum siap ditunda sampai Pesaner mengirim 'ready'.
    function postToPesaner(msg) {
      const frame = document.getElementById('appEmbed');
      const payload = Object.assign({ source: 'andu-os' }, msg);
      if (PES.ready && frame && frame.contentWindow) {
        try { frame.contentWindow.postMessage(payload, window.location.origin); } catch (e) {}
      } else {
        if (payload.type === 'open' || payload.type === 'pwa-state') PES.queue = PES.queue.filter(m => m.type !== payload.type);
        PES.queue.push(payload);
      }
    }
    function flushPesanerQueue() {
      const frame = document.getElementById('appEmbed');
      const q = PES.queue; PES.queue = [];
      q.forEach(m => { try { frame.contentWindow.postMessage(m, window.location.origin); } catch (e) {} });
    }

    function setAppHeader(icon, text) {
      document.getElementById('appHeaderTitle').innerHTML = `<i data-lucide="${icon}" size="17" style="color:var(--accent)"></i> <span>${escapeHTML(text)}</span>`;
    }

    function applyAppView(appId) {
      const appObj = ALL_APPS.find(a => a.id === appId) || ALL_APPS[0];
      const body = document.getElementById('appBody');
      const isMedia = appId === 'camera' || appId === 'gallery';
      if (!isMedia) unmountMedia();
      body.classList.toggle('media-body', isMedia);
      const frame = document.getElementById('appEmbed');
      const profileView = appId === 'settings' && state.settingsView === 'profile';
      const back = document.getElementById('appBackBtn');
      if (back) back.style.display = profileView ? 'inline-flex' : 'none';
      const full = document.getElementById('appFullBtn');
      if (full) {
        // hanya aplikasi yang punya halaman sendiri di /apps/
        const path = !profileView && String(appObj.embedPath || '').startsWith('apps/') ? appObj.embedPath : '';
        full.style.display = path ? 'inline-flex' : 'none';
        full.onclick = () => { location.href = `${base}${path}`; };
      }
      const ext = document.getElementById('appEmbedExt');
      const phoneFr = document.getElementById('appEmbedPhone');
      const isPhone = appObj.id === 'phone' && !profileView;
      const isExt = !!(appObj.embedPath || appObj.embedUrl) && appObj.id !== 'messages' && !isPhone && !profileView;
      if (phoneFr) {
        if (isPhone) {
          ensurePhoneLoaded();
          phoneFr.classList.add('is-fg'); phoneFr.classList.remove('is-bg');
          if (location.search.includes('call=')) {
            try {
              const target = new URLSearchParams(location.search).get('call');
              if (target) setTimeout(() => postToPhone({ type: 'set-call-target', target }), 450);
            } catch (e) {}
          }
        } else {
          phoneFr.classList.remove('is-fg'); phoneFr.classList.add('is-bg');
        }
      }
      if (ext) {
        if (isExt) {
          if (ext.getAttribute('data-app') !== appObj.id) { ext.setAttribute('data-app', appObj.id); ext.title = appObj.name; ext.src = embedSrc(appObj); }
          else if (ext.contentWindow) {
            // Aplikasi yang sudah termuat (Dompet/Catatan) disegarkan status loginnya saat ditampilkan lagi
            try { ext.contentWindow.postMessage({ source: 'andu-os', type: 'session-changed', loggedIn: !!pesanerSession(), ts: Date.now() }, window.location.origin); } catch (e) {}
          }
          ext.classList.add('is-fg'); ext.classList.remove('is-bg');
        } else { ext.classList.remove('is-fg'); ext.classList.add('is-bg'); }
      }
      if (isPhone || isExt) {
        body.style.display = 'none';
        frame.classList.remove('is-fg'); frame.classList.add('is-bg');
      } else if (appObj.embedPath || profileView) {
        ensureEmbedLoaded(appObj.embedPath ? appObj : messagesApp());
        body.style.display = 'none';
        frame.classList.add('is-fg');
        frame.classList.remove('is-bg');
        if (profileView) {
          setAppHeader('user', pesanerSession() ? 'Profil Pesaner' : 'Masuk ke Pesaner');
          postToPesaner({ type: 'open', tab: 'profile', ctx: 'settings', username: state.profileUser || '' });
        } else {
          postToPesaner({ type: 'open', tab: 'chat', ctx: 'pesan' });
        }
      } else {
        body.style.display = '';
        frame.classList.remove('is-fg');
        frame.classList.add('is-bg');
        if (isMedia) unmountMedia();
        body.innerHTML = renderInteractiveAppHTML(appId);
        if (isMedia) mountMedia(appId);
        if (appId === 'clock') clkTick();
        if (appId === 'music') { updateMusicAppDynamic(); layoutYtHost(); startYtLayoutLoop(); }
      }
      layoutYtHost();
    }

    function setAppBadge(appId, count) {
      document.querySelectorAll(`.app-icon[data-app-id="${appId}"]`).forEach(icon => {
        let badge = icon.querySelector('.app-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'app-badge';
          icon.appendChild(badge);
        }
        badge.textContent = count > 99 ? '99+' : String(count);
        badge.classList.toggle('is-empty', !(count > 0));
      });
      if (appId === 'messages') {
        try {
          if (count > 0 && navigator.setAppBadge) navigator.setAppBadge(count).catch(() => {});
          else if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {});
        } catch (e) {}
      }
    }

    function pesanerSession() {
      try { return JSON.parse(localStorage.getItem('pesaner_user') || 'null'); } catch (e) { return null; }
    }

    // Badge awal diambil dari data unread terakhir yang disimpan Pesaner (origin sama), tanpa menunggu iframe siap.
    function restorePesanerBadge() {
      const u = pesanerSession();
      let n = 0;
      if (u && u.username) {
        try { n = parseInt(localStorage.getItem('pesaner_unread_' + u.username) || '0', 10) || 0; } catch (e) {}
      }
      setAppBadge('messages', n);
    }

    // Jika pengguna sudah pernah login di Pesaner, muat di latar belakang supaya badge, notifikasi, dan token push tetap hidup.

    /* ===== Persistent Background Telepon + Full-Screen Incoming Call + Dynamic Island Call Pill (v5.0) ===== */
    const OS_PHONE_BUS = ('BroadcastChannel' in window) ? new BroadcastChannel('andu-phone-bus-v5') : null;
    let pendingGlobalCall = null;
    let activeOsCallInfo = null;
    let musicPausedByCall = false;

    function phoneApp() { return ALL_APPS.find(a => a.id === 'phone'); }
    function ensurePhoneLoaded() {
      const pf = document.getElementById('appEmbedPhone');
      const pa = phoneApp();
      if (!pf || !pa || !pa.embedPath) return pf;
      if (pf.getAttribute('data-app') !== 'phone') {
        pf.setAttribute('data-app', 'phone');
        pf.title = pa.name;
        const qCall = (location.search.includes('call=') || location.search.includes('incoming=')) ? location.search : '';
        phoneListening = false;
        pf.src = `${base}${pa.embedPath}${qCall}`;
      }
      return pf;
    }
    function registerAppsSW() {
      // v6.6: SW bersama untuk /apps/ (Pesaner & Capata tetap memakai SW masing-masing)
      if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
      const go = () => navigator.serviceWorker.register(`${base}apps/sw.js`, { scope: `${base}apps/` }).catch(() => {});
      const later = () => ('requestIdleCallback' in window) ? window.requestIdleCallback(go, { timeout: 6000 }) : setTimeout(go, 3000);
      if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
    }
    registerAppsSW();

    /* ===== v6.12 Task Manager: lihat & tutup aplikasi yang masih hidup di latar belakang ===== */
    const TM_FRAMES = { appEmbed: { sys: true }, appEmbedExt: { sys: false }, appEmbedPhone: { sys: true } };
    function tmAlive(fr) { const src = fr && fr.getAttribute('src'); return !!(fr && fr.getAttribute('data-app') && src && src !== 'about:blank'); }
    function tmCollect() {
      const out = [];
      Object.keys(TM_FRAMES).forEach((fid) => {
        const fr = document.getElementById(fid);
        if (!tmAlive(fr)) return;
        const id = fr.getAttribute('data-app');
        const app = ALL_APPS.find(a => a.id === id);
        if (!app) return;
        out.push({ kind: 'frame', fid, id, name: app.name, icon: app.icon, bg: app.bg, sys: TM_FRAMES[fid].sys, fg: fr.classList.contains('is-fg') && state.activeApp === id });
      });
      if (typeof MUSIC !== 'undefined' && MUSIC.now) {
        out.push({ kind: 'music', id: 'music', name: 'Musik', sub: String(MUSIC.now.title || 'Sedang diputar').slice(0, 40), icon: 'music', bg: '', sys: false, fg: state.activeApp === 'music' });
      }
      return out;
    }
    function tmBadge() {
      const b = document.getElementById('tsBadge'); if (!b) return;
      const n = tmCollect().length;
      b.textContent = String(n); b.classList.toggle('hidden', n === 0);
    }
    function tmFreeFrame(fid) {
      const fr = document.getElementById(fid); if (!fr) return;
      if (fr.classList.contains('is-fg') && state.activeApp) goHome();
      if (fid === 'appEmbed') PES.ready = false;
      if (fid === 'appEmbedPhone') phoneListening = false;
      if (fid === 'appEmbedExt') clearTimeout(window.__anduExtCleanupTm);
      fr.removeAttribute('data-app'); fr.dataset.ready = '0';
      fr.classList.remove('is-fg'); fr.classList.add('is-bg');
      fr.src = 'about:blank';
    }
    function tmRenderMem() {
      const el = document.getElementById('tsMem'); if (!el) return;
      const m = performance && performance.memory;
      el.textContent = m && m.usedJSHeapSize ? `Memori halaman ±${Math.round(m.usedJSHeapSize / 1048576)} MB` : '';
    }
    function tmRender() {
      const list = document.getElementById('tsList'); if (!list) return;
      const items = tmCollect();
      window.__tmItems = items;
      const hasSys = items.some(i => i.sys);
      document.getElementById('tsCloseAll').disabled = !items.length;
      document.getElementById('tsNote').textContent = hasSys
        ? 'Pesan & Telepon adalah layanan latar (menjaga chat dan panggilan masuk siap). Boleh ditutup untuk melegakan memori; dimuat ulang otomatis saat dibuka lagi. Notifikasi tetap masuk lewat push.'
        : (items.length ? '' : 'Tidak ada aplikasi di latar belakang. andu OS sedang ringan.');
      if (!items.length) { list.innerHTML = '<div class="ts-empty">Tidak ada aplikasi terbuka.<br>Semua aplikasi sudah ditutup.</div>'; tmBadge(); return; }
      list.innerHTML = items.map((it, i) => `
        <div class="ts-card${it.fg ? ' is-fg' : ''}" data-i="${i}">
          <button type="button" class="ts-x" data-x="${i}" aria-label="Tutup ${escapeHTML(it.name)}"><i data-lucide="x" size="14"></i></button>
          <div class="ts-ico" style="${it.bg ? 'background:' + it.bg : ''}"><i data-lucide="${escapeHTML(it.icon || 'square')}" size="30"></i></div>
          <div class="ts-name">${escapeHTML(it.name)}</div>
          ${it.sub ? `<div class="ts-sub">${escapeHTML(it.sub)}</div>` : ''}
          <span class="ts-chip${it.fg ? ' fg' : it.sys ? ' sys' : ''}">${it.fg ? 'Sedang dibuka' : it.sys ? 'Layanan latar' : 'Di latar belakang'}</span>
        </div>`).join('');
      refreshIcons();
      tmBadge();
    }
    function tmCloseItem(i, cardEl) {
      const it = (window.__tmItems || [])[i]; if (!it) return;
      const done = () => {
        if (it.kind === 'music') { try { stopMusic(); } catch (e) {} }
        else tmFreeFrame(it.fid);
        tmRender();
      };
      if (cardEl) { cardEl.classList.add('is-leaving'); setTimeout(done, 190); } else done();
    }
    function toggleTaskSwitcher(force) {
      const el = document.getElementById('taskSwitcher'); if (!el) return;
      const open = typeof force === 'boolean' ? force : !el.classList.contains('open');
      if (open) { toggleNotifDrawer(false); tmRender(); tmRenderMem(); }
      el.classList.toggle('open', open);
    }
    function closeAllTasks() {
      tmCollect().forEach((it) => { if (it.kind === 'music') { try { stopMusic(); } catch (e) {} } else tmFreeFrame(it.fid); });
      tmRender();
      try { toastOS('Semua aplikasi latar ditutup'); } catch (e) {}
    }
    (function setupTaskSwitcher() {
      const list = document.getElementById('tsList'); if (!list) return;
      // Ketuk kartu = buka aplikasi; ketuk ✕ = tutup; seret kartu ke atas = tutup (seperti recents HP)
      let sx = 0, sy = 0, dragEl = null, dy = 0;
      list.addEventListener('click', (e) => {
        const x = e.target.closest('[data-x]');
        if (x) { e.stopPropagation(); tmCloseItem(+x.dataset.x, x.closest('.ts-card')); return; }
        const card = e.target.closest('.ts-card'); if (!card) return;
        const it = (window.__tmItems || [])[+card.dataset.i]; if (!it) return;
        toggleTaskSwitcher(false);
        if (it.kind === 'music') openMusicApp(); else navigateToApp(it.id, true);
      });
      list.addEventListener('touchstart', (e) => { const c = e.target.closest('.ts-card'); if (!c || e.target.closest('[data-x]')) return; dragEl = c; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dy = 0; }, { passive: true });
      list.addEventListener('touchmove', (e) => {
        if (!dragEl) return;
        const ddx = e.touches[0].clientX - sx, ddy = e.touches[0].clientY - sy;
        if (Math.abs(ddy) > Math.abs(ddx) && ddy < 0) { dy = ddy; dragEl.style.transition = 'none'; dragEl.style.transform = `translateY(${ddy}px)`; dragEl.style.opacity = String(Math.max(0.25, 1 + ddy / 260)); }
      }, { passive: true });
      list.addEventListener('touchend', () => {
        if (!dragEl) return;
        const c = dragEl; dragEl = null; c.style.transition = '';
        if (dy < -90) { c.style.transform = ''; c.style.opacity = ''; tmCloseItem(+c.dataset.i, c); }
        else { c.style.transform = ''; c.style.opacity = ''; }
        dy = 0;
      });
      window.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleTaskSwitcher(false); });
      // lencana jumlah aplikasi hidup di status bar
      ['appEmbed', 'appEmbedExt', 'appEmbedPhone'].forEach((id) => {
        const f = document.getElementById(id);
        if (f) new MutationObserver(tmBadge).observe(f, { attributes: true, attributeFilter: ['data-app', 'src'] });
      });
      // (lencana dihitung saat iframe berubah; MUSIC baru dibuat di bawah, jadi tidak dipanggil langsung di sini)
    })();
    Object.assign(window, { toggleTaskSwitcher, closeAllTasks });

    function isLowEndDevice() { return document.documentElement.getAttribute('data-perf') === 'low'; }

    function preloadPhone() {
      // v6.2: tanpa login Pesaner tidak ada panggilan masuk → tidak perlu memuat Telepon. Ditunda ke idle agar boot & scroll beranda lega.
      const run = () => {
        if (!pesanerSession()) return;
        if ('requestIdleCallback' in window) window.requestIdleCallback(() => ensurePhoneLoaded(), { timeout: 4000 });
        else ensurePhoneLoaded();
      };
      const delay = isLowEndDevice() ? 4000 : 1800;
      if (document.readyState === 'complete') setTimeout(run, delay);
      else window.addEventListener('load', () => setTimeout(run, delay));
      setTimeout(checkPendingCallOnBoot, 600);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkPendingCallOnBoot();
      });
    }
    // Kirim sinyal 'session-changed' ke iframe aplikasi terhubung (#appEmbedExt) + kanal sesi lintas-iframe
    function broadcastSessionChanged(msg) {
      const payload = Object.assign({ source: 'andu-os', ts: Date.now() }, msg);
      const ext = document.getElementById('appEmbedExt');
      if (ext && ext.contentWindow) { try { ext.contentWindow.postMessage(payload, window.location.origin); } catch (e) {} }
      try {
        if (typeof BroadcastChannel !== 'undefined') { const sb = new BroadcastChannel('andu-session-bus'); sb.postMessage(payload); sb.close(); }
      } catch (e) {}
    }
    // Perintah panggilan ditahan sampai iframe Telepon benar-benar siap (penting saat dibuka dari notifikasi)
    let phoneListening = false;
    const phoneQueue = [];
    function postToPhone(msg) {
      const payload = Object.assign({ source: 'andu-os', ts: Date.now() }, msg);
      const pf = document.getElementById('appEmbedPhone');
      const isCommand = /^(accept-call|reject-call|set-call-target)$/.test(msg.type);
      if (isCommand && !phoneListening) { phoneQueue.push(msg); ensurePhoneLoaded(); return; }
      if (pf && pf.contentWindow) {
        try { pf.contentWindow.postMessage(payload, window.location.origin); } catch (e) {}
      }
      // Perintah tidak disiarkan lewat bus agar tab lain tidak ikut menerima/menolak
      try { if (OS_PHONE_BUS && !isCommand) OS_PHONE_BUS.postMessage(payload); } catch (e) {}
    }

    // Cek panggilan aktif saat andu OS baru dibuka (Cold Start dari Push Notif HP/Windows)
    async function checkPendingCallOnBoot() {
      const u = pesanerSession();
      if (!u || !u.username) return;
      try {
        const res = await pesanerApi('getPendingCall', { username: u.username });
        if (res && res.success && res.call && res.call.status === 'ringing') {
          const c = res.call;
          const sentAt = c.sentAt || c.timestamp || c.createdAt || 0;
          if (window.AnduCalls.isDead(c.callId || '', c.caller, sentAt)) return;
          ensurePhoneLoaded();
          showGlobalIncomingCall(c.caller, !!c.video, c.callerName || c.caller, c.callId || '');
          postToPhone({
            type: 'andu-call-push',
            callEvent: 'ring',
            callId: c.callId || '',
            caller: c.caller || '',
            callerName: c.callerName || c.caller || '',
            video: !!c.video
          });
        }
      } catch (e) {}
    }

    let osRingAudioCtx = null;
    let osRingIv = null;
    let osRingTm = null;
    function startOsRingChime() {
      stopOsRingChime();
      const beep = () => {
        try {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!osRingAudioCtx) osRingAudioCtx = new Ctx();
          if (osRingAudioCtx.state === 'suspended') osRingAudioCtx.resume().catch(() => {});
          const now = osRingAudioCtx.currentTime;
          const g = osRingAudioCtx.createGain();
          g.gain.setValueAtTime(0.06, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
          g.connect(osRingAudioCtx.destination);
          [587.3, 880].forEach(f => {
            const osc = osRingAudioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now);
            osc.connect(g);
            osc.start(now);
            osc.stop(now + 0.35);
          });
        } catch (e) {}
      };
      beep();
      osRingIv = setInterval(beep, 2400);
    }
    function stopOsRingChime() {
      if (osRingIv) { clearInterval(osRingIv); osRingIv = null; }
    }

    function updateDynamicIslandCallState(info) {
      activeOsCallInfo = info || null;
      const di = document.getElementById('dynamicIsland');
      const diMini = document.getElementById('diMiniTrack');
      const diWave = document.getElementById('diWave');
      if (!di || !diMini) return;
      if (activeOsCallInfo) {
        di.classList.add('in-call');
        diMini.textContent = `📞 @${activeOsCallInfo.peer} • ${activeOsCallInfo.timer || 'Aktif'}`;
        if (diWave) diWave.classList.add('playing');
      } else {
        di.classList.remove('in-call');
        if (typeof updateMusicUI === 'function') updateMusicUI();
      }
    }

    function showGlobalIncomingCall(caller, isVideo, callerName, callId) {
      const overlay = document.getElementById('osCallOverlay');
      if (!overlay) return;
      const cleanCaller = String(caller || 'pengguna').replace(/^@/, '');
      const display = String(callerName || ('@' + cleanCaller));
      if (window.AnduCalls.isDead(callId || '', cleanCaller)) return;
      clearTimeout(osRingTm);
      osRingTm = setTimeout(hideGlobalIncomingCall, 45000);
      pendingGlobalCall = { caller: cleanCaller, callerName: display, video: !!isVideo, callId: String(callId || '') };

      // Jeda musik OS otomatis saat ada panggilan masuk
      if (state.isPlaying && typeof playerPause === 'function') {
        musicPausedByCall = true;
        playerPause();
      }

      const av = document.getElementById('osCallAv');
      const pill = document.getElementById('osCallPill');
      const nm = document.getElementById('osCallName');
      const sub = document.getElementById('osCallSub');
      if (av) av.textContent = cleanCaller.slice(0, 1).toUpperCase();
      if (pill) pill.textContent = isVideo ? '📹 Panggilan Video Masuk • andu OS' : '📞 Panggilan Suara Masuk • andu OS';
      if (nm) nm.textContent = display;
      if (sub) sub.textContent = `@${cleanCaller} sedang memanggil Anda…`;

      // Tampilkan Full-Screen Overlay khusus di Beranda & semua menu selain Telepon
      if (state.activeApp !== 'phone') {
        overlay.classList.add('show');
        startOsRingChime();
      }
      setAppBadge('phone', 1);
    }

    function hideGlobalIncomingCall() {
      stopOsRingChime();
      clearTimeout(osRingTm);
      pendingGlobalCall = null;
      const overlay = document.getElementById('osCallOverlay');
      if (overlay) overlay.classList.remove('show');
      setAppBadge('phone', 0);
    }

    function acceptGlobalPhoneCall() {
      const info = pendingGlobalCall || {};
      hideGlobalIncomingCall();
      ensurePhoneLoaded();
      if (state.activeApp !== 'phone') navigateToApp('phone', true);
      setTimeout(() => {
        postToPhone({
          type: 'accept-call',
          caller: info.caller || '',
          callerName: info.callerName || '',
          callId: info.callId || '',
          video: !!info.video
        });
      }, 150);
    }

    function rejectGlobalPhoneCall() {
      const info = pendingGlobalCall || {};
      hideGlobalIncomingCall();
      if (!info.caller || window.AnduCalls.wasRejected(info.callId)) return;
      window.AnduCalls.done(info.callId, info.caller, 'reject');
      postToPhone({ type: 'reject-call', caller: info.caller, callId: info.callId || '', video: !!info.video });
      toastOS('Panggilan ditolak');
      if (musicPausedByCall && typeof playerPlay === 'function') {
        musicPausedByCall = false;
        playerPlay();
      }
    }

    function quickReplyAndRejectCall() {
      const info = pendingGlobalCall || {};
      rejectGlobalPhoneCall();
      const me = pesanerSession();
      if (me && me.username && info.caller) {
        pesanerApi('sendMessage', {
          fromUsername: me.username,
          toUsername: info.caller,
          content: 'Maaf sedang sibuk, nanti saya hubungi kembali ya.',
          type: 'text'
        }).then(() => toastOS(`Pesan singkat terkirim ke @${info.caller}`)).catch(() => {});
      }
    }

    function handlePhoneEvent(d) {
      if (!d || d.source !== 'andu-phone') return;
      if (d.type === 'phone-listening') {
        phoneListening = true;
        phoneQueue.splice(0).forEach(postToPhone);
      } else if (d.type === 'incoming-call') {
        showGlobalIncomingCall(d.caller, !!d.video, d.callerName || '', d.callId || '');
      } else if (d.type === 'call-connected') {
        hideGlobalIncomingCall();
        updateDynamicIslandCallState({ peer: d.peer || 'Teman', timer: d.timer || '00:00' });
      } else if (d.type === 'call-tick') {
        if (activeOsCallInfo) {
          updateDynamicIslandCallState({ peer: d.peer || activeOsCallInfo.peer, timer: d.timer || '00:00' });
        }
      } else if (d.type === 'call-ended') {
        hideGlobalIncomingCall();
        updateDynamicIslandCallState(null);
        if (musicPausedByCall && typeof playerPlay === 'function') {
          musicPausedByCall = false;
          playerPlay();
        }
      } else if (d.type === 'open-chat') {
        // Dari Telepon: buka menu Pesan langsung ke percakapan dengan pengguna tsb.
        const uname = String(d.username || '').replace(/^@/, '');
        if (!uname) return;
        navigateToApp('messages', true);
        // Dikirim setelah pesan 'open' bawaan navigateToApp; bila Pesaner belum siap, antrean menjaga urutannya.
        setTimeout(() => postToPesaner({ type: 'open-chat', username: uname, name: String(d.name || '') }), 120);
      } else if (d.type === 'missed-call') {
        hideGlobalIncomingCall();
        updateDynamicIslandCallState(null);
        pushNotification({
          app: 'Telepon',
          appId: 'phone',
          kind: 'missed',
          key: 'missed:' + String(d.caller || ''),
          ts: Number(d.ts || d.sentAt) || Date.now(),
          title: 'Panggilan Tak Terjawab',
          msg: `Dari @${String(d.caller || 'pengguna')} • Ketuk untuk membuka Telepon`,
          icon: 'phone-missed',
          bg: 'linear-gradient(135deg,#22c55e,#16a34a)'
        });
      }
    }

    // Jalur 1: window postMessage
    window.addEventListener('message', (ev) => {
      if (ev.origin !== window.location.origin) return;
      if (ev.data && ev.data.source === 'andu-phone') handlePhoneEvent(ev.data);
    });
    // Jalur 2: BroadcastChannel lintas-scope (dari SW pesaner-v5 maupun iframe Telepon)
    if (OS_PHONE_BUS) {
      OS_PHONE_BUS.onmessage = (ev) => {
        const d = ev.data;
        if (!d) return;
        if (d.source === 'andu-phone') {
          handlePhoneEvent(d);
        } else if (d.source === 'andu-sw') {
          handleSwCallMessage(d);
        }
      };
    }
    /* ---- Notifikasi dari Service Worker (gempa BMKG via FCM, panggilan tak terjawab) ----
       SW menyimpan juga ke cache 'andu-os-pending-notifs-v1' agar yang masuk saat OS tertutup tetap muncul saat OS dibuka. */
    const NOTIF_PENDING_CACHE = 'andu-os-pending-notifs-v1';
    const seenNotif = (function () { try { return new Set(JSON.parse(localStorage.getItem('andu_notif_seen') || '[]')); } catch (e) { return new Set(); } })();
    function handleSwNotif(m) {
      if (!m || !m.nid || seenNotif.has(m.nid)) return;
      seenNotif.add(m.nid);
      try { localStorage.setItem('andu_notif_seen', JSON.stringify([...seenNotif].slice(-60))); } catch (e) {}
      const ts = Number(m.ts) || Date.now();
      if (m.kind === 'gempa') {
        pushNotification({ app: 'Info Gempa', appId: 'messages', kind: 'gempa', title: String(m.title || 'Info Gempa').slice(0, 80), msg: String(m.body || '').slice(0, 160), ts,
          icon: 'activity', bg: 'linear-gradient(135deg,#ef4444,#b91c1c)', pes: { tab: 'feed' } });
      } else if (m.kind === 'missed') {
        pushNotification({ app: 'Telepon', appId: 'phone', kind: 'missed', key: 'missed:' + String(m.caller || ''), ts, title: 'Panggilan Tak Terjawab',
          msg: `Dari ${m.callerName ? m.callerName + ' (@' + m.caller + ')' : '@' + String(m.caller || 'pengguna')} • Ketuk untuk membuka Telepon`,
          icon: 'phone-missed', bg: 'linear-gradient(135deg,#22c55e,#16a34a)' });
      }
      try { if ('caches' in window) caches.open(NOTIF_PENDING_CACHE).then(c => c.delete('/__andu_notif/' + encodeURIComponent(m.nid))); } catch (e) {}
    }
    async function drainPendingNotifs() {
      if (!('caches' in window)) return;
      try {
        const c = await caches.open(NOTIF_PENDING_CACHE), reqs = await c.keys();
        for (const r of reqs) { try { const res = await c.match(r); if (res) handleSwNotif(await res.json()); } catch (e) {} await c.delete(r); }
      } catch (e) {}
    }

    /* ---- Aktivitas Google Drive selesai (dari Pengaturan, Berkas, Galeri, Kamera) ---- */
    const DRIVE_BUS = ('BroadcastChannel' in window) ? new BroadcastChannel('andu-drive-bus') : null;
    function handleDriveEvent(m) {
      if (!m || m.t !== 'drive') return;
      const blue = 'linear-gradient(135deg,#4285f4,#1a73e8)', warn = 'linear-gradient(135deg,#f59e0b,#d97706)';
      const num = (x) => Math.max(0, parseInt(x, 10) || 0), base = { app: 'Google Drive', kind: 'drive', ts: Number(m.ts) || Date.now() };
      const ok = num(m.ok != null ? m.ok : m.count), fail = num(m.fail), tail = fail ? ` • ${fail} gagal` : '';
      if (m.kind === 'connected') pushNotification(Object.assign({}, base, { appId: 'settings', icon: 'cloud', bg: blue, title: 'Google Drive terhubung', msg: `${m.email || 'Akun Google'} siap. Berkas & cadangan Galeri tersimpan di Drive Anda.` }));
      else if (m.kind === 'disconnected') pushNotification(Object.assign({}, base, { appId: 'settings', icon: 'cloud-off', bg: warn, title: 'Google Drive diputuskan', msg: 'Cadangan otomatis dihentikan.' }));
      else if (m.kind === 'backup') pushNotification(Object.assign({}, base, { appId: 'gallery', icon: 'cloud-upload', bg: blue, title: ok ? 'Cadangan ke Drive selesai' : 'Cadangan ke Drive gagal', msg: ok ? `${ok} foto/video tersimpan di Drive${tail}` : `${fail} item gagal dicadangkan. Coba lagi dari Pengaturan.` }));
      else if (m.kind === 'restore') pushNotification(Object.assign({}, base, { appId: 'gallery', icon: 'cloud-download', bg: blue, title: 'Pemulihan dari Drive selesai', msg: ok ? `${ok} berkas dipulihkan ke Galeri` : 'Tidak ada berkas baru untuk dipulihkan' }));
      else if (m.kind === 'upload') pushNotification(Object.assign({}, base, { appId: 'files', icon: 'cloud-upload', bg: blue, title: ok ? 'Unggah ke Drive selesai' : 'Unggah ke Drive gagal', msg: ok ? `${ok} berkas terunggah ke Berkas Drive${tail}` : `${fail} berkas gagal diunggah.` }));
      else if (m.kind === 'local') pushNotification(Object.assign({}, base, { appId: 'files', icon: 'cloud-download', bg: blue, title: 'Simpan dari Drive selesai', msg: `${ok} berkas disimpan ke Berkas lokal` }));
      else if (m.kind === 'auth') pushNotification(Object.assign({}, base, { appId: 'settings', icon: 'cloud-off', bg: warn, key: 'drive-auth', dedupeMs: 3600000, title: 'Sesi Google Drive berakhir', msg: 'Sambungkan ulang di Pengaturan agar cadangan berlanjut.' }));
    }
    if (DRIVE_BUS) DRIVE_BUS.onmessage = (ev) => { try { handleDriveEvent(ev.data); } catch (e) {} };


    function handleSwCallMessage(m) {
      if (m && m.type === 'andu-notif') { handleSwNotif(m); return; }
      ensurePhoneLoaded();
      if (m.type === 'andu-call-push') {
        const ev = m.callEvent || 'ring';
        if (ev === 'ring') showGlobalIncomingCall(m.caller || '', !!m.video, m.callerName || '', m.callId || '');
        else if (ev === 'cancel') { window.AnduCalls.done(m.callId, m.caller); hideGlobalIncomingCall(); }
        postToPhone(m);
      } else if (m.type === 'andu-call-action') {
        pendingGlobalCall = { caller: m.caller || '', callerName: m.callerName || '', callId: m.callId || '', video: !!m.video };
        if (m.action === 'reject') rejectGlobalPhoneCall();
        else acceptGlobalPhoneCall();
      } else if (m.type === 'andu-open-telepon') {
        if (state.activeApp !== 'phone') navigateToApp('phone', true);
        if (m.caller) postToPhone({ type: 'set-call-target', target: m.caller });
      }
    }
    function preloadPesaner() {
      if (!pesanerSession()) return;
      const appObj = messagesApp();
      if (!appObj || !appObj.embedPath) return;
      const go = () => {
        const run = () => ensureEmbedLoaded(appObj);
        if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 });
        else run();
      };
      if (document.readyState === 'complete') setTimeout(go, 1200);
      else window.addEventListener('load', () => setTimeout(go, 1200));
    }

    function handlePesanerUnread(d) {
      const total = Math.max(0, parseInt(d.total, 10) || 0);
      const delta = parseInt(d.delta, 10) || 0;
      setAppBadge('messages', total);
      if (total === 0) {
        // Semua pesan sudah dibaca (di perangkat ini atau lain) -> notifikasi pesan ikut hilang
        state.notifications = state.notifications.filter(n => !(n.appId === 'messages' && n.kind !== 'gempa'));
        persistNotifs(); renderNotifications();
        return;
      }
      if (delta > 0 && state.activeApp !== 'messages') {
        pushNotification({
          app: 'Pesan',
          appId: 'messages',
          kind: 'chat',
          ts: Number(d.ts) || Date.now(),
          title: d.from ? String(d.from).slice(0, 60) : 'Pesaner',
          msg: d.preview ? String(d.preview).slice(0, 120) : `${delta} pesan baru`,
          icon: 'message-circle',
          bg: 'linear-gradient(135deg,#3b82f6,#2563eb)'
        });
      }
    }

    /* ---- Profil & Keluar (dipindah dari Pesan ke Pengaturan) ---- */
    function openPesanerProfile(username) {
      state.profileUser = username || '';
      if (state.activeApp !== 'settings') {
        pendingSettingsView = 'profile';
        navigateToApp('settings', true);
      } else {
        state.settingsView = 'profile';
        applyAppView('settings');
        refreshIcons();
      }
    }
    function closePesanerProfile() {
      state.settingsView = 'main';
      navigateToApp('settings', false);
    }
    function confirmLogout(mode) {
      if (mode === 'ask') { state.logoutConfirm = true; }
      else if (mode === true) {
        state.logoutConfirm = false;
        ensureEmbedLoaded(messagesApp());
        postToPesaner({ type: 'logout' });
        toastOS('Keluar dari Pesaner…');
      } else { state.logoutConfirm = false; }
      rerenderSettings();
    }
    function rerenderSettings() {
      if (state.activeApp === 'settings' && state.settingsView === 'main') navigateToApp('settings', false);
    }

    function openPesanerFromNotification(data, ts) {
      if (state.activeApp !== 'messages') navigateToApp('messages', true);
      ensureEmbedLoaded(messagesApp());
      postToPesaner({ type: 'notif-open', data: data || {}, ts: ts || Date.now() });
    }
    // Dibuka dari notifikasi saat OS tertutup: /pesan/?pwa=chat&ck=...&ct=...&cn=...
    function handleLaunchParams() {
      try {
        const q = new URLSearchParams(location.search);
        // PRIORITAS 1: Panggilan masuk atau tautan panggilan Telepon (JANGAN PERNAH buka Pesan!)
        const incCaller = q.get('incoming');
        const dialCall = q.get('call');
        if (incCaller) {
          const isVid = q.get('video') === '1';
          const cName = q.get('name') || incCaller;
          const cId = q.get('callId') || '';
          const autoAcc = q.get('auto') === '1';
          history.replaceState(null, '', `${base}telepon/`);
          if (state.activeApp !== 'phone') navigateToApp('phone', false);
          ensurePhoneLoaded();
          if (autoAcc) {
            setTimeout(() => postToPhone({ type: 'accept-call', caller: incCaller, callerName: cName, callId: cId, video: isVid }), 220);
          } else {
            showGlobalIncomingCall(incCaller, isVid, cName, cId);
          }
          return;
        }
        if (dialCall) {
          history.replaceState(null, '', `${base}telepon/`);
          if (state.activeApp !== 'phone') navigateToApp('phone', false);
          ensurePhoneLoaded();
          setTimeout(() => postToPhone({ type: 'set-call-target', target: dialCall }), 260);
          return;
        }

        // PRIORITAS 2: Notifikasi Chat Pesaner
        if (!q.get('pwa') && !q.get('ck')) return;
        if (q.get('pwa') === 'telepon') {
          history.replaceState(null, '', `${base}telepon/`);
          if (state.activeApp !== 'phone') navigateToApp('phone', true);
          return;
        }
        const data = { tab: q.get('pwa') || 'chat', chatKey: q.get('ck') || '', chatType: q.get('ct') || 'personal', chatName: q.get('cn') || '' };
        history.replaceState(null, '', location.pathname);
        openPesanerFromNotification(data, Date.now());
      } catch (e) {}
    }

    window.addEventListener('message', (ev) => {
      if (ev.origin !== window.location.origin) return;
      const frame = document.getElementById('appEmbed');
      if (!frame || ev.source !== frame.contentWindow) return;
      const d = ev.data;
      if (!d || d.source !== 'pesaner') return;
      if (d.type === 'unread') handlePesanerUnread(d);
      else if (d.type === 'ready') { PES.ready = true; flushPesanerQueue(); sendPwaState(); postToPesaner({ type: 'theme', theme: state.theme }); }
      else if (d.type === 'pwa-ask') sendPwaState();
      else if (d.type === 'session') {
        const loggedIn = !!d.loggedIn;
        if (!loggedIn) {
          setAppBadge('messages', 0); state.logoutConfirm = false;
          if (state.settingsView === 'profile') { state.settingsView = 'main'; if (state.activeApp === 'settings') navigateToApp('settings', false); }
        } else {
          restorePesanerBadge();
          // Header jendela Pengaturan > Profil ikut diperbarui setelah login
          if (state.activeApp === 'settings' && state.settingsView === 'profile') { setAppHeader('user', 'Profil Pesaner'); refreshIcons(); }
        }
        loadMusicStore(); updateMusicUI();
        if (typeof updateMusicAppDynamic === 'function') updateMusicAppDynamic();
        if (loggedIn) { maybeBackgroundMusicSync(); checkPendingCallOnBoot(); }
        // Siarkan perubahan sesi ke Telepon dan semua iframe aplikasi terhubung (Dompet, Catatan, dll.)
        const sessMsg = { type: 'session-changed', loggedIn: loggedIn, username: d.username || '' };
        postToPhone(sessMsg);
        broadcastSessionChanged(sessMsg);
        rerenderSettings(); maybeShowPwaCard();
      }
      else if (d.type === 'open-profile') openPesanerProfile(d.username || '');
      else if (d.type === 'call' && d.username) { navigateToApp('phone', true); ensurePhoneLoaded(); postToPhone({ type: 'set-call-target', target: d.username }); }
      else if (d.type === 'open-chat') { if (state.activeApp !== 'messages') navigateToApp('messages', true); postToPesaner({ type: 'open-chat', username: d.username }); }
      else if (d.type === 'media-play') { if (state.isPlaying) playerPause(); }
    });

    /* ===== PWA di tingkat OS =====
       - Service worker TIDAK didaftarkan oleh OS. Satu-satunya SW adalah milik Pesaner (scope /apps/pesaner/, didaftarkan
         iframe), jadi halaman OS tidak pernah ter-intercept/ter-cache.
       - iframe tidak pernah menerima beforeinstallprompt, maka kartu pasang aplikasi dan izin notifikasi ditampilkan di sini
         (tingkat-atas), lalu statusnya diteruskan ke Pesaner lewat 'pwa-state'. */
    const PWA = { mode: null, iosSeen: 'andu_pwa_ios_seen' };
    function pwaInfo() {
      const standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
      const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      const installed = standalone || lsRaw('andu_pwa_installed') === '1';
      return {
        standalone, ios, secure, installed,
        canInstall: !!window.__anduBip && !installed,
        notif: ('Notification' in window) ? Notification.permission : 'unsupported'
      };
    }
    function sendPwaState() { const i = pwaInfo(); postToPesaner({ type: 'pwa-state', installed: i.installed, standalone: i.standalone, ios: i.ios, canInstall: i.canInstall, notif: i.notif }); }
    function recentTs(key, days) { const v = parseInt(lsRaw(key) || '0', 10); return !!v && (Date.now() - v) < days * 86400000; }

    function hidePwaCard() { const c = $id('pwaCard'); if (c) c.classList.remove('show'); PWA.mode = null; }
    function showPwaCard(mode, ios) {
      const c = $id('pwaCard'); if (!c) return;
      PWA.mode = mode;
      const install = mode === 'install';
      $id('pwaCardIcon').innerHTML = install ? '<img src="' + base + 'icons/os-192.png" alt="" />' : '🔔';
      $id('pwaCardTitle').textContent = install ? 'Pasang andu OS' : 'Aktifkan notifikasi';
      $id('pwaCardText').textContent = install
        ? (ios ? 'Di iPhone/iPad: ketuk ikon Bagikan, lalu pilih “Tambah ke Layar Utama”.' : 'Tambahkan ke layar utama: buka lebih cepat, layar penuh, dan Pesan bisa memberi notifikasi.')
        : 'Dapat pesan baru dari Pesan walau andu OS di latar belakang atau ditutup.';
      const go = $id('pwaCardGo');
      go.textContent = install ? 'Pasang' : 'Aktifkan';
      go.style.display = (install && ios) ? 'none' : '';
      $id('pwaCardNo').textContent = (install && ios) ? 'Mengerti' : 'Nanti saja';
      c.classList.add('show');
    }
    function dismissPwaCard() {
      if (PWA.mode === 'install') { lsRawSet('andu_pwa_install_dismiss', Date.now()); if (pwaInfo().ios) lsRawSet(PWA.iosSeen, '1'); }
      else if (PWA.mode === 'notif') lsRawSet('andu_pwa_notif_dismiss', Date.now());
      hidePwaCard();
    }
    function pwaCardGo() { if (PWA.mode === 'install') installApp(); else if (PWA.mode === 'notif') enableNotifications(); }

    // Hanya muncul di homescreen (tidak mengganggu saat app dibuka / layar terkunci), satu kartu sekali tampil.
    function maybeShowPwaCard() {
      const i = pwaInfo();
      if (!i.secure || state.activeApp || state.locked || state.notifDrawerOpen) { if (state.activeApp) hidePwaCard(); return; }
      if (PWA.mode) return;
      if (i.standalone) { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} }
      if (!i.installed && !recentTs('andu_pwa_install_dismiss', 14)) {
        if (i.canInstall) { showPwaCard('install', false); return; }
        if (i.ios && !lsRaw(PWA.iosSeen)) { showPwaCard('install', true); return; }
      }
      if (pesanerSession() && i.notif === 'default' && !recentTs('andu_pwa_notif_dismiss', 14) && (!i.ios || i.standalone)) showPwaCard('notif', false);
    }

    async function installApp() {
      const e = window.__anduBip;
      hidePwaCard();
      if (!e) return;
      try {
        e.prompt();
        const c = await e.userChoice;
        if (c && c.outcome === 'accepted') lsRawSet('andu_pwa_installed', '1'); else lsRawSet('andu_pwa_install_dismiss', Date.now());
      } catch (x) {}
      window.__anduBip = null;
      sendPwaState(); rerenderSettings();
    }
    async function enableNotifications() {
      hidePwaCard();
      if (!('Notification' in window)) { toastOS('Peramban ini belum mendukung notifikasi web'); return; }
      lsRawSet('andu_pwa_notif_dismiss', Date.now());
      ensureEmbedLoaded(messagesApp());   // iframe Pesaner yang mendaftarkan token push (FCM) setelah izin diberikan
      let p = Notification.permission;
      try { p = await new Promise((res) => { const r = Notification.requestPermission(res); if (r && r.then) r.then(res); }); } catch (x) {}
      sendPwaState(); rerenderSettings();
      if (p === 'granted') toastOS('Notifikasi aktif'); else if (p === 'denied') toastOS('Izin ditolak — ubah lewat pengaturan situs di peramban');
    }

    function initPwa() {
      window.addEventListener('andu-bip', () => { sendPwaState(); rerenderSettings(); setTimeout(maybeShowPwaCard, 3500); });
      window.addEventListener('andu-installed', () => { lsRawSet('andu_pwa_installed', '1'); hidePwaCard(); sendPwaState(); rerenderSettings(); toastOS('andu OS terpasang'); });
      if ('serviceWorker' in navigator) {
        // Klik notifikasi (SW Pesaner) → buka app Pesan di chat yang tepat.
        try {
          navigator.serviceWorker.addEventListener('message', (ev) => {
            const m = ev.data;
            if (m && m.type === 'pesaner-open') openPesanerFromNotification(m.data || {}, m.ts);
            else if (m && /^andu-(call-push|call-action|open-telepon)$/.test(m.type)) handleSwCallMessage(m);
          });
          if (navigator.serviceWorker.startMessages) navigator.serviceWorker.startMessages();
        } catch (e) {}
      }
      setTimeout(maybeShowPwaCard, 7000);
      setInterval(maybeShowPwaCard, 45000);
    }

    // Grup baris untuk app Pengaturan: Akun Pesaner + Aplikasi & Notifikasi
    function settingsAccountHTML() {
      const s = pesanerSession();
      const i = pwaInfo();
      const sub = 'font-size:11.5px;color:var(--app-subtext);';
      const btn = 'padding:7px 14px;font-size:12px;';
      let acct;
      if (s) {
        acct = `
          <div class="setting-row">
            <div><div style="font-weight:600;font-size:13.5px;">${escapeHTML(s.name || s.displayName || s.username)}</div><div style="${sub}">@${escapeHTML(s.username)}</div></div>
            <button class="btn-primary" style="${btn}" onclick="openPesanerProfile()">Profil</button>
          </div>
          ${state.logoutConfirm
            ? `<div class="setting-row"><span style="font-size:13px;">Keluar dari Pesaner di perangkat ini?</span><span style="display:flex;gap:6px;"><button class="btn-primary" style="${btn}background:#ef4444;" onclick="confirmLogout(true)">Ya, keluar</button><button class="btn-primary" style="${btn}background:var(--app-card-hover);color:var(--app-text);" onclick="confirmLogout(false)">Batal</button></span></div>`
            : `<div class="setting-row"><span style="font-size:13.5px;color:#f87171;">Keluar dari Pesaner</span><button class="btn-primary" style="${btn}background:var(--app-card-hover);color:#f87171;" onclick="confirmLogout('ask')">Keluar</button></div>`}`;
      } else {
        acct = `<div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Belum masuk</div><div style="${sub}">Masuk di sini untuk chat, profil, dan playlist Feed.</div></div><button class="btn-primary" style="${btn}" onclick="openPesanerProfile()">Masuk</button></div>`;
      }
      const installDesc = i.installed ? 'Sudah terpasang di perangkat ini'
        : i.canInstall ? 'Buka dari layar utama, layar penuh'
        : i.ios ? 'iPhone/iPad: ketuk Bagikan → Tambah ke Layar Utama'
        : 'Belum ditawarkan peramban ini (coba menu peramban → Instal aplikasi)';
      const installBtn = i.canInstall ? `<button class="btn-primary" style="${btn}" onclick="installApp()">Pasang</button>` : (i.installed ? '<span style="font-size:12px;color:#34d399;font-weight:700;">Terpasang ✓</span>' : '');
      const nDesc = i.notif === 'granted' ? 'Aktif — pesan baru tampil walau OS ditutup'
        : i.notif === 'denied' ? 'Diblokir — ubah lewat pengaturan situs di peramban'
        : i.notif === 'unsupported' ? (i.ios && !i.standalone ? 'iPhone/iPad: pasang ke Layar Utama dulu' : 'Tidak didukung peramban ini')
        : 'Terima pesan baru walau OS ditutup';
      const nBtn = (i.notif === 'default' && s) ? `<button class="btn-primary" style="${btn}" onclick="enableNotifications()">Aktifkan</button>` : (i.notif === 'granted' ? '<span style="font-size:12px;color:#34d399;font-weight:700;">Aktif ✓</span>' : '');
      const dr = driveStatus();
      let driveRows;
      if (!dr.configured) {
        driveRows = `<div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Google Drive</div><div style="${sub}">Belum dikonfigurasi (Client ID Google belum diisi).</div></div></div>`;
      } else if (!dr.connected) {
        driveRows = `<div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Google Drive</div><div style="${sub}">Login dengan akun Google Anda sendiri. Berkas &amp; cadangan Kamera/Galeri disimpan di Drive <b>Anda</b>. andu OS hanya bisa melihat berkas yang ia buat.</div></div><button class="btn-primary" style="${btn}" onclick="driveConnect()">Hubungkan</button></div>`;
      } else {
        const bits = [dr.email ? escapeHTML(dr.email) : 'Terhubung', `${dr.backed} berkas tercadang`];
        if (dr.pending) bits.push(`${dr.pending} menunggu`);
        if (dr.limit) bits.push(`Drive ${(dr.used / 1073741824).toFixed(1)} / ${Math.round(dr.limit / 1073741824)} GB`);
        driveRows = `
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Google Drive</div><div style="${sub}">${bits.join(' · ')}</div>${dr.error ? `<div style="${sub}color:#f87171;">${escapeHTML(dr.error)}</div>` : ''}</div>${dr.needsReconnect ? `<button class="btn-primary" style="${btn}" onclick="driveReconnect()">Sambungkan ulang</button>` : '<span style="font-size:12px;color:#34d399;font-weight:700;">Terhubung ✓</span>'}</div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Berkas di Drive</div><div style="${sub}">Lihat &amp; kelola folder <b>andu OS › Berkas</b> dari menu Berkas</div></div><button class="btn-primary" style="${btn}" onclick="driveOpenBerkas()">Buka</button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Cadangkan otomatis</div><div style="${sub}">Foto &amp; video baru langsung diunggah ke <b>andu OS › Galeri</b> (butuh internet)</div></div><button class="btn-primary" style="${btn}${dr.auto ? '' : 'background:var(--app-card-hover);'}" onclick="driveToggleAuto()">${dr.auto ? 'Aktif' : 'Mati'}</button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Cadangkan sekarang</div><div style="${sub}">${dr.backing ? `Sedang mencadangkan… (${dr.done}/${dr.total})` : 'Unggah item Galeri yang belum ada di Drive'}</div></div><button class="btn-primary" style="${btn}" onclick="driveBackupAll()">Mulai</button></div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Pulihkan dari Drive</div><div style="${sub}">${dr.restoring ? `Memulihkan… ${dr.restored} berkas` : 'Unduh foto &amp; video Drive yang belum ada di Galeri perangkat ini'}</div></div><button class="btn-primary" style="${btn}" onclick="driveRestoreAll()">Pulihkan</button></div>
          <div class="setting-row"><span style="font-size:13.5px;color:#f87171;">Putuskan Google Drive</span><button class="btn-primary" style="${btn}background:var(--app-card-hover);color:#f87171;" onclick="driveDisconnect()">Putuskan</button></div>`;
      }
      return `
        <div class="settings-group">
          <div class="settings-group-title">Akun Pesaner</div>
          ${acct}
        </div>
        <div class="settings-group">
          <div class="settings-group-title">Cadangan Kamera &amp; Galeri</div>
          ${driveRows}
        </div>
        <div class="settings-group">
          <div class="settings-group-title">Aplikasi &amp; Notifikasi</div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Pasang andu OS</div><div style="${sub}">${installDesc}</div></div>${installBtn}</div>
          <div class="setting-row"><div><div style="font-weight:600;font-size:13.5px;">Notifikasi pesan baru</div><div style="${sub}">${nDesc}</div></div>${nBtn}</div>
        </div>`;
    }

    function handleAppAnchorClick(event, appId) {
      if (event) event.preventDefault();
      if (window.__wasSwiping) return false;
      navigateToApp(appId, true);
      return false;
    }

    function navigateToApp(appId, pushUrl = true) {
      if (appId === 'wallpaper') {
        cycleWallpaper();
        return;
      }
      const appObj = ALL_APPS.find(a => a.id === appId);
      if (!appObj) return;
      const prevApp = state.activeApp;
      state.activeApp = appId;
      dismissAppNotifications(appId);
      if (appId === 'settings') {
        if (pendingSettingsView) { state.settingsView = pendingSettingsView; pendingSettingsView = null; }
        else if (prevApp !== 'settings') state.settingsView = 'main';
      }
      hidePwaCard();
      toggleNotifDrawer(false);

      if (pushUrl && window.history && window.history.pushState) {
        window.history.pushState({ appId }, appObj.seoTitle, `${base}${appObj.slug}/`);
      }
      document.title = appObj.seoTitle;

      document.getElementById('appHeaderTitle').innerHTML = `<i data-lucide="${appObj.icon}" size="17" style="color:var(--accent)"></i> <span>${appObj.name}</span>`;
      applyAppView(appId);
      document.getElementById('appBackdrop').classList.add('open');
      document.getElementById('appWindow').classList.add('open');
      document.body.classList.add('app-open');
      layoutYtHost(); if (appId === 'music') startYtLayoutLoop();
      refreshIcons();
    }

    function goHome() {
      document.body.classList.remove('app-open');
      const extCleanup = document.getElementById('appEmbedExt');
      if (extCleanup && extCleanup.getAttribute('data-app') !== 'store') {
        // v6.2 keep-alive: aplikasi terakhir tetap hidup 45 dtk (buka ulang instan); HP low-end tetap dibersihkan cepat.
        clearTimeout(window.__anduExtCleanupTm);
        window.__anduExtCleanupTm = setTimeout(() => {
          if (!state.activeApp && extCleanup.classList.contains('is-bg')) {
            extCleanup.removeAttribute('data-app');
            extCleanup.src = 'about:blank';
          }
        }, isLowEndDevice() ? 320 : 45000);
      }
      state.activeApp = null;
      if (window.history && window.history.pushState) {
        window.history.pushState({}, 'andu OS — Interactive Workspace', base);
      }
      document.title = 'andu OS — Interactive Desktop & Mobile Workspace';
      document.getElementById('appWindow').classList.remove('open');
      document.getElementById('appBackdrop').classList.remove('open');
      unmountMedia();
      layoutYtHost();
    }

    window.addEventListener('popstate', () => {
      const clean = window.location.pathname.replace(base, '').replace(/\/+$/, '');
      const matched = ALL_APPS.find(a => a.slug === clean);
      if (matched) navigateToApp(matched.id, false);
      else {
        state.activeApp = null;
        document.getElementById('appWindow').classList.remove('open');
        document.getElementById('appBackdrop').classList.remove('open');
        unmountMedia();
      }
    });

    function renderInteractiveAppHTML(appId) {
      const appObj = ALL_APPS.find(a => a.id === appId) || ALL_APPS[0];
      const seoPanel = `
        <section class="seo-guide-box">
          <h2>${escapeHTML(appObj.guideTitle)}</h2>
          <p>${escapeHTML(appObj.guideSummary)}</p>
          <ul>${appObj.features.map(f => `<li>${escapeHTML(f)}</li>`).join('')}</ul>
        </section>
      `;

      let toolHTML = '';
      if (appId === 'calculator') {
        toolHTML = `
          <div class="split-app-layout">
            <div class="calc-wrap">
              <div class="calc-display">
                <div class="calc-expr" id="calcExpr">${escapeHTML(state.calcTop)}</div>
                <div class="calc-val" id="calcVal">${escapeHTML(state.calcBuf || '0')}</div>
              </div>
              <div class="calc-mode" role="tablist" aria-label="Mode kalkulator">
                <button id="calcModeBasic" class="${state.calcMode === 'basic' ? 'active' : ''}" onclick="calcSetMode('basic')">Dasar</button>
                <button id="calcModeSci" class="${state.calcMode === 'sci' ? 'active' : ''}" onclick="calcSetMode('sci')">Ilmiah</button>
              </div>
              <div class="calc-sci ${state.calcMode === 'sci' ? 'show' : ''}" id="calcSci">${calcSciHTML()}</div>
              <div class="calc-grid">
                <button class="calc-btn fn" onclick="calcInput('AC')">AC</button>
                <button class="calc-btn fn" onclick="calcInput('DEL')">⌫</button>
                <button class="calc-btn fn" onclick="calcInput('%')">%</button>
                <button class="calc-btn op" onclick="calcInput('÷')">÷</button>
                <button class="calc-btn" onclick="calcInput('7')">7</button>
                <button class="calc-btn" onclick="calcInput('8')">8</button>
                <button class="calc-btn" onclick="calcInput('9')">9</button>
                <button class="calc-btn op" onclick="calcInput('×')">×</button>
                <button class="calc-btn" onclick="calcInput('4')">4</button>
                <button class="calc-btn" onclick="calcInput('5')">5</button>
                <button class="calc-btn" onclick="calcInput('6')">6</button>
                <button class="calc-btn op" onclick="calcInput('−')">−</button>
                <button class="calc-btn" onclick="calcInput('1')">1</button>
                <button class="calc-btn" onclick="calcInput('2')">2</button>
                <button class="calc-btn" onclick="calcInput('3')">3</button>
                <button class="calc-btn op" onclick="calcInput('+')">+</button>
                <button class="calc-btn zero" onclick="calcInput('0')">0</button>
                <button class="calc-btn" onclick="calcInput('.')">.</button>
                <button class="calc-btn eq" onclick="calcInput('=')">=</button>
              </div>
            </div>
            <div class="calc-history-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="settings-group-title" style="margin-bottom:0">Riwayat Perhitungan</span>
                <button onclick="clearCalcHistory()" style="background:transparent;border:none;color:var(--accent);font-size:11.5px;font-weight:600;cursor:pointer;">Bersihkan</button>
              </div>
              <div id="calcHistoryList" style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
                ${state.calcHistory.map(h => `<div style="padding:9px 12px;border-radius:12px;background:var(--app-bg);border:1px solid var(--app-border);font-family:'JetBrains Mono',monospace;font-size:12.5px;">${escapeHTML(h)}</div>`).join('')}
              </div>
              <div style="margin-top:auto;font-size:11.5px;color:var(--app-subtext);padding-top:10px;border-top:1px solid var(--app-border);">
                Tip Desktop: Anda bisa mengetik angka dan operator langsung dari keyboard.
              </div>
            </div>
          </div>
        `;
      } else if (appId === 'clock') {
        toolHTML = `<div id="clkApp">${clkHTML()}</div>`;
      } else if (appId === 'calendar') {
        toolHTML = `<div id="calApp">${calHTML()}</div>`;
      } else if (appId === 'notes') {
        toolHTML = `
          <div class="split-app-layout">
            <div class="settings-group" style="margin-bottom:0;display:flex;flex-direction:column;">
              <div class="settings-group-title">Tulis Catatan Baru</div>
              <input id="noteTitleInput" class="notes-input" placeholder="Judul catatan..." style="margin-bottom:8px" />
              <textarea id="noteBodyInput" class="notes-textarea" placeholder="Tulis ide, daftar tugas, atau pengingat di andu OS..."></textarea>
              <button class="btn-primary" style="width:100%" onclick="addNote()"><i data-lucide="plus" size="15"></i> Simpan Catatan</button>
            </div>
            <div id="notesList">${renderNotesList()}</div>
          </div>
        `;
      } else if (appId === 'settings') {
        toolHTML = `
          <div class="split-app-layout">
            <div>
              ${settingsAccountHTML()}
              <div class="settings-group">
                <div class="settings-group-title">Tampilan &amp; Auto-Fit</div>
                <div class="setting-row">
                  <div>
                    <div style="font-weight:600;font-size:13.5px;">Mode Gelap (Dark Mode)</div>
                    <div style="font-size:11.5px;color:var(--app-subtext);">Tema antarmuka aplikasi</div>
                  </div>
                  <button class="toggle-switch ${state.theme==='dark'?'on':''}" id="themeToggle" onclick="toggleTheme()"></button>
                </div>
                <div class="setting-row">
                  <div>
                    <div style="font-weight:600;font-size:13.5px;">Mode Mudah (Easy Mode)</div>
                    <div style="font-size:11.5px;color:var(--app-subtext);">Perbesar ikon &amp; label untuk pemula</div>
                  </div>
                  <button class="toggle-switch ${state.easyMode?'on':''}" onclick="toggleEasyMode()"></button>
                </div>
                <div class="setting-row" style="flex-direction:column;align-items:stretch;gap:6px;">
                  <span style="font-size:13px;font-weight:600;">Warna Aksen Liquid Glass</span>
                  <div class="accent-grid">
                    ${ACCENTS.map(ac => `<button type="button" class="accent-swatch ${state.accent===ac.id?'active':''}" style="background:${ac.color}" title="${ac.label}" onclick="setAccentColor('${ac.id}')"></button>`).join('')}
                  </div>
                </div>
                <div class="setting-row" style="gap:8px;flex-wrap:wrap;">
                  <span style="font-size:13px;font-weight:600;">Cadangan Data OS (JSON)</span>
                  <span style="display:flex;gap:6px;">
                    <button type="button" class="v4-pill-btn" onclick="exportOsBackup()">Ekspor</button>
                    <button type="button" class="v4-pill-btn" onclick="AnduSSO.backup()">Cadangkan ke akun</button>
                    <button type="button" class="v4-pill-btn" onclick="AnduSSO.restore()">Pulihkan dari akun</button>
                    <label class="v4-pill-btn" style="cursor:pointer;">Impor<input type="file" accept="application/json" style="display:none" onchange="importOsBackup(this)" /></label>
                  </span>
                </div>
              </div>

              <div class="settings-group" style="margin-bottom:0">
                <div class="settings-group-title">Status Perangkat Asli</div>
                <div class="setting-row"><span style="font-size:13.5px;">Jaringan</span><strong style="font-size:13px;font-family:'JetBrains Mono',monospace;">${escapeHTML(state.netLabel || 'Online')} (${escapeHTML(state.netSpeedText || 'Online')})</strong></div>
                <div class="setting-row"><span style="font-size:13.5px;">Daya Perangkat</span><strong style="font-size:13px;font-family:'JetBrains Mono',monospace;">${typeof state.batteryLevel === 'number' ? `${state.batteryLevel}% • ${state.charging ? 'Mengisi' : 'Baterai'}` : 'Daya AC / Perangkat'}</strong></div>
                <div class="setting-row"><span style="font-size:13.5px;">Mode Fokus (Senyap)</span><button class="toggle-switch ${state.dnd?'on':''}" onclick="toggleSystemState('dnd');navigateToApp('settings',false)"></button></div>
              </div>
            </div>
            <div>
              <div class="settings-group">
                <div class="settings-group-title">Pilih Wallpaper Mesh</div>
                <div class="wp-grid">
                  ${WALLPAPERS.map(w => `
                    <div class="wp-swatch ${w.cls} ${state.wallpaperIndex===w.id && !state.wallpaperCustom?'selected':''}" onclick="applyWallpaper(${w.id});navigateToApp('settings',false)">
                      <span style="position:absolute;bottom:5px;left:7px;font-size:10px;font-weight:700;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,0.6);">${w.name}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="setting-row" style="margin-top:10px;gap:8px;flex-wrap:wrap;">
                  <span style="font-size:13px;">Foto Anda${state.wallpaperCustom ? ' <b style="color:var(--accent);">• aktif</b>' : ''}</span>
                  <span style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn-primary" style="padding:7px 12px;font-size:12px;" onclick="pickWallpaperFromGallery()">Pilih dari Galeri</button>
                    ${state.wallpaperCustom ? `<button style="background:var(--app-card-hover);color:var(--app-text);border:1px solid var(--app-border);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:600;cursor:pointer;" onclick="clearCustomWallpaper();navigateToApp('settings',false)">Kembali ke bawaan</button>` : ''}
                  </span>
                </div>
              </div>
              <div class="settings-group" style="margin-bottom:0;">
                <div class="settings-group-title">Informasi andu OS</div>
                <div style="font-size:12.5px;line-height:1.65;color:var(--app-subtext);">
                  <div><strong style="color:var(--app-text);">OS:</strong> andu OS v6.0.2 Real Telemetry & Ultra-Lite Edition (Astro SSG)</div>
                  <div><strong style="color:var(--app-text);">Viewport:</strong> ${window.innerWidth} × ${window.innerHeight} px</div>
                  <div><strong style="color:var(--app-text);">Jaringan:</strong> ${escapeHTML(state.netSpeedText || 'Online')} (${escapeHTML(state.pingText || '—')})</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (appId === 'camera' || appId === 'gallery') {
        toolHTML = `<div class="am-host" id="amHost" data-media="${appId}"></div>`;
      } else if (appId === 'music') {
        toolHTML = renderMusicAppHTML();
      } else if (appId === 'ai') {
        toolHTML = renderAnduAiHTML();
      } else if (appId === 'security') {
        toolHTML = renderSecurityHTML();
      } else {
        toolHTML = `
          <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:10px 0;">
            <div style="width:76px;height:76px;border-radius:24px;background:${appObj.bg};display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 16px 34px rgba(0,0,0,0.3);">
              <i data-lucide="${appObj.icon}" size="34"></i>
            </div>
            <h2 style="font-size:20px;font-weight:800;">${escapeHTML(appObj.name)}</h2>
            <p style="font-size:13.5px;color:var(--app-subtext);max-width:440px;line-height:1.55;">
              Modul <strong>${escapeHTML(appObj.name)}</strong> aktif di ekosistem <strong>andu OS</strong> dengan dukungan halaman statis SEO.
            </p>
            <button class="btn-primary" onclick="goHome()">Kembali ke Homescreen</button>
          </div>
        `;
      }

      return `<div data-hydrated="true">${toolHTML}${(appId === 'camera' || appId === 'gallery') ? '' : seoPanel}</div>`;
    }

    /* Core Clock & System Telemetry */
    function updateClock() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const t = `${hh}:${mm}`;
      const days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
      const daysShort = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
      const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
      const monthsShort = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];

      document.getElementById('sbTime').textContent = t;
      document.getElementById('sbDateMini').textContent = `${daysShort[now.getDay()]}, ${now.getDate()} ${monthsShort[now.getMonth()]}`;
      document.getElementById('cwTime').textContent = t;
      document.getElementById('cwDay').textContent = days[now.getDay()].toUpperCase();
      document.getElementById('cwDate').textContent = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
      document.getElementById('lockTime').textContent = t;
      document.getElementById('lockDate').textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
      if (state.activeApp === 'clock') clkTick();
    }

    // 100% REAL Hardware Telemetry (navigator.onLine + Network Information API + Battery Status API)
    let hwBound = false;
    function refreshRealHardwareTelemetry() {
      const online = typeof navigator !== 'undefined' ? !!navigator.onLine : true;
      const conn = (typeof navigator !== 'undefined')
        ? (navigator.connection || navigator.mozConnection || navigator.webkitConnection || null)
        : null;

      if (!online) {
        state.wifi = false;
        state.cellular = false;
        state.netLabel = 'Offline';
        state.netSpeedText = 'Offline';
        state.pingText = '—';
      } else if (conn) {
        const eff = String(conn.effectiveType || '').toUpperCase();
        const ctype = String(conn.type || '').toLowerCase();
        const isCell = ctype === 'cellular' || ['2G', '3G', '4G'].includes(eff);
        state.cellular = isCell;
        state.wifi = !isCell;
        state.netLabel = eff || (ctype === 'wifi' ? 'Wi-Fi' : 'Online');
        state.netSpeedText = (typeof conn.downlink === 'number' && conn.downlink > 0)
          ? `${conn.downlink} Mbps`
          : 'Online';
        state.pingText = (typeof conn.rtt === 'number' && conn.rtt > 0)
          ? `${conn.rtt} ms`
          : '—';
      } else {
        state.wifi = true;
        state.cellular = false;
        state.netLabel = 'Online';
        state.netSpeedText = 'Online';
        state.pingText = '—';
      }

      if (!hwBound && typeof window !== 'undefined') {
        hwBound = true;
        window.addEventListener('online', () => { refreshRealHardwareTelemetry(); updateSystemIndicatorsUI(); });
        window.addEventListener('offline', () => { refreshRealHardwareTelemetry(); updateSystemIndicatorsUI(); });
        if (conn && typeof conn.addEventListener === 'function') {
          conn.addEventListener('change', () => { refreshRealHardwareTelemetry(); updateSystemIndicatorsUI(); });
        }
        if (typeof navigator.getBattery === 'function') {
          navigator.getBattery().then((bat) => {
            const syncBat = () => {
              state.batteryLevel = Math.round((bat.level || 0) * 100);
              state.charging = !!bat.charging;
              updateSystemIndicatorsUI();
            };
            syncBat();
            bat.addEventListener('levelchange', syncBat);
            bat.addEventListener('chargingchange', syncBat);
          }).catch(() => {});
        }
      }
    }

    function updateSystemIndicatorsUI() {
      refreshRealHardwareTelemetry();
      const online = typeof navigator !== 'undefined' ? !!navigator.onLine : true;
      const sigBars = document.getElementById('signalBars');
      if (sigBars) sigBars.className = 'signal-bars' + (online ? '' : ' offline');
      const netTag = document.getElementById('netTypeTag');
      if (netTag) {
        netTag.textContent = online ? (state.netLabel || 'Online') : 'Offline';
        netTag.style.opacity = online ? '0.95' : '0.5';
      }
      const wifiIc = document.getElementById('sbWifiIcon');
      if (wifiIc) wifiIc.style.opacity = online ? '1' : '0.28';
      const spdTag = document.getElementById('netSpeedTag');
      if (spdTag) spdTag.textContent = state.netSpeedText || (online ? 'Online' : 'Offline');

      const batTxt = document.getElementById('sbBattery');
      if (batTxt) {
        batTxt.textContent = (typeof state.batteryLevel === 'number') ? `${state.batteryLevel}%` : 'AC';
      }
      const batFill = document.getElementById('batteryFill');
      if (batFill) {
        batFill.style.width = (typeof state.batteryLevel === 'number') ? `${state.batteryLevel}%` : '100%';
      }
      const batIc = document.getElementById('batteryIcon');
      if (batIc) batIc.classList.toggle('charging', !!state.charging);

      const telNet = document.getElementById('telNet');
      const telBat = document.getElementById('telBat');
      const telPing = document.getElementById('telPing');
      if (telNet) telNet.textContent = state.netSpeedText || (online ? 'Online' : 'Offline');
      if (telBat) {
        if (typeof state.batteryLevel === 'number') {
          telBat.textContent = `${state.batteryLevel}% • ${state.charging ? 'Mengisi' : 'Baterai'}`;
        } else {
          telBat.textContent = 'Daya Perangkat';
        }
      }
      if (telPing) telPing.textContent = state.pingText || '—';

      const dndBtn = document.getElementById('ndDndBtn');
      if (dndBtn) dndBtn.classList.toggle('active', !!state.dnd);
      const easyBtn = document.getElementById('ndEasyBtn');
      if (easyBtn) easyBtn.classList.toggle('active', !!state.easyMode);
      const fsBtn = document.getElementById('ndFsBtn');
      if (fsBtn) fsBtn.classList.toggle('active', !!document.fullscreenElement);
      const thmLbl = document.getElementById('ndThemeLabel');
      if (thmLbl) thmLbl.textContent = state.theme === 'oled' ? 'OLED' : (state.theme === 'light' ? 'Light' : 'Dark');
    }

    function toggleFullscreenOS() {
      try {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen && document.exitFullscreen().catch(() => {});
        }
      } catch (e) {}
      setTimeout(updateSystemIndicatorsUI, 120);
    }

    function toggleSystemState(k) {
      state[k] = !state[k];
      const pill = document.getElementById('pillFocus');
      if (pill && k === 'dnd') pill.classList.toggle('active', state.dnd);
      updateSystemIndicatorsUI();
    }


    /* Notifications */
    let toastTimeout = null;
    function toggleNotifDrawer(force) {
      state.notifDrawerOpen = typeof force === 'boolean' ? force : !state.notifDrawerOpen;
      document.getElementById('notifDrawer').classList.toggle('open', state.notifDrawerOpen);
      document.getElementById('notifBackdrop').classList.toggle('open', state.notifDrawerOpen);
      if (state.notifDrawerOpen) { state.notifications.forEach(n => n.unread = false); persistNotifs(); renderNotifications(); }
    }

    function persistNotifs() {
      try {
        localStorage.setItem('andu_os_notifs_v1', JSON.stringify((state.notifications || []).slice(0, 25)));
      } catch (e) {}
    }

    /* Waktu notifikasi: selalu tanggal/jam NYATA (bukan "Baru saja") */
    const NOTIF_BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    function notifClock(d) { return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
    function notifTimeLabel(ts) {
      const d = new Date(Number(ts) || Date.now()); if (isNaN(d.getTime())) return '';
      const now = new Date(), sod = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
      const days = Math.round((sod(now) - sod(d)) / 864e5);
      if (days === 0) return notifClock(d);
      if (days === 1) return 'Kemarin, ' + notifClock(d);
      return d.getDate() + ' ' + NOTIF_BULAN[d.getMonth()] + (d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : '') + ', ' + notifClock(d);
    }
    function notifFullTime(ts) {
      const d = new Date(Number(ts) || Date.now()); if (isNaN(d.getTime())) return '';
      return d.getDate() + ' ' + NOTIF_BULAN[d.getMonth()] + ' ' + d.getFullYear() + ', ' + notifClock(d) + ':' + String(d.getSeconds()).padStart(2, '0');
    }

    // item: { app, appId, title, msg, icon, bg, ts?, key?, dedupeMs?, kind?, pes? }
    function pushNotification(item) {
      const ts = Number(item.ts) > 1e12 ? Number(item.ts) : Date.now();
      if (item.key && state.notifications.some(x => x.key === item.key && Math.abs((x.ts || 0) - ts) < (item.dedupeMs || 120000))) return;
      const n = {
        id: Date.now() + Math.random(),
        ts,
        key: item.key || '',
        kind: item.kind || '',
        pes: item.pes || null,
        app: item.app || 'andu OS',
        appId: item.appId || null,
        title: item.title,
        msg: item.msg,
        unread: true,
        icon: item.icon || 'bell',
        bg: item.bg || 'linear-gradient(135deg,#6366f1,#4f46e5)'
      };
      // Aplikasi terkait sedang terbuka: pengguna sudah melihatnya -> cukup toast, tidak menumpuk di pusat notifikasi
      const live = !!n.appId && state.activeApp === n.appId;
      if (!live) {
        state.notifications.unshift(n);
        state.notifications.sort((x, y) => (y.ts || 0) - (x.ts || 0));
        if (state.notifications.length > 50) state.notifications.length = 50;
        persistNotifs();
        renderNotifications();
      }
      const fresh = Date.now() - ts < 120000;   // notifikasi lama (mis. diambil saat OS dibuka) tidak memunculkan toast
      if (!state.dnd && fresh) {
        state.lastToastAppId = n.appId;
        state.lastToastPes = n.pes;
        const iconWrap = document.getElementById('toastIcon');
        iconWrap.style.background = n.bg;
        iconWrap.innerHTML = `<i data-lucide="${n.icon}" size="18"></i>`;
        document.getElementById('toastApp').textContent = n.app;
        document.getElementById('toastTitle').textContent = n.title;
        document.getElementById('toastMsg').textContent = n.msg;
        refreshIcons();
        const toast = document.getElementById('notifToast');
        toast.classList.add('visible');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => toast.classList.remove('visible'), 4000);
      }
    }

    // Aplikasi dibuka -> semua notifikasinya dianggap sudah dilihat dan dihapus otomatis
    function dismissAppNotifications(appId) {
      if (!appId) return;
      const before = state.notifications.length;
      state.notifications = state.notifications.filter(n => n.appId !== appId);
      if (state.lastToastAppId === appId) { const t = document.getElementById('notifToast'); if (t) t.classList.remove('visible'); }
      if (state.notifications.length !== before) { persistNotifs(); renderNotifications(); }
    }

    function handleToastClick() {
      document.getElementById('notifToast').classList.remove('visible');
      if (state.lastToastPes) { openPesanerFromNotification(state.lastToastPes, Date.now()); return; }
      if (state.lastToastAppId) navigateToApp(state.lastToastAppId, true);
      else toggleNotifDrawer(true);
    }


    function dismissNotification(id, e) {
      if (e) e.stopPropagation();
      state.notifications = state.notifications.filter(n => n.id !== id); persistNotifs();
      renderNotifications();
    }

    function clearAllNotifications() {
      state.notifications = []; persistNotifs();
      renderNotifications();
    }

    function renderNotifications() {
      const unread = state.notifications.filter(n => n.unread).length;
      const badge = document.getElementById('notifBadge');
      if (badge) { badge.textContent = unread; badge.classList.toggle('hidden', unread === 0); }
      const tc = document.getElementById('ndTotalCount');
      if (tc) tc.textContent = state.notifications.length;
      const list = document.getElementById('ndList');
      if (!list) return;
      list.innerHTML = state.notifications.length
        ? state.notifications.map(n => `
            <div class="nd-card ${n.unread?'unread':''}" onclick="openNotifTarget('${n.appId||''}', ${n.id})">
              <div class="nd-card-icon" style="background:${n.bg}"><i data-lucide="${n.icon}" size="16"></i></div>
              <div class="nd-card-body">
                <div class="nd-card-top"><span>${escapeHTML(n.app)}</span><span title="${escapeHTML(notifFullTime(n.ts))}">${escapeHTML(notifTimeLabel(n.ts))}</span></div>
                <div class="nd-card-title">${escapeHTML(n.title)}</div>
                <div class="nd-card-desc">${escapeHTML(n.msg)}</div>
              </div>
              <button class="nd-dismiss" onclick="dismissNotification(${n.id}, event)" title="Hapus"><i data-lucide="x" size="14"></i></button>
            </div>
          `).join('')
        : '<div style="text-align:center;padding:24px;opacity:0.55;font-size:12.5px">Belum ada notifikasi — pesan &amp; panggilan nyata akan muncul di sini.</div>';
      refreshIcons();
    }

    function openNotifTarget(appId, notifId) {
      const t = state.notifications.find(n => n.id === notifId);
      state.notifications = state.notifications.filter(n => n.id !== notifId);
      persistNotifs(); renderNotifications(); toggleNotifDrawer(false);
      if (t && t.pes) { openPesanerFromNotification(t.pes, Date.now()); return; }
      if (appId) navigateToApp(appId, true);
    }

    /* Mode, Music, Weather, Wallpaper, Hardware */
    function setViewMode(m) {
      state.viewMode = m;
      document.body.classList.toggle('phone-frame-mode', m === 'phone');
      const bd = document.getElementById('btnModeDesktop'); if (bd) bd.classList.toggle('active', m === 'desktop');
      const bp = document.getElementById('btnModePhone'); if (bp) bp.classList.toggle('active', m === 'phone');
      refreshIcons();
    }

    const PAGE_COUNT = 3;
    // Lebar halaman dihitung dari lebar viewport sebenarnya (px), tidak bergantung pada persentase CSS
    function pageWidth() {
      const v = document.getElementById('pagesViewport');
      return v ? v.clientWidth : 0;
    }
    function layoutPages() {
      const track = document.getElementById('pagesTrack'), w = pageWidth();
      if (!track || !w) return;
      track.style.width = (w * PAGE_COUNT) + 'px';
      track.querySelectorAll('.app-page').forEach((pg) => {
        pg.style.width = w + 'px';
        pg.style.flex = '0 0 ' + w + 'px';
        pg.style.minWidth = '0';
        pg.style.boxSizing = 'border-box';
      });
      track.style.transition = 'none';
      track.style.transform = `translateX(${-state.currentPage * w}px)`;
      requestAnimationFrame(() => { track.style.transition = 'transform 0.44s var(--spring)'; });
    }
    document.addEventListener('DOMContentLoaded', () => {
      layoutPages();
      const v = document.getElementById('pagesViewport');
      if (v && 'ResizeObserver' in window) new ResizeObserver(layoutPages).observe(v);
      window.addEventListener('resize', layoutPages);
    });
    if (document.readyState !== 'loading') layoutPages();
    function goToPage(p) {
      state.currentPage = Math.max(0, Math.min(PAGE_COUNT - 1, p));
      document.getElementById('pagesTrack').style.transform = `translateX(${-state.currentPage * pageWidth()}px)`;
      for (let i = 0; i < PAGE_COUNT; i++) {
        const d = document.getElementById('dot' + i);
        if (d) d.classList.toggle('active', state.currentPage === i);
      }
    }

    function setupSwipeGestures() {
      const viewport = document.getElementById('pagesViewport');
      const track = document.getElementById('pagesTrack');
      if (!viewport || !track) return;
      let startX = 0, currentX = 0, isDragging = false, moved = false;

      const onStart = (x) => { isDragging = true; moved = false; startX = x; currentX = x; track.style.transition = 'none'; };
      const onMove = (x) => {
        if (!isDragging) return;
        currentX = x;
        const diff = currentX - startX;
        if (Math.abs(diff) > 8) moved = true;
        track.style.transform = `translateX(${-state.currentPage * pageWidth() + diff}px)`;
      };
      const onEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform 0.44s var(--spring)';
        const diff = currentX - startX;
        if (diff < -45 && state.currentPage < PAGE_COUNT - 1) goToPage(state.currentPage + 1);
        else if (diff > 45 && state.currentPage > 0) goToPage(state.currentPage - 1);
        else goToPage(state.currentPage);
        window.__wasSwiping = moved;
        setTimeout(() => { window.__wasSwiping = false; }, 80);
      };

      viewport.addEventListener('mousedown', (e) => onStart(e.clientX));
      window.addEventListener('mousemove', (e) => onMove(e.clientX));
      window.addEventListener('mouseup', onEnd);
      viewport.addEventListener('touchstart', (e) => onStart(e.touches[0].clientX), { passive: true });
      viewport.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX), { passive: true });
      viewport.addEventListener('touchend', onEnd);
    }

    function setupKeyboardShortcuts() {
      window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleSpotlight(); return; }
        if (e.key === 'Escape') { toggleSpotlight(false); }
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        if (e.key === 'Escape') {
          if (state.notifDrawerOpen) toggleNotifDrawer(false);
          else if (state.activeApp) goHome();
          else closeDynamicIsland();
          return;
        }
        if (!state.activeApp) {
          if (e.key === 'ArrowRight') goToPage(state.currentPage + 1);
          if (e.key === 'ArrowLeft') goToPage(state.currentPage - 1);
          return;
        }
        if (state.activeApp === 'calculator') {
          if (/^[0-9]$/.test(e.key)) calcInput(e.key);
          else if (e.key === '.') calcInput('.');
          else if (e.key === '+') calcInput('+');
          else if (e.key === '-') calcInput('−');
          else if (e.key === '*') calcInput('×');
          else if (e.key === '/') { e.preventDefault(); calcInput('÷'); }
          else if (e.key === '%') calcInput('%');
          else if (e.key === '(' || e.key === ')' || e.key === '^' || e.key === '!') calcInput(e.key);
          else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calcInput('='); }
          else if (e.key === 'Backspace') calcInput('DEL');
          else if (e.key.toLowerCase() === 'c') calcInput('AC');
        }
      });
    }

    function toggleDynamicIsland() { if (activeOsCallInfo && state.activeApp !== 'phone') { navigateToApp('phone', true); return; } document.getElementById('dynamicIsland').classList.add('expanded'); }
    function closeDynamicIsland() { document.getElementById('dynamicIsland').classList.remove('expanded'); }

    /* ===== Musik: playlist dari postingan #musik di Feed Pesaner, diputar lewat YouTube =====
       Menggantikan tombol 🎵 di header Pesaner. Dipakai bersama oleh app Musik, Dynamic Island, dan widget homescreen.
       Kunci penyimpanan sama dengan Pesaner lama (pesaner_pl_<user>, pesaner_plrm_<user>, pesaner_auto_<user>). */
    const $id = (i) => document.getElementById(i);
    const MUSIC = { list: [], removed: [], now: null, auto: true, yt: null, ytLoading: false, ytQueue: [], errs: 0, syncing: false, syncMsg: '', fetching: {}, raf: 0 };

    function lsJson(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
    function lsJsonSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function lsRaw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsRawSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
    function musicKey(part) { const u = pesanerSession(); return 'pesaner_' + part + '_' + ((u && u.username) || 'x'); }

    function loadMusicStore() {
      MUSIC.list = lsJson(musicKey('pl'), []).concat(MUSIC.list.filter(x => x.local));
      MUSIC.removed = lsJson(musicKey('plrm'), []);
      MUSIC.auto = lsJson(musicKey('auto'), true) !== false;
      MUSIC.list.forEach(x => { delete x.f; });
    }
    function saveMusicStore() { lsJsonSet(musicKey('pl'), MUSIC.list.filter(x => !x.local)); lsJsonSet(musicKey('plrm'), MUSIC.removed); }

    const YT_RE = /(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i;
    function extractYoutubeId(content) { const m = String(content || '').match(YT_RE); return m ? m[1] : null; }
    function isMusicPost(content) { return /#(musik|music)\b/i.test(String(content || '')); }
    function postSnippet(content) { return String(content || '').replace(/https?:\/\/\S+|www\.\S+/g, '').replace(/#\w+/g, '').trim().slice(0, 70) || 'Video YouTube'; }
    function ytThumb(id, q) { return `https://img.youtube.com/vi/${id}/${q || 'mqdefault'}.jpg`; }
    function fmtTime(s) { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
    function curIndex() { return MUSIC.now ? MUSIC.list.findIndex(x => x.id === MUSIC.now.id) : -1; }

    let osToastTimer = null;
    function toastOS(msg) {
      const el = $id('osToast'); if (!el) return;
      el.textContent = msg; el.classList.add('visible');
      clearTimeout(osToastTimer);
      osToastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
    }

    // Panggilan ke backend Pesaner (Google Apps Script) — GET sederhana, sama seperti yang dipakai Pesaner.
    async function pesanerApi(action, data) {
      const params = new URLSearchParams(Object.assign({ action }, data || {}));
      const resp = await fetch(PESANER_API + '?' + params.toString(), { method: 'GET', redirect: 'follow' });
      return JSON.parse(await resp.text());
    }

    async function syncMusicFromFeed(pages) {
      const u = pesanerSession();
      if (!u || !u.username || MUSIC.syncing) return 0;
      MUSIC.syncing = true; MUSIC.syncMsg = 'Memuat dari Feed…'; renderMusicQueue();
      let added = 0, offset = 0, more = true;
      try {
        for (let i = 0; i < pages && more; i++) {
          const res = await pesanerApi('getPosts', { username: u.username, offset, limit: 10 });
          const posts = (res && res.posts) || [];
          offset += posts.length;
          more = !!(res && res.hasMore) && posts.length > 0;
          posts.forEach(p => {
            const id = extractYoutubeId(p.content);
            if (!id || !isMusicPost(p.content)) return;
            if (MUSIC.removed.includes(id) || MUSIC.list.some(x => x.id === id)) return;
            MUSIC.list.push({ id, by: p.authorUsername || '', t: postSnippet(p.content) });
            added++;
          });
        }
        lsRawSet('andu_music_synced_' + u.username, Date.now());
        MUSIC.syncMsg = added ? `${added} lagu baru dari Feed` : 'Playlist sudah yang terbaru';
      } catch (e) { MUSIC.syncMsg = 'Gagal memuat Feed — periksa koneksi'; }
      MUSIC.syncing = false;
      saveMusicStore(); fetchMissingTitles(); renderMusicQueue(); updateMusicUI();
      return added;
    }
    function musicSync() { syncMusicFromFeed(5); }
    function maybeBackgroundMusicSync() {
      const u = pesanerSession(); if (!u || !u.username) return;
      const last = parseInt(lsRaw('andu_music_synced_' + u.username) || '0', 10);
      if (Date.now() - last > 30 * 60 * 1000) syncMusicFromFeed(2);
    }

    function fetchMissingTitles() {
      MUSIC.list.filter(x => !x.n && !MUSIC.fetching[x.id]).slice(0, 8).forEach(x => {
        MUSIC.fetching[x.id] = 1;
        fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://youtu.be/' + x.id))
          .then(r => r.ok ? r.json() : null)
          .then(j => { if (j) { x.t = j.title; x.by = x.by || j.author_name; x.n = 1; saveMusicStore(); renderMusicQueue(); updateMusicUI(); } })
          .catch(() => {});
      });
    }

    /* ---- Pemutar YouTube ---- */
    function loadYtApi(cb) {
      if (window.YT && window.YT.Player) return cb();
      MUSIC.ytQueue.push(cb);
      if (MUSIC.ytLoading) return;
      MUSIC.ytLoading = true;
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        try { if (prev) prev(); } catch (e) {}
        MUSIC.ytLoading = false;
        MUSIC.ytQueue.splice(0).forEach(f => { try { f(); } catch (e) {} });
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { MUSIC.ytLoading = false; MUSIC.ytQueue = []; toastOS('Pemutar YouTube gagal dimuat — periksa koneksi'); };
      document.head.appendChild(s);
    }

    function playTrack(track) {
      if (!track) return;
      MUSIC.now = track;
      setTimeout(() => { try { tmBadge(); } catch (e) {} }, 0);
      if (!track.local) lsJsonSet('andu_music_last', track.id);
      layoutYtHost(); startYtLayoutLoop();
      updateMusicUI(); setMediaSessionTrack(track);
      if (track.local) { localPlay(track); return; }
      localStop();
      loadYtApi(() => {
        if (!MUSIC.now || MUSIC.now.id !== track.id) return;   // pengguna sudah pindah ke lagu lain
        if (MUSIC.yt && MUSIC.yt.loadVideoById) { MUSIC.yt.loadVideoById(track.id); return; }
        MUSIC.yt = new window.YT.Player('ytPlayer', {
          width: '100%', height: '100%', videoId: track.id,
          playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady: (e) => { try { e.target.setVolume(eqVol(state.volume)); e.target.playVideo(); } catch (x) {} },
            onStateChange: onYtState,
            onError: onYtError
          }
        });
      });
    }
    function onYtState(e) {
      if (isLocalNow()) return;
      const st = e.data;
      if (st === 1) { MUSIC.errs = 0; state.isPlaying = true; }
      else if (st === 2) { state.isPlaying = false; }
      else if (st === 0) { state.isPlaying = false; if (MUSIC.auto) { stepTrack(1); return; } }
      updateMusicUI();
    }
    function onYtError() {
      if (isLocalNow()) return;
      state.isPlaying = false;
      if (++MUSIC.errs < Math.max(2, MUSIC.list.length)) {
        toastOS('Video ini tidak bisa diputar di sini — lanjut ke lagu berikutnya');
        if (MUSIC.auto) { stepTrack(1); return; }
      }
      updateMusicUI();
    }

    function musicEmptyHint() {
      toastOS(pesanerSession() ? 'Belum ada lagu — muat dari Feed atau tempel link YouTube' : 'Belum ada lagu — tempel link YouTube atau masuk lewat Pengaturan');
      if (state.activeApp !== 'music') navigateToApp('music', true);
    }
    function startMusic() {
      const lastId = lsJson('andu_music_last', null);
      const t = MUSIC.list.find(x => x.id === lastId) || MUSIC.list[0];
      if (t) playTrack(t); else musicEmptyHint();
    }
    function togglePlay() {
      if (!MUSIC.now) { startMusic(); return; }
      if (MUSIC.now.local) {
        const a = EQ.audio;
        if (!a || !a.getAttribute('src')) { playTrack(MUSIC.now); return; }
        if (a.paused) playerPlay(); else a.pause();
        return;
      }
      if (!MUSIC.yt || !MUSIC.yt.getPlayerState) { playTrack(MUSIC.now); return; }
      const st = MUSIC.yt.getPlayerState();
      if (st === 1 || st === 3) MUSIC.yt.pauseVideo(); else MUSIC.yt.playVideo();
    }
    function stepTrack(d) {
      if (!MUSIC.list.length) { musicEmptyHint(); return; }
      let i = curIndex();
      i = i < 0 ? (d > 0 ? 0 : MUSIC.list.length - 1) : (i + d + MUSIC.list.length) % MUSIC.list.length;
      playTrack(MUSIC.list[i]);
    }
    function nextTrack() { stepTrack(1); }
    function prevTrack() {
      if (isLocalNow()) { if (EQ.audio && EQ.audio.currentTime > 4) { EQ.audio.currentTime = 0; return; } }
      else { try { if (MUSIC.yt && MUSIC.yt.getCurrentTime && MUSIC.yt.getCurrentTime() > 4) { MUSIC.yt.seekTo(0, true); return; } } catch (e) {} }
      stepTrack(-1);
    }
    function selectTrack(i) { const t = MUSIC.list[i]; if (t) playTrack(t); }
    function stopMusic() {
      setTimeout(() => { try { tmBadge(); } catch (e) {} }, 0);
      localStop();
      try { if (MUSIC.yt && MUSIC.yt.stopVideo) MUSIC.yt.stopVideo(); } catch (e) {}
      MUSIC.now = null; state.isPlaying = false; state.progress = 0;
      if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'none'; navigator.mediaSession.metadata = null; } catch (e) {} }
      layoutYtHost(); updateMusicUI();
    }
    function openMusicApp() { navigateToApp('music', true); }
    function musicSeek(ev) {
      const el = $id('musicSeek');
      if (!el || !MUSIC.now) return;
      const r = el.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      if (MUSIC.now.local) { const a = EQ.audio; if (a && isFinite(a.duration)) { a.currentTime = frac * a.duration; tickMusicProgress(); } return; }
      if (!MUSIC.yt || !MUSIC.yt.getDuration) return;
      try { MUSIC.yt.seekTo(frac * (MUSIC.yt.getDuration() || 0), true); tickMusicProgress(); } catch (e) {}
    }
    function setMusicVolume(v) { eqSetVolume(v); try { if (MUSIC.yt && MUSIC.yt.setVolume) MUSIC.yt.setVolume(eqVol(v)); } catch (e) {} }

    function tickMusicProgress() {
      if (!MUSIC.now) return;
      let dur = 0, cur = 0;
      if (MUSIC.now.local) {
        const a = EQ.audio; if (!a) return;
        dur = isFinite(a.duration) ? a.duration : 0; cur = a.currentTime || 0;
      } else {
        if (!MUSIC.yt || !MUSIC.yt.getDuration) return;
        try { dur = MUSIC.yt.getDuration() || 0; cur = MUSIC.yt.getCurrentTime() || 0; } catch (e) { return; }
      }
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      state.progress = pct;
      const mw = $id('mwProgress'); if (mw) mw.style.width = `${pct}%`;
      const sf = $id('musicSeekFill'); if (sf) sf.style.width = `${pct}%`;
      const tc = $id('musicTimeCur'); if (tc) tc.textContent = fmtTime(cur);
      const td = $id('musicTimeDur'); if (td) td.textContent = fmtTime(dur);
      try { if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && dur > 0) navigator.mediaSession.setPositionState({ duration: dur, playbackRate: 1, position: Math.min(cur, dur) }); } catch (e) {}
    }

    /* ---- Posisi video: di dalam app Musik (besar) atau mengambang di pojok homescreen ---- */
    function layoutYtHost() {
      const host = $id('ytHost'); if (!host) return;
      const show = !!MUSIC.now && !MUSIC.now.local;   // lagu berkas lokal tidak punya video
      host.classList.toggle('show', show);
      if (!show) return;
      const slot = $id('musicVideoSlot');
      const win = $id('appWindow');
      const inApp = state.activeApp === 'music' && slot && win && win.classList.contains('open');
      host.classList.toggle('in-app', !!inApp);
      if (inApp) {
        const scr = $id('phoneScreen');
        const r = slot.getBoundingClientRect(), o = scr.getBoundingClientRect();
        const k = (scr.offsetWidth ? o.width / scr.offsetWidth : 1) || 1;   // kalau layar diskalakan, koordinat disamakan
        host.style.left = `${(r.left - o.left) / k}px`;
        host.style.top = `${(r.top - o.top) / k}px`;
        host.style.width = `${r.width / k}px`;
        host.style.height = `${r.height / k}px`;
        host.style.right = 'auto'; host.style.bottom = 'auto';
      } else {
        host.style.left = host.style.top = host.style.width = host.style.height = host.style.right = host.style.bottom = '';
      }
    }
    function startYtLayoutLoop() {
      if (MUSIC.raf) return;
      const loop = () => {
        layoutYtHost();
        if (MUSIC.now && state.activeApp === 'music') MUSIC.raf = requestAnimationFrame(loop);
        else MUSIC.raf = 0;
      };
      MUSIC.raf = requestAnimationFrame(loop);
    }

    /* ---- Media Session (kontrol layar kunci / notifikasi media sistem) ---- */
    function setMediaSessionTrack(t) {
      if (!('mediaSession' in navigator) || !window.MediaMetadata || !t) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata(t.local
          ? { title: t.t || 'Berkas audio', artist: 'Berkas lokal', album: 'andu OS' }
          : {
            title: t.t || 'Video YouTube', artist: t.by ? '@' + t.by : 'andu OS', album: 'Feed Pesaner',
            artwork: [{ src: ytThumb(t.id, 'hqdefault'), sizes: '480x360', type: 'image/jpeg' }]
          });
      } catch (e) {}
      const h = (n, f) => { try { navigator.mediaSession.setActionHandler(n, f); } catch (e) {} };
      h('play', playerPlay);
      h('pause', playerPause);
      h('nexttrack', nextTrack);
      h('previoustrack', prevTrack);
      h('seekto', (d) => { if (d && d.seekTime != null) playerSeekTo(d.seekTime); });
    }

    /* ---- Tampilan: widget homescreen, Dynamic Island, app Musik ---- */
    function setCover(el, t) {
      if (!el) return;
      el.style.backgroundImage = t && !t.local ? `url(${ytThumb(t.id)})` : '';
      el.classList.toggle('has-cover', !!(t && !t.local));
    }
    function updateMusicUI() {
      const t = MUSIC.now || MUSIC.list[0] || null;   // sebelum ada yang diputar, tampilkan lagu pertama di playlist
      const title = t ? (t.t || 'Video YouTube') : 'Belum ada lagu';
      const artist = t ? (t.local ? 'Berkas lokal' : '@' + (t.by || 'pesaner') + ' • Feed Pesaner') : 'Buka Musik untuk menambah lagu';
      const set = (id, v) => { const el = $id(id); if (el) el.textContent = v; };
      set('mwTitle', title); set('mwArtist', artist);
      set('diTitle', title); set('diArtist', artist); set('diMiniTrack', title);
      setCover($id('mwArt'), t); setCover($id('diCover'), t);
      $id('mwEq').classList.toggle('playing', state.isPlaying);
      $id('diWave').classList.toggle('playing', state.isPlaying);
      const ic = state.isPlaying ? 'pause' : 'play';
      $id('mwPlayBtn').innerHTML = `<i data-lucide="${ic}" size="15"></i>`;
      $id('diPlayBtn').innerHTML = `<i data-lucide="${ic}" size="16"></i>`;
      if (!MUSIC.now) { const mw = $id('mwProgress'); if (mw) mw.style.width = '0%'; }
      if ('mediaSession' in navigator && MUSIC.now) { try { navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused'; } catch (e) {} }
      updateMusicAppDynamic();
      layoutYtHost();
      refreshIcons();
    }

    function renderMusicAppHTML() {
      return `
        <div class="music-app">
          <div class="music-stage">
            <div class="music-slot" id="musicVideoSlot"><span class="music-slot-hint" id="musicSlotHint">🎵</span></div>
            <div style="text-align:center;margin-top:12px;min-width:0;">
              <h2 id="musicNowTitle" class="music-title"></h2>
              <p id="musicNowArtist" class="music-artist"></p>
            </div>
            <div class="music-seek" id="musicSeek" onclick="musicSeek(event)"><div class="music-seek-fill" id="musicSeekFill"></div></div>
            <div class="music-times"><span id="musicTimeCur">0:00</span><span id="musicTimeDur">0:00</span></div>
            <div class="music-ctl">
              <button class="music-btn" onclick="prevTrack()" title="Sebelumnya"><i data-lucide="skip-back" size="17"></i></button>
              <button class="btn-primary music-play" id="musicPlayBtn" onclick="togglePlay()" title="Putar / Jeda"><i data-lucide="play" size="20"></i></button>
              <button class="music-btn" onclick="nextTrack()" title="Berikutnya"><i data-lucide="skip-forward" size="17"></i></button>
              <button class="music-btn" onclick="stopMusic()" title="Hentikan"><i data-lucide="square" size="14"></i></button>
            </div>
          </div>
          ${eqPanelHTML()}
          <div class="settings-group">
            <div class="settings-group-title">Tambah Lagu</div>
            <div class="music-add">
              <input type="text" id="musicUrl" class="notes-input" placeholder="https://youtu.be/..." onkeydown="if(event.key==='Enter')musicAdd()" />
              <button class="btn-primary" onclick="musicAdd()">Tambah</button>
            </div>
            <label class="music-share" id="musicShareRow"><input type="checkbox" id="musicShare" checked /> <span>Bagikan juga ke Feed Pesaner (publik, tag #musik)</span></label>
            <div class="music-file-row">
              <button type="button" class="music-chip" onclick="eqPickFile()"><i data-lucide="folder-open" size="12"></i> Berkas audio</button>
              <input type="file" id="musicFile" accept="audio/*" multiple hidden onchange="musicAddFiles(this)" />
              <small>Lagu dari perangkat ini bisa diatur dengan equalizer.</small>
            </div>
          </div>
          <div class="settings-group" style="margin-bottom:0;">
            <div class="settings-group-title">Antrean Lagu</div>
            <div class="music-tools">
              <button class="music-chip" id="musicSyncBtn" onclick="musicSync()"><i data-lucide="refresh-cw" size="12"></i> Muat dari Feed</button>
              <button class="music-chip" onclick="musicShuffle()"><i data-lucide="shuffle" size="12"></i> Acak</button>
              <button class="music-chip" id="musicAutoBtn" onclick="musicToggleAuto()"></button>
              <button class="music-chip danger" onclick="musicClear()"><i data-lucide="trash-2" size="12"></i> Kosongkan</button>
            </div>
            <div class="music-sync-msg" id="musicSyncMsg"></div>
            <div id="musicQueue"></div>
          </div>
        </div>`;
    }

    function updateMusicAppDynamic() {
      if (!$id('musicNowTitle')) return;
      const t = MUSIC.now;
      $id('musicNowTitle').textContent = t ? (t.t || 'Video YouTube') : 'Belum ada lagu diputar';
      $id('musicNowArtist').textContent = t
        ? (t.local ? 'Berkas lokal • equalizer aktif' : '@' + (t.by || 'pesaner') + ' • dari Feed Pesaner')
        : (MUSIC.list.length ? 'Pilih lagu di antrean atau tekan putar' : 'Tempel link YouTube atau muat dari Feed');
      const hint = $id('musicSlotHint');
      hint.style.display = (t && !t.local) ? 'none' : '';
      hint.textContent = t && t.local ? '🎧' : '🎵';
      const pb = $id('musicPlayBtn'); if (pb) pb.innerHTML = `<i data-lucide="${state.isPlaying ? 'pause' : 'play'}" size="20"></i>`;
      const logged = !!pesanerSession();
      const sr = $id('musicShareRow'); if (sr) sr.style.display = logged ? '' : 'none';
      const sb = $id('musicSyncBtn'); if (sb) sb.style.display = logged ? '' : 'none';
      const ab = $id('musicAutoBtn'); if (ab) ab.innerHTML = `<i data-lucide="repeat" size="12"></i> Lanjut otomatis: ${MUSIC.auto ? 'Ya' : 'Tidak'}`;
      renderMusicQueue();
      eqRefreshStatus(); eqStartViz();
    }

    function renderMusicQueue() {
      const el = $id('musicQueue'); if (!el) return;
      const cur = curIndex();
      const sm = $id('musicSyncMsg'); if (sm) { if (MUSIC.syncing) { sm.innerHTML = '<span class="piner-loader pl-sm"></span>'; sm.appendChild(document.createTextNode(MUSIC.syncMsg || '')); sm.style.display = 'flex'; sm.style.alignItems = 'center'; } else { sm.style.display = ''; sm.textContent = MUSIC.syncMsg || ''; } }
      el.innerHTML = MUSIC.list.length ? MUSIC.list.map((x, i) => `
        <div class="music-q ${i === cur ? 'now' : ''}">
          ${x.local ? `<div class="music-q-ico" onclick="selectTrack(${i})">🎧</div>` : `<img src="${ytThumb(x.id, 'default')}" alt="" loading="lazy" onclick="selectTrack(${i})" />`}
          <div class="music-q-t" onclick="selectTrack(${i})"><b>${escapeHTML(x.t || 'Video YouTube')}</b><span>${x.local ? 'Berkas lokal' : '@' + escapeHTML(x.by || '')}${i === cur ? (state.isPlaying ? ' • memutar' : ' • dijeda') : ''}</span></div>
          <button onclick="musicMove(${i},-1)" title="Naik">▲</button><button onclick="musicMove(${i},1)" title="Turun">▼</button><button onclick="musicRemove(${i})" title="Hapus">✕</button>
        </div>`).join('')
        : `<p style="font-size:12.5px;color:var(--app-subtext);padding:8px 2px;">${pesanerSession() ? 'Belum ada lagu. Tekan “Muat dari Feed” atau tempel link YouTube di atas.' : 'Belum ada lagu. Tempel link YouTube di atas, atau masuk lewat Pengaturan untuk memuat lagu dari Feed.'}</p>`;
    }

    async function musicAdd() {
      const input = $id('musicUrl'); if (!input) return;
      const id = extractYoutubeId(input.value.trim());
      if (!id) { toastOS('Link YouTube tidak valid'); return; }
      const u = pesanerSession();
      MUSIC.removed = MUSIC.removed.filter(x => x !== id);
      if (!MUSIC.list.some(x => x.id === id)) MUSIC.list.push({ id, t: 'Video YouTube', by: (u && u.username) || '' });
      saveMusicStore(); fetchMissingTitles();
      input.value = '';
      renderMusicQueue(); updateMusicUI();
      const share = $id('musicShare');
      if (u && share && share.checked) {
        try {
          const r = await pesanerApi('createPost', { username: u.username, content: 'https://youtu.be/' + id + ' #musik', privacy: 'public' });
          toastOS(r && r.success ? 'Ditambahkan & dibagikan ke Feed' : 'Ditambahkan ke playlist (gagal dibagikan ke Feed)');
        } catch (e) { toastOS('Ditambahkan ke playlist (gagal dibagikan ke Feed)'); }
      } else toastOS('Ditambahkan ke playlist');
    }
    function musicRemove(i) {
      const t = MUSIC.list[i]; if (!t) return;
      const wasNow = MUSIC.now && MUSIC.now.id === t.id;
      musicForget(t); MUSIC.list.splice(i, 1);
      saveMusicStore();
      if (wasNow) stopMusic(); else { renderMusicQueue(); updateMusicUI(); }
    }
    function musicMove(i, d) {
      const j = i + d;
      if (j < 0 || j >= MUSIC.list.length) return;
      [MUSIC.list[i], MUSIC.list[j]] = [MUSIC.list[j], MUSIC.list[i]];
      saveMusicStore(); renderMusicQueue();
    }
    function musicShuffle() {
      for (let i = MUSIC.list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [MUSIC.list[i], MUSIC.list[j]] = [MUSIC.list[j], MUSIC.list[i]]; }
      saveMusicStore(); renderMusicQueue(); toastOS('Antrean diacak');
    }
    function musicClear() {
      if (!MUSIC.list.length) return;
      if (!window.confirm('Kosongkan seluruh playlist?')) return;
      MUSIC.list.forEach(x => musicForget(x));
      MUSIC.list = []; saveMusicStore(); stopMusic(); renderMusicQueue();
    }
    function musicToggleAuto() { MUSIC.auto = !MUSIC.auto; lsJsonSet(musicKey('auto'), MUSIC.auto); updateMusicAppDynamic(); refreshIcons(); }

    /* ===== Equalizer Musik =====
       Diintegrasikan dari advanzer.html. Berjalan lewat Web Audio API pada pemutar berkas lokal (elemen <audio>).
       Audio YouTube diputar di dalam iframe lintas-origin sehingga browser tidak mengizinkannya diproses;
       pengaturan EQ tetap tersimpan dan otomatis dipakai begitu lagu dari berkas lokal diputar. */
    const EQ_KEY = 'andu_eq_v1';
    const EQ_BANDS = [{ f: 32, l: '32' }, { f: 64, l: '64' }, { f: 125, l: '125' }, { f: 250, l: '250' }, { f: 500, l: '500' }, { f: 1000, l: '1k' }, { f: 2000, l: '2k' }, { f: 4000, l: '4k' }, { f: 8000, l: '8k' }, { f: 16000, l: '16k' }];
    const EQ_PRESETS = [
      { n: 'Datar', g: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }, { n: 'Bass', g: [8, 7, 6, 4, 2, 0, 0, 0, 0, 0] },
      { n: 'Vokal', g: [-2, -1, 0, 2, 4, 5, 4, 2, 0, -1] }, { n: 'Rock', g: [5, 3, 1, -1, -1, 2, 3, 4, 5, 5] },
      { n: 'Pop', g: [-1, 0, 2, 3, 4, 3, 2, 1, -1, -2] }, { n: 'Jazz', g: [3, 2, 1, 2, -1, -1, 0, 1, 2, 3] },
      { n: 'Klasik', g: [4, 3, 2, 1, 0, 0, 0, -1, -2, -3] }, { n: 'Elektronik', g: [6, 5, 0, -2, 0, 4, 3, 0, 2, 4] },
      { n: 'Hip-Hop', g: [8, 6, 4, 2, 0, -1, -1, 0, 0, 0] }, { n: 'Hangat', g: [3, 2, 2, 1, 0, -1, -2, -2, -3, -4] }
    ];
    const EQ_RVB = [
      { id: 'off', n: 'Mati', d: 2, w: 0, p: 0, df: 60 }, { id: 'room', n: 'Ruangan', d: 1.2, w: 25, p: 5, df: 55 },
      { id: 'hall', n: 'Aula', d: 3.5, w: 35, p: 20, df: 75 }, { id: 'cathedral', n: 'Katedral', d: 6, w: 45, p: 35, df: 90 },
      { id: 'chamber', n: 'Kamar', d: 2, w: 30, p: 8, df: 65 }, { id: 'plate', n: 'Plate', d: 2.5, w: 35, p: 2, df: 80 },
      { id: 'spring', n: 'Spring', d: 1.5, w: 40, p: 0, df: 30 }, { id: 'cave', n: 'Gua', d: 5, w: 50, p: 50, df: 85 }
    ];
    const EQ_ECHO = [
      { id: 'off', n: 'Mati', t: 300, fb: 0, w: 0, ping: 0 }, { id: 'slap', n: 'Slap', t: 80, fb: 15, w: 25, ping: 0 },
      { id: 'single', n: 'Tunggal', t: 300, fb: 30, w: 30, ping: 0 }, { id: 'double', n: 'Ganda', t: 250, fb: 55, w: 35, ping: 0 },
      { id: 'ping', n: 'Ping-pong', t: 350, fb: 50, w: 40, ping: 80 }, { id: 'tape', n: 'Tape', t: 180, fb: 45, w: 35, ping: 20 },
      { id: 'long', n: 'Panjang', t: 700, fb: 60, w: 40, ping: 0 }
    ];
    const eqFmtDb = (v) => (v > 0 ? '+' : '') + v.toFixed(1) + ' dB';
    const eqFmtPct = (v) => Math.round(v) + '%';
    const EQ_SL = {
      pre:    { l: 'Pre-gain',    min: -20, max: 20,  step: 0.5, get: s => s.pre,      set: (s, v) => { s.pre = v; },      fmt: eqFmtDb },
      bass:   { l: 'Bass boost',  min: 0,   max: 12,  step: 0.5, get: s => s.bass,     set: (s, v) => { s.bass = v; },     fmt: eqFmtDb },
      treble: { l: 'Treble boost', min: 0,  max: 12,  step: 0.5, get: s => s.treble,   set: (s, v) => { s.treble = v; },   fmt: eqFmtDb },
      rvbD:   { l: 'Peluruhan',   min: 0.1, max: 8,   step: 0.1, get: s => s.rvb.d,    set: (s, v) => { s.rvb.d = v; },    fmt: v => v.toFixed(1) + ' dtk', grp: 'rvb', ir: true },
      rvbW:   { l: 'Campuran',    min: 0,   max: 100, step: 1,   get: s => s.rvb.w,    set: (s, v) => { s.rvb.w = v; },    fmt: eqFmtPct, grp: 'rvb' },
      rvbP:   { l: 'Pra-tunda',   min: 0,   max: 100, step: 1,   get: s => s.rvb.p,    set: (s, v) => { s.rvb.p = v; },    fmt: v => Math.round(v) + ' ms', grp: 'rvb' },
      rvbDf:  { l: 'Kepadatan',   min: 0,   max: 100, step: 1,   get: s => s.rvb.df,   set: (s, v) => { s.rvb.df = v; },   fmt: eqFmtPct, grp: 'rvb', ir: true },
      ecT:    { l: 'Waktu',       min: 50,  max: 1000, step: 10, get: s => s.echo.t,   set: (s, v) => { s.echo.t = v; },   fmt: v => Math.round(v) + ' ms', grp: 'echo' },
      ecFb:   { l: 'Umpan balik', min: 0,   max: 90,  step: 1,   get: s => s.echo.fb,  set: (s, v) => { s.echo.fb = v; },  fmt: eqFmtPct, grp: 'echo' },
      ecW:    { l: 'Campuran',    min: 0,   max: 100, step: 1,   get: s => s.echo.w,   set: (s, v) => { s.echo.w = v; },   fmt: eqFmtPct, grp: 'echo' },
      ecPing: { l: 'Ping-pong',   min: 0,   max: 100, step: 1,   get: s => s.echo.ping, set: (s, v) => { s.echo.ping = v; }, fmt: eqFmtPct, grp: 'echo' }
    };
    const EQ = { s: null, ctx: null, g: null, audio: null, seq: 0, viz: 'curve', raf: 0, irTimer: 0, saveTimer: 0, exporting: false, col: null, colAt: 0, bc: null, cap: { st: 'idle', msg: '' } };

    const eqNum = (v, lo, hi, d) => { v = parseFloat(v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
    function eqDefaults() {
      return { on: true, preset: 0, bands: EQ_BANDS.map(() => 0), bass: 0, treble: 0, pre: 0,
        rvb: { mode: 'off', d: 2, w: 0, p: 0, df: 60 }, echo: { mode: 'off', t: 300, fb: 0, w: 0, ping: 0 } };
    }
    function eqLoad() {
      const d = eqDefaults(), v = lsJson(EQ_KEY, null);
      if (v && typeof v === 'object') {
        d.on = v.on !== false;
        if (Array.isArray(v.bands)) d.bands = d.bands.map((_, i) => eqNum(v.bands[i], -12, 12, 0));
        d.preset = Number.isInteger(v.preset) && v.preset >= -1 && v.preset < EQ_PRESETS.length ? v.preset : -1;
        d.bass = eqNum(v.bass, 0, 12, 0); d.treble = eqNum(v.treble, 0, 12, 0); d.pre = eqNum(v.pre, -20, 20, 0);
        const r = v.rvb || {}, e = v.echo || {};
        d.rvb = { mode: EQ_RVB.some(m => m.id === r.mode) ? r.mode : '', d: eqNum(r.d, 0.1, 8, 2), w: eqNum(r.w, 0, 100, 0), p: eqNum(r.p, 0, 100, 0), df: eqNum(r.df, 0, 100, 60) };
        d.echo = { mode: EQ_ECHO.some(m => m.id === e.mode) ? e.mode : '', t: eqNum(e.t, 50, 1000, 300), fb: eqNum(e.fb, 0, 90, 0), w: eqNum(e.w, 0, 100, 0), ping: eqNum(e.ping, 0, 100, 0) };
      }
      EQ.s = d;
    }
    eqLoad();

    /* ---- Graf audio (dipakai untuk pemutaran langsung dan ekspor offline) ---- */
    function eqImpulse(ctx, decay, diff) {
      const rate = ctx.sampleRate, len = Math.max(1, Math.floor(rate * Math.max(0.1, decay)));
      const buf = ctx.createBuffer(2, len, rate), dens = 0.12 + 0.88 * diff;
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch); let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len, r = Math.random() < dens ? (Math.random() * 2 - 1) : 0;
          lp += (r - lp) * (0.9 - 0.8 * t);                 // makin lama makin redam (nada tinggi cepat hilang)
          d[i] = lp * Math.pow(10, -3 * t);                 // peluruhan eksponensial sekitar −60 dB
        }
      }
      return buf;
    }
    function eqBuildGraph(ctx) {
      const n = {}, gain = () => ctx.createGain();
      n.pre = gain();
      n.bands = EQ_BANDS.map((b) => { const f = ctx.createBiquadFilter(); f.type = 'peaking'; f.frequency.value = b.f; f.Q.value = 1.4; return f; });
      n.bass = ctx.createBiquadFilter(); n.bass.type = 'lowshelf'; n.bass.frequency.value = 200;
      n.treble = ctx.createBiquadFilter(); n.treble.type = 'highshelf'; n.treble.frequency.value = 6000;
      n.dry = gain(); n.rPre = ctx.createDelay(0.5); n.conv = ctx.createConvolver(); n.rWet = gain(); n.mix = gain();
      n.eMono = gain(); n.eMono.channelCount = 1; n.eMono.channelCountMode = 'explicit';
      n.eInR = gain(); n.dL = ctx.createDelay(2); n.dR = ctx.createDelay(2);
      [n.dL, n.dR].forEach((d) => { d.channelCount = 1; d.channelCountMode = 'explicit'; });
      n.fLL = gain(); n.fLR = gain(); n.fRR = gain(); n.fRL = gain();
      n.eMerge = ctx.createChannelMerger(2); n.eWet = gain(); n.eDry = gain(); n.out = gain();
      let c = n.pre; n.bands.forEach((f) => { c.connect(f); c = f; });
      c.connect(n.bass); n.bass.connect(n.treble);
      n.treble.connect(n.dry); n.dry.connect(n.mix);
      n.treble.connect(n.rPre); n.rPre.connect(n.conv); n.conv.connect(n.rWet); n.rWet.connect(n.mix);
      n.mix.connect(n.eDry); n.eDry.connect(n.out);
      n.mix.connect(n.eMono); n.eMono.connect(n.dL); n.eMono.connect(n.eInR); n.eInR.connect(n.dR);
      n.dL.connect(n.fLL); n.fLL.connect(n.dL); n.dL.connect(n.fLR); n.fLR.connect(n.dR);
      n.dR.connect(n.fRR); n.fRR.connect(n.dR); n.dR.connect(n.fRL); n.fRL.connect(n.dL);
      n.dL.connect(n.eMerge, 0, 0); n.dR.connect(n.eMerge, 0, 1);
      n.eMerge.connect(n.eWet); n.eWet.connect(n.out);
      return n;
    }
    // Satu sumber kebenaran: dari state s dihitung semua parameter. Kalau EQ dimatikan, semua efek dibypass (suara asli).
    function eqApplyTo(n, ctx, s, instant) {
      const on = !!s.on, t = ctx.currentTime;
      const set = (p, v) => { if (instant) p.value = v; else p.setTargetAtTime(v, t, 0.03); };
      set(n.pre.gain, on ? Math.pow(10, s.pre / 20) : 1);
      n.bands.forEach((f, i) => set(f.gain, on ? s.bands[i] : 0));
      set(n.bass.gain, on ? s.bass : 0); set(n.treble.gain, on ? s.treble : 0);
      const rw = on ? s.rvb.w / 100 : 0, ew = on ? s.echo.w / 100 : 0;
      set(n.dry.gain, 1 - rw * 0.5); set(n.rWet.gain, rw); set(n.rPre.delayTime, s.rvb.p / 1000);
      set(n.eDry.gain, 1 - ew * 0.4); set(n.eWet.gain, ew);
      const fb = Math.min(0.9, s.echo.fb / 100), ping = s.echo.ping / 100, tm = Math.max(0.05, s.echo.t / 1000);
      set(n.dL.delayTime, tm); set(n.dR.delayTime, tm); set(n.eInR.gain, 1 - ping);
      set(n.fLL.gain, fb * (1 - ping)); set(n.fRR.gain, fb * (1 - ping)); set(n.fLR.gain, fb * ping); set(n.fRL.gain, fb * ping);
    }

    /* ---- Pemutar berkas lokal ---- */
    const isLocalNow = () => !!(MUSIC.now && MUSIC.now.local);
    function eqEnsureAudio() {
      if (EQ.audio) return EQ.audio;
      const a = document.createElement('audio');
      a.preload = 'auto'; a.setAttribute('playsinline', ''); a.style.display = 'none';
      document.body.appendChild(a);
      a.addEventListener('play', () => { if (!isLocalNow()) return; MUSIC.errs = 0; state.isPlaying = true; updateMusicUI(); });
      a.addEventListener('pause', () => { if (!isLocalNow() || a.ended) return; state.isPlaying = false; updateMusicUI(); });
      a.addEventListener('ended', () => { if (!isLocalNow()) return; state.isPlaying = false; if (MUSIC.auto) { stepTrack(1); return; } updateMusicUI(); });
      a.addEventListener('error', () => {
        if (!isLocalNow() || !a.getAttribute('src')) return;
        state.isPlaying = false; toastOS('Berkas ini tidak bisa diputar di browser');
        if (MUSIC.auto && ++MUSIC.errs < Math.max(2, MUSIC.list.length)) { stepTrack(1); return; }
        updateMusicUI();
      });
      EQ.audio = a; return a;
    }
    function eqEnsureCtx() {
      if (EQ.ctx) { if (EQ.ctx.state === 'suspended') EQ.ctx.resume().catch(() => {}); return true; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        const ctx = new AC();
        const g = eqBuildGraph(ctx);
        g.conv.buffer = eqImpulse(ctx, EQ.s.rvb.d, EQ.s.rvb.df / 100);
        g.analyser = ctx.createAnalyser(); g.analyser.fftSize = 2048; g.analyser.smoothingTimeConstant = 0.8;
        g.master = ctx.createGain(); g.master.gain.value = eqVol(state.volume) / 100;
        g.out.connect(g.analyser); g.analyser.connect(g.master); g.master.connect(ctx.destination);
        eqApplyTo(g, ctx, eqLocalState(), true);
        const src = ctx.createMediaElementSource(eqEnsureAudio());   // terakhir: elemen baru "diambil alih" setelah graf siap
        src.connect(g.pre);
        EQ.ctx = ctx; EQ.g = g;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return true;
      } catch (e) { EQ.ctx = null; EQ.g = null; return false; }
    }
    // Mode tangkap tab: jendela EQ yang mengatur volume akhir, jadi sisi ini dibiarkan 100% (tidak teredam dua kali).
    const eqCapOn = () => EQ.cap.st === 'capturing';
    const eqVol = (v) => (eqCapOn() ? 100 : v);
    const eqLocalState = () => (eqCapOn() ? Object.assign({}, EQ.s, { on: false }) : EQ.s);   // EQ lokal di-bypass; jendela EQ yang memproses
    function eqSetVolume(v) {
      if (EQ.bc) { try { EQ.bc.postMessage({ t: 'volume', v }); } catch (e) {} }
      const e = eqVol(v);
      if (EQ.g) { try { EQ.g.master.gain.setTargetAtTime(e / 100, EQ.ctx.currentTime, 0.02); } catch (x) {} }
      else if (EQ.audio) EQ.audio.volume = Math.max(0, Math.min(1, e / 100));
    }
    function localPlay(track) {
      const a = eqEnsureAudio();
      try { if (MUSIC.yt && MUSIC.yt.stopVideo) MUSIC.yt.stopVideo(); } catch (e) {}
      if (!eqEnsureCtx()) { a.volume = Math.max(0, Math.min(1, state.volume / 100)); toastOS('Browser ini tidak mendukung equalizer — lagu diputar tanpa EQ'); }
      a.src = track.url;
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (isLocalNow()) { state.isPlaying = false; updateMusicUI(); } });
    }
    function localStop() {
      const a = EQ.audio; if (!a) return;
      try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {}
    }
    function playerPlay() { if (isLocalNow()) { if (EQ.audio) { eqEnsureCtx(); EQ.audio.play().catch(() => {}); } } else { try { MUSIC.yt.playVideo(); } catch (e) {} } }
    function playerPause() { if (isLocalNow()) { if (EQ.audio) EQ.audio.pause(); } else { try { MUSIC.yt.pauseVideo(); } catch (e) {} } }
    function playerSeekTo(sec) {
      if (isLocalNow()) { if (EQ.audio && isFinite(sec)) EQ.audio.currentTime = Math.max(0, sec); }
      else { try { MUSIC.yt.seekTo(sec, true); } catch (e) {} }
    }
    function musicAddFiles(input) {
      const ok = (f) => /^audio\//.test(f.type) || /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|weba)$/i.test(f.name);
      const files = Array.from((input && input.files) || []).filter(ok);
      if (input) input.value = '';
      if (!files.length) { toastOS('Pilih berkas audio (mp3, m4a, wav, ogg, flac…)'); return; }
      const added = files.map((f) => ({ id: 'local:' + (++EQ.seq) + ':' + Date.now(), local: true, n: 1, t: f.name.replace(/\.[^.]+$/, ''), by: '', url: URL.createObjectURL(f), file: f }));
      added.forEach(t => MUSIC.list.push(t));
      renderMusicQueue(); updateMusicUI();
      if (!MUSIC.now || !state.isPlaying) playTrack(added[0]);
      toastOS(files.length > 1 ? files.length + ' berkas ditambahkan' : 'Berkas ditambahkan');
    }
    function musicForget(t) {
      if (t.local) { try { URL.revokeObjectURL(t.url); } catch (e) {} } else MUSIC.removed.push(t.id);
    }
    function eqPickFile() { const i = $id('musicFile'); if (i) i.click(); }

    /* ---- Tangkap audio tab (agar YouTube bisa diproses) ----
       Audio tab ini ditangkap lalu diproses & diputar di jendela terpisah (public/apps/eq/). Harus jendela terpisah:
       kalau diputar di tab yang sama, hasil EQ ikut tertangkap lagi dan menjadi umpan balik (suara melengking). */
    function eqCapSupported() {
      const ua = navigator.userAgent;
      return !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && 'BroadcastChannel' in window
        && /Chrome\/|Edg\//.test(ua) && !/Android|iPhone|iPad|iPod|Mobile|Firefox/i.test(ua);
    }
    function eqCapInit() {
      if (EQ.bc || !('BroadcastChannel' in window)) return;
      EQ.bc = new BroadcastChannel('andu-eq-v1');
      EQ.bc.onmessage = (e) => {
        const m = e.data || {};
        if (m.t === 'hello') { try { EQ.bc.postMessage({ t: 'state', s: EQ.s }); EQ.bc.postMessage({ t: 'volume', v: state.volume }); } catch (x) {} }
        else if (m.t === 'status') {
          const was = eqCapOn();
          EQ.cap.st = m.st === 'capturing' ? 'capturing' : 'idle'; EQ.cap.msg = m.msg || '';
          if (was !== eqCapOn()) eqCapChanged(); else eqCapUI();
        }
      };
    }
    function eqCapChanged() {
      eqApplyLive(false); eqSetVolume(state.volume);
      try { if (MUSIC.yt && MUSIC.yt.setVolume) MUSIC.yt.setVolume(eqVol(state.volume)); } catch (e) {}
      eqRefreshStatus();
      if (!eqCapOn() && EQ.cap.msg) toastOS(EQ.cap.msg);
    }
    function eqCapToggle() {
      if (eqCapOn()) { if (EQ.bc) EQ.bc.postMessage({ t: 'stop' }); return; }
      if (!eqCapSupported()) { toastOS('Fitur ini butuh Chrome atau Edge di komputer'); return; }
      eqCapInit();
      const w = window.open(`${base}apps/eq/`, 'andu-eq-capture', 'popup=yes,width=420,height=580');
      if (!w) { toastOS('Jendela diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi.'); return; }
      try { w.focus(); } catch (e) {}
    }
    function eqCapUI() {
      const btn = $id('eqCapBtn'), tx = $id('eqCapText'); if (!btn || !tx) return;
      const sup = eqCapSupported(), on = eqCapOn();
      btn.disabled = !sup && !on;
      btn.textContent = on ? 'Hentikan' : 'Buka jendela EQ';
      tx.textContent = on ? 'Aktif. Suara tab ini diproses dan diputar dari jendela EQ; jangan menutupnya.'
        : !sup ? 'Tidak tersedia di browser ini. Butuh Chrome atau Edge di komputer.'
        : (EQ.cap.msg || 'Belum aktif.');
    }

    /* ---- Simpan & terapkan ---- */
    function eqSave() { clearTimeout(EQ.saveTimer); EQ.saveTimer = setTimeout(() => lsJsonSet(EQ_KEY, EQ.s), 250);
      if (EQ.bc) { try { EQ.bc.postMessage({ t: 'state', s: EQ.s }); } catch (e) {} } }
    function eqApplyLive(ir) {
      if (EQ.g) eqApplyTo(EQ.g, EQ.ctx, eqLocalState(), false);
      if (ir && EQ.g) {
        clearTimeout(EQ.irTimer);
        EQ.irTimer = setTimeout(() => { if (EQ.g) EQ.g.conv.buffer = eqImpulse(EQ.ctx, EQ.s.rvb.d, EQ.s.rvb.df / 100); }, 160);
      }
      eqSave();
    }

    /* ---- Tampilan panel ---- */
    function eqBandText(v) { return (v > 0 ? '+' : '') + (v % 1 ? v.toFixed(1) : String(v)); }
    function eqBandLabel(i) {
      const v = EQ.s.bands[i], b = $id('eqbv-' + i); if (!b) return;
      b.textContent = eqBandText(v); b.className = v > 0 ? 'pos' : v < 0 ? 'neg' : '';
    }
    function eqMark(box, idx) { const el = $id(box); if (el) Array.from(el.children).forEach((b, i) => b.classList.toggle('on', i === idx)); }
    function eqSyncAll() {
      const s = EQ.s, root = $id('eqRoot'); if (!root) return;
      root.classList.toggle('eqx-off', !s.on);
      const pw = $id('eqPower'); if (pw) { pw.classList.toggle('on', s.on); pw.setAttribute('aria-checked', String(s.on)); }
      s.bands.forEach((v, i) => { const el = $id('eqb-' + i); if (el) el.value = v; eqBandLabel(i); });
      Object.keys(EQ_SL).forEach((id) => {
        const d = EQ_SL[id], v = d.get(s), el = $id('eq-' + id), o = $id('eqo-' + id);
        if (el) el.value = v; if (o) o.textContent = d.fmt(v);
      });
      eqMark('eqPresets', s.preset);
      eqMark('eqRvb', EQ_RVB.findIndex(m => m.id === s.rvb.mode));
      eqMark('eqEcho', EQ_ECHO.findIndex(m => m.id === s.echo.mode));
      eqRefreshStatus();
    }
    function eqRefreshStatus() {
      const st = $id('eqStatus'); if (!st) return;
      const t = MUSIC.now, loc = !!(t && t.local), yt = !!(t && !t.local);
      st.textContent = !EQ.s.on ? 'Nonaktif — suara asli tanpa pemrosesan'
        : eqCapOn() ? 'Aktif lewat jendela EQ — memproses semua suara tab ini, termasuk YouTube'
        : loc ? (state.isPlaying ? 'Aktif — memproses lagu yang sedang diputar' : 'Aktif — dipakai saat lagu berkas lokal diputar')
        : yt ? 'Tersimpan, tetapi tidak berlaku untuk lagu YouTube'
        : 'Siap — dipakai saat lagu berkas lokal diputar';
      const note = $id('eqNote'); if (note) note.classList.toggle('show', !loc && !eqCapOn());
      eqCapUI();
    }
    // Menyalakan EQ otomatis saat pengguna menggeser kontrol, supaya perubahan langsung terdengar.
    function eqTouch() { if (!EQ.s.on) { EQ.s.on = true; eqSyncAll(); } }

    function eqTogglePower() { EQ.s.on = !EQ.s.on; eqApplyLive(false); eqSyncAll(); }
    function eqBand(i, v) { eqTouch(); EQ.s.bands[i] = eqNum(v, -12, 12, 0); EQ.s.preset = -1; eqBandLabel(i); eqMark('eqPresets', -1); eqApplyLive(false); }
    function eqPreset(i) { const p = EQ_PRESETS[i]; if (!p) return; EQ.s.bands = p.g.slice(); EQ.s.preset = i; EQ.s.on = true; eqApplyLive(false); eqSyncAll(); }
    function eqReset() { eqPreset(0); }
    function eqSl(id, v) {
      const d = EQ_SL[id]; if (!d) return;
      eqTouch(); v = eqNum(v, d.min, d.max, d.get(EQ.s)); d.set(EQ.s, v);
      if (d.grp) { EQ.s[d.grp].mode = ''; eqMark(d.grp === 'rvb' ? 'eqRvb' : 'eqEcho', -1); }
      const o = $id('eqo-' + id); if (o) o.textContent = d.fmt(v);
      eqApplyLive(!!d.ir);
    }
    function eqRvbMode(i) { const m = EQ_RVB[i]; if (!m) return; Object.assign(EQ.s.rvb, { mode: m.id, d: m.d, w: m.w, p: m.p, df: m.df }); EQ.s.on = true; eqApplyLive(true); eqSyncAll(); }
    function eqEchoMode(i) { const m = EQ_ECHO[i]; if (!m) return; Object.assign(EQ.s.echo, { mode: m.id, t: m.t, fb: m.fb, w: m.w, ping: m.ping }); EQ.s.on = true; eqApplyLive(false); eqSyncAll(); }
    function eqSetViz(m) {
      EQ.viz = m;
      const box = $id('eqViz'); if (box) Array.from(box.children).forEach(b => b.classList.toggle('on', b.getAttribute('data-viz') === m));
    }

    function eqSliderRow(id) {
      const d = EQ_SL[id], v = d.get(EQ.s);
      return `<div class="eqx-row"><label for="eq-${id}">${d.l}</label><input type="range" id="eq-${id}" min="${d.min}" max="${d.max}" step="${d.step}" value="${v}" oninput="eqSl('${id}',this.value)" /><output id="eqo-${id}" for="eq-${id}">${d.fmt(v)}</output></div>`;
    }
    function eqChips(arr, cur, fn) {
      return arr.map((m, i) => `<button type="button" class="eqx-chip${i === cur ? ' on' : ''}" onclick="${fn}(${i})">${m.n}</button>`).join('');
    }
    function eqPanelHTML() {
      const s = EQ.s;
      const faders = EQ_BANDS.map((b, i) => {
        const v = s.bands[i];
        return `<div class="eqx-fader"><b id="eqbv-${i}" class="${v > 0 ? 'pos' : v < 0 ? 'neg' : ''}">${eqBandText(v)}</b><div class="eqx-fwrap"><input type="range" id="eqb-${i}" min="-12" max="12" step="0.5" value="${v}" aria-label="${b.f} Hz" oninput="eqBand(${i},this.value)" /></div><span>${b.l}</span></div>`;
      }).join('');
      const vizTab = (id, n) => `<button type="button" class="eqx-chip${EQ.viz === id ? ' on' : ''}" data-viz="${id}" onclick="eqSetViz('${id}')">${n}</button>`;
      return `
        <details class="settings-group eqx${s.on ? '' : ' eqx-off'}" id="eqRoot">
          <summary class="eqx-head">
            <div>
              <div class="settings-group-title" style="margin:0;">Equalizer</div>
              <div class="eqx-status" id="eqStatus"></div>
            </div>
            <button type="button" class="eqx-sw${s.on ? ' on' : ''}" id="eqPower" role="switch" aria-checked="${s.on}" aria-label="Equalizer aktif" onclick="event.preventDefault();event.stopPropagation();eqTogglePower()"><span></span></button>
          </summary>
          <div class="eqx-body">
            <div class="eqx-note" id="eqNote">Equalizer bekerja pada berkas audio dari perangkat Anda. Audio YouTube diputar di dalam pemutar YouTube dan tidak bisa diproses oleh browser, jadi pengaturan di sini tidak mengubah suaranya. Untuk YouTube, pakai bagian “Equalizer untuk YouTube” di bawah (Chrome/Edge di komputer).<br /><button type="button" class="music-chip" onclick="eqPickFile()"><i data-lucide="folder-open" size="12"></i> Pilih berkas audio</button></div>
            <details class="eqx-sec eqx-capsec">
              <summary>Equalizer untuk YouTube</summary>
              <div class="eqx-sec-body">
                <p class="eqx-sub">Menangkap audio tab ini lalu memprosesnya di jendela kecil terpisah. Di jendela itu pilih tab andu OS dan centang “Bagikan audio tab”. Suara tertunda sekitar 0,1–0,3 detik dari gambar, dan jendela EQ harus tetap terbuka.</p>
                <div class="eqx-actions" style="margin-top:0;"><button type="button" class="music-chip" id="eqCapBtn" onclick="eqCapToggle()">Buka jendela EQ</button></div>
                <div class="eqx-msg" id="eqCapText"></div>
              </div>
            </details>
            <div class="eqx-chips eqx-presets" id="eqPresets">${eqChips(EQ_PRESETS, s.preset, 'eqPreset')}</div>
            <div class="eqx-viz">
              <div class="eqx-chips" id="eqViz">${vizTab('curve', 'Kurva')}${vizTab('spectrum', 'Spektrum')}${vizTab('scope', 'Gelombang')}</div>
              <canvas class="eqx-canvas" id="eqCanvas" aria-label="Visualisasi equalizer"></canvas>
            </div>
            <details class="eqx-sec" open>
              <summary>Pita frekuensi (Hz, dB)</summary>
              <div class="eqx-sec-body">
                <div class="eqx-faders">${faders}</div>
                <div class="eqx-actions"><button type="button" class="music-chip" onclick="eqReset()"><i data-lucide="rotate-ccw" size="12"></i> Setel ulang pita</button></div>
              </div>
            </details>
            <details class="eqx-sec">
              <summary>Gain, bass &amp; treble</summary>
              <div class="eqx-sec-body">${eqSliderRow('pre')}${eqSliderRow('bass')}${eqSliderRow('treble')}</div>
            </details>
            <details class="eqx-sec">
              <summary>Reverb</summary>
              <div class="eqx-sec-body">
                <div class="eqx-chips" id="eqRvb" style="margin-bottom:12px;">${eqChips(EQ_RVB, EQ_RVB.findIndex(m => m.id === s.rvb.mode), 'eqRvbMode')}</div>
                ${eqSliderRow('rvbD')}${eqSliderRow('rvbW')}${eqSliderRow('rvbP')}${eqSliderRow('rvbDf')}
              </div>
            </details>
            <details class="eqx-sec">
              <summary>Echo</summary>
              <div class="eqx-sec-body">
                <div class="eqx-chips" id="eqEcho" style="margin-bottom:12px;">${eqChips(EQ_ECHO, EQ_ECHO.findIndex(m => m.id === s.echo.mode), 'eqEchoMode')}</div>
                ${eqSliderRow('ecT')}${eqSliderRow('ecFb')}${eqSliderRow('ecW')}${eqSliderRow('ecPing')}
              </div>
            </details>
            <details class="eqx-sec">
              <summary>Ekspor WAV</summary>
              <div class="eqx-sec-body">
                <p class="eqx-sub">Simpan lagu berkas lokal yang sedang dipilih dengan semua pengaturan di atas. Maksimal 15 menit.</p>
                <div class="eqx-actions" style="margin-top:0;">
                  <select class="eqx-sel" id="eqExpRate" aria-label="Sample rate"><option value="44100">44,1 kHz</option><option value="48000">48 kHz</option><option value="22050">22 kHz</option></select>
                  <button type="button" class="btn-primary" id="eqExpBtn" onclick="eqExport()" style="padding:8px 14px;font-size:12.5px;"><i data-lucide="download" size="14"></i> Render &amp; ekspor</button>
                </div>
                <div class="eqx-msg" id="eqExpMsg"></div>
                <div id="eqExpList"></div>
              </div>
            </details>
          </div>
        </details>`;
    }

    /* ---- Visualisasi ---- */
    function eqColors() {
      const now = performance.now();
      if (EQ.col && now - EQ.colAt < 1500) return EQ.col;
      const cs = getComputedStyle($id('eqRoot') || document.documentElement);
      const g = (n, d) => (cs.getPropertyValue(n) || '').trim() || d;
      EQ.col = { accent: g('--accent', '#6366f1'), sub: g('--app-subtext', '#94a3b8'), line: g('--app-border', 'rgba(128,128,128,0.25)') };
      EQ.colAt = now; return EQ.col;
    }
    function eqDrawCurve(x, W, H, dpr, col) {
      const mid = H / 2, amp = (H / 2) * 0.82, on = EQ.s.on;
      x.lineWidth = 1; x.font = (9 * dpr) + 'px sans-serif'; x.fillStyle = col.sub; x.strokeStyle = col.line;
      [-12, -6, 0, 6, 12].forEach((db) => {
        const y = mid - (db / 12) * amp;
        x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke();
        x.fillText((db > 0 ? '+' : '') + db, 4 * dpr, y - 2 * dpr);
      });
      const pts = EQ.s.bands.map((g, i) => ({ x: (i / (EQ_BANDS.length - 1)) * W, y: mid - ((on ? g : 0) / 12) * amp }));
      const path = () => { x.beginPath(); pts.forEach((p, i) => { if (!i) { x.moveTo(p.x, p.y); return; } const pv = pts[i - 1], cx = (pv.x + p.x) / 2; x.bezierCurveTo(cx, pv.y, cx, p.y, p.x, p.y); }); };
      path(); x.lineTo(W, mid); x.lineTo(0, mid); x.closePath();
      x.globalAlpha = 0.2; x.fillStyle = col.accent; x.fill(); x.globalAlpha = 1;
      path(); x.strokeStyle = col.accent; x.lineWidth = 2 * dpr; x.stroke();
      pts.forEach((p) => { x.fillStyle = col.accent; x.beginPath(); x.arc(p.x, p.y, 3 * dpr, 0, Math.PI * 2); x.fill(); });
    }
    function eqDrawLive(x, W, H, dpr, col, mode) {
      const an = EQ.g && EQ.g.analyser;
      if (!an) { x.fillStyle = col.sub; x.font = (11 * dpr) + 'px sans-serif'; x.textAlign = 'center'; x.fillText('Putar berkas lokal untuk melihat sinyal audio', W / 2, H / 2); x.textAlign = 'start'; return; }
      if (mode === 'spectrum') {
        const data = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(data);
        const bars = 56, bw = W / bars;
        x.fillStyle = col.accent;
        for (let i = 0; i < bars; i++) {
          const idx = Math.floor(Math.pow(i / bars, 2) * data.length * 0.8), v = data[idx] / 255, h = v * H * 0.92;
          x.globalAlpha = 0.45 + v * 0.55; x.fillRect(i * bw + 1, H - h, Math.max(1, bw - 2), h);
        }
        x.globalAlpha = 1;
      } else {
        const data = new Uint8Array(an.fftSize); an.getByteTimeDomainData(data);
        x.strokeStyle = col.accent; x.lineWidth = 1.5 * dpr; x.beginPath();
        for (let i = 0; i < data.length; i++) { const px = (i / (data.length - 1)) * W, py = (data[i] / 255) * H; if (!i) x.moveTo(px, py); else x.lineTo(px, py); }
        x.stroke();
      }
    }
    function eqDraw(c) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.max(60, Math.round(c.clientWidth * dpr)), H = Math.max(40, Math.round(c.clientHeight * dpr));
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const x = c.getContext('2d'); x.clearRect(0, 0, W, H);
      const col = eqColors();
      if (EQ.viz === 'curve') eqDrawCurve(x, W, H, dpr, col); else eqDrawLive(x, W, H, dpr, col, EQ.viz);
    }
    function eqStartViz() {
      if (EQ.raf) return;
      const loop = () => {
        const c = $id('eqCanvas');
        if (!c) { EQ.raf = 0; return; }
        if (c.offsetParent === null || document.hidden || state.activeApp !== 'music') { EQ.raf = setTimeout(loop, 300); return; }
        eqDraw(c);
        EQ.raf = requestAnimationFrame(loop);
      };
      EQ.raf = requestAnimationFrame(loop);
    }

    /* ---- Ekspor WAV (render offline) ---- */
    function eqWav(buf, scale) {
      const nc = buf.numberOfChannels, sr = buf.sampleRate, len = buf.length, ab = new ArrayBuffer(44 + len * nc * 2), v = new DataView(ab);
      const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
      str(0, 'RIFF'); v.setUint32(4, 36 + len * nc * 2, true); str(8, 'WAVE'); str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true);
      v.setUint16(22, nc, true); v.setUint32(24, sr, true); v.setUint32(28, sr * nc * 2, true); v.setUint16(32, nc * 2, true); v.setUint16(34, 16, true);
      str(36, 'data'); v.setUint32(40, len * nc * 2, true);
      const chs = []; for (let c = 0; c < nc; c++) chs.push(buf.getChannelData(c));
      let o = 44;
      for (let i = 0; i < len; i++) for (let c = 0; c < nc; c++) { const s = Math.max(-1, Math.min(1, chs[c][i] * scale)); v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7FFF, true); o += 2; }
      return new Blob([ab], { type: 'audio/wav' });
    }
    async function eqExport() {
      if (EQ.exporting) return;
      const msg = (m) => { const el = $id('eqExpMsg'); if (el) el.textContent = m; };
      const t = isLocalNow() ? MUSIC.now : MUSIC.list.find(x => x.local);
      if (!t || !t.file) { msg('Tambahkan berkas audio lokal dulu, lalu ekspor.'); return; }
      const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OC) { msg('Browser ini belum mendukung ekspor audio.'); return; }
      const btn = $id('eqExpBtn'); EQ.exporting = true; if (btn) btn.disabled = true;
      try {
        const sr = parseInt(($id('eqExpRate') || {}).value, 10) || 44100, s = EQ.s;
        msg('Membaca berkas…');
        const buf = await new OC(2, 1, sr).decodeAudioData(await t.file.arrayBuffer());
        if (buf.duration > 900) throw new Error('Durasi lebih dari 15 menit, terlalu besar untuk diekspor di browser.');
        const tail = s.on ? Math.min(6, Math.max(s.rvb.w > 0 ? s.rvb.d : 0, s.echo.w > 0 ? (s.echo.t / 1000) * 5 : 0)) : 0;
        const off = new OC(2, Math.ceil((buf.duration + tail) * sr), sr), g = eqBuildGraph(off);
        g.conv.buffer = eqImpulse(off, s.rvb.d, s.rvb.df / 100);
        eqApplyTo(g, off, s, true);
        const src = off.createBufferSource(); src.buffer = buf;
        src.connect(g.pre); g.out.connect(off.destination); src.start(0);
        msg('Merender… (' + Math.round(buf.duration) + ' detik audio)');
        const out = await off.startRendering();
        let peak = 0;
        for (let c = 0; c < out.numberOfChannels; c++) { const d = out.getChannelData(c); for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; } }
        const scale = peak > 1 ? 0.99 / peak : 1;
        const blob = eqWav(out, scale), url = URL.createObjectURL(blob);
        const name = (t.t || 'audio').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60) + '_eq.wav';
        const list = $id('eqExpList');
        if (list) list.insertAdjacentHTML('afterbegin', `<div class="eqx-dl"><span>${escapeHTML(name)} • ${(blob.size / 1048576).toFixed(1)} MB</span><a href="${url}" download="${escapeHTML(name)}">Unduh</a></div>`);
        msg(scale < 1 ? 'Selesai. Level diturunkan otomatis agar tidak pecah (clipping).' : 'Selesai.' + (s.on ? '' : ' EQ sedang nonaktif, hasilnya suara asli.'));
      } catch (e) {
        msg('Gagal mengekspor: ' + ((e && e.message) || 'berkas tidak bisa didekode') );
      }
      EQ.exporting = false; if (btn) btn.disabled = false;
    }

    eqCapInit();

    function initMusic() {
      setInterval(tickMusicProgress, 500);
      window.addEventListener('resize', () => { if (MUSIC.now) layoutYtHost(); });
      // Setelah punya sesi Pesaner, muat playlist baru dari Feed di latar belakang (paling sering tiap 30 menit).
      const idle = (f) => { if ('requestIdleCallback' in window) window.requestIdleCallback(f, { timeout: 5000 }); else setTimeout(f, 2500); };
      idle(maybeBackgroundMusicSync);
      updateMusicUI();
    }

    function cycleWeather() {
      state.weatherIndex = (state.weatherIndex + 1) % WEATHERS.length;
      const w = WEATHERS[state.weatherIndex];
      document.getElementById('wwCity').textContent = w.city;
      document.getElementById('wwTemp').textContent = w.temp;
      document.getElementById('wwDesc').textContent = w.desc;
      const iconEl = document.getElementById('wwIcon');
      iconEl.setAttribute('data-lucide', w.icon);
      iconEl.style.color = w.color;
      refreshIcons();
    }


    /* ===== Widget cuaca = data Capata (pilihan daerah pengguna) =====
       Capata di-embed pada origin yang sama, jadi OS membaca IndexedDB-nya (cuacaGempaKitaDB) tanpa membuka Capata.
       Skema store dibuat identik dengan Capata agar tidak pernah merusak DB jika OS yang lebih dulu membukanya. */
    const CAPATA = { live: false, lastFetch: 0, adm4: '' };
    function capataOpenDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open('cuacaGempaKitaDB', 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('cache')) db.createObjectStore('cache', { keyPath: 'key' });
          if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = (e) => reject(e.target.error);
      });
    }
    function capataGet(db, store, key) {
      return new Promise((resolve) => {
        try {
          const r = db.transaction(store, 'readonly').objectStore(store).get(key);
          r.onsuccess = () => resolve(r.result ? r.result.value : null);
          r.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
    }
    function capataIcon(desc) {
      const d = String(desc || '').toLowerCase();
      if (/petir|thunder/.test(d)) return { icon: 'cloud-lightning', color: '#fde68a' };
      if (/hujan|rain|drizzle/.test(d)) return { icon: 'cloud-rain', color: '#bae6fd' };
      if (/kabut|asap|fog|haze|mist/.test(d)) return { icon: 'cloud-fog', color: '#e2e8f0' };
      if (/berawan sebagian|partly/.test(d)) return { icon: 'cloud-sun', color: '#bae6fd' };
      if (/berawan|cloud|overcast/.test(d)) return { icon: 'cloud', color: '#e2e8f0' };
      return { icon: 'sun', color: '#fde047' };
    }
    function capataSlots(json) {
      const cuaca = json && json.data && json.data[0] && json.data[0].cuaca;
      if (!Array.isArray(cuaca)) return [];
      return cuaca.flat ? cuaca.flat(2) : [].concat(...cuaca);
    }
    function capataRender(json, label) {
      const slots = capataSlots(json).filter(x => x && x.local_datetime && x.t !== undefined);
      if (!slots.length) return false;
      const now = Date.now();
      const ts = (x) => new Date(String(x.local_datetime).replace(' ', 'T')).getTime();
      let cur = slots[0];
      slots.forEach(x => { if (Math.abs(ts(x) - now) < Math.abs(ts(cur) - now)) cur = x; });
      const day = String(cur.local_datetime).slice(0, 10);
      const temps = slots.filter(x => String(x.local_datetime).slice(0, 10) === day).map(x => Number(x.t));
      const hi = Math.max(...temps), lo = Math.min(...temps);
      const lok = (json.lokasi || {});
      const city = (label || lok.desa || lok.kotkab || 'Cuaca').split(',')[0].trim();
      const ic = capataIcon(cur.weather_desc_en || cur.weather_desc);
      document.getElementById('wwCity').textContent = city;
      document.getElementById('wwTemp').textContent = Math.round(Number(cur.t)) + '°';
      document.getElementById('wwDesc').textContent = `${cur.weather_desc || ''} • H:${hi}° L:${lo}°`;
      const iconEl = document.getElementById('wwIcon');
      iconEl.setAttribute('data-lucide', ic.icon);
      iconEl.style.color = ic.color;
      CAPATA.live = true;
      refreshIcons();
      return true;
    }
    async function refreshCapataWeather() {
      try {
        const db = await capataOpenDB();
        const adm4 = await capataGet(db, 'settings', 'adm4');
        const label = await capataGet(db, 'settings', 'locLabel');
        if (!adm4) { db.close(); return; }            // pengguna belum memilih daerah di Capata: pakai widget bawaan
        let json = null;
        const cached = await capataGet(db, 'cache', 'weather_' + adm4);
        db.close();
        const stale = Date.now() - CAPATA.lastFetch > 30 * 60 * 1000 || CAPATA.adm4 !== adm4;
        if (stale && navigator.onLine) {
          CAPATA.lastFetch = Date.now(); CAPATA.adm4 = adm4;
          try {
            const r = await fetch('https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=' + encodeURIComponent(adm4));
            if (r.ok) json = await r.json();
          } catch (e) {}
        }
        if (!json || !capataSlots(json).length) json = cached;
        if (json) capataRender(json, label);
      } catch (e) {}
    }
    function openWeatherWidget() {
      if (CAPATA.live) navigateToApp('weather'); else cycleWeather();
    }
    function initCapataWeather() {
      refreshCapataWeather();
      setInterval(refreshCapataWeather, 60 * 1000);   // baca ulang pilihan daerah (murah: hanya IndexedDB)
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshCapataWeather(); });
    }

    function cycleWallpaper() { state.wallpaperIndex = (state.wallpaperIndex + 1) % WALLPAPERS.length; applyWallpaper(state.wallpaperIndex); }
    function applyWallpaper(i) {
      state.wallpaperIndex = i; state.wallpaperCustom = false;
      const l = document.getElementById('wallpaperLayer');
      l.style.background = ''; l.className = `wallpaper-layer ${WALLPAPERS[i].cls}`;
      if (wpUrl) { URL.revokeObjectURL(wpUrl); wpUrl = null; }
      lsRawSet('andu_wallpaper', String(i));
    }

    /* ===== Wallpaper foto (dipilih dari Galeri) — disimpan di IndexedDB agar tetap ada setelah reload ===== */
    let wpUrl = null;
    function wpDb() {
      return new Promise((res) => {
        if (!window.indexedDB) { res(null); return; }
        let r; try { r = indexedDB.open('anduWallpaperDB', 1); } catch (e) { res(null); return; }
        r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('wp')) r.result.createObjectStore('wp'); };
        r.onsuccess = () => res(r.result); r.onerror = () => res(null);
      });
    }
    async function wpGet() {
      const db = await wpDb(); if (!db) return null;
      return new Promise((res) => { const q = db.transaction('wp').objectStore('wp').get('current'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); });
    }
    async function wpPut(blob) {
      const db = await wpDb(); if (!db) throw new Error('IndexedDB tidak tersedia');
      return new Promise((res, rej) => { const t = db.transaction('wp', 'readwrite'); if (blob) t.objectStore('wp').put(blob, 'current'); else t.objectStore('wp').delete('current'); t.oncomplete = () => res(); t.onerror = () => rej(t.error); });
    }
    function showCustomWallpaper(blob) {
      const l = document.getElementById('wallpaperLayer');
      if (wpUrl) URL.revokeObjectURL(wpUrl);
      wpUrl = URL.createObjectURL(blob);
      l.className = 'wallpaper-layer wp-custom'; l.style.background = `url(${wpUrl}) center / cover no-repeat`;
      state.wallpaperCustom = true; lsRawSet('andu_wallpaper', 'custom');
    }
    async function setWallpaperBlob(blob) { await wpPut(blob); showCustomWallpaper(blob); }
    function clearCustomWallpaper() { wpPut(null).catch(() => {}); applyWallpaper(state.wallpaperIndex); }
    async function restoreWallpaper() {
      const m = lsRaw('andu_wallpaper');
      if (m === 'custom') { const b = await wpGet(); if (b) { showCustomWallpaper(b); return; } }
      else if (m !== null && /^\d+$/.test(m) && WALLPAPERS[+m]) applyWallpaper(+m);
    }
    function pickWallpaperFromGallery() { window.__amPick = true; navigateToApp('gallery', true); }

    /* ===== Cadangan Google Drive milik pengguna (modul AnduDrive, assets/andu-media/drive.js) ===== */
    let driveLoad = null;
    function loadDriveModule() {
      if (window.AnduDrive && window.AnduDrive.version) return Promise.resolve();
      if (!driveLoad) {
        driveLoad = new Promise((res, rej) => {
          const s = document.createElement('script'), root = base.endsWith('/') ? base : base + '/';
          s.src = `${root}assets/andu-media/drive.js?v=4`; s.onload = () => res(); s.onerror = () => { driveLoad = null; rej(new Error('drive.js')); };
          document.head.appendChild(s);
        });
      }
      return driveLoad;
    }
    function driveStored() { try { return JSON.parse(localStorage.getItem('andu_drive_v1') || '{}') || {}; } catch (e) { return {}; } }
    function driveStatus() {
      if (window.AnduDrive && window.AnduDrive.status) return window.AnduDrive.status();
      loadDriveModule().then(() => rerenderSettings()).catch(() => {});
      const st = driveStored();
      return { configured: true, connected: !!st.on, auto: st.auto !== false, email: st.email || '', backed: Object.keys(st.map || {}).length, pending: 0, backing: false, error: '', needsReconnect: false };
    }
    function initDrive() {
      window.addEventListener('andu-drive', () => rerenderSettings());
      if (driveStored().on) loadDriveModule().catch(() => {});
    }
    async function driveConnect() {
      try { await loadDriveModule(); await window.AnduDrive.connect(); toastOS('Google Drive terhubung'); }
      catch (e) { toastOS((e && e.message) || 'Gagal menghubungkan Google Drive'); }
      rerenderSettings();
    }
    async function driveReconnect() {
      try { await loadDriveModule(); await window.AnduDrive.reconnect(); toastOS('Tersambung kembali'); }
      catch (e) { toastOS((e && e.message) || 'Gagal menyambung ulang'); }
      rerenderSettings();
    }
    async function driveDisconnect() {
      try { await loadDriveModule(); await window.AnduDrive.disconnect(); toastOS('Google Drive diputuskan. Salinan di Drive Anda tidak dihapus.'); } catch (e) {}
      rerenderSettings();
    }
    async function driveToggleAuto() {
      try { await loadDriveModule(); const st = window.AnduDrive.status(); window.AnduDrive.setAuto(!st.auto); } catch (e) {}
      rerenderSettings();
    }
    function driveOpenBerkas() { window.__berkasTab = 'drive'; navigateToApp('files', true); }
    async function driveRestoreAll() {
      try {
        await loadDriveModule(); await loadMediaModule();
        toastOS('Memulihkan dari Drive…');
        const n = await window.AnduDrive.restoreAll();
        toastOS(n ? `${n} berkas dipulihkan ke Galeri` : 'Tidak ada berkas baru di Drive');
      } catch (e) { toastOS((e && e.message) || 'Gagal memulihkan dari Drive'); }
      rerenderSettings();
    }
    async function driveBackupAll() {
      try {
        await loadDriveModule(); await loadMediaModule();
        const n = await window.AnduDrive.backupAll();
        toastOS(n ? `Mencadangkan ${n} berkas…` : 'Semua berkas sudah tercadang');
      } catch (e) { toastOS((e && e.message) || 'Gagal memulai pencadangan'); }
      rerenderSettings();
    }

    /* ===== Kamera & Galeri (modul AnduMedia, dimuat saat pertama kali dibuka) ===== */
    let mediaLoad = null;
    function loadMediaModule() {
      if (window.AnduMedia && window.AnduMedia.version) return Promise.resolve();
      if (!mediaLoad) {
        mediaLoad = new Promise((res, rej) => {
          const s = document.createElement('script'), root = base.endsWith('/') ? base : base + '/';
          s.src = `${root}assets/andu-media/media.js?v=1`; s.onload = () => res(); s.onerror = () => { mediaLoad = null; rej(new Error('media.js')); };
          document.head.appendChild(s);
        });
      }
      return mediaLoad;
    }
    function unmountMedia() { if (window.AnduMedia && window.AnduMedia.unmount) window.AnduMedia.unmount(); }
    async function mountMedia(appId) {
      const root = document.getElementById('amHost'); if (!root) return;
      const pick = !!window.__amPick; window.__amPick = false;
      try { await loadMediaModule(); }
      catch (e) { root.innerHTML = '<div style="padding:28px;text-align:center;font-size:13px;color:var(--app-subtext)">Modul kamera gagal dimuat. Periksa koneksi lalu buka ulang aplikasi.</div>'; return; }
      if (state.activeApp !== appId || document.getElementById('amHost') !== root) return;
      window.AnduMedia.mount(appId === 'gallery' ? 'gallery' : 'camera', root, { pick });
    }
    // Berbagi foto/video dari Kamera & Galeri langsung ke Pesan (Pesaner)
    function shareMediaToPesaner(files) {
      if (!files || !files.length) return;
      if (!pesanerSession()) {
        toastOS('Masuk dulu ke Pesaner di Pengaturan › Profil untuk berbagi ke Pesan');
        openPesanerProfile('');
        return;
      }
      const payload = Array.from(files).map((f, i) => ({
        name: f.name || ('IMG_' + Date.now() + '_' + i + '.jpg'),
        type: f.type || 'image/jpeg',
        blob: f
      }));
      ensureEmbedLoaded(messagesApp());
      if (state.activeApp !== 'messages') navigateToApp('messages', true);
      postToPesaner({ type: 'share-media', files: payload });
      toastOS('Membuka Pesan dengan ' + payload.length + ' berkas…');
    }
    window.AnduHost = {
      navigate: (id) => navigateToApp(id, true),
      toast: (m) => toastOS(m),
      setWallpaper: (b) => setWallpaperBlob(b),
      shareToPesaner: (files) => shareMediaToPesaner(files)
    };
    function toggleMaximizeApp() { state.appMaximized = !state.appMaximized; document.getElementById('appWindow').classList.toggle('maximized', state.appMaximized); }
    function toggleLockScreen() { state.locked = !state.locked; document.getElementById('lockScreen').classList.toggle('locked', state.locked); }
    function toggleSilentMode() { state.silent = !state.silent; pushNotification({ app: 'andu OS', title: state.silent ? 'Mode Hening' : 'Mode Dering', msg: state.silent ? 'Suara dibisukan sementara.' : 'Notifikasi suara aktif kembali.', icon: state.silent ? 'bell-off' : 'bell-ring' }); }

    let volTimer = null;
    function adjustVolume(delta) {
      state.volume = Math.max(0, Math.min(100, state.volume + delta));
      document.getElementById('volFill').style.height = `${state.volume}%`;
      document.getElementById('volPct').textContent = `${state.volume}%`;
      const hud = document.getElementById('volumeHud');
      setMusicVolume(state.volume);
      hud.classList.add('visible');
      clearTimeout(volTimer);
      volTimer = setTimeout(() => hud.classList.remove('visible'), 1600);
    }

    /* Mini Apps Actions */
    /* ===== Kalender: Masehi / Hijriyah / Keduanya (Intl, tanpa library) ===== */
    const CAL_G_MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const CAL_H_MONTHS = ['Muharram', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir', 'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah'];
    const CAL_H_SHORT = ['Muh', 'Saf', 'Rab-I', 'Rab-II', 'Jum-I', 'Jum-II', 'Raj', 'Syk', 'Ram', 'Syw', 'Zulk', 'Zulh'];
    const CAL_G_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const CAL_DOW = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const CAL_DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const CAL_H_EVENTS = { '1-1': 'Tahun Baru Hijriyah', '1-10': 'Hari Asyura', '3-12': 'Maulid Nabi Muhammad SAW', '7-27': "Isra Mi'raj", '8-15': 'Nisfu Syakban', '9-1': 'Awal Ramadan', '9-17': 'Nuzulul Quran', '10-1': 'Idulfitri', '12-9': 'Hari Arafah', '12-10': 'Iduladha' };
    const CAL_G_EVENTS = { '1-1': 'Tahun Baru Masehi', '5-1': 'Hari Buruh', '6-1': 'Hari Lahir Pancasila', '8-17': 'Hari Kemerdekaan RI', '12-25': 'Hari Natal' };
    const CAL_DAY = 86400000;
    const calUtc = (y, m, d) => Date.UTC(y, m, d, 12);
    const calFmt = {};
    function calHijriSupported() {
      try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC' }).resolvedOptions().calendar.indexOf('islamic') === 0; } catch (e) { return false; }
    }
    function calInit() {
      const n = new Date();
      const c = { sys: 'dual', variant: 'umalqura', adj: 0, opts: false, y: n.getFullYear(), m: n.getMonth(), hy: 0, hm: 0, sel: calUtc(n.getFullYear(), n.getMonth(), n.getDate()) };
      try { const sv = JSON.parse(localStorage.getItem('andu_cal_prefs') || '{}'); if (['masehi', 'hijri', 'dual'].includes(sv.sys)) c.sys = sv.sys; if (['umalqura', 'civil'].includes(sv.variant)) c.variant = sv.variant; if (Number.isInteger(sv.adj) && Math.abs(sv.adj) <= 2) c.adj = sv.adj; } catch (e) {}
      state.cal = c;
      if (!calHijriSupported()) { c.sys = 'masehi'; c.noHijri = true; }
      const h = calHijriOf(c.sel); c.hy = h.y; c.hm = h.m;
    }
    function calSave() { try { const c = state.cal; localStorage.setItem('andu_cal_prefs', JSON.stringify({ sys: c.sys, variant: c.variant, adj: c.adj })); } catch (e) {} }
    function calHijriOf(ms) {
      const c = state.cal;
      if (c.noHijri) return { y: 0, m: 1, d: 1 };
      const key = c.variant;
      const f = calFmt[key] || (calFmt[key] = new Intl.DateTimeFormat('en-u-ca-islamic-' + key + '-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }));
      const o = {};
      f.formatToParts(new Date(ms + c.adj * CAL_DAY)).forEach(p => { o[p.type] = p.value; });
      return { y: parseInt(o.year, 10), m: parseInt(o.month, 10), d: parseInt(o.day, 10) };
    }
    function calHijriToMs(y, m, d) {
      let ms = Date.UTC(622, 6, 16, 12) + Math.round(((y - 1) * 354.36707 + (m - 1) * 29.530589 + (d - 1)) * CAL_DAY);
      for (let i = 0; i < 90; i++) {
        const h = calHijriOf(ms);
        if (h.y === y && h.m === m && h.d === d) return ms;
        const diff = ((h.y - y) * 12 + (h.m - m)) * 29.53 + (h.d - d);
        let step = Math.round(diff);
        if (step === 0) step = diff > 0 ? 1 : -1;
        ms -= step * CAL_DAY;
      }
      return ms;
    }
    function calHijriLen(y, m) { const ny = m === 12 ? y + 1 : y, nm = m === 12 ? 1 : m + 1; return Math.round((calHijriToMs(ny, nm, 1) - calHijriToMs(y, m, 1)) / CAL_DAY); }
    function calViewRange() {
      const c = state.cal;
      if (c.sys === 'hijri') { const a = calHijriToMs(c.hy, c.hm, 1); return { first: a, len: calHijriLen(c.hy, c.hm) }; }
      return { first: calUtc(c.y, c.m, 1), len: new Date(Date.UTC(c.y, c.m + 1, 0)).getUTCDate() };
    }
    function calHijriRangeLabel(a, b) {
      const h1 = calHijriOf(a), h2 = calHijriOf(b);
      if (h1.y === h2.y && h1.m === h2.m) return `${CAL_H_MONTHS[h1.m - 1]} ${h1.y} H`;
      if (h1.y === h2.y) return `${CAL_H_MONTHS[h1.m - 1]} – ${CAL_H_MONTHS[h2.m - 1]} ${h1.y} H`;
      return `${CAL_H_MONTHS[h1.m - 1]} ${h1.y} – ${CAL_H_MONTHS[h2.m - 1]} ${h2.y} H`;
    }
    function calGregRangeLabel(a, b) {
      const g1 = new Date(a), g2 = new Date(b);
      const l1 = `${CAL_G_SHORT[g1.getUTCMonth()]} ${g1.getUTCFullYear()}`, l2 = `${CAL_G_SHORT[g2.getUTCMonth()]} ${g2.getUTCFullYear()}`;
      return l1 === l2 ? l1 : `${l1} – ${l2}`;
    }
    /* ===== Jam Dunia ===== */
    const CLK_CITIES = [
      ['jakarta','Jakarta','Indonesia','Asia/Jakarta'],['makassar','Makassar','Indonesia','Asia/Makassar'],['jayapura','Jayapura','Indonesia','Asia/Jayapura'],['denpasar','Denpasar','Indonesia','Asia/Makassar'],
      ['singapura','Singapura','Singapura','Asia/Singapore'],['kualalumpur','Kuala Lumpur','Malaysia','Asia/Kuala_Lumpur'],['bangkok','Bangkok','Thailand','Asia/Bangkok'],['hochiminh','Ho Chi Minh','Vietnam','Asia/Ho_Chi_Minh'],
      ['manila','Manila','Filipina','Asia/Manila'],['hongkong','Hong Kong','Tiongkok','Asia/Hong_Kong'],['shanghai','Shanghai','Tiongkok','Asia/Shanghai'],['taipei','Taipei','Taiwan','Asia/Taipei'],
      ['seoul','Seoul','Korea Selatan','Asia/Seoul'],['tokyo','Tokyo','Jepang','Asia/Tokyo'],['delhi','New Delhi','India','Asia/Kolkata'],['dhaka','Dhaka','Bangladesh','Asia/Dhaka'],
      ['karachi','Karachi','Pakistan','Asia/Karachi'],['dubai','Dubai','Uni Emirat Arab','Asia/Dubai'],['doha','Doha','Qatar','Asia/Qatar'],['mekkah','Makkah','Arab Saudi','Asia/Riyadh'],
      ['riyadh','Riyadh','Arab Saudi','Asia/Riyadh'],['tehran','Teheran','Iran','Asia/Tehran'],['istanbul','Istanbul','Turki','Europe/Istanbul'],['moskow','Moskow','Rusia','Europe/Moscow'],
      ['kairo','Kairo','Mesir','Africa/Cairo'],['nairobi','Nairobi','Kenya','Africa/Nairobi'],['lagos','Lagos','Nigeria','Africa/Lagos'],['johannesburg','Johannesburg','Afrika Selatan','Africa/Johannesburg'],
      ['casablanca','Casablanca','Maroko','Africa/Casablanca'],['london','London','Inggris','Europe/London'],['dublin','Dublin','Irlandia','Europe/Dublin'],['lisbon','Lisbon','Portugal','Europe/Lisbon'],
      ['paris','Paris','Prancis','Europe/Paris'],['berlin','Berlin','Jerman','Europe/Berlin'],['amsterdam','Amsterdam','Belanda','Europe/Amsterdam'],['madrid','Madrid','Spanyol','Europe/Madrid'],
      ['roma','Roma','Italia','Europe/Rome'],['athena','Athena','Yunani','Europe/Athens'],['stockholm','Stockholm','Swedia','Europe/Stockholm'],['reykjavik','Reykjavik','Islandia','Atlantic/Reykjavik'],
      ['newyork','New York','Amerika Serikat','America/New_York'],['chicago','Chicago','Amerika Serikat','America/Chicago'],['denver','Denver','Amerika Serikat','America/Denver'],['losangeles','Los Angeles','Amerika Serikat','America/Los_Angeles'],
      ['anchorage','Anchorage','Amerika Serikat','America/Anchorage'],['honolulu','Honolulu','Amerika Serikat','Pacific/Honolulu'],['vancouver','Vancouver','Kanada','America/Vancouver'],['toronto','Toronto','Kanada','America/Toronto'],
      ['meksiko','Kota Meksiko','Meksiko','America/Mexico_City'],['bogota','Bogota','Kolombia','America/Bogota'],['lima','Lima','Peru','America/Lima'],['saopaulo','São Paulo','Brasil','America/Sao_Paulo'],
      ['buenosaires','Buenos Aires','Argentina','America/Argentina/Buenos_Aires'],['santiago','Santiago','Cile','America/Santiago'],['sydney','Sydney','Australia','Australia/Sydney'],['melbourne','Melbourne','Australia','Australia/Melbourne'],
      ['perth','Perth','Australia','Australia/Perth'],['auckland','Auckland','Selandia Baru','Pacific/Auckland'],['suva','Suva','Fiji','Pacific/Fiji'],['utc','UTC','Waktu Universal','UTC']
    ];
    const CLK_BY_ID = Object.fromEntries(CLK_CITIES.map(c => [c[0], c]));
    const CLK_KEY = 'andu_worldclock_v1';
    const CLK_DAYS = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
    const CLK_MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    const CLK_ZONE_LABEL = { 'Asia/Jakarta': 'WIB', 'Asia/Makassar': 'WITA', 'Asia/Jayapura': 'WIT', 'UTC': 'UTC' };
    const clk = { cities: ['mekkah','london','newyork','tokyo','sydney'], h12: false, shift: 0, adding: false, q: '', loaded: false };
    const clkFmt = {};
    function clkLoad() {
      if (clk.loaded) return; clk.loaded = true;
      try {
        const o = JSON.parse(lsRaw(CLK_KEY) || 'null');
        if (o && Array.isArray(o.cities)) clk.cities = o.cities.filter(id => CLK_BY_ID[id]).slice(0, 24);
        if (o) clk.h12 = !!o.h12;
      } catch (e) {}
    }
    function clkSave() { lsRawSet(CLK_KEY, JSON.stringify({ cities: clk.cities, h12: clk.h12 })); }
    function clkLocalTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } }
    function clkParts(date, tz) {
      let f = clkFmt[tz];
      if (!f) f = clkFmt[tz] = new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'short', hourCycle: 'h23' });
      const o = {};
      for (const p of f.formatToParts(date)) o[p.type] = p.value;
      return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second, wd: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday) };
    }
    function clkOffsetMin(date, tz) {
      const p = clkParts(date, tz);
      return Math.round((Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - Math.floor(date.getTime() / 1000) * 1000) / 60000);
    }
    function clkUtcLabel(off) { const a = Math.abs(off); return 'UTC' + (off >= 0 ? '+' : '-') + Math.floor(a / 60) + (a % 60 ? ':' + String(a % 60).padStart(2, '0') : ''); }
    function clkZoneLabel(tz, off) { return CLK_ZONE_LABEL[tz] ? `${CLK_ZONE_LABEL[tz]} • ${clkUtcLabel(off)}` : clkUtcLabel(off); }
    function clkDiffLabel(mins) {
      if (mins === 0) return 'Sama dengan lokal';
      const a = Math.abs(mins), h = Math.floor(a / 60), m = a % 60;
      return (mins > 0 ? '+' : '-') + (h ? h + ' jam' : '') + (h && m ? ' ' : '') + (m ? m + ' mnt' : '') + ' dari lokal';
    }
    function clkTimeText(p, withSec) {
      const mm = String(p.mi).padStart(2, '0'), ss = String(p.s).padStart(2, '0');
      if (clk.h12) return { t: `${p.h % 12 || 12}:${mm}`, s: withSec ? ':' + ss : '', ap: p.h < 12 ? 'AM' : 'PM' };
      return { t: `${String(p.h).padStart(2, '0')}:${mm}`, s: withSec ? ':' + ss : '', ap: '' };
    }
    function clkShiftLabel(m) {
      if (!m) return 'Sekarang';
      const a = Math.abs(m), h = Math.floor(a / 60), mn = a % 60;
      return (m > 0 ? '+' : '-') + (h ? h + ' jam' : '') + (h && mn ? ' ' : '') + (mn ? mn + ' mnt' : '');
    }
    function clkCardHTML(c) {
      return `<div class="clk-card" data-clk-city="${c[0]}"><div class="clk-card-top"><div><div class="clk-city">${c[1]}</div><div class="clk-country">${c[2]}</div></div><button class="clk-x" onclick="clkRemove('${c[0]}')" aria-label="Hapus ${c[1]}">×</button></div><div class="clk-time"><span class="t"></span><span class="s"></span><span class="ap"></span><span class="ic"></span></div><div class="clk-meta"><span class="d"></span><span class="o"></span></div></div>`;
    }
    function clkHTML() {
      clkLoad(); clk.adding = false; clk.q = '';
      let ticks = '', nums = '';
      for (let i = 0; i < 60; i++) {
        const a = i * 6 * Math.PI / 180, maj = i % 5 === 0, r1 = maj ? 82 : 87, r2 = 92;
        ticks += `<line class="tick${maj ? ' maj' : ''}" x1="${(Math.sin(a) * r1).toFixed(2)}" y1="${(-Math.cos(a) * r1).toFixed(2)}" x2="${(Math.sin(a) * r2).toFixed(2)}" y2="${(-Math.cos(a) * r2).toFixed(2)}"/>`;
      }
      for (const n of [12, 3, 6, 9]) { const a = (n % 12) * 30 * Math.PI / 180; nums += `<text class="num" x="${(Math.sin(a) * 68).toFixed(1)}" y="${(-Math.cos(a) * 68).toFixed(1)}">${n}</text>`; }
      return `<div class="clk-wrap">
        <div class="clk-hero">
          <svg class="clk-analog" viewBox="-100 -100 200 200" role="img" aria-label="Jam analog"><circle class="face" cx="0" cy="0" r="96"/>${ticks}${nums}
            <g id="clkHH"><line class="hh" x1="0" y1="8" x2="0" y2="-46" stroke-width="5"/></g>
            <g id="clkMM"><line class="mm" x1="0" y1="10" x2="0" y2="-68" stroke-width="3.4"/></g>
            <g id="clkSS"><line class="ss" x1="0" y1="14" x2="0" y2="-76"/></g><circle cx="0" cy="0" r="4.5" fill="var(--accent)"/></svg>
          <div class="clk-hero-info"><div class="clk-hero-time" id="clkLocalTime"></div><div class="clk-hero-date" id="clkLocalDate"></div><div class="clk-hero-tz" id="clkLocalTz"></div><span class="clk-sim" id="clkSim" hidden>Simulasi waktu</span></div>
        </div>
        <div class="clk-shift"><div class="clk-shift-top">Bandingkan waktu <span id="clkShiftLbl">Sekarang</span></div>
          <input type="range" id="clkShift" min="-1440" max="1440" step="15" value="${clk.shift}" oninput="clkShiftSet(this.value)" aria-label="Geser waktu simulasi">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="clk-shift-hint">Geser untuk melihat jam semua kota pada waktu lain (mis. jadwal rapat lintas zona).</div><button class="clk-btn" onclick="clkShiftSet(0)">Sekarang</button></div></div>
        <div class="clk-head"><h3>Jam Dunia</h3><div class="clk-tools"><button class="clk-btn" id="clkH12" onclick="clkToggle12()">${clk.h12 ? '12 jam' : '24 jam'}</button><button class="clk-btn pri" onclick="clkOpenAdd()">+ Tambah kota</button></div></div>
        <div id="clkPicker" hidden></div>
        <div id="clkGridWrap">${clkGridHTML()}</div>
      </div>`;
    }
    function clkGridHTML() {
      if (!clk.cities.length) return '<div class="clk-empty">Belum ada kota. Tekan “Tambah kota” untuk memantau jam di zona waktu lain.</div>';
      return `<div class="clk-grid">${clk.cities.map(id => clkCardHTML(CLK_BY_ID[id])).join('')}</div>`;
    }
    function clkTick() {
      const root = document.getElementById('clkApp'); if (!root) return;
      const now = new Date(Date.now() + clk.shift * 60000), ltz = clkLocalTz(), lp = clkParts(now, ltz), loff = clkOffsetMin(now, ltz);
      const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      const lt = clkTimeText(lp, true), hh = ((lp.h % 12) + lp.mi / 60) * 30, mm = (lp.mi + lp.s / 60) * 6, ss = lp.s * 6;
      const rot = (id, a) => { const g = document.getElementById(id); if (g) g.setAttribute('transform', `rotate(${a.toFixed(1)})`); };
      rot('clkHH', hh); rot('clkMM', mm); rot('clkSS', ss);
      const lte = document.getElementById('clkLocalTime');
      if (lte) lte.innerHTML = `${lt.t}<small>${lt.s}${lt.ap ? ' ' + lt.ap : ''}</small>`;
      set('clkLocalDate', `${['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][lp.wd]}, ${lp.d} ${CLK_MONTHS[lp.mo - 1]} ${lp.y}`);
      set('clkLocalTz', `Waktu lokal • ${ltz.replace(/_/g, ' ')} • ${clkZoneLabel(ltz, loff)}`);
      const sim = document.getElementById('clkSim'); if (sim) sim.hidden = clk.shift === 0;
      set('clkShiftLbl', clkShiftLabel(clk.shift));
      const localDay = Date.UTC(lp.y, lp.mo - 1, lp.d);
      root.querySelectorAll('[data-clk-city]').forEach(el => {
        const c = CLK_BY_ID[el.dataset.clkCity]; if (!c) return;
        const p = clkParts(now, c[3]), off = clkOffsetMin(now, c[3]), tt = clkTimeText(p, true), dd = Math.round((Date.UTC(p.y, p.mo - 1, p.d) - localDay) / 86400000);
        const night = p.h < 6 || p.h >= 18;
        el.classList.toggle('night', night);
        el.querySelector('.t').textContent = tt.t; el.querySelector('.s').textContent = tt.s; el.querySelector('.ap').textContent = tt.ap;
        el.querySelector('.ic').textContent = night ? '🌙' : '☀️';
        el.querySelector('.d').textContent = `${dd === 0 ? 'Hari ini' : dd === 1 ? 'Besok' : dd === -1 ? 'Kemarin' : (dd > 0 ? '+' : '') + dd + ' hari'} • ${CLK_DAYS[p.wd]}, ${p.d} ${CLK_MONTHS[p.mo - 1]}`;
        el.querySelector('.o').textContent = off === loff ? 'Sama dengan lokal' : clkDiffLabel(off - loff).replace(' dari lokal', '');
        el.title = `${c[1]}, ${c[2]} — ${clkZoneLabel(c[3], off)}`;
      });
    }
    function clkRerenderGrid() { const w = document.getElementById('clkGridWrap'); if (w) w.innerHTML = clkGridHTML(); clkTick(); }
    function clkRemove(id) { clk.cities = clk.cities.filter(x => x !== id); clkSave(); clkRerenderGrid(); if (clk.adding) clkPickRender(); }
    function clkAdd(id) {
      if (!CLK_BY_ID[id] || clk.cities.includes(id) || clk.cities.length >= 24) return;
      clk.cities.push(id); clkSave(); clkRerenderGrid(); clkPickRender();
    }
    function clkToggle12() { clk.h12 = !clk.h12; clkSave(); const b = document.getElementById('clkH12'); if (b) b.textContent = clk.h12 ? '12 jam' : '24 jam'; clkTick(); }
    function clkShiftSet(v) { clk.shift = parseInt(v, 10) || 0; const r = document.getElementById('clkShift'); if (r) r.value = clk.shift; clkTick(); }
    function clkNorm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function clkPickRender() {
      const box = document.getElementById('clkPicker'); if (!box) return;
      const q = clkNorm(clk.q.trim()), now = new Date(Date.now() + clk.shift * 60000);
      const list = CLK_CITIES.filter(c => !q || clkNorm(`${c[1]} ${c[2]} ${c[3]}`).includes(q));
      const l = document.getElementById('clkPickList');
      const html = list.length ? list.map(c => {
        const have = clk.cities.includes(c[0]), p = clkParts(now, c[3]), off = clkOffsetMin(now, c[3]), tt = clkTimeText(p, false);
        return `<button class="clk-pick" ${have ? 'disabled' : ''} onclick="clkAdd('${c[0]}')"><b>${c[1]}${have ? ' ✓' : ''}</b><span>${c[2]} • ${clkUtcLabel(off)} • ${tt.t}${tt.ap ? ' ' + tt.ap : ''}</span></button>`;
      }).join('') : '<div class="clk-empty" style="grid-column:1/-1">Kota tidak ditemukan.</div>';
      if (l) { l.innerHTML = html; return; }
      box.innerHTML = `<div class="clk-picker"><div class="clk-picker-head"><input id="clkQ" type="search" placeholder="Cari kota atau negara…" value="${clk.q.replace(/"/g, '&quot;')}" oninput="clkSearch(this.value)" aria-label="Cari kota"><button class="clk-btn" onclick="clkCloseAdd()">Selesai</button></div><div class="clk-pick-list" id="clkPickList">${html}</div></div>`;
    }
    function clkOpenAdd() { clk.adding = true; const box = document.getElementById('clkPicker'); if (!box) return; box.hidden = false; box.innerHTML = ''; clkPickRender(); const q = document.getElementById('clkQ'); if (q) q.focus(); }
    function clkCloseAdd() { clk.adding = false; clk.q = ''; const box = document.getElementById('clkPicker'); if (box) { box.hidden = true; box.innerHTML = ''; } }
    function clkSearch(v) { clk.q = v; clkPickRender(); }

    function calHTML() {
      if (!state.cal) calInit();
      const c = state.cal;
      const r = calViewRange();
      const last = r.first + (r.len - 1) * CAL_DAY;
      const showH = c.sys !== 'masehi';
      let title, sub;
      if (c.sys === 'hijri') { title = `${CAL_H_MONTHS[c.hm - 1]} ${c.hy} H`; sub = calGregRangeLabel(r.first, last); }
      else { title = `${CAL_G_MONTHS[c.m]} ${c.y}`; sub = showH ? calHijriRangeLabel(r.first, last) : ''; }
      const today = (() => { const n = new Date(); return calUtc(n.getFullYear(), n.getMonth(), n.getDate()); })();
      const dow0 = new Date(r.first).getUTCDay();
      let cells = CAL_DOW.map((d, i) => `<div class="cal-dow ${i === 0 ? 'sun' : ''}">${d}</div>`).join('');
      for (let i = 0; i < dow0; i++) cells += '<div class="cal-cell blank"></div>';
      for (let i = 0; i < r.len; i++) {
        const ms = r.first + i * CAL_DAY;
        const g = new Date(ms), gd = g.getUTCDate(), gm = g.getUTCMonth();
        let a, b = '', ev = !!CAL_G_EVENTS[`${gm + 1}-${gd}`];
        if (c.sys === 'hijri') {
          const h = calHijriOf(ms);
          a = h.d; b = gd === 1 ? CAL_G_SHORT[gm] : String(gd);
          ev = ev || !!CAL_H_EVENTS[`${h.m}-${h.d}`];
        } else {
          a = gd;
          if (showH) { const h = calHijriOf(ms); b = h.d === 1 ? CAL_H_SHORT[h.m - 1] : String(h.d); ev = ev || !!CAL_H_EVENTS[`${h.m}-${h.d}`]; }
        }
        const cls = ['cal-cell', (dow0 + i) % 7 === 0 ? 'sun' : '', ms === today ? 'today' : '', ms === c.sel ? 'sel' : ''].join(' ');
        cells += `<button class="${cls}" onclick="calPick(${ms})" aria-label="${gd} ${CAL_G_MONTHS[gm]}">${ev ? '<span class="dot"></span>' : ''}<span class="a">${a}</span>${b ? `<span class="b">${b}</span>` : ''}</button>`;
      }
      const sg = new Date(c.sel);
      const events = [];
      const gEv = CAL_G_EVENTS[`${sg.getUTCMonth() + 1}-${sg.getUTCDate()}`]; if (gEv) events.push(gEv);
      let hLine = '';
      if (!c.noHijri) {
        const h = calHijriOf(c.sel);
        hLine = `${h.d} ${CAL_H_MONTHS[h.m - 1]} ${h.y} H`;
        const hEv = CAL_H_EVENTS[`${h.m}-${h.d}`]; if (hEv) events.push(hEv);
      }
      const opts = c.opts ? `
        <div class="cal-opts">
          <div class="row"><span>Metode Hijriyah</span><span style="display:flex;gap:6px;">
            <button class="cal-chip ${c.variant === 'umalqura' ? 'active' : ''}" onclick="calSetVariant('umalqura')">Umm al-Qura</button>
            <button class="cal-chip ${c.variant === 'civil' ? 'active' : ''}" onclick="calSetVariant('civil')">Sipil (tabular)</button></span></div>
          <div class="row"><span>Koreksi hari Hijriyah</span><span style="display:flex;gap:6px;align-items:center;">
            <button class="cal-chip" onclick="calAdjust(-1)">−</button><b>${c.adj > 0 ? '+' : ''}${c.adj} hari</b><button class="cal-chip" onclick="calAdjust(1)">+</button></span></div>
          <div class="note">Tanggal Hijriyah dihitung secara hisab dan bisa berbeda 1 hari dari penetapan resmi Kemenag RI (sidang isbat). Gunakan koreksi hari untuk menyesuaikan.</div>
        </div>` : '';
      const hijriOpt = c.noHijri ? '' : `
        <button class="${c.sys === 'hijri' ? 'active' : ''}" onclick="calSetSystem('hijri')">Hijriyah</button>
        <button class="${c.sys === 'dual' ? 'active' : ''}" onclick="calSetSystem('dual')">Keduanya</button>`;
      return `
        <div class="cal-head">
          <button class="cal-nav" onclick="calNav(-1)" aria-label="Bulan sebelumnya">‹</button>
          <div class="cal-title"><div class="t">${escapeHTML(title)}</div><div class="s">${escapeHTML(sub)}</div></div>
          <button class="cal-nav" onclick="calNav(1)" aria-label="Bulan berikutnya">›</button>
        </div>
        <div class="cal-bar">
          <div class="calc-mode" role="tablist" aria-label="Jenis kalender">
            <button class="${c.sys === 'masehi' ? 'active' : ''}" onclick="calSetSystem('masehi')">Masehi</button>${hijriOpt}
          </div>
          <button class="cal-chip" onclick="calToday()">Hari ini</button>
          ${c.noHijri ? '' : `<button class="cal-chip ${c.opts ? 'active' : ''}" onclick="calToggleOpts()" aria-label="Pengaturan Hijriyah">⚙</button>`}
        </div>${opts}
        <div class="cal-grid">${cells}</div>
        <div class="cal-detail">
          <div class="d1">${CAL_DAYS[sg.getUTCDay()]}, ${sg.getUTCDate()} ${CAL_G_MONTHS[sg.getUTCMonth()]} ${sg.getUTCFullYear()}</div>
          ${hLine && c.sys !== 'masehi' ? `<div class="d2">${escapeHTML(hLine)}</div>` : ''}
          ${events.map(e => `<div class="ev">• ${escapeHTML(e)}</div>`).join('')}
          ${c.noHijri ? '<div class="d2">Kalender Hijriyah tidak didukung browser ini.</div>' : ''}
        </div>`;
    }
    function calRender() { const el = document.getElementById('calApp'); if (el) el.innerHTML = calHTML(); }
    function calNav(dir) {
      const c = state.cal;
      if (c.sys === 'hijri') { c.hm += dir; if (c.hm > 12) { c.hm = 1; c.hy++; } if (c.hm < 1) { c.hm = 12; c.hy--; } }
      else { c.m += dir; if (c.m > 11) { c.m = 0; c.y++; } if (c.m < 0) { c.m = 11; c.y--; } }
      calRender();
    }
    function calToday() {
      const c = state.cal, n = new Date();
      c.y = n.getFullYear(); c.m = n.getMonth(); c.sel = calUtc(c.y, c.m, n.getDate());
      const h = calHijriOf(c.sel); c.hy = h.y; c.hm = h.m;
      calRender();
    }
    function calSetSystem(sys) {
      const c = state.cal;
      if (c.noHijri && sys !== 'masehi') return;
      const mid = calViewRange(); const midMs = mid.first + 14 * CAL_DAY;
      if (sys === 'hijri' && c.sys !== 'hijri') { const h = calHijriOf(midMs); c.hy = h.y; c.hm = h.m; }
      else if (sys !== 'hijri' && c.sys === 'hijri') { const g = new Date(midMs); c.y = g.getUTCFullYear(); c.m = g.getUTCMonth(); }
      c.sys = sys; calSave(); calRender();
    }
    function calPick(ms) { state.cal.sel = ms; calRender(); }
    function calToggleOpts() { state.cal.opts = !state.cal.opts; calRender(); }
    function calSetVariant(v) { const c = state.cal; if (c.sys === 'hijri') { const mid = calViewRange().first + 14 * CAL_DAY; c.variant = v; const h = calHijriOf(mid); c.hy = h.y; c.hm = h.m; } else c.variant = v; calSave(); calRender(); }
    function calAdjust(d) { const c = state.cal; c.adj = Math.max(-2, Math.min(2, c.adj + d)); if (c.sys === 'hijri') { const mid = calViewRange().first + 14 * CAL_DAY; const h = calHijriOf(mid); c.hy = h.y; c.hm = h.m; } calSave(); calRender(); }

    /* ===== Kalkulator: mesin ekspresi (tanpa eval) — mode Dasar & Ilmiah ===== */
    function calcSciHTML() {
      const inv = state.calcInv;
      const k = (label, val, cls) => `<button class="calc-btn sm ${cls || ''}" onclick="calcInput('${val}')">${label}</button>`;
      return [
        `<button class="calc-btn sm fn" onclick="calcToggleDeg()" title="Satuan sudut">${state.calcDeg ? 'DEG' : 'RAD'}</button>`,
        inv ? k('sin⁻¹', 'asin(') : k('sin', 'sin('),
        inv ? k('cos⁻¹', 'acos(') : k('cos', 'cos('),
        inv ? k('tan⁻¹', 'atan(') : k('tan', 'tan('),
        `<button class="calc-btn sm ${inv ? 'eq' : 'fn'}" onclick="calcToggleInv()" title="Fungsi invers">2nd</button>`,
        k('x²', '^2'), k('√', '√('), k('xʸ', '^'), k('x⁻¹', '^(−1)'), k('π', 'π'),
        k('ln', 'ln('), k('log', 'log('), k('eˣ', 'e^('), k('10ˣ', '10^('), k('e', 'e'),
        k('(', '(', 'fn'), k(')', ')', 'fn'), k('n!', '!'), k('Ans', 'Ans'), k('±', '±')
      ].join('');
    }
    function calcEvalNum(src) {
      const deg = state.calcDeg;
      let str = String(src).replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
      const open = (str.match(/\(/g) || []).length - (str.match(/\)/g) || []).length;
      if (open > 0) str += ')'.repeat(open);
      const FN = ['asin', 'acos', 'atan', 'sin', 'cos', 'tan', 'ln', 'log'];
      const toks = []; let i = 0, m;
      while (i < str.length) {
        const ch = str[i];
        if (/\s/.test(ch)) { i++; continue; }
        if ((m = /^(\d+\.?\d*|\.\d+)/.exec(str.slice(i)))) { toks.push({ t: 'n', v: parseFloat(m[1]) }); i += m[1].length; continue; }
        const f = FN.find(fn => str.startsWith(fn, i));
        if (f) { toks.push({ t: 'f', v: f }); i += f.length; continue; }
        if (str.startsWith('Ans', i)) { toks.push({ t: 'n', v: state.calcAns }); i += 3; continue; }
        if (ch === 'π') { toks.push({ t: 'n', v: Math.PI }); i++; continue; }
        if (ch === 'e') { toks.push({ t: 'n', v: Math.E }); i++; continue; }
        if (ch === '√') { toks.push({ t: 'f', v: 'sqrt' }); i++; continue; }
        if ('+−×÷^!%()'.includes(ch)) { toks.push({ t: 'o', v: ch }); i++; continue; }
        throw new Error('token');
      }
      let p = 0;
      const isOp = (v) => toks[p] && toks[p].t === 'o' && toks[p].v === v;
      const startsOperand = () => { const k = toks[p]; return k && (k.t === 'n' || k.t === 'f' || (k.t === 'o' && k.v === '(')); };
      const toRad = (x) => deg ? x * Math.PI / 180 : x;
      const fromRad = (x) => deg ? x * 180 / Math.PI : x;
      const fact = (a) => { if (!Number.isInteger(a) || a < 0 || a > 170) throw new Error('fact'); let r = 1; for (let n = 2; n <= a; n++) r *= n; return r; };
      const applyFn = (name, a) => {
        switch (name) {
          case 'sin': return Math.sin(toRad(a));
          case 'cos': return Math.cos(toRad(a));
          case 'tan': { const r = toRad(a); if (Math.abs(Math.cos(r)) < 1e-12) throw new Error('tan'); return Math.tan(r); }
          case 'asin': if (a < -1 || a > 1) throw new Error('dom'); return fromRad(Math.asin(a));
          case 'acos': if (a < -1 || a > 1) throw new Error('dom'); return fromRad(Math.acos(a));
          case 'atan': return fromRad(Math.atan(a));
          case 'ln': if (a <= 0) throw new Error('dom'); return Math.log(a);
          case 'log': if (a <= 0) throw new Error('dom'); return Math.log10(a);
          case 'sqrt': if (a < 0) throw new Error('dom'); return Math.sqrt(a);
        }
        throw new Error('fn');
      };
      function expr() { let a = term(); while (isOp('+') || isOp('−')) { const o = toks[p++].v; const b = term(); a = o === '+' ? a + b : a - b; } return a; }
      function term() {
        let a = unary();
        for (;;) {
          if (isOp('×') || isOp('÷')) { const o = toks[p++].v; const b = unary(); if (o === '÷') { if (b === 0) throw new Error('div0'); a = a / b; } else a = a * b; }
          else if (startsOperand()) a = a * unary();     // perkalian implisit: 2π, 3(4+1), 2sin(30)
          else break;
        }
        return a;
      }
      function unary() { if (isOp('−')) { p++; return -unary(); } if (isOp('+')) { p++; return unary(); } return power(); }
      function power() { const a = postfix(); if (isOp('^')) { p++; return Math.pow(a, unary()); } return a; }
      function postfix() { let a = primary(); for (;;) { if (isOp('!')) { p++; a = fact(a); } else if (isOp('%')) { p++; a = a / 100; } else break; } return a; }
      function primary() {
        const k = toks[p++];
        if (!k) throw new Error('eof');
        if (k.t === 'n') return k.v;
        if (k.t === 'f') { let arg; if (isOp('(')) { p++; arg = expr(); if (isOp(')')) p++; } else arg = power(); return applyFn(k.v, arg); }
        if (k.t === 'o' && k.v === '(') { const v = expr(); if (isOp(')')) p++; return v; }
        throw new Error('syntax');
      }
      if (!toks.length) throw new Error('empty');
      let r = expr();
      if (p < toks.length) throw new Error('syntax');
      if (!isFinite(r) || isNaN(r)) throw new Error('range');
      if (Math.abs(r) < 1e-12) r = 0;
      return Number(r.toPrecision(12));
    }
    function calcHistoryHTML() {
      if (!state.calcHistory.length) return '<div style="font-size:12px;color:var(--app-subtext);">Belum ada riwayat.</div>';
      return state.calcHistory.map(h => `<div style="padding:9px 12px;border-radius:12px;background:var(--app-bg);border:1px solid var(--app-border);font-family:'JetBrains Mono',monospace;font-size:12.5px;word-break:break-all;">${escapeHTML(h)}</div>`).join('');
    }
    function calcRefresh() {
      const valEl = document.getElementById('calcVal'), topEl = document.getElementById('calcExpr');
      if (!valEl || !topEl) return;
      let buf = state.calcBuf || '0';
      let top = state.calcTop;
      if (!state.calcDone && !top && /[+−×÷^!%(]|[a-zπ]/.test(state.calcBuf.replace(/^−/, '')) && state.calcBuf) {
        try { top = '= ' + calcEvalNum(state.calcBuf); } catch (e) { top = ''; }
      }
      valEl.style.fontSize = buf.length > 22 ? '16px' : buf.length > 14 ? '22px' : '';
      valEl.textContent = buf.length > 34 ? '…' + buf.slice(-33) : buf;
      topEl.textContent = top;
    }
    function calcDelToken(buf) { return buf.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|ln\(|log\(|√\(|Ans|\^\(−1\)|[\s\S])$/, ''); }
    function calcInput(val) {
      const BIN = /^[+−×÷]$/;
      if (val === 'AC') { state.calcBuf = ''; state.calcTop = ''; state.calcDone = false; }
      else if (val === 'DEL') {
        if (state.calcDone) { state.calcBuf = ''; state.calcTop = ''; state.calcDone = false; }
        else state.calcBuf = calcDelToken(state.calcBuf);
      }
      else if (val === '=') {
        if (!state.calcBuf) return;
        try {
          const r = calcEvalNum(state.calcBuf);
          const fmt = String(r);
          state.calcHistory.unshift(`${state.calcBuf} = ${fmt}`);
          if (state.calcHistory.length > 8) state.calcHistory.pop();
          state.calcAns = r; state.calcTop = `${state.calcBuf} =`; state.calcBuf = fmt; state.calcDone = true;
          const hl = document.getElementById('calcHistoryList');
          if (hl) hl.innerHTML = calcHistoryHTML();
        } catch (e) {
          state.calcTop = e && e.message === 'div0' ? 'Tidak bisa dibagi nol' : 'Ekspresi tidak valid';
        }
      }
      else if (val === '±') {
        let buf = state.calcDone ? state.calcBuf : state.calcBuf;
        const m = /(\d+\.?\d*|\.\d+|Ans|π|e)$/.exec(buf);
        if (!m) buf = buf.endsWith('−') ? buf.slice(0, -1) : buf + '−';
        else { const pre = buf.slice(0, m.index); buf = /(^|[+−×÷^(])−$/.test(pre) ? pre.slice(0, -1) + m[0] : pre + '−' + m[0]; }
        state.calcBuf = buf; state.calcDone = false; state.calcTop = '';
      }
      else {
        if (state.calcDone) {
          const cont = /^[+−×÷^!%]/.test(val);
          if (!cont) state.calcBuf = '';
          state.calcDone = false; state.calcTop = '';
        } else if (state.calcTop && !state.calcDone) state.calcTop = '';
        let buf = state.calcBuf;
        if (val === '.') { const seg = /(\d*\.?\d*)$/.exec(buf)[1]; if (seg.includes('.')) { calcRefresh(); return; } if (!seg) val = '0.'; }
        if (BIN.test(val)) {
          if (!buf) { if (val !== '−') { calcRefresh(); return; } }
          else if (BIN.test(buf.slice(-1))) {
            if (val === '−' && /[×÷]$/.test(buf)) { /* 5×−3 */ } else buf = buf.slice(0, -1);
          }
        } else if (/^[\^!%]/.test(val) && (!buf || BIN.test(buf.slice(-1)))) { if (!buf) buf = '0'; else buf = buf.slice(0, -1); }
        state.calcBuf = buf + val;
      }
      calcRefresh();
    }
    function calcSetMode(mode) {
      state.calcMode = mode === 'sci' ? 'sci' : 'basic';
      const sci = document.getElementById('calcSci');
      if (sci) sci.classList.toggle('show', state.calcMode === 'sci');
      const b = document.getElementById('calcModeBasic'), c = document.getElementById('calcModeSci');
      if (b) b.classList.toggle('active', state.calcMode === 'basic');
      if (c) c.classList.toggle('active', state.calcMode === 'sci');
    }
    function calcToggleDeg() { state.calcDeg = !state.calcDeg; const sci = document.getElementById('calcSci'); if (sci) sci.innerHTML = calcSciHTML(); calcRefresh(); }
    function calcToggleInv() { state.calcInv = !state.calcInv; const sci = document.getElementById('calcSci'); if (sci) sci.innerHTML = calcSciHTML(); }

    function clearCalcHistory() {
      state.calcHistory = [];
      const hl = document.getElementById('calcHistoryList');
      if (hl) hl.innerHTML = '<div style="font-size:12px;color:var(--app-subtext);">Belum ada riwayat.</div>';
    }

    function renderNotesList() {
      if (!state.notes.length) return '<div style="text-align:center;color:var(--app-subtext);font-size:13px;padding:24px 0;">Belum ada catatan tersimpan.</div>';
      return state.notes.map(n => `
        <div class="note-card">
          <button class="note-del" onclick="deleteNote(${n.id})" title="Hapus"><i data-lucide="trash-2" size="13"></i></button>
          <h4>${escapeHTML(n.title)}</h4>
          <p>${escapeHTML(n.body)}</p>
          <div class="note-meta">${escapeHTML(n.date)}</div>
        </div>
      `).join('');
    }

    function addNote() {
      const tEl = document.getElementById('noteTitleInput');
      const bEl = document.getElementById('noteBodyInput');
      const title = tEl.value.trim() || 'Catatan Tanpa Judul';
      const body = bEl.value.trim();
      if (!body) return;
      state.notes.unshift({ id: Date.now(), title, body, date: 'Baru saja' });
      localStorage.setItem('andu_notes', JSON.stringify(state.notes));
      tEl.value = ''; bEl.value = '';
      document.getElementById('notesList').innerHTML = renderNotesList();
      refreshIcons();
    }

    function deleteNote(id) {
      state.notes = state.notes.filter(n => n.id !== id);
      localStorage.setItem('andu_notes', JSON.stringify(state.notes));
      document.getElementById('notesList').innerHTML = renderNotesList();
      refreshIcons();
    }

    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      postToPesaner({ type: 'theme', theme: state.theme });
      const t = document.getElementById('themeToggle');
      if (t) t.classList.toggle('on', state.theme === 'dark');
    }

    function setBrightness(v) {
      state.brightness = v;
      document.documentElement.style.setProperty('--brightness', v / 100);
      const b = document.getElementById('brightVal');
      if (b) b.textContent = `${v}%`;
    }



    /* ===== andu OS v4.0 Next-Gen Engine (AI, Stocks, Security, Phone, Spotlight, Piner, Appearance) ===== */
    const V4_PREF_KEY = 'andu_os_v4_prefs';
    const V4_ONBOARD_KEY = 'andu_piner_onboard_done_v1';
    const ACCENTS = [
      { id: 'indigo', color: '#6366f1', label: 'Indigo' },
      { id: 'cobalt', color: '#3b82f6', label: 'Cobalt' },
      { id: 'aurora', color: '#8b5cf6', label: 'Aurora' },
      { id: 'emerald', color: '#10b981', label: 'Emerald' },
      { id: 'coral', color: '#f97316', label: 'Coral' },
      { id: 'rose', color: '#ec4899', label: 'Rose' },
      { id: 'amber', color: '#f59e0b', label: 'Amber' },
      { id: 'cyan', color: '#06b6d4', label: 'Cyan' },
    ];

    state.accent = 'indigo';
    state.easyMode = false;
    state.pinerStep = 0;
    state.aiMessages = JSON.parse(localStorage.getItem('andu_ai_chats_v1') || 'null') || [
      {
        id: 'ai-init-1',
        role: 'assistant',
        text: 'Halo! Saya andu AI di andu OS v4.0. Coba ketik "ringkas hariku", "catat: rapat jam 19.00", "hitung 125000 * 1.11", atau "mode mudah".',
        time: 'Sekarang',
        actions: [
          { label: 'Ringkas hariku', prompt: 'ringkas hariku' },
          { label: 'Mode Mudah', prompt: 'mode mudah' },
          { label: 'Buka Kalkulator', appId: 'calculator' },
        ],
      },
    ];
    state.vaultItems = JSON.parse(localStorage.getItem('andu_vault_v1') || '[]') || [];
    state.generatedPw = '';

    function saveV4Prefs() {
      try {
        localStorage.setItem(V4_PREF_KEY, JSON.stringify({
          theme: state.theme,
          accent: state.accent,
          easyMode: state.easyMode,
          wallpaperIndex: state.wallpaperIndex,
        }));
      } catch (e) {}
      document.documentElement.setAttribute('data-theme', state.theme);
      document.documentElement.setAttribute('data-accent', state.accent);
      document.documentElement.setAttribute('data-easy', state.easyMode ? '1' : '0');
      const pesanerTheme = state.theme === 'light' ? 'light' : 'dark';
      postToPesaner({ type: 'theme', theme: pesanerTheme, osTheme: state.theme, accent: state.accent, easyMode: state.easyMode });
      try {
        const ext = document.getElementById('appEmbedExt');
        postToPhone({ type: 'theme', theme: pesanerTheme, osTheme: state.theme, accent: state.accent, easyMode: state.easyMode });
        if (ext && ext.contentWindow) {
          ext.contentWindow.postMessage({ source: 'andu-os', type: 'theme', theme: pesanerTheme, osTheme: state.theme, accent: state.accent, easyMode: state.easyMode }, window.location.origin);
        }
      } catch (e) {}
    }

    function restoreV4Prefs() {
      try {
        const p = JSON.parse(localStorage.getItem(V4_PREF_KEY) || 'null');
        if (p) {
          if (['dark', 'light', 'oled'].includes(p.theme)) state.theme = p.theme;
          if (typeof p.accent === 'string') state.accent = p.accent;
          if (typeof p.easyMode === 'boolean') state.easyMode = p.easyMode;
          if (typeof p.wallpaperIndex === 'number') state.wallpaperIndex = p.wallpaperIndex;
        }
      } catch (e) {}
      saveV4Prefs();
    }

    function applyTheme(t) {
      if (!['dark', 'light', 'oled'].includes(t)) return;
      state.theme = t;
      saveV4Prefs();
      if (state.activeApp === 'settings') navigateToApp('settings', false);
      toastOS(`Tema: ${t.toUpperCase()}`);
    }

    function setAccentColor(acc) {
      state.accent = acc;
      saveV4Prefs();
      if (state.activeApp === 'settings') navigateToApp('settings', false);
      toastOS(`Aksen: ${acc}`);
    }

    function toggleEasyMode() {
      state.easyMode = !state.easyMode;
      saveV4Prefs();
      if (state.activeApp === 'settings') navigateToApp('settings', false);
      toastOS(state.easyMode ? 'Mode Mudah Aktif' : 'Mode Mudah Nonaktif');
    }

    /* ===== Cadangan data andu OS (JSON) v2 =====
       Isi: tema/aksen/mode mudah, wallpaper (termasuk gambar kustom), catatan, kontak, saham,
       chat andu AI, pengaturan kalender, dan brankas.
       Brankas di perangkat hanya disamarkan (base64 dibalik), BUKAN dienkripsi. Karena itu brankas hanya
       masuk ke cadangan jika Anda memberi kata sandi: seluruh berkas lalu dienkripsi AES-256-GCM (PBKDF2). */
    const BK_MAX_WP = 3 * 1024 * 1024;
    const bkB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
    const bkUnB64 = (b) => Uint8Array.from(atob(b), c => c.charCodeAt(0));
    function bkLsJson(k, fb) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v === null ? fb : v; } catch (e) { return fb; } }
    async function bkKey(pass, salt) {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    }
    async function bkEncrypt(obj, pass) {
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await bkKey(pass, salt), new TextEncoder().encode(JSON.stringify(obj)));
      return { andu: 'os-backup', encrypted: true, v: 2, kdf: 'PBKDF2-SHA256-250000', salt: bkB64(salt), iv: bkB64(iv), data: bkB64(new Uint8Array(ct)) };
    }
    async function bkDecrypt(env, pass) {
      const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bkUnB64(env.iv) }, await bkKey(pass, bkUnB64(env.salt)), bkUnB64(env.data));
      return JSON.parse(new TextDecoder().decode(pt));
    }
    const bkBlobToDataUrl = (blob) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => res(null); r.readAsDataURL(blob); });

    async function exportOsBackup() {
      try {
        const r = await buildOsBackup(); if (!r) return;
        const { out, pass, notes } = r;
        const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `andu-os-backup-${new Date().toISOString().slice(0, 10)}${pass ? '-terenkripsi' : ''}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toastOS('Cadangan andu OS diunduh' + (pass ? ' (terenkripsi)' : '') + (notes.length ? ' — ' + notes.join('; ') : ''));
      } catch (e) { toastOS('Gagal membuat cadangan'); }
    }

    async function buildOsBackup() {
        const notes = [];
        const payload = {
          andu: 'os-backup', v: 2, exportedAt: new Date().toISOString(),
          prefs: { theme: state.theme, accent: state.accent, easyMode: state.easyMode, wallpaperIndex: state.wallpaperIndex },
          wallpaper: { mode: state.wallpaperCustom ? 'custom' : 'preset', index: state.wallpaperIndex },
          notes: state.notes,
          contacts: bkLsJson('andu_contacts_v1', []),
          stocks: bkLsJson('andu_stocks_v2', null),
          aiChats: Array.isArray(state.aiMessages) ? state.aiMessages.slice(-50) : [],
          calendar: bkLsJson('andu_cal_prefs', null),
        };
        if (state.wallpaperCustom) {
          try {
            const blob = await wpGet();
            if (blob && blob.size <= BK_MAX_WP) payload.wallpaper.dataUrl = await bkBlobToDataUrl(blob);
            else if (blob) notes.push('wallpaper kustom terlalu besar (>3 MB) sehingga tidak ikut');
          } catch (e) {}
        }
        const hasVault = Array.isArray(state.vaultItems) && state.vaultItems.length > 0;
        let pass = '';
        if (hasVault) {
          pass = (window.prompt('Brankas berisi ' + state.vaultItems.length + ' catatan rahasia.\nIsi KATA SANDI cadangan untuk mengenkripsi seluruh berkas (jangan sampai lupa, tidak bisa dipulihkan).\nKosongkan untuk MELEWATKAN brankas.', '') || '').trim();
          if (pass && pass.length < 6) { toastOS('Kata sandi minimal 6 karakter'); return; }
          if (pass) payload.vault = state.vaultItems;
          else notes.push('brankas tidak ikut (tanpa kata sandi)');
        }
        const out = pass ? await bkEncrypt(payload, pass) : payload;
        return { out, pass, notes };
    }

    async function importOsBackup(input) {
      const file = input && input.files && input.files[0];
      if (!file) return;
      try { await applyOsBackup(JSON.parse(await file.text())); }
      catch (e) { toastOS('Berkas cadangan tidak valid'); }
      try { input.value = ''; } catch (e) {}
    }

    window.anduBuildBackup = buildOsBackup;
    window.anduApplyBackup = applyOsBackup;
    window.toastOS = toastOS;

    async function applyOsBackup(parsed) {
      try {
        if (parsed && parsed.encrypted) {
          const pass = (window.prompt('Cadangan ini terenkripsi. Masukkan kata sandi cadangan:', '') || '');
          if (!pass) { toastOS('Pemulihan dibatalkan'); return false; }
          try { parsed = await bkDecrypt(parsed, pass); } catch (e) { toastOS('Kata sandi salah atau berkas rusak'); return false; }
        }
        if (!parsed || typeof parsed !== 'object') throw new Error('bad');
        const done = [];
        const isArr = Array.isArray;
        if (isArr(parsed.notes)) { state.notes = parsed.notes; lsRawSet('andu_notes', JSON.stringify(state.notes)); done.push('catatan'); }
        if (isArr(parsed.contacts)) { lsRawSet('andu_contacts_v1', JSON.stringify(parsed.contacts)); done.push('kontak'); }
        if (parsed.stocks && typeof parsed.stocks === 'object') { lsRawSet('andu_stocks_v2', JSON.stringify(parsed.stocks)); done.push('saham'); }
        if (isArr(parsed.aiChats) && parsed.aiChats.length) { state.aiMessages = parsed.aiChats.slice(-50); lsRawSet('andu_ai_chats_v1', JSON.stringify(state.aiMessages)); done.push('chat AI'); }
        if (parsed.calendar && typeof parsed.calendar === 'object') { lsRawSet('andu_cal_prefs', JSON.stringify(parsed.calendar)); try { calInit(); } catch (e) {} done.push('kalender'); }
        if (isArr(parsed.vault)) { state.vaultItems = parsed.vault.filter(v => v && typeof v.label === 'string' && typeof v.encoded === 'string'); lsRawSet('andu_vault_v1', JSON.stringify(state.vaultItems)); done.push('brankas'); }
        if (parsed.prefs) {
          const pr = parsed.prefs;
          if (['dark', 'light', 'oled'].includes(pr.theme)) state.theme = pr.theme;
          if (typeof pr.accent === 'string') state.accent = pr.accent;
          if (typeof pr.easyMode === 'boolean') state.easyMode = pr.easyMode;
          saveV4Prefs(); done.push('tampilan');
        }
        const wp = parsed.wallpaper || (parsed.prefs && typeof parsed.prefs.wallpaperIndex === 'number' ? { mode: 'preset', index: parsed.prefs.wallpaperIndex } : null);
        if (wp) {
          if (wp.mode === 'custom' && typeof wp.dataUrl === 'string' && wp.dataUrl.indexOf('data:image/') === 0) {
            try { await setWallpaperBlob(await (await fetch(wp.dataUrl)).blob()); done.push('wallpaper'); } catch (e) {}
          } else if (Number.isInteger(wp.index) && WALLPAPERS[wp.index]) { applyWallpaper(wp.index); saveV4Prefs(); done.push('wallpaper'); }
        }
        toastOS(done.length ? 'Dipulihkan: ' + done.join(', ') : 'Tidak ada data yang bisa dipulihkan');
        if (state.activeApp) navigateToApp(state.activeApp, false);
        return true;
      } catch (e) {
        toastOS('Berkas cadangan tidak valid'); return false;
      }
    }

    // Piner Onboarding
    function openPinerOnboarding() {
      state.pinerStep = 0;
      renderPinerStep();
      const el = document.getElementById('pinerOnboard');
      if (el) el.hidden = false;
      refreshIcons();
    }
    function renderPinerStep() {
      document.querySelectorAll('#pinerOnboardSteps .piner-step').forEach((s, idx) => {
        s.classList.toggle('is-active', idx === state.pinerStep);
      });
      document.querySelectorAll('#pinerDots span').forEach((d, idx) => {
        d.classList.toggle('is-on', idx === state.pinerStep);
      });
      const prev = document.getElementById('pinerPrevBtn');
      const next = document.getElementById('pinerNextBtn');
      if (prev) prev.disabled = state.pinerStep === 0;
      if (next) next.textContent = state.pinerStep >= 2 ? 'Mulai Pakai' : 'Lanjut';
    }
    function stepPinerOnboarding(dir) {
      const nextStep = state.pinerStep + dir;
      if (nextStep < 0) return;
      if (nextStep > 2) { completePinerOnboarding(false); return; }
      state.pinerStep = nextStep;
      renderPinerStep();
    }
    function completePinerOnboarding(skipped) {
      try { localStorage.setItem(V4_ONBOARD_KEY, '1'); } catch (e) {}
      const el = document.getElementById('pinerOnboard');
      if (el) el.hidden = true;
      if (!skipped) toastOS('Selamat datang di andu OS v4.0!');
    }
    function maybeShowPinerOnboarding() {
      if (initialAppId) return;
      try {
        if (!localStorage.getItem(V4_ONBOARD_KEY)) {
          setTimeout(() => openPinerOnboarding(), 650);
        }
      } catch (e) {}
    }

    // Spotlight Search
    function toggleSpotlight(force) {
      const el = document.getElementById('spotlightBackdrop');
      if (!el) return;
      const shouldOpen = typeof force === 'boolean' ? force : el.hidden;
      el.hidden = !shouldOpen;
      if (shouldOpen) {
        const inp = document.getElementById('spotlightInput');
        if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 40); }
        renderSpotlightResults('');
        refreshIcons();
      }
    }
    function runSpotlightQuery(q) {
      toggleSpotlight(true);
      const inp = document.getElementById('spotlightInput');
      if (inp) inp.value = q;
      renderSpotlightResults(q);
    }
    function renderSpotlightResults(rawQ) {
      const box = document.getElementById('spotlightResults');
      if (!box) return;
      const q = String(rawQ || '').trim().toLowerCase();
      const rows = [];

      if (q && /^[0-9+\-*/().%\s]+$/.test(q)) {
        try {
          const calc = calcEvalNum(q.replace(/\*/g, '×').replace(/\//g, '÷'));
          if (typeof calc === 'number' && Number.isFinite(calc)) {
            rows.push({
              title: `= ${calc.toLocaleString('id-ID')}`,
              sub: `Kalkulasi cepat dari "${rawQ}" • Klik buka Kalkulator`,
              run: () => { toggleSpotlight(false); navigateToApp('calculator', true); },
            });
          }
        } catch (e) {}
      }

      const matches = ALL_APPS.filter((a) => {
        if (!q) return true;
        return (
          a.name.toLowerCase().includes(q) ||
          a.slug.toLowerCase().includes(q) ||
          (a.category || '').toLowerCase().includes(q) ||
          a.guideSummary.toLowerCase().includes(q) ||
          (a.keywords || []).some((k) => k.toLowerCase().includes(q))
        );
      }).slice(0, 8);

      matches.forEach((a) => {
        rows.push({
          title: `${a.name} — ${a.category || 'Aplikasi'}`,
          sub: a.guideSummary.slice(0, 95) + '...',
          run: () => { toggleSpotlight(false); navigateToApp(a.id, true); },
        });
      });

      if (!rows.length) {
        box.innerHTML = `<div class="sp-item"><div><strong>Tidak ada hasil lokal untuk "${escapeHTML(rawQ)}"</strong><small>Coba kata kunci seperti kalkulator, cuaca, catatan, ai, saham, keamanan, atau telepon.</small></div></div>`;
        return;
      }

      box.innerHTML = '';
      rows.forEach((r) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sp-item';
        btn.innerHTML = `<div><strong>${escapeHTML(r.title)}</strong><small>${escapeHTML(r.sub)}</small></div><span>Buka ›</span>`;
        btn.onclick = r.run;
        box.appendChild(btn);
      });
    }

    // andu AI Full Completed
    function renderAnduAiHTML() {
      const listHtml = state.aiMessages.map((m) => {
        const actHtml = (m.actions && m.actions.length)
          ? `<div class="v4-msg-actions">${m.actions.map((a) =>
              a.appId
                ? `<button type="button" class="v4-pill-btn" onclick="navigateToApp('${escapeHTML(a.appId)}', true)">${escapeHTML(a.label)}</button>`
                : `<button type="button" class="v4-pill-btn" onclick="sendAnduAiPrompt(${escapeHTML(JSON.stringify(a.prompt || a.label))})">${escapeHTML(a.label)}</button>`
            ).join('')}</div>`
          : '';
        return `<div class="v4-msg ${m.role}"><div>${escapeHTML(m.text)}</div>${actHtml}</div>`;
      }).join('');
      return `
        <div class="v4-app-box">
          <div class="v4-chat-log" id="v4AiChatLog">${listHtml}</div>
          <div style="display:flex;gap:8px;">
            <input type="text" id="v4AiInput" class="notes-input" style="margin-bottom:0;flex:1" placeholder="Tanya andu AI (contoh: ringkas hariku, catat: ..., hitung 50000*12)..." onkeydown="if(event.key==='Enter')sendAnduAiPrompt()" />
            <button type="button" class="btn-primary" onclick="sendAnduAiPrompt()">Kirim</button>
            <button type="button" class="v4-pill-btn" onclick="clearAnduAiChat()" title="Bersihkan Riwayat">Reset</button>
          </div>
        </div>
      `;
    }
    function sendAnduAiPrompt(forcedText) {
      const inp = document.getElementById('v4AiInput');
      const text = String(forcedText !== undefined ? forcedText : (inp ? inp.value : '')).trim();
      if (!text) return;
      if (inp && forcedText === undefined) inp.value = '';
      state.aiMessages.push({ id: 'u-' + Date.now(), role: 'user', text, time: 'Baru saja' });

      const low = text.toLowerCase();
      let reply = '';
      let actions = [];
      if (low.includes('mode mudah')) {
        state.easyMode = !low.includes('matikan');
        saveV4Prefs();
        reply = state.easyMode ? 'Mode Mudah (Easy Mode) telah diaktifkan.' : 'Mode Mudah dinonaktifkan.';
      } else if (low.includes('tema terang')) {
        applyTheme('light');
        reply = 'Tema OS diubah ke Crystal Light.';
      } else if (low.includes('tema oled')) {
        applyTheme('oled');
        reply = 'Tema OS diubah ke Obsidian OLED.';
      } else if (low.includes('tema gelap')) {
        applyTheme('dark');
        reply = 'Tema OS diubah ke Aurora Dark.';
      } else if (/^(?:catat|buat catatan)[:\s]+/i.test(text)) {
        const body = text.replace(/^(?:catat|buat catatan)[:\s]+/i, '').trim();
        state.notes.unshift({ id: Date.now(), title: 'Catatan andu AI', body, date: 'Baru saja' });
        try { localStorage.setItem('andu_notes', JSON.stringify(state.notes)); } catch (e) {}
        reply = `Catatan tersimpan: "${body}"`;
        actions = [{ label: 'Buka Catatan', appId: 'notes' }];
      } else if (/^(?:hitung|berapa)\s+/i.test(text) || /^[0-9+\-*/().%\s]+$/.test(text)) {
        const expr = text.replace(/^(?:hitung|berapa)\s+/i, '');
        const val = calcEvalNum(expr.replace(/\*/g, '×').replace(/\//g, '÷'));
        reply = Number.isFinite(val) ? `Hasil ${expr} = ${val.toLocaleString('id-ID')}.` : 'Ekspresi belum dapat dihitung.';
        actions = [{ label: 'Buka Kalkulator', appId: 'calculator' }];
      } else {
        const noteCount = Array.isArray(state.notes) ? state.notes.length : 0;
        const contactCount = (function(){ try { const c = JSON.parse(localStorage.getItem('andu_contacts_v1') || '[]'); return Array.isArray(c) ? c.length : 0; } catch(e){ return 0; } })();
        reply = `Ringkasan workspace lokal Anda: ${noteCount} catatan tersimpan, ${contactCount} kontak di Telepon, tema aktif ${state.theme.toUpperCase()}, dan ${ALL_APPS.length} aplikasi siap dipakai.`;
        actions = [
          { label: 'Ringkas hariku', prompt: 'ringkas hariku' },
          { label: 'Buka Kalender', appId: 'calendar' },
          { label: 'Buka Keamanan', appId: 'security' },
        ];
      }

      state.aiMessages.push({ id: 'a-' + (Date.now() + 1), role: 'assistant', text: reply, time: 'Baru saja', actions });
      try { localStorage.setItem('andu_ai_chats_v1', JSON.stringify(state.aiMessages.slice(-50))); } catch (e) {}
      if (state.activeApp === 'ai') navigateToApp('ai', false);
    }
    function clearAnduAiChat() {
      state.aiMessages = state.aiMessages.slice(0, 1);
      try { localStorage.setItem('andu_ai_chats_v1', JSON.stringify(state.aiMessages)); } catch (e) {}
      if (state.activeApp === 'ai') navigateToApp('ai', false);
    }

    // Keamanan & Privasi Full Completed
    function renderSecurityHTML() {
      const keysCount = typeof localStorage !== 'undefined' ? localStorage.length : 0;
      const isHttps = location.protocol === 'https:' || location.hostname === 'localhost';
      return `
        <div class="v4-app-box">
          <div class="v4-grid-2">
            <div class="v4-stat-card">
              <small>Status Protokol &amp; Koneksi</small>
              <strong>${isHttps ? 'HTTPS Aman ✓' : 'Koneksi Lokal'}</strong>
              <span style="font-size:12px;color:var(--app-subtext);">Origin: ${escapeHTML(location.host)}</span>
            </div>
            <div class="v4-stat-card">
              <small>Penyimpanan Perangkat (localStorage)</small>
              <strong>${keysCount} Kunci Aktif</strong>
              <span style="font-size:12px;color:var(--app-subtext);">Data pribadi tetap berada di perangkat</span>
            </div>
          </div>
          <div class="settings-group" style="margin-bottom:0">
            <div class="settings-group-title">Generator Sandi Kriptografis</div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="text" readonly class="notes-input" style="margin-bottom:0;flex:1;font-family:'JetBrains Mono',monospace" value="${escapeHTML(state.generatedPw || 'Klik Buat Sandi untuk menghasilkan sandi acak')}" />
              <button type="button" class="btn-primary" style="padding:8px 14px;font-size:12px;" onclick="makeSecurityPassword()">Buat Sandi</button>
              <button type="button" class="v4-pill-btn" onclick="copySecurityPassword()">Salin</button>
            </div>
          </div>
          <div class="settings-group" style="margin-bottom:0">
            <div class="settings-group-title">Catatan Brankas Lokal (${state.vaultItems.length})</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="text" id="v4VaultLabel" class="notes-input" style="margin-bottom:0;flex:1" placeholder="Label rahasia (mis. Kode Cadangan)" />
              <input type="password" id="v4VaultSecret" class="notes-input" style="margin-bottom:0;flex:1" placeholder="Isi rahasia / PIN / catatan" />
              <button type="button" class="btn-primary" style="padding:8px 14px;font-size:12px;" onclick="addVaultSecret()">Simpan</button>
            </div>
            <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
              ${state.vaultItems.length ? state.vaultItems.map((v, i) => `
                <div class="setting-row">
                  <div><strong>${escapeHTML(v.label)}</strong><div style="font-size:11.5px;color:var(--app-subtext);font-family:'JetBrains Mono',monospace">${escapeHTML(v.encoded)}</div></div>
                  <button type="button" class="v4-pill-btn" onclick="removeVaultSecret(${i})">Hapus</button>
                </div>
              `).join('') : '<div style="font-size:12px;color:var(--app-subtext);">Belum ada catatan rahasia di brankas.</div>'}
            </div>
          </div>
        </div>
      `;
    }
    function makeSecurityPassword() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*';
      const arr = new Uint32Array(16);
      crypto.getRandomValues(arr);
      state.generatedPw = Array.from(arr, (n) => chars[n % chars.length]).join('');
      if (state.activeApp === 'security') navigateToApp('security', false);
    }
    function copySecurityPassword() {
      if (!state.generatedPw) makeSecurityPassword();
      try { navigator.clipboard && navigator.clipboard.writeText(state.generatedPw); toastOS('Sandi disalin ke clipboard'); } catch (e) { toastOS('Sandi siap disalin'); }
    }
    function addVaultSecret() {
      const lbl = (document.getElementById('v4VaultLabel')?.value || '').trim();
      const sec = (document.getElementById('v4VaultSecret')?.value || '').trim();
      if (!lbl || !sec) { toastOS('Isi label dan catatan rahasia dulu'); return; }
      const encoded = btoa(unescape(encodeURIComponent(sec))).split('').reverse().join('');
      state.vaultItems.unshift({ id: 'v-' + Date.now(), label: lbl, encoded, createdAt: 'Baru saja' });
      try { localStorage.setItem('andu_vault_v1', JSON.stringify(state.vaultItems)); } catch (e) {}
      toastOS('Catatan disimpan di brankas lokal');
      if (state.activeApp === 'security') navigateToApp('security', false);
    }
    function removeVaultSecret(idx) {
      state.vaultItems.splice(idx, 1);
      try { localStorage.setItem('andu_vault_v1', JSON.stringify(state.vaultItems)); } catch (e) {}
      if (state.activeApp === 'security') navigateToApp('security', false);
    }

    function escapeHTML(s) {
      return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
    }

    /* CRITICAL FIX: Expose all handlers globally so inline onclick works despite Astro's IIFE wrapper */
    Object.assign(window, {
      state,
      handleAppAnchorClick,
      navigateToApp,
      goHome,
      pickWallpaperFromGallery,
      clkRemove,
      clkAdd,
      clkOpenAdd,
      clkCloseAdd,
      clkSearch,
      clkToggle12,
      clkShiftSet,
      clearCustomWallpaper,
      toggleNotifDrawer,
      toggleSystemState,
      toggleFullscreenOS,
      clearAllNotifications,
      dismissNotification,
      openNotifTarget,
      handleToastClick,
      setViewMode,
      goToPage,
      toggleDynamicIsland,
      closeDynamicIsland,
      togglePlay,
      nextTrack,
      prevTrack,
      selectTrack,
      cycleWeather,
      openWeatherWidget,
      cycleWallpaper,
      applyWallpaper,
      toggleMaximizeApp,
      toggleLockScreen,
      toggleSilentMode,
      adjustVolume,
      calcInput,
      calcSetMode,
      calcToggleDeg,
      calcToggleInv,
      calNav,
      calToday,
      calSetSystem,
      calPick,
      calToggleOpts,
      calSetVariant,
      calAdjust,
      clearCalcHistory,
      addNote,
      deleteNote,
      toggleTheme,
      setBrightness,
      openMusicApp, stopMusic, musicSeek, musicAdd, musicRemove, musicMove, musicShuffle, musicClear, musicSync, musicToggleAuto,
      musicAddFiles, eqPickFile, eqCapToggle, eqTogglePower, eqPreset, eqReset, eqBand, eqSl, eqRvbMode, eqEchoMode, eqSetViz, eqExport,
      openPesanerProfile, closePesanerProfile, confirmLogout, installApp, enableNotifications, pwaCardGo, dismissPwaCard,
      driveConnect, driveReconnect, driveDisconnect, driveToggleAuto, driveBackupAll, driveRestoreAll, driveOpenBerkas,
      applyTheme, setAccentColor, toggleEasyMode, exportOsBackup, importOsBackup,
      openPinerOnboarding, stepPinerOnboarding, completePinerOnboarding,
      toggleSpotlight, runSpotlightQuery, renderSpotlightResults,
      sendAnduAiPrompt, clearAnduAiChat,
      makeSecurityPassword, copySecurityPassword, addVaultSecret, removeVaultSecret,
      acceptGlobalPhoneCall, rejectGlobalPhoneCall, quickReplyAndRejectCall
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  
})();
