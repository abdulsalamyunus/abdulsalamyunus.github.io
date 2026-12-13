/* ============================================================================
   andu OS — Google Drive MILIK TIAP PENGGUNA   ·   drive.js v3
   ----------------------------------------------------------------------------
   - Tiap pengguna menekan "Hubungkan" di Pengaturan dan login dengan akun
     Google MEREKA SENDIRI (Google Identity Services). Data masuk ke Drive
     pengguna itu: Drive > andu OS > Berkas / Galeri.
   - Izin minimal: drive.file -> andu OS hanya melihat berkas yang ia buat sendiri.
   - Tidak ada server perantara; token hanya ada di peramban pengguna.
   - Menghapus item di Galeri TIDAK menghapus salinan di Drive.

   PASANG (sekali, oleh pemilik situs — pengguna lain tidak perlu apa-apa):
     1. console.cloud.google.com -> buat proyek -> aktifkan "Google Drive API".
     2. OAuth consent screen: External, tambahkan scope .../auth/drive.file
        dan .../auth/userinfo.email (non-sensitif), lalu "Publish app".
     3. Credentials -> Create OAuth client ID -> Web application.
        Authorized JavaScript origins: https://os.andu.my.id
     4. Salin Client ID ke CLIENT_ID di bawah (atau set window.ANDU_GOOGLE_CLIENT_ID).
   ============================================================================ */
