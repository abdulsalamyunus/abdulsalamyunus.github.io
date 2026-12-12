/* Pesaner UX drop-in
 * 1) Indikator "sedang mengetik" ala WhatsApp (header + gelembung titik-titik), chat pribadi & grup.
 *    Transport: Firebase Realtime Database (data sementara + onDisconnect). Tidak butuh FCM / TURN.
 * 2) Panel stiker disederhanakan: satu layar gulir, 5 kolom, tanpa filter/tab/badge, cari lewat ikon kaca pembesar.
 * Dimuat setelah p-a0a8f3f82e.js (pustaka stiker). Tidak mengubah file lain.
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* ========================= CSS ========================= */
  var css = [
    /* ---- Typing ---- */
    '.pn-typing[hidden]{display:none!important}',
    '.pn-typing{margin:-6px 0 10px}',
    '.pn-typing .chat-bubble{display:inline-flex;align-items:center;gap:4px;padding:12px 15px}',
    '.pn-typing-name{display:block;font-size:11px;opacity:.7;margin:0 0 2px 6px}',
    '.pn-dot{display:block;width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.35;animation:pnDot 1.2s infinite ease-in-out}',
    '.pn-dot:nth-child(2){animation-delay:.18s}.pn-dot:nth-child(3){animation-delay:.36s}',
    '@keyframes pnDot{0%,60%,100%{transform:translateY(0);opacity:.35}30%{transform:translateY(-4px);opacity:.9}}',
    '@media (prefers-reduced-motion:reduce){.pn-dot{animation:none;opacity:.6}}',
    '.pn-typing-text{color:var(--primary,#0077CC)!important;font-style:italic}',

    /* ---- Panel stiker ---- */
    'html body #sticker-sheet.open{background:rgba(0,0,0,.35)!important;border:0!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
    'html body #sticker-sheet .sticker-panel{background:var(--sf2,#fff)!important;color:var(--tx,#111827)!important;height:62vh;max-height:62vh;overflow-y:auto;overflow-x:hidden;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 12px);border-radius:20px 20px 0 0;-webkit-overflow-scrolling:touch;box-shadow:0 -6px 24px rgba(0,0,0,.18)}',
    '#sticker-sheet .sticker-panel::before{content:"";display:block;flex:0 0 auto;width:40px;height:4px;border-radius:4px;background:currentColor;opacity:.22;margin:8px auto 0}',
    '#sticker-sheet.stk-lib-on .sticker-panel{height:62vh!important;max-height:62vh!important}',
    '#sticker-sheet .sticker-head{position:sticky;top:0;z-index:3;order:0;background:inherit;margin:0;padding:8px 0;gap:6px}',
    '#sticker-sheet .sticker-head h3{font-size:16px;font-weight:800}',
    '#sticker-sheet .sticker-btn{background:var(--sf2,rgba(0,0,0,.07))!important;color:var(--tx,#111827)!important;font-weight:700}',
    '#sticker-sheet .sticker-btn.primary{background:var(--amber,#FFB800)!important;color:#091A4B!important}',
    '#sticker-sheet .pn-ico{width:36px;height:36px;padding:0;display:inline-flex;align-items:center;justify-content:center;font-size:16px;line-height:1}',
    '#sticker-sheet #sticker-manage-btn,#sticker-sheet .sticker-head .sticker-btn.primary{display:inline-flex!important}',
    '#sticker-sheet #stk-tabs{display:none!important}',
    '#sticker-sheet #stk-lib{display:contents!important}',
    '#sticker-sheet .stk-bar{display:none;order:1;margin:0 0 6px}',
    '#sticker-sheet.pn-search .stk-bar{display:flex}',
    '#sticker-sheet .stk-row,#sticker-sheet #stk-random,#sticker-sheet .stk-meta,#sticker-sheet .stk-hint,#sticker-sheet .stk-badge,#sticker-sheet .stk-cap{display:none!important}',
    '#sticker-sheet .stk-search{background:var(--sf2,rgba(0,0,0,.07))!important;color:var(--tx,#111827)!important}',
    '#sticker-sheet .stk-search::placeholder{color:var(--tx,#111827);opacity:.5}',
    '#sticker-sheet .stk-clear{color:var(--tx,#111827)!important}',
    '#sticker-sheet .pn-lab{order:2;font-size:12px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;opacity:.55;padding:8px 2px 6px}',
    '#sticker-sheet .pn-lab.pn-lab2{order:4}',
    '#sticker-sheet #sticker-grid{order:3;display:grid!important}',
    '#sticker-sheet #stk-grid{order:5}',
    '#sticker-sheet .sticker-grid,#sticker-sheet .stk-grid{flex:none!important;min-height:0;overflow:visible!important;grid-template-columns:repeat(5,1fr)!important;gap:4px!important}',
    '#sticker-sheet .sticker-item,#sticker-sheet .stk-item{background:transparent!important;padding:3px;border-radius:12px}',
    '#sticker-sheet .sticker-item:active,#sticker-sheet .stk-item:active{background:var(--sf2,rgba(0,0,0,.08))!important}',
    '#sticker-sheet .stk-item img{aspect-ratio:1}',
    '#sticker-sheet .sticker-empty,#sticker-sheet .stk-empty{font-size:12px;opacity:.7;padding:14px 6px}',
    '#sticker-sheet.pn-searching .pn-lab1,#sticker-sheet.pn-searching #sticker-grid{display:none!important}'
  ].join('\n');
  var st = document.createElement('style');
  st.id = 'pesaner-ux-css';
  st.textContent = css;
  document.head.appendChild(st);

  /* ========================= 1) TYPING INDICATOR ========================= */
  var FB_VER = '10.12.5';
  var CFG = {
    apiKey: 'AIzaSyCVrVcLvFvVqJnduIFj-tVqjZE1or4D1Vc',
    authDomain: 'pesaner-996bc.firebaseapp.com',
    databaseURL: 'https://pesaner-996bc-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'pesaner-996bc',
    appId: '1:1030452407807:web:7d2b21f75953540046cbca'
  };
  var SEND_EVERY = 2500;   // ms: jeda minimal antar penulisan saat terus mengetik
  var IDLE_STOP = 3500;    // ms: berhenti mengetik -> hapus status
  var FRESH = 6500;        // ms: status dianggap kedaluwarsa

  var db = null, dbP = null, offset = 0;
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function getDb() {
    if (db) return Promise.resolve(db);
    if (dbP) return dbP;
    var ver = (window.firebase && firebase.SDK_VERSION) || FB_VER;
    var base = 'https://www.gstatic.com/firebasejs/' + ver + '/';
    var p = Promise.resolve();
    if (!window.firebase) p = loadScript(base + 'firebase-app-compat.js');
    p = p.then(function () { if (!firebase.database) return loadScript(base + 'firebase-database-compat.js'); });
    dbP = p.then(function () {
      var app;
      try { app = firebase.app('pn-typing'); } catch (e) { app = firebase.initializeApp(CFG, 'pn-typing'); }
      db = app.database();
      db.ref('.info/serverTimeOffset').on('value', function (s) { offset = s.val() || 0; });
      return db;
    }).catch(function () { dbP = null; db = null; return null; });
    return dbP;
  }

  function safe(s) { return String(s).toLowerCase().replace(/[.#$\[\]\/]/g, '_'); }

  /* konteks thread yang sedang terbuka */
  function ctx() {
    try {
      var me = currentUser && currentUser.username;
      if (!me) return null;
      var cv = $('chat-thread-view'), gv = $('group-thread-view');
      if (cv && !cv.classList.contains('hidden') && activeChatUsername) {
        return { kind: 'chat', me: safe(me), meName: String(me),
          room: 'dm_' + [safe(me), safe(activeChatUsername)].sort().join('__') };
      }
      if (gv && !gv.classList.contains('hidden') && activeGroupId) {
        return { kind: 'group', me: safe(me), meName: String(me), room: 'g_' + safe(activeGroupId) };
      }
    } catch (e) {}
    return null;
  }

  /* ---- pengirim ---- */
  var myRef = null, active = false, sentAt = 0, idleT = 0, sendCtx = null;
  function stopTyping() {
    clearTimeout(idleT);
    if (!active) return;
    active = false; sentAt = 0;
    if (myRef) { try { myRef.remove(); } catch (e) {} }
  }
  function ping(c) {
    getDb().then(function (d) {
      if (!d || !active) return;
      var r = d.ref('typing/' + c.room + '/' + c.me);
      if (!myRef || myRef.toString() !== r.toString()) {
        if (myRef) { try { myRef.remove(); } catch (e) {} }
        myRef = r;
        r.onDisconnect().remove();
      }
      r.set({ t: firebase.database.ServerValue.TIMESTAMP, n: c.meName }).catch(function () {});
    });
  }
  function onInput(e) {
    var id = e.target && e.target.id;
    if (id !== 'chat-input' && id !== 'group-input') return;
    var c = ctx();
    if (!c || (id === 'chat-input') !== (c.kind === 'chat')) return;
    if (!e.target.value.trim()) { stopTyping(); return; }
    sendCtx = c; active = true;
    var now = Date.now();
    if (now - sentAt > SEND_EVERY) { sentAt = now; ping(c); }
    clearTimeout(idleT);
    idleT = setTimeout(stopTyping, IDLE_STOP);
  }
  document.addEventListener('input', onInput, true);
  document.addEventListener('focusout', function (e) {
    var id = e.target && e.target.id;
    if (id === 'chat-input' || id === 'group-input') stopTyping();
  }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stopTyping(); });

  /* ---- penerima ---- */
  var curRoom = '', curCtx = null, lRef = null, lFn = null, map = {}, shown = {};
  function detach() {
    if (lRef && lFn) { try { lRef.off('value', lFn); } catch (e) {} }
    lRef = null; lFn = null;
  }
  function attach(c) {
    getDb().then(function (d) {
      if (!d || curRoom !== c.room) return;
      lRef = d.ref('typing/' + c.room);
      lFn = lRef.on('value', function (s) { map = s.val() || {}; render(); });
    });
  }
  function bubbleEl(kind) {
    var id = 'pn-typing-' + kind, el = $(id);
    if (el) return el;
    var msgs = $(kind + '-messages');
    if (!msgs || !msgs.parentNode) return null;
    el = document.createElement('div');
    el.id = id; el.hidden = true;
    el.className = 'chat-bubble-row them pn-typing';
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<div class="chat-bubble-wrap"><span class="pn-typing-name"></span>' +
      '<div class="chat-bubble them" role="status" aria-label="Sedang mengetik"><i class="pn-dot"></i><i class="pn-dot"></i><i class="pn-dot"></i></div></div>';
    msgs.parentNode.insertBefore(el, msgs.nextSibling);
    return el;
  }
  function setHeader(kind, names) {
    var el = $(kind === 'chat' ? 'chat-thread-username' : 'group-thread-member-count');
    if (!el) return;
    if (names.length) {
      if (el.dataset.pnOrig === undefined) el.dataset.pnOrig = el.textContent;
      var txt = kind === 'chat' ? 'mengetik…' :
        (names.length > 2 ? names.length + ' orang' : names.join(', ')) + ' mengetik…';
      if (el.textContent !== txt) el.textContent = txt;
      el.classList.add('pn-typing-text');
    } else if (el.dataset.pnOrig !== undefined) {
      el.textContent = el.dataset.pnOrig;
      delete el.dataset.pnOrig;
      el.classList.remove('pn-typing-text');
    }
  }
  function setBubble(kind, names) {
    var el = bubbleEl(kind);
    if (!el) return;
    var show = names.length > 0;
    if (show === !el.hidden) {
      if (show && kind === 'group') el.querySelector('.pn-typing-name').textContent = names.join(', ');
      return;
    }
    var sc = $(kind + '-scroll');
    var near = true;
    try { near = !sc || threadNearBottom(sc, 140); } catch (e) {}
    if (kind === 'group') el.querySelector('.pn-typing-name').textContent = names.join(', ');
    el.hidden = !show;
    if (show && near) { try { scrollThreadToBottom(kind, true); } catch (e) {} }
  }
  function render() {
    var c = curCtx;
    if (!c) return;
    var now = Date.now() + offset, names = [];
    Object.keys(map || {}).forEach(function (k) {
      if (k === c.me) return;
      var v = map[k];
      if (v && v.t && now - v.t < FRESH) names.push(String(v.n || k));
    });
    setHeader(c.kind, names);
    setBubble(c.kind, names);
  }
  function resetUI() {
    ['chat', 'group'].forEach(function (k) {
      setHeader(k, []);
      var el = $('pn-typing-' + k); if (el) el.hidden = true;
    });
  }
  setInterval(function () {
    var c = ctx(), key = c ? c.room : '';
    if (key !== curRoom) {
      detach(); stopTyping();
      resetUI();
      curRoom = key; curCtx = c; map = {};
      if (c) attach(c);
    }
    if (active) {
      var inp = curCtx && $(curCtx.kind + '-input');
      if (!inp || !inp.value.trim()) stopTyping();   // pesan terkirim / input dikosongkan
    }
    render();
  }, 500);

  /* ========================= 2) PANEL STIKER SIMPEL ========================= */
  function initSticker() {
    var sheet = $('sticker-sheet');
    if (!sheet || sheet.dataset.pnInit) return;
    sheet.dataset.pnInit = '1';

    var head = sheet.querySelector('.sticker-head');
    var title = head.querySelector('h3');
    var add = head.querySelector('.sticker-btn.primary');
    if (add) { add.textContent = '+'; add.classList.add('pn-ico'); add.setAttribute('aria-label', 'Tambah stiker'); add.title = 'Tambah stiker'; }
    var close = head.querySelector('[aria-label="Tutup"]');
    if (close) close.classList.add('pn-ico');

    var sb = document.createElement('button');
    sb.type = 'button'; sb.id = 'pn-stk-search-btn';
    sb.className = 'sticker-btn pn-ico';
    sb.setAttribute('aria-label', 'Cari stiker'); sb.textContent = '🔍';
    head.insertBefore(sb, title.nextSibling);
    sb.addEventListener('click', function () {
      var on = sheet.classList.toggle('pn-search');
      var inp = $('stk-search');
      if (!inp) return;
      if (on) { inp.focus(); }
      else { inp.value = ''; inp.dispatchEvent(new Event('input')); }
    });

    var g1 = $('sticker-grid'), g2 = $('stk-grid');
    if (g1) { var l1 = document.createElement('div'); l1.className = 'pn-lab pn-lab1'; l1.textContent = 'Koleksiku'; g1.parentNode.insertBefore(l1, g1); }
    if (g2) { var l2 = document.createElement('div'); l2.className = 'pn-lab pn-lab2'; l2.textContent = 'Stiker Monster'; g2.parentNode.insertBefore(l2, g2); }

    var inp = $('stk-search');
    if (inp) {
      inp.placeholder = 'Cari stiker…';
      inp.addEventListener('input', function () { sheet.classList.toggle('pn-searching', !!inp.value.trim()); });
    }

    var prev = window.openStickerSheet;
    window.openStickerSheet = function () {
      var r = prev.apply(this, arguments);
      sheet.classList.remove('pn-search', 'pn-searching');
      try { window.stkSetTab('lib'); } catch (e) {}   // membangun & merender Stiker Monster (sekali)
      var i = $('stk-search');
      if (i && i.value) { i.value = ''; i.dispatchEvent(new Event('input')); }
      return r;
    };
  }

  /* ========================= 3) RENDER PESAN INKREMENTAL (lebih ringan) =========================
   * Sebelumnya setiap polling yang mengubah satu pesan menulis ulang SELURUH daftar (innerHTML):
   * semua gambar/stiker/video dibuat ulang dan berkedip. Sekarang hanya baris yang berubah diganti,
   * dan pesan baru ditambahkan di akhir. Bila struktur tak cocok, jatuh ke perilaku asli.
   */
  (function () {
    var orig = window.attSetMessagesHtml;
    if (typeof orig !== 'function') return;
    var M = '<div class="chat-bubble-row';
    function split(html) {
      if (!html) return [];
      if (html.lastIndexOf(M, 0) !== 0) return null;
      var parts = html.split(M), out = [];
      for (var i = 1; i < parts.length; i++) out.push(M + parts[i]);
      return out;
    }
    function rowEl(html) {
      var t = document.createElement('template');
      t.innerHTML = html;
      return t.content.firstElementChild;
    }
    window.attSetMessagesHtml = function (container, html) {
      try {
        if (container._attHtml === html) return;
        var prev = container._pnRows, rows = split(html);
        if (prev && rows && rows.length >= prev.length && prev.length &&
            container.children.length === prev.length) {
          var changed = [];
          for (var i = 0; i < prev.length; i++) if (prev[i] !== rows[i]) changed.push(i);
          if (changed.length <= Math.max(3, prev.length * 0.4)) {
            var ok = true, repl = [];
            for (var k = 0; k < changed.length; k++) {
              var el = rowEl(rows[changed[k]]);
              if (!el) { ok = false; break; }
              repl.push(el);
            }
            if (ok) {
              for (var j = 0; j < changed.length; j++) container.replaceChild(repl[j], container.children[changed[j]]);
              if (rows.length > prev.length) container.insertAdjacentHTML('beforeend', rows.slice(prev.length).join(''));
              if (container.children.length === rows.length) {
                container._attHtml = html; container._pnRows = rows;
                return;
              }
            }
          }
        }
      } catch (e) { /* jatuh ke jalur asli */ }
      orig(container, html);
      container._pnRows = split(html);
    };
  })();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSticker);
  else initSticker();
})();
