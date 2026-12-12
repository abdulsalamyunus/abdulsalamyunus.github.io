/* ============================================================================
   andu OS — Cadangan Kamera & Galeri ke Google Drive MILIK PENGGUNA
   ----------------------------------------------------------------------------
   - Login Google langsung di peramban (Google Identity Services, model token).
   - Izin minimal: drive.file  -> andu OS hanya bisa melihat berkas yang ia buat
     sendiri. Isi Drive lain tidak dapat diakses.
   - Berkas masuk ke folder "andu OS Media" di Drive pengguna. Tidak ada server
     perantara; data tidak melewati backend andu.
   - Menghapus item di Galeri TIDAK menghapus salinan di Drive.

   PASANG (sekali, oleh pemilik situs):
     1. console.cloud.google.com -> buat proyek -> aktifkan "Google Drive API".
     2. OAuth consent screen: External, tambahkan scope .../auth/drive.file
        dan .../auth/userinfo.email (keduanya non-sensitif, tanpa verifikasi),
        lalu klik "Publish app" (status Production) agar semua akun bisa masuk.
     3. Credentials -> Create OAuth client ID -> Web application.
        Authorized JavaScript origins: https://os.andu.my.id
     4. Salin Client ID ke konstanta CLIENT_ID di bawah ini.
   ============================================================================ */