(function (W) {
  'use strict';

  var CLIENT_ID = '673077820635-id1a7tpnhms4o72acii8v0repopjeeo2.apps.googleusercontent.com';
  if (W.ANDU_GOOGLE_CLIENT_ID) CLIENT_ID = W.ANDU_GOOGLE_CLIENT_ID;

  var SCOPE = 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email';
  var ROOT_NAME = 'andu OS';
  var AREAS = { berkas: 'Berkas', galeri: 'Galeri' };
  var LS_KEY = 'andu_drive_v1';
  var TK_KEY = 'andu_drive_tok';
  var MAX_MAP = 8000;
  var FOLDER = 'application/vnd.google-apps.folder';
  var API = 'https://www.googleapis.com/drive/v3/files';
  var FIELDS = 'id,name,mimeType,size,modifiedTime,createdTime,description,trashed,appProperties';
  var LEGACY_MEDIA = 'andu OS Media';   // folder cadangan Galeri versi sebelumnya — tetap dipakai agar cadangan lama tidak terpisah

  var tok = { value: '', exp: 0 };
  var gisP = null;
  var queue = [];
  // Siaran aktivitas selesai -> OS menampilkannya di Pusat Notifikasi (lintas iframe Berkas/Galeri/Kamera/Pengaturan)
  var bus = null; try { if ('BroadcastChannel' in W) bus = new BroadcastChannel('andu-drive-bus'); } catch (e) {}
  function announce(kind, d) { try { if (bus) bus.postMessage(Object.assign({ t: 'drive', kind: kind, ts: Date.now() }, d || {})); } catch (e) {} }
  var batch = { ok: 0, fail: 0 }, batchT = 0;
  function flushBatch() {
    clearTimeout(batchT);
    batchT = setTimeout(function () { if (batch.ok || batch.fail) announce('backup', { count: batch.ok, fail: batch.fail }); batch = { ok: 0, fail: 0 }; }, 1500);
  }
  var busy = false;
  var runtime = { pending: 0, done: 0, total: 0, error: '', needsReconnect: false, backing: false, restoring: false, restored: 0 };

  function configured() { return !!CLIENT_ID && CLIENT_ID.indexOf('ISI_CLIENT_ID') !== 0; }

  function load() {
    try { var s = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); if (s && typeof s === 'object') return s; } catch (e) {}
    return { on: false, auto: true, email: '', folders: {}, map: {}, last: 0 };
  }
  function save(s) { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {} }
  function emit() { try { W.dispatchEvent(new CustomEvent('andu-drive')); } catch (e) {} }

  function status() {
    var s = load();
    return {
      configured: configured(), connected: !!s.on, auto: s.auto !== false, email: s.email || '', last: s.last || 0,
      backed: Object.keys(s.map || {}).length, pending: runtime.pending, backing: runtime.backing, restoring: runtime.restoring,
      restored: runtime.restored, done: runtime.done, total: runtime.total, error: runtime.error, needsReconnect: runtime.needsReconnect,
      used: 0, limit: 0
    };
  }

  /* ----------------------------------------------------- login Google */
  function loadGIS() {
    if (W.google && W.google.accounts && W.google.accounts.oauth2) return Promise.resolve();
    if (gisP) return gisP;
    gisP = new Promise(function (res, rej) {
      var sc = document.createElement('script');
      sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.defer = true;
      sc.onload = function () { res(); };
      sc.onerror = function () { gisP = null; rej(authErr('Gagal memuat layanan Google. Periksa koneksi internet.')); };
      document.head.appendChild(sc);
    });
    return gisP;
  }
  function authErr(m) { var e = new Error(m); e.code = 'auth'; return e; }

  function setTok(v, ttl) {
    tok.value = v; tok.exp = v ? Date.now() + ttl * 1000 : 0;
    try { if (v) sessionStorage.setItem(TK_KEY, JSON.stringify(tok)); else sessionStorage.removeItem(TK_KEY); } catch (e) {}
  }
  function cachedTok() {
    if (!tok.value) { try { var t = JSON.parse(sessionStorage.getItem(TK_KEY) || 'null'); if (t && t.value) tok = t; } catch (e) {} }
    return tok.value && Date.now() < tok.exp - 60000 ? tok.value : '';
  }

  // prompt: 'consent' (pertama kali), '' (bila perlu), 'none' (tanpa UI)
  function requestToken(prompt) {
    return loadGIS().then(function () {
      return new Promise(function (res, rej) {
        var s = load();
        var tc = W.google.accounts.oauth2.initTokenClient({
          client_id: CLIENT_ID, scope: SCOPE, hint: s.email || undefined,
          callback: function (r) {
            if (r && r.access_token) { setTok(r.access_token, Number(r.expires_in) || 3600); res(r.access_token); }
            else rej(authErr((r && (r.error_description || r.error)) || 'Izin Google ditolak'));
          },
          error_callback: function (e) { rej(authErr(e && e.type === 'popup_closed' ? 'Jendela login Google ditutup' : ((e && e.message) || 'Login Google gagal'))); }
        });
        tc.requestAccessToken({ prompt: prompt });
      });
    });
  }
  function token(interactive) { var t = cachedTok(); return t ? Promise.resolve(t) : requestToken(interactive ? '' : 'none'); }

  /* ------------------------------------------------------- Drive REST */
  function api(url, opt, interactive, retried) {
    return token(interactive).then(function (t) {
      opt = opt || {};
      var o = Object.assign({}, opt); o.headers = Object.assign({ Authorization: 'Bearer ' + t }, opt.headers || {});
      return fetch(url, o);
    }).then(function (r) {
      if (r.status === 401 && !retried) { setTok('', 0); return api(url, opt, interactive, true); }
      if (r.status === 401) throw authErr('Sesi Google berakhir.');
      return r;
    });
  }
  function jsonOrThrow(r) {
    return r.text().then(function (t) {
      var j = {}; try { j = t ? JSON.parse(t) : {}; } catch (e) {}
      if (!r.ok) {
        var msg = (j.error && (j.error.message || j.error)) || ('HTTP ' + r.status);
        var err = new Error(String(msg)); err.status = r.status; throw err;
      }
      return j;
    });
  }
  function qv(s) { return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function url(path, params) {
    var q = []; for (var k in params) if (params[k] != null) q.push(k + '=' + encodeURIComponent(params[k]));
    return API + (path ? '/' + path : '') + (q.length ? '?' + q.join('&') : '');
  }
  function gj(path, params, opt) { return api(url(path, params), opt, false).then(jsonOrThrow); }

  function create(meta) {
    return gj('', { fields: FIELDS }, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(meta) });
  }
  function findFolder(name, parentId) {
    var q = "name='" + qv(name) + "' and mimeType='" + FOLDER + "' and trashed=false" + (parentId ? " and '" + parentId + "' in parents" : '');
    return gj('', { q: q, fields: 'files(id)', pageSize: 1 }).then(function (j) { return j.files && j.files[0] ? j.files[0].id : ''; });
  }
  function ensureFolder(name, parentId) {
    return findFolder(name, parentId).then(function (id) {
      return id || create({ name: name, mimeType: FOLDER, parents: parentId ? [parentId] : undefined }).then(function (c) { return c.id; });
    });
  }
  var areaP = {};
  // 'root'/kosong -> Drive > andu OS > <Berkas|Galeri>
  function areaId(area) {
    area = AREAS[area] ? area : 'berkas';
    var s = load(), f = s.folders || {};
    if (areaP[area]) return areaP[area];
    var known = f[area] || (area === 'galeri' ? s.folderId : '');
    var check = known
      ? gj(known, { fields: 'id,trashed' }).then(function (j) { return j.trashed ? '' : j.id; }, function () { return ''; })
      : Promise.resolve('');
    areaP[area] = check.then(function (id) {
      if (id) return id;
      if (area === 'galeri') return ensureFolder(LEGACY_MEDIA, null);
      return ensureFolder(ROOT_NAME, null).then(function (rid) { return ensureFolder(AREAS[area], rid); });
    }).then(function (id) {
      var s2 = load(); s2.folders = s2.folders || {}; s2.folders[area] = id; save(s2); return id;
    }, function (e) { delete areaP[area]; throw e; });
    return areaP[area];
  }
  function parentOf(p, area) { return (!p || p === 'root') ? areaId(area) : Promise.resolve(p); }

  function toItem(f, withDesc) {
    var folder = f.mimeType === FOLDER;
    var o = { id: f.id, name: f.name, folder: folder, mime: folder ? '' : f.mimeType, size: Number(f.size) || 0,
      mtime: Date.parse(f.modifiedTime) || 0, ctime: Date.parse(f.createdTime) || 0 };
    if (f.appProperties) o.app = f.appProperties;
    if (withDesc) o.desc = f.description || '';
    return o;
  }
  function listAll(q, withDesc) {
    var out = [];
    function next(pt) {
      return gj('', { q: q, fields: 'nextPageToken,files(' + FIELDS + ')', pageSize: 1000, pageToken: pt || null, orderBy: 'folder,name' }).then(function (j) {
        (j.files || []).forEach(function (f) { out.push(toItem(f, withDesc)); });
        if (j.nextPageToken && out.length < 3000) return next(j.nextPageToken);
        return { items: out, truncated: !!j.nextPageToken };
      });
    }
    return next(null);
  }

  /* -------------------------------------------- panggilan (dipakai Berkas) */
  var ACTIONS = {
    hello: function () {
      return Promise.all([
        api('https://www.googleapis.com/oauth2/v3/userinfo', {}, false).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        gj('../about', { fields: 'storageQuota' }).catch(function () { return {}; })
      ]).then(function (a) {
        var q = a[1].storageQuota || {};
        return { email: a[0].email || '', used: Number(q.usage) || 0, limit: Number(q.limit) || 0 };
      });
    },
    list: function (p) {
      var area = p.area || 'berkas';
      return parentOf(p.parent, area).then(function (pid) {
        return listAll("'" + pid + "' in parents and trashed=false", area === 'galeri').then(function (r) { r.parent = pid; return r; });
      });
    },
    trash_list: function () {
      return listAll('trashed=true', false).then(function (r) {
        r.items.forEach(function (i) { i.trashedAt = i.mtime; }); return { items: r.items };
      });
    },
    mkdir: function (p) {
      return parentOf(p.parent, p.area).then(function (pid) { return create({ name: p.name, mimeType: FOLDER, parents: [pid] }); })
        .then(function (f) { return { item: toItem(f) }; });
    },
    create_empty: function (p) {
      return parentOf(p.parent, p.area).then(function (pid) { return create({ name: p.name, mimeType: p.mime || 'text/plain', parents: [pid] }); })
        .then(function (f) { return { item: toItem(f) }; });
    },
    rename: function (p) {
      return gj(p.id, { fields: FIELDS }, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: p.name }) })
        .then(function (f) { return { item: toItem(f) }; });
    },
    move: function (p) {
      return parentOf(p.target, p.area).then(function (tid) {
        return seq(p.ids || [], function (id) {
          if (id === tid) return null;
          return gj(id, { fields: 'parents' }).then(function (cur) {
            var prm = { addParents: tid, removeParents: (cur.parents || []).join(','), fields: 'id' };
            return gj(id, prm, { method: 'PATCH' });
          });
        }).then(function (n) { return { moved: n }; });
      });
    },
    trash: function (p) { return flag(p.ids, true); },
    restore: function (p) { return flag(p.ids, false); },
    purge: function (p) {
      return seq(p.ids || [], function (id) { return api(url(id, {}), { method: 'DELETE' }, false).then(function (r) { if (!r.ok && r.status !== 404) return jsonOrThrow(r); }); })
        .then(function (n) { return { count: n }; });
    },
    write_text: function (p) {
      var text = String(p.text == null ? '' : p.text);
      return api('https://www.googleapis.com/upload/drive/v3/files/' + encodeURIComponent(p.id) + '?uploadType=media&fields=' + FIELDS, {
        method: 'PATCH', headers: { 'Content-Type': 'text/plain; charset=UTF-8' }, body: text
      }, false).then(jsonOrThrow).then(function (f) { return { item: toItem(f) }; });
    },
    thumb: function () { return Promise.resolve({ data: '' }); }
  };
  function seq(list, fn) {
    var n = 0;
    return list.reduce(function (p, x) { return p.then(function () { return fn(x); }).then(function () { n++; }); }, Promise.resolve()).then(function () { return n; });
  }
  function flag(ids, t) {
    return seq(ids || [], function (id) {
      return gj(id, { fields: 'id' }, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trashed: !!t }) });
    }).then(function (n) { return { count: n }; });
  }

  function call(action, params) {
    var fn = ACTIONS[action];
    if (!fn) return Promise.reject(new Error('Aksi tidak dikenal: ' + action));
    if (!configured()) return Promise.reject(new Error('Client ID Google belum diisi di drive.js'));
    if (!load().on) return Promise.reject(new Error('Google Drive belum terhubung. Buka Pengaturan.'));
    return Promise.resolve(fn(params || {})).then(function (r) { r = r || {}; r.ok = true; return r; });
  }
  function isAuthErr(e) { return !!e && (e.code === 'auth' || e.status === 401); }

  /* -------------------------------------------------- unggah & unduh blob */
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return u;
  }

  // o: { name, mime, parent, area, desc, dedupe, created, onProgress }
  function upload(blob, o) {
    o = o || {};
    var mime = o.mime || blob.type || 'application/octet-stream';
    return parentOf(o.parent, o.area).then(function (pid) {
      var dq = o.appId ? "appProperties has { key='anduId' and value='" + qv(o.appId) + "' } and trashed=false"
        : (o.dedupe ? "name='" + qv(o.name) + "' and '" + pid + "' in parents and trashed=false" : '');
      var dup = dq
        ? gj('', { q: dq, fields: 'files(id)', pageSize: 1 }).then(function (j) { return j.files && j.files[0] ? j.files[0].id : ''; })
        : Promise.resolve('');
      return dup.then(function (ex) {
        if (ex) return ex;
        var meta = { name: o.name, parents: [pid], mimeType: mime };
        if (o.desc) meta.description = String(o.desc).slice(0, 2000);
        if (o.appId) meta.appProperties = { anduId: String(o.appId), kind: String(o.kind || '') };
        if (o.created) { try { meta.createdTime = new Date(Number(o.created)).toISOString(); } catch (e) {} }
        if (blob.size === 0) return create(meta).then(function (c) { return c.id; });
        return api('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', {
          method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(blob.size) },
          body: JSON.stringify(meta)
        }, false).then(function (r) {
          if (!r.ok) return jsonOrThrow(r);
          var loc = r.headers.get('Location');
          if (!loc) throw new Error('Drive tidak memberi alamat unggah');
          return putXHR(loc, blob, mime, o.onProgress);
        }).then(function (j) { return j.id; });
      });
    });
  }
  function putXHR(loc, blob, mime, onProgress) {
    return new Promise(function (res, rej) {
      var x = new XMLHttpRequest();
      x.open('PUT', loc); x.setRequestHeader('Content-Type', mime);
      if (x.upload && onProgress) x.upload.onprogress = function (e) { if (e.lengthComputable) { try { onProgress(e.loaded, e.total); } catch (er) {} } };
      x.onload = function () {
        var j = {}; try { j = JSON.parse(x.responseText || '{}'); } catch (e) {}
        if (x.status >= 200 && x.status < 300) res(j); else { var er = new Error((j.error && j.error.message) || ('HTTP ' + x.status)); er.status = x.status; rej(er); }
      };
      x.onerror = function () { rej(new Error('Tidak bisa menjangkau Google Drive. Periksa koneksi internet.')); };
      x.send(blob);
    });
  }
  function download(id, size, o) {
    o = o || {};
    return api(url(id, { alt: 'media' }), {}, false).then(function (r) {
      if (!r.ok) return jsonOrThrow(r);
      return r.blob().then(function (b) {
        if (o.onProgress) { try { o.onProgress(b.size, b.size); } catch (e) {} }
        return o.mime && !b.type ? new Blob([b], { type: o.mime }) : b;
      });
    });
  }

  /* ---------------------------------------------------- Galeri: cadangan */
  function remember(id, driveId) {
    var s = load(); s.map = s.map || {}; s.map[id] = driveId; s.last = Date.now();
    var keys = Object.keys(s.map);
    if (keys.length > MAX_MAP) keys.slice(0, keys.length - MAX_MAP).forEach(function (k) { delete s.map[k]; });
    save(s);
  }

  function media() { return W.AnduMedia && W.AnduMedia._t; }

  function getRec(id) {
    var M = media();
    if (!M || !M.mAll) return Promise.resolve(null);
    return M.mAll().then(function (list) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; });
  }

  function extFor(rec) {
    var m = String(rec.mime || '');
    if (/png/.test(m)) return 'png'; if (/webp/.test(m)) return 'webp'; if (/gif/.test(m)) return 'gif';
    if (/mp4/.test(m)) return 'mp4'; if (/webm/.test(m)) return 'webm'; if (/quicktime/.test(m)) return 'mov';
    return rec.kind === 'video' ? 'webm' : 'jpg';
  }

  function backupOne(rec) {
    var name = rec.name || ('andu_' + rec.id + '.' + extFor(rec));
    var meta = JSON.stringify({ name: name, id: rec.id, kind: rec.kind || '', created: rec.created || 0, w: rec.w || 0, h: rec.h || 0, dur: rec.dur || 0, fav: !!rec.fav, src: rec.src || '' });
    return upload(rec.blob, { name: name, mime: rec.mime || rec.blob.type, area: 'galeri', desc: meta, dedupe: true, appId: rec.id, kind: rec.kind, created: rec.created });
  }

  function pump() {
    if (busy) return;
    busy = true; clearTimeout(batchT);
    (function next() {
      var s = load();
      if (!s.on || !queue.length) { busy = false; runtime.pending = queue.length; if (!queue.length) { runtime.backing = false; flushBatch(); } emit(); return; }
      var id = queue[0];
      runtime.pending = queue.length;
      if (s.map && s.map[id]) { queue.shift(); runtime.done++; return next(); }
      getRec(id).then(function (rec) {
        if (!rec || !rec.blob) return null;
        return backupOne(rec).then(function (driveId) { remember(id, driveId); runtime.done++; batch.ok++; runtime.error = ''; runtime.needsReconnect = false; });
      }).then(function () { queue.shift(); emit(); next(); })
        .catch(function (e) {
          if (isAuthErr(e)) {
            if (!runtime.needsReconnect) announce('auth');
            runtime.needsReconnect = true; runtime.error = 'Sesi Google berakhir — sambungkan ulang di Pengaturan.';
            busy = false; emit(); return;
          }
          if (e && /Tidak bisa menjangkau|Failed to fetch|NetworkError/i.test(String(e.message))) {   // offline: berhenti, coba lagi nanti
            runtime.error = 'Menunggu koneksi internet…'; busy = false; emit(); return;
          }
          runtime.error = 'Gagal mencadangkan: ' + String((e && e.message) || e);
          batch.fail++; queue.shift(); emit(); setTimeout(next, 800);
        });
    })();
  }

  function enqueue(id) {
    if (!id || queue.indexOf(id) >= 0) return;
    queue.push(id); runtime.total++; runtime.pending = queue.length;
    pump();
  }

  // Pulih otomatis bila koneksi kembali
  try { W.addEventListener('online', function () { var s = load(); if (s.on && queue.length && !busy) { runtime.error = ''; pump(); } }); } catch (e) {}

  /* --------------------------------------------------------------- API */
  function connect() {
    if (!configured()) return Promise.reject(new Error('Client ID Google belum diisi di drive.js (lihat petunjuk di atas berkas)'));
    return requestToken('consent').then(function () {
      return api('https://www.googleapis.com/oauth2/v3/userinfo', {}, false).then(function (r) { return r.ok ? r.json() : {}; });
    }).then(function (u) {
      var s = load(); s.on = true; if (s.auto === undefined) s.auto = true; s.email = u.email || s.email || ''; save(s);
      runtime.needsReconnect = false; runtime.error = ''; areaP = {};
      return Promise.all([areaId('berkas'), areaId('galeri')]);
    }).then(function () { emit(); announce('connected', { email: load().email }); return status(); });
  }

  function reconnect() {
    return requestToken('').then(function () { runtime.needsReconnect = false; runtime.error = ''; emit(); pump(); return status(); });
  }

  function disconnect() {
    var t = tok.value; setTok('', 0); queue = []; areaP = {};
    runtime = { pending: 0, done: 0, total: 0, error: '', needsReconnect: false, backing: false, restoring: false, restored: 0 };
    var s = load();
    save({ on: false, auto: s.auto !== false, email: '', folders: {}, map: {}, last: 0 });
    try { if (t && W.google && W.google.accounts) W.google.accounts.oauth2.revoke(t, function () {}); } catch (e) {}
    emit(); announce('disconnected');
    return Promise.resolve(status());
  }

  function setAuto(on) { var s = load(); s.auto = !!on; save(s); emit(); }
  function onSaved(rec) { var s = load(); if (!s.on || !s.auto || !rec || !rec.id) return; enqueue(rec.id); }

  function ensureMedia() {
    var p = media() && media().mAll ? Promise.resolve() : (typeof W.__anduLoadMedia === 'function' ? W.__anduLoadMedia() : Promise.resolve());
    return p.then(function () { var M = media(); if (!M || !M.mAll) throw new Error('Modul Galeri belum siap'); return M; });
  }
  function backupAll() {
    var s = load();
    if (!s.on) return Promise.reject(new Error('Hubungkan Google Drive dulu'));
    return ensureMedia().then(function (M) { return M.mAll(); }).then(function (list) {
      var s2 = load(), todo = list.filter(function (r) { return r.blob && !(s2.map && s2.map[r.id]); });
      runtime.backing = true; runtime.done = 0; runtime.total = todo.length; runtime.error = ''; emit();
      todo.forEach(function (r) { if (queue.indexOf(r.id) < 0) queue.push(r.id); });
      runtime.pending = queue.length; pump(); return todo.length;
    });
  }

  function makeThumbFromBlob(blob) {
    if (!W.createImageBitmap) return Promise.resolve(null);
    return W.createImageBitmap(blob).then(function (bmp) {
      var k = Math.min(1, 360 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      return new Promise(function (res) { c.toBlob(function (b) { res(b); }, 'image/jpeg', 0.8); });
    }).catch(function () { return null; });
  }

  // Pulihkan foto/video dari Drive yang belum ada di Galeri perangkat ini
  function restoreAll() {
    var s = load();
    if (!s.on) return Promise.reject(new Error('Hubungkan Google Drive dulu'));
    if (runtime.restoring) return Promise.resolve(0);
    var M;
    return ensureMedia().then(function (m) { M = m; return Promise.all([call('list', { area: 'galeri', parent: 'root' }), M.mAll()]); })
      .then(function (res) {
        var remote = res[0].items.filter(function (it) { return !it.folder; }), local = res[1];
        var ids = {}, sig = {};
        local.forEach(function (r) { ids[r.id] = 1; sig[(r.name || '') + '|' + (r.size || 0)] = 1; });
        var todo = remote.filter(function (it) {
          var meta = {}; try { meta = JSON.parse(it.desc || '{}'); } catch (e) {}
          if (!meta.id && it.app && it.app.anduId) meta.id = it.app.anduId;
          if (!meta.kind && it.app && it.app.kind) meta.kind = it.app.kind;
          it._meta = meta;
          if (meta.id && ids[meta.id]) return false;
          return !sig[it.name + '|' + it.size];
        });
        runtime.restoring = true; runtime.restored = 0; runtime.error = ''; emit();
        var n = 0;
        return todo.reduce(function (p, it) {
          return p.then(function () {
            return download(it.id, it.size, { mime: it.mime }).then(function (blob) {
              var meta = it._meta || {}, isVideo = /^video\//.test(it.mime) || meta.kind === 'video';
              var thumbP = isVideo
                ? call('thumb', { id: it.id }).then(function (t) { return t.data ? new Blob([b64ToBytes(t.data)], { type: t.mime || 'image/jpeg' }) : null; }).catch(function () { return null; })
                : makeThumbFromBlob(blob);
              return thumbP.then(function (thumb) {
                var id = meta.id || ('drv_' + it.id);
                var rec = {
                  id: id, kind: isVideo ? 'video' : 'photo', created: meta.created || it.ctime || Date.now(), w: meta.w || 0, h: meta.h || 0,
                  size: blob.size, mime: it.mime || blob.type, blob: blob, thumb: thumb, fav: !!meta.fav, src: 'drive', name: meta.name || it.name, meta: {}
                };
                if (isVideo) rec.dur = meta.dur || 0;
                return M.mPut(rec).then(function () { remember(id, it.id); n++; runtime.restored = n; emit(); });
              });
            }).catch(function (e) { if (isAuthErr(e)) throw e; runtime.error = 'Sebagian gagal dipulihkan: ' + String((e && e.message) || e); });
          });
        }, Promise.resolve()).then(function () { runtime.restoring = false; emit(); announce('restore', { count: n }); return n; });
      }).catch(function (e) {
        runtime.restoring = false;
        if (isAuthErr(e)) { if (!runtime.needsReconnect) announce('auth'); runtime.needsReconnect = true; runtime.error = 'Sesi Google berakhir — sambungkan ulang di Pengaturan.'; }
        emit(); throw e;
      });
  }

  W.AnduDrive = {
    version: '3.0.0', status: status, connect: connect, reconnect: reconnect, disconnect: disconnect,
    setAuto: setAuto, onSaved: onSaved, backupAll: backupAll, restoreAll: restoreAll,
    call: call, upload: upload, download: download, isAuthErr: isAuthErr, notify: announce
  };
})(window);
