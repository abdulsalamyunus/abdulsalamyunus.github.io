
(function () {
  'use strict';
  /* ---------- i18n (ditambahkan ke kamus yang sudah ada) ---------- */
  Object.assign(I18N.id, {
    rem_title:'Pengingat', rem_sub:'Tersimpan di perangkat (IndexedDB)', rem_add:'+ Baru', rem_set_here:'Set pengingat',
    rem_new:'Pengingat Baru', rem_f_title:'Judul pengingat', rem_ph_title:'Contoh: Balas pesan Budi',
    rem_f_date:'Tanggal', rem_f_time:'Jam', rem_f_repeat:'Ulangi', rem_once:'Sekali', rem_daily:'Setiap hari', rem_weekly:'Setiap minggu',
    rem_f_cat:'Kategori', rem_cat_chat:'Chat', rem_cat_focus:'Fokus', rem_cat_health:'Kesehatan', rem_cat_water:'Minum', rem_cat_other:'Lainnya',
    rem_linked:'Terkait chat:', rem_save:'Simpan Pengingat', rem_f_all:'Semua', rem_f_pending:'Aktif', rem_f_done:'Selesai',
    rem_empty:'Belum ada pengingat. Buka chat lalu tap ikon alarm, atau tekan + Baru.',
    rem_saved:'Pengingat disimpan ⏰', rem_deleted:'Pengingat dihapus', rem_completed:'Pengingat selesai ✅',
    rem_past:'Waktu sudah lewat, pilih waktu yang akan datang', rem_need_title:'Judul pengingat wajib diisi', rem_need_time:'Tanggal dan jam wajib diisi',
    rem_db_fail:'Gagal mengakses IndexedDB', rem_due:'⏰ Waktunya!', rem_open_chat:'Buka chat', rem_dismiss:'Tutup',
    rem_late:'terlewat', rem_next:'Berikutnya', rem_fired:'sudah berbunyi', rem_today:'Hari ini', rem_tomorrow:'Besok',
    rem_every_day:'Setiap hari', rem_every_week:'Setiap minggu'
  });
  Object.assign(I18N.en, {
    rem_title:'Reminders', rem_sub:'Stored on this device (IndexedDB)', rem_add:'+ New', rem_set_here:'Set reminder',
    rem_new:'New Reminder', rem_f_title:'Reminder title', rem_ph_title:'e.g. Reply to Budi',
    rem_f_date:'Date', rem_f_time:'Time', rem_f_repeat:'Repeat', rem_once:'Once', rem_daily:'Every day', rem_weekly:'Every week',
    rem_f_cat:'Category', rem_cat_chat:'Chat', rem_cat_focus:'Focus', rem_cat_health:'Health', rem_cat_water:'Hydration', rem_cat_other:'Other',
    rem_linked:'Linked chat:', rem_save:'Save Reminder', rem_f_all:'All', rem_f_pending:'Active', rem_f_done:'Done',
    rem_empty:'No reminders yet. Open a chat and tap the alarm icon, or press + New.',
    rem_saved:'Reminder saved ⏰', rem_deleted:'Reminder deleted', rem_completed:'Reminder completed ✅',
    rem_past:'That time has passed, pick a future time', rem_need_title:'Reminder title is required', rem_need_time:'Date and time are required',
    rem_db_fail:'Failed to access IndexedDB', rem_due:'⏰ Time is up!', rem_open_chat:'Open chat', rem_dismiss:'Dismiss',
    rem_late:'missed', rem_next:'Next', rem_fired:'already fired', rem_today:'Today', rem_tomorrow:'Tomorrow',
    rem_every_day:'Every day', rem_every_week:'Every week'
  });

  /* ---------- IndexedDB (DB terpisah, tidak mengubah PesanerMonsterDB) ---------- */
  const DB_NAME = 'PesanerRemindersDB', DB_VER = 1, ST = 'reminders';
  let dbp = null;
  function openDB() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error('IndexedDB tidak tersedia'));
      const r = indexedDB.open(DB_NAME, DB_VER);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains(ST)) {
          const o = db.createObjectStore(ST, { keyPath: 'id', autoIncrement: true });
          o.createIndex('username', 'username', { unique: false });
        }
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    dbp.catch(() => { dbp = null; });
    return dbp;
  }
  function run(mode, fn) {
    return openDB().then(db => new Promise((res, rej) => {
      const tx = db.transaction(ST, mode);
      const q = fn(tx.objectStore(ST));
      tx.oncomplete = () => res(q ? q.result : undefined);
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error);
    }));
  }
  const dbAddR = r => run('readwrite', s => s.add(r));
  const dbPutR = r => run('readwrite', s => s.put(r));
  const dbDelR = id => run('readwrite', s => s.delete(id));
  const dbMine = u => run('readonly', s => s.index('username').getAll(IDBKeyRange.only(u))).then(x => x || []);
  // Baca-ubah-tulis atomik (aman jika pesaner terbuka di beberapa tab)
  function claim(id, fn) {
    return openDB().then(db => new Promise((res, rej) => {
      const tx = db.transaction(ST, 'readwrite'), s = tx.objectStore(ST), g = s.get(id);
      let ok = false, rec = null;
      g.onsuccess = () => { rec = g.result; if (rec && fn(rec)) { s.put(rec); ok = true; } };
      tx.oncomplete = () => res(ok ? rec : null);
      tx.onerror = () => rej(tx.error);
    }));
  }

  /* ---------- Helpers ---------- */
  const $ = id => document.getElementById(id);
  const p2 = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const locale = () => (currentLang === 'en' ? 'en-US' : 'id-ID');
  const uname = () => (typeof currentUser !== 'undefined' && currentUser && currentUser.username) || null;
  function dueOn(r, day) {
    const [y, m, d] = day.split('-').map(Number), [h, mi] = r.time.split(':').map(Number);
    return new Date(y, m - 1, d, h, mi, 0, 0);
  }
  const weekdayOf = day => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };
  function nextOccurrence(r, now) {
    if (r.repeat === 'once') return dueOn(r, r.date);
    for (let i = 0; i < 8; i++) {
      const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const ds = ymd(day);
      if (ds < r.date) continue;
      if (r.repeat === 'weekly' && day.getDay() !== weekdayOf(r.date)) continue;
      const due = dueOn(r, ds);
      if (due >= now || (i === 0 && r.lastFired !== ds && now - due < 10 * 60000)) return due;
    }
    return dueOn(r, r.date);
  }
  function fmtWhen(d, now) {
    const t = p2(d.getHours()) + ':' + p2(d.getMinutes());
    const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()), b = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = Math.round((b - a) / 86400000);
    if (diff === 0) return window.t('rem_today') + ' ' + t;
    if (diff === 1) return window.t('rem_tomorrow') + ' ' + t;
    return d.toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + t;
  }
  const CATS = [
    { k: 'chat', e: '💬', l: 'rem_cat_chat' }, { k: 'focus', e: '🎯', l: 'rem_cat_focus' },
    { k: 'health', e: '💊', l: 'rem_cat_health' }, { k: 'water', e: '💧', l: 'rem_cat_water' }, { k: 'other', e: '✨', l: 'rem_cat_other' }
  ];
  const catOf = k => CATS.find(c => c.k === k) || CATS[4];

  /* ---------- Bunyi & notifikasi ---------- */
  let actx = null;
  function chime() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const now = actx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(f, now + i * 0.1);
        g.gain.setValueAtTime(0.22, now + i * 0.1);
        g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(now + i * 0.1); o.stop(now + i * 0.1 + 0.22);
      });
    } catch (e) {}
  }
  function banner(r, late) {
    const wrap = $('rem-banner-wrap'); if (!wrap) return;
    const c = catOf(r.category), el = document.createElement('div');
    el.className = 'rem-banner';
    el.innerHTML = '<div class="flex items-start gap-3"><div style="font-size:26px;line-height:1">' + c.e + '</div><div class="flex-1 min-w-0">' +
      '<p class="text-xs font-bold" style="color:#FFD76A">' + escHtml(t('rem_due')) + (late ? ' · ' + escHtml(t('rem_late')) : '') + ' · ' + escHtml(r.time) + '</p>' +
      '<p class="font-bold text-sm" style="overflow-wrap:anywhere">' + escHtml(r.title) + '</p>' +
      (r.chatName ? '<p class="text-xs opacity-80 truncate">💬 ' + escHtml(r.chatName) + '</p>' : '') +
      '</div></div><div class="flex gap-2 mt-3 justify-end"></div>';
    const row = el.lastChild;
    if (r.chatKey) {
      const b = document.createElement('button'); b.className = 'btn-primary text-xs py-1.5 px-3'; b.textContent = t('rem_open_chat');
      b.onclick = () => { el.remove(); openLinked(r); }; row.appendChild(b);
    }
    const x = document.createElement('button'); x.className = 'btn-outline text-xs py-1.5 px-3'; x.textContent = t('rem_dismiss');
    x.onclick = () => el.remove(); row.appendChild(x);
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 30000);
  }
  function systemNotify(r) {
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        var _nt = 'Pesaner ⏰ ' + r.title, _no = { body: r.chatName ? ('💬 ' + r.chatName + ' · ' + r.time) : r.time, tag: 'rem-' + (r.id || r.title), data: r.chatKey ? { chatType: r.chatType, chatKey: r.chatKey, chatName: r.chatName } : { tab: 'chat' } };
        if (typeof window.pwaNotify === 'function') window.pwaNotify(_nt, _no); else new Notification(_nt, _no);
      }
    } catch (e) {}
  }
  function openLinked(r) {
    remClosePanel();
    try {
      switchTab('chat');
      if (r.chatType === 'group') openGroupThread(r.chatKey, r.chatName || '');
      else openChatThread(r.chatKey, r.chatName || r.chatKey, '');
    } catch (e) {}
  }

  /* ---------- Penjadwal ---------- */
  async function check() {
    const u = uname(); if (!u) return;
    let list; try { list = await dbMine(u); } catch (e) { return; }
    const now = new Date(), today = ymd(now);
    for (const r of list) {
      if (r.status !== 'pending') continue;
      let late = false, due = false;
      if (r.repeat === 'once') {
        if (r.fired) continue;
        const d = dueOn(r, r.date);
        if (now >= d) { due = true; late = now - d > 5 * 60000; }
      } else {
        if (today < r.date || r.lastFired === today) continue;
        if (r.repeat === 'weekly' && weekdayOf(r.date) !== now.getDay()) continue;
        const d = dueOn(r, today);
        if (now >= d && now - d < 10 * 60000) due = true;
      }
      if (!due) continue;
      let got = null;
      try {
        got = await claim(r.id, rec => {
          if (rec.status !== 'pending') return false;
          if (rec.repeat === 'once') { if (rec.fired) return false; rec.fired = true; rec.firedAt = Date.now(); }
          else { if (rec.lastFired === today) return false; rec.lastFired = today; }
          return true;
        });
      } catch (e) {}
      if (got) { chime(); banner(got, late); systemNotify(got); }
    }
    refreshBadge(list); if (panelOpen()) renderList();
  }

  /* ---------- Badge ---------- */
  async function refreshBadge(list) {
    const b = $('rem-list-badge'); if (!b) return;
    const u = uname(); let n = 0;
    if (u) { try { list = list || await dbMine(u); n = list.filter(r => r.status === 'pending' && !(r.repeat === 'once' && r.fired)).length; } catch (e) {} }
    b.textContent = n > 99 ? '99+' : n; b.style.display = n > 0 ? 'flex' : 'none';
  }

  /* ---------- Panel daftar ---------- */
  let filter = 'all';
  const panelOpen = () => !$('rem-panel-modal').classList.contains('hidden');
  async function renderList() {
    const u = uname(), box = $('rem-list'); if (!u || !box) return;
    let list = []; try { list = await dbMine(u); } catch (e) { showToast(t('rem_db_fail'), 'error'); }
    $('rem-count-all').textContent = list.length;
    const now = new Date();
    list = list.filter(r => filter === 'all' ? true : r.status === filter);
    list.sort((a, b) => (a.status === 'completed') - (b.status === 'completed') || nextOccurrence(a, now) - nextOccurrence(b, now));
    if (!list.length) {
      box.innerHTML = '<div class="text-center py-10 text-on-surface-muted"><span class="material-symbols-outlined" style="font-size:44px;opacity:.5">alarm_off</span><p class="text-sm mt-2">' + escHtml(t('rem_empty')) + '</p></div>';
      refreshBadge(); return;
    }
    box.innerHTML = list.map(r => {
      const done = r.status === 'completed', c = catOf(r.category);
      let when;
      if (r.repeat === 'daily') when = t('rem_every_day') + ' · ' + r.time;
      else if (r.repeat === 'weekly') when = t('rem_every_week') + ' · ' + new Date(2024, 0, 7 + weekdayOf(r.date)).toLocaleDateString(locale(), { weekday: 'long' }) + ' ' + r.time;
      else when = fmtWhen(dueOn(r, r.date), now);
      if (r.repeat === 'once' && r.fired) when += ' · ' + t('rem_fired');
      else if (!done && r.repeat !== 'once') when += ' · ' + t('rem_next') + ': ' + fmtWhen(nextOccurrence(r, now), now);
      return '<div class="rem-card ' + (done ? 'done' : '') + '" data-id="' + r.id + '">' +
        '<button class="rem-check ' + (done ? 'on' : '') + '" data-act="toggle">' + (done ? '<span class="material-symbols-outlined" style="font-size:18px;font-weight:700">check</span>' : '') + '</button>' +
        '<div class="flex-1 min-w-0"><p class="rem-t font-bold text-sm" style="overflow-wrap:anywhere">' + escHtml(r.title) + '</p>' +
        '<p class="text-xs opacity-80">' + c.e + ' ' + escHtml(t(c.l)) + ' · ' + escHtml(when) + '</p>' +
        (r.chatKey ? '<p class="text-xs mt-0.5"><a href="#" data-act="open" style="color:#FFD76A">💬 ' + escHtml(r.chatName || r.chatKey) + '</a></p>' : '') +
        '</div><button class="rem-ico" data-act="del"><span class="material-symbols-outlined" style="font-size:20px">delete</span></button></div>';
    }).join('');
    refreshBadge();
  }
  $('rem-list').addEventListener('click', async e => {
    const a = e.target.closest('[data-act]'); if (!a) return; e.preventDefault();
    const id = Number(a.closest('.rem-card').dataset.id);
    try {
      if (a.dataset.act === 'del') { await dbDelR(id); showToast(t('rem_deleted')); }
      else if (a.dataset.act === 'toggle') {
        const rec = await claim(id, r => { r.status = r.status === 'completed' ? 'pending' : 'completed'; return true; });
        if (rec && rec.status === 'completed') showToast(t('rem_completed'));
      } else if (a.dataset.act === 'open') {
        const list = await dbMine(uname()); const r = list.find(x => x.id === id); if (r) openLinked(r); return;
      }
    } catch (err) { showToast(t('rem_db_fail'), 'error'); }
    renderList();
  });
  $('rem-filters').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f;
    $('rem-filters').querySelectorAll('.rem-chip').forEach(x => x.classList.toggle('on', x === b));
    renderList();
  });
  window.remOpenPanel = function () { $('rem-panel-modal').classList.remove('hidden'); renderList(); };
  window.remClosePanel = function () { $('rem-panel-modal').classList.add('hidden'); };

  /* ---------- Form ---------- */
  let ctx = null, selCat = 'chat';
  function drawCats() {
    $('rem-cats').innerHTML = CATS.map(c => '<button type="button" class="rem-chip ' + (c.k === selCat ? 'on' : '') + '" data-k="' + c.k + '">' + c.e + ' ' + escHtml(t(c.l)) + '</button>').join('');
  }
  $('rem-cats').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; selCat = b.dataset.k; drawCats(); });
  function drawCtx() {
    const box = $('rem-ctx');
    if (ctx) { $('rem-ctx-name').textContent = ctx.name || ctx.key; box.classList.remove('hidden'); box.classList.add('flex'); }
    else { box.classList.add('hidden'); box.classList.remove('flex'); }
  }
  window.remUnlinkCtx = function () { ctx = null; drawCtx(); };
  window.remOpenForm = function (context, prefill) {
    ctx = context || null; selCat = ctx ? 'chat' : 'other';
    const d = new Date(Date.now() + 30 * 60000);
    $('rem-title-input').value = prefill || '';
    $('rem-date-input').value = ymd(d);
    $('rem-time-input').value = p2(d.getHours()) + ':' + p2(d.getMinutes());
    $('rem-repeat-input').value = 'once';
    drawCats(); drawCtx();
    $('rem-form-modal').classList.remove('hidden');
    setTimeout(() => $('rem-title-input').focus(), 50);
  };
  window.remCloseForm = function () { $('rem-form-modal').classList.add('hidden'); };
  window.remOpenFormFromChat = function () {
    let c = null, pre = '';
    const gv = $('group-thread-view');
    try {
      if (gv && !gv.classList.contains('hidden') && activeGroupId) c = { type: 'group', key: activeGroupId, name: activeGroupName };
      else if (activeChatUsername) {
        c = { type: 'user', key: activeChatUsername, name: activeChatName };
        const inp = $('chat-input'); if (inp && inp.value.trim()) pre = inp.value.trim().slice(0, 120);
      }
    } catch (e) {}
    remOpenForm(c, pre);
  };
  window.remSave = async function () {
    const u = uname(); if (!u) return;
    const title = $('rem-title-input').value.trim(), date = $('rem-date-input').value, time = $('rem-time-input').value, repeat = $('rem-repeat-input').value;
    if (!title) return showToast(t('rem_need_title'), 'error');
    if (!date || !time) return showToast(t('rem_need_time'), 'error');
    const rec = { username: u, title, date, time, repeat, category: selCat, status: 'pending', fired: false, lastFired: null,
      chatType: ctx ? ctx.type : null, chatKey: ctx ? ctx.key : null, chatName: ctx ? ctx.name : null, createdAt: new Date().toISOString() };
    if (repeat === 'once' && dueOn(rec, date) <= new Date()) return showToast(t('rem_past'), 'error');
    try { await dbAddR(rec); } catch (e) { return showToast(t('rem_db_fail'), 'error'); }
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    remCloseForm(); showToast(t('rem_saved'));
    renderList(); refreshBadge();
  };

  /* ---------- Sambungan ke aplikasi ---------- */
  const _setLang = window.setLang;
  if (typeof _setLang === 'function') window.setLang = function (l) { _setLang.apply(this, arguments); drawCats(); if (panelOpen()) renderList(); };

  let lastUser = null;
  setInterval(() => {
    const u = uname();
    if (u !== lastUser) { lastUser = u; filter = 'all'; remClosePanel(); remCloseForm(); refreshBadge(); }
    check();
  }, 15000);
  setTimeout(() => { lastUser = uname(); refreshBadge(); check(); }, 1500);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
})();