(function (W) {
  'use strict';

  var CLIENT_ID = '673077820635-id1a7tpnhms4o72acii8v0repopjeeo2.apps.googleusercontent.com';
  if (W.ANDU_GOOGLE_CLIENT_ID) CLIENT_ID = W.ANDU_GOOGLE_CLIENT_ID;

  var SCOPE = 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email';
  var FOLDER_NAME = 'andu OS Media';
  var LS_KEY = 'andu_drive_v1';
  var MAX_MAP = 5000;

  var tok = { value: '', exp: 0 };
  var tc = null;               // token client GIS
  var gisP = null;
  var queue = [];              // id yang menunggu diunggah
  var busy = false;
  var runtime = { pending: 0, done: 0, total: 0, error: '', needsReconnect: false, backing: false };

  function configured() { return !!CLIENT_ID && CLIENT_ID.indexOf('ISI_CLIENT_ID') !== 0; }

  /* ------------------------------------------------------------ state */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); if (s && typeof s === 'object') return s; } catch (e) {}
    return { on: false, auto: true, email: '', folderId: '', map: {}, last: 0 };
  }
  function save(s) { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {} }
  function emit() { try { W.dispatchEvent(new CustomEvent('andu-drive')); } catch (e) {} }

  function status() {
    var s = load();
    return {
      configured: configured(), connected: !!s.on, auto: !!s.auto, email: s.email || '', last: s.last || 0,
      backed: Object.keys(s.map || {}).length, pending: runtime.pending, backing: runtime.backing,
      done: runtime.done, total: runtime.total, error: runtime.error, needsReconnect: runtime.needsReconnect
    };
  }

  /* ----------------------------------------------------- Google sign-in */
  function loadGIS() {
    if (W.google && W.google.accounts && W.google.accounts.oauth2) return Promise.resolve();
    if (gisP) return gisP;
    gisP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
      s.onload = function () { res(); };
      s.onerror = function () { gisP = null; rej(new Error('Gagal memuat layanan Google. Periksa koneksi internet.')); };
      document.head.appendChild(s);
    });
    return gisP;
  }

  // prompt: 'consent' (pertama kali), '' (hanya bila perlu), 'none' (tanpa UI sama sekali)
  function requestToken(prompt) {
    return loadGIS().then(function () {
      return new Promise(function (res, rej) {
        var s = load();
        tc = W.google.accounts.oauth2.initTokenClient({
          client_id: CLIENT_ID, scope: SCOPE, hint: s.email || undefined,
          callback: function (r) {
            if (r && r.access_token) {
              tok.value = r.access_token;
              tok.exp = Date.now() + (Number(r.expires_in) || 3600) * 1000;
              res(tok.value);
            } else rej(new Error((r && (r.error_description || r.error)) || 'Izin Google ditolak'));
          },
          error_callback: function (e) { rej(new Error(e && e.type === 'popup_closed' ? 'Jendela login Google ditutup' : ((e && e.message) || 'Login Google gagal'))); }
        });
        tc.requestAccessToken({ prompt: prompt });
      });
    });
  }

  function token(interactive) {
    if (tok.value && Date.now() < tok.exp - 60000) return Promise.resolve(tok.value);
    return requestToken(interactive ? '' : 'none');
  }

  /* ------------------------------------------------------- Drive REST */
  function api(url, opt, interactive) {
    return token(interactive).then(function (t) {
      opt = opt || {};
      opt.headers = Object.assign({ Authorization: 'Bearer ' + t }, opt.headers || {});
      return fetch(url, opt);
    }).then(function (r) {
      if (r.status === 401) { tok.value = ''; tok.exp = 0; }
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

  function q(s) { return encodeURIComponent(s); }

  function ensureFolder(interactive) {
    var s = load();
    var verify = s.folderId
      ? api('https://www.googleapis.com/drive/v3/files/' + s.folderId + '?fields=id,trashed', {}, interactive)
          .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && !j.trashed ? s.folderId : ''; })
      : Promise.resolve('');
    return verify.then(function (id) {
      if (id) return id;
      var query = "name='" + FOLDER_NAME + "' and mimeType='application/vnd.google-apps.folder' and trashed=false";
      return api('https://www.googleapis.com/drive/v3/files?fields=files(id)&pageSize=1&q=' + q(query), {}, interactive)
        .then(jsonOrThrow).then(function (j) {
          if (j.files && j.files.length) return j.files[0].id;
          return api('https://www.googleapis.com/drive/v3/files?fields=id', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: FOLDER_NAME, mimeType: 'application/vnd.google-apps.folder' })
          }, interactive).then(jsonOrThrow).then(function (c) { return c.id; });
        });
    }).then(function (id) {
      var s2 = load(); s2.folderId = id; save(s2); return id;
    });
  }

  function findExisting(anduId, interactive) {
    var query = "appProperties has { key='anduId' and value='" + String(anduId).replace(/'/g, '') + "' } and trashed=false";
    return api('https://www.googleapis.com/drive/v3/files?fields=files(id)&pageSize=1&q=' + q(query), {}, interactive)
      .then(jsonOrThrow).then(function (j) { return j.files && j.files[0] ? j.files[0].id : ''; });
  }

  function extFor(rec) {
    var m = String(rec.mime || '');
    if (/png/.test(m)) return 'png'; if (/webp/.test(m)) return 'webp'; if (/gif/.test(m)) return 'gif';
    if (/mp4/.test(m)) return 'mp4'; if (/webm/.test(m)) return 'webm'; if (/quicktime/.test(m)) return 'mov';
    return rec.kind === 'video' ? 'webm' : 'jpg';
  }

  // Unggah resumable (satu PUT) — aman untuk foto maupun video besar
  function uploadOne(rec, folderId, interactive) {
    var name = rec.name || ('andu_' + rec.id + '.' + extFor(rec));
    var meta = {
      name: name, parents: [folderId], appProperties: { anduId: String(rec.id), kind: String(rec.kind || '') },
      mimeType: rec.mime || rec.blob.type || 'application/octet-stream'
    };
    if (rec.created) { try { meta.createdTime = new Date(rec.created).toISOString(); meta.modifiedTime = meta.createdTime; } catch (e) {} }
    return api('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': meta.mimeType, 'X-Upload-Content-Length': String(rec.blob.size) },
      body: JSON.stringify(meta)
    }, interactive).then(function (r) {
      if (!r.ok) return jsonOrThrow(r);
      var loc = r.headers.get('Location');
      if (!loc) throw new Error('Drive tidak memberi alamat unggah');
      return fetch(loc, { method: 'PUT', headers: { 'Content-Type': meta.mimeType }, body: rec.blob }).then(jsonOrThrow);
    }).then(function (j) { return j.id; });
  }

  /* ------------------------------------------------------------ antrean */
  function remember(id, driveId) {
    var s = load(); s.map = s.map || {}; s.map[id] = driveId; s.last = Date.now();
    var keys = Object.keys(s.map);
    if (keys.length > MAX_MAP) keys.slice(0, keys.length - MAX_MAP).forEach(function (k) { delete s.map[k]; });
    save(s);
  }

  function getRec(id) {
    var M = W.AnduMedia && W.AnduMedia._t;
    if (!M || !M.mAll) return Promise.resolve(null);
    return M.mAll().then(function (list) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; });
  }

  function pump() {
    if (busy) return;
    busy = true;
    (function next() {
      var s = load();
      if (!s.on || !queue.length) { busy = false; runtime.pending = queue.length; if (!queue.length) runtime.backing = false; emit(); return; }
      var id = queue[0];
      runtime.pending = queue.length;
      if (s.map && s.map[id]) { queue.shift(); runtime.done++; return next(); }
      getRec(id).then(function (rec) {
        if (!rec || !rec.blob) return 'skip';
        return ensureFolder(false).then(function (fid) {
          return findExisting(id, false).then(function (ex) { return ex || uploadOne(rec, fid, false); });
        }).then(function (driveId) { remember(id, driveId); runtime.done++; runtime.error = ''; runtime.needsReconnect = false; return 'ok'; });
      }).then(function () { queue.shift(); emit(); next(); })
        .catch(function (e) {
          var m = String(e && e.message || e);
          // butuh login ulang (token kedaluwarsa/izin dicabut) -> berhenti, tunggu pengguna menekan "Sambungkan ulang"
          if (/interaction|login_required|consent|popup|access_denied|invalid_grant|immediate_failed|401|Invalid Credentials/i.test(m) || (e && e.status === 401)) {
            runtime.needsReconnect = true; runtime.error = 'Sesi Google berakhir — sambungkan ulang di Pengaturan.';
            busy = false; emit(); return;
          }
          if (e && e.status === 403 && /storageQuota|quota/i.test(m)) { runtime.error = 'Penyimpanan Google Drive penuh.'; queue.shift(); emit(); return next(); }
          runtime.error = 'Gagal mencadangkan: ' + m;
          queue.shift(); emit(); setTimeout(next, 800);
        });
    })();
  }

  function enqueue(id) {
    if (!id || queue.indexOf(id) >= 0) return;
    queue.push(id); runtime.total++; runtime.pending = queue.length;
    pump();
  }

  /* --------------------------------------------------------------- API */
  function connect() {
    if (!configured()) return Promise.reject(new Error('Client ID Google belum diisi di drive.js'));
    return requestToken('consent').then(function (t) {
      return fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + t } })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (u) {
          var s = load(); s.on = true; if (s.auto === undefined) s.auto = true; s.email = u.email || s.email || '';
          save(s); runtime.needsReconnect = false; runtime.error = '';
          return ensureFolder(true);
        });
    }).then(function () { emit(); return status(); });
  }

  function reconnect() {
    return requestToken('').then(function () { runtime.needsReconnect = false; runtime.error = ''; emit(); pump(); return status(); });
  }

  function disconnect() {
    var t = tok.value;
    tok = { value: '', exp: 0 };
    queue = []; runtime = { pending: 0, done: 0, total: 0, error: '', needsReconnect: false, backing: false };
    var s = load();
    save({ on: false, auto: s.auto !== false, email: '', folderId: '', map: {}, last: 0 });
    try { if (t && W.google && W.google.accounts) W.google.accounts.oauth2.revoke(t, function () {}); } catch (e) {}
    emit();
    return Promise.resolve(status());
  }

  function setAuto(on) { var s = load(); s.auto = !!on; save(s); emit(); }

  // Dipanggil media.js setiap kali foto/video baru tersimpan
  function onSaved(rec) {
    var s = load();
    if (!s.on || !s.auto || !rec || !rec.id) return;
    enqueue(rec.id);
  }

  // Cadangkan semua item Galeri yang belum ada di Drive
  function backupAll() {
    var s = load();
    if (!s.on) return Promise.reject(new Error('Hubungkan Google Drive dulu'));
    var M = W.AnduMedia && W.AnduMedia._t;
    var p = M && M.mAll ? Promise.resolve() : (typeof W.__anduLoadMedia === 'function' ? W.__anduLoadMedia() : Promise.resolve());
    return p.then(function () {
      M = W.AnduMedia && W.AnduMedia._t;
      if (!M || !M.mAll) throw new Error('Modul Galeri belum siap');
      return M.mAll();
    }).then(function (list) {
      var s2 = load(), todo = list.filter(function (r) { return r.blob && !(s2.map && s2.map[r.id]); });
      runtime.backing = true; runtime.done = 0; runtime.total = todo.length; emit();
      todo.forEach(function (r) { if (queue.indexOf(r.id) < 0) queue.push(r.id); });
      runtime.pending = queue.length;
      pump();
      return todo.length;
    });
  }

  W.AnduDrive = {
    version: '1.0.0', status: status, connect: connect, reconnect: reconnect, disconnect: disconnect,
    setAuto: setAuto, onSaved: onSaved, backupAll: backupAll
  };
})(window);
