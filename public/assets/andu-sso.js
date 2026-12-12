/* SSO Pesaner + sinkronisasi data andu OS */
(function () {
  var URL_SYNC = ''; // ← tempel URL /exec dari tools/andu-sync/Code.gs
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
  // SSO ke aplikasi ber-server sendiri (atribut data-app & data-url pada tag script)
  var tag = document.currentScript, app = tag && tag.getAttribute('data-app');
  if (app) {
    var api = tag.getAttribute('data-url'), me = session(), flag = 'andu_sso_try_' + app;
    var key = { sitemantini: 'sitemantini_session', perlinsos: 'plq_session', siplokal: 'siplokal_user_session' }[app];
    var mark = 'andu_from_' + app, from = localStorage.getItem(mark);
    // Akun Pesaner berganti/keluar: buang sesi aplikasi yang dibuat lewat SSO
    if (key && from && (!me || me.username !== from)) { localStorage.removeItem(key); localStorage.removeItem(mark); }
    if (app === 'siplokal' && me && !get('siplokal_kom_user')) set('siplokal_kom_user', get('pesaner_user'));
    // Sekali per tab, supaya tombol Keluar di aplikasi tetap berfungsi
    if (me && !(key && get(key)) && sessionStorage.getItem(flag) !== me.username) window.addEventListener('load', function () {
      var action = { sitemantini: 'ssoLogin', perlinsos: 'ssoLogin', siplokal: 'ssoLogin', progita: 'loginSso' }[app];
      var body = app === 'progita' ? { action: action, params: { sso: me.token } } : { action: action, sso: me.token };
      fetch(api, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); }).then(function (j) {
        if (!(j.success || j.ok)) return;
        sessionStorage.setItem(flag, me.username);
        if (app === 'progita') {
          if (!currentUser) { currentUser = Object.assign({}, j.user, { token: j.token }); initApp(); }
          return;
        }
        set(key, app === 'sitemantini' ? { token: j.token, user: j.user }
          : app === 'perlinsos' ? { token: j.token, username: j.user.username, name: j.user.name, role: j.user.role }
          : { username: j.username, token: j.token });
        localStorage.setItem(mark, me.username);
        location.reload();
      }).catch(function () {});
    });
  }
  window.addEventListener('storage', function (e) { if (e.key === 'andu_sso') auto(); });
  window.addEventListener('load', function () { setTimeout(auto, 1500); });
})();
