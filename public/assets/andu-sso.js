/* SSO Pesaner + sinkronisasi data andu OS */
(function () {
  var URL_SYNC = 'https://script.google.com/macros/s/AKfycbxxaQ5jWBwqHDmHy-mB-0LeLFgCVVH2yWPacOzMwZnV3cC2T_OBBFo7LDEQgBmxCDUbKg/exec'; // ← tempel URL /exec dari tools/andu-sync/Code.gs
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function session() {
    var s = get('andu_sso'), u = get('pesaner_user');
    return s && u && String(u.username).toLowerCase() === s.username.toLowerCase() ? s : null;
  }
  function call(body) {
    if (!URL_SYNC) return Promise.reject(new Error('URL sinkronisasi belum diisi'));
    return fetch(URL_SYNC, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j.success) { if (j.code === 'AUTH') localStorage.removeItem('andu_sso'); throw new Error(j.message); } return j; });
  }
  function authed(action, extra) {
    var s = session();
    if (!s) return Promise.reject(new Error('Keluar lalu login ulang Pesaner untuk mengaktifkan sinkronisasi'));
    return call(Object.assign({ action: action, token: s.token }, extra));
  }
  function say(m) { if (window.toastOS) window.toastOS(m); else alert(m); }
  var A = window.AnduSSO = {
    session: session,
    login: function (username, password) {
      return call({ action: 'login', username: username, password: password })
        .then(function (j) { set('andu_sso', { token: j.token, username: j.username }); }).catch(function () {});
    },
    backup: async function () {
      try {
        var r = await window.anduBuildBackup(); if (!r) return;
        var m = await authed('meta');
        if (m.updatedAt && !confirm('Timpa cadangan server tanggal ' + new Date(m.updatedAt).toLocaleString('id-ID') + '?')) return;
        await authed('push', { data: JSON.stringify(r.out) });
        set('andu_sync', { username: session().username });
        say('Tersimpan di akun Pesaner' + (r.notes.length ? ' — ' + r.notes.join('; ') : ''));
      } catch (e) { say(e.message); }
    },
    restore: async function () {
      try {
        var r = await authed('pull');
        if (!r.data) return say('Belum ada cadangan di akun ini');
        if (await window.anduApplyBackup(JSON.parse(r.data))) set('andu_sync', { username: session().username });
      } catch (e) { say(e.message); }
    }
  };
  // Pulihkan otomatis: sekali per akun pada perangkat ini (hanya di jendela OS)
  var busy = false;
  async function auto() {
    var s = session();
    if (busy || !s || !window.anduApplyBackup || (get('andu_sync') || {}).username === s.username) return;
    busy = true;
    try {
      if ((await authed('meta')).updatedAt) {
        if (confirm('Ada cadangan andu OS di akun @' + s.username + '. Pulihkan sekarang? Data di perangkat ini akan ditimpa.')) await A.restore();
        else set('andu_sync', { username: s.username });
      }
    } catch (e) {}
    busy = false;
  }
  window.addEventListener('storage', function (e) { if (e.key === 'andu_sso') auto(); });
  window.addEventListener('load', function () { setTimeout(auto, 1500); });
})();
