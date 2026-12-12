/* Menyisipkan sesi Pesaner (sid) ke permintaan ke server Pesaner.
 * v2 — FAIL-OPEN: sid hanya tambahan. Bila permintaan BACA dengan sid gagal di level jaringan
 * (mis. ditolak Google dengan 400/CORS), permintaan diulang tanpa sid. Jika ulangan itu berhasil,
 * sid dimatikan untuk sisa sesi tab ini supaya permintaan TULIS (kirim pesan, dll.) juga lancar.
 * Permintaan TULIS tidak pernah diulang otomatis (menghindari pesan ganda). */
(function () {
  var ID = 'AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02', asli = window.fetch;
  var OFF = 'pesaner_sid_off', MAXURL = 1800;
  function off() { try { return sessionStorage.getItem(OFF) === '1'; } catch (e) { return false; } }
  function setOff() { try { sessionStorage.setItem(OFF, '1'); } catch (e) {} }
  function sid() {
    var keys = ['pesaner_user', 'siplokal_kom_user'];
    if (location.pathname.indexOf('/siplokal/') > -1) keys.reverse();
    for (var i = 0; i < keys.length; i++) {
      try {
        var u = JSON.parse(localStorage.getItem(keys[i]) || 'null');
        if (u && typeof u.sid === 'string' && /^[\w.\-]{10,400}$/.test(u.sid)) return u.sid;   // hanya sid berformat wajar
      } catch (e) {}
    }
  }
  function isRead(url) {
    var m = /[?&]action=([^&#]*)/.exec(url);
    return !!m && /^(get|search|list|ping)/i.test(decodeURIComponent(m[1]));
  }
  window.fetch = function (input, init) {
    var url = '', s, plain = input, pinit = init, withSidGet = false;
    try {
      url = String((input && input.url) || input);
      if (url.indexOf(ID) > -1 && !off() && (s = sid())) {
        if (init && String(init.method).toUpperCase() === 'POST') {
          var b = init.body;
          if (b instanceof URLSearchParams) b.set('sid', s);
          else if (typeof b === 'string' && b.charAt(0) === '{') { var o = JSON.parse(b); o.sid = s; init = Object.assign({}, init, { body: JSON.stringify(o) }); }
        } else if (typeof input === 'string' && input.indexOf('sid=') < 0) {
          var withSid = input + (input.indexOf('?') < 0 ? '?' : '&') + 'sid=' + encodeURIComponent(s);
          if (withSid.length <= MAXURL) { input = withSid; withSidGet = true; }
        }
      }
    } catch (e) { input = plain; init = pinit; withSidGet = false; }
    var p = asli.call(this, input, init), self = this;
    if (!withSidGet || !isRead(url)) return p;
    return p.catch(function (err) {
      // gagal jaringan/CORS pada permintaan baca ber-sid -> coba sekali tanpa sid
      return asli.call(self, plain, pinit).then(function (r) {
        setOff(); try { console.warn('[pesaner-sid] sid dimatikan untuk sesi ini: permintaan dengan sid gagal, tanpa sid berhasil'); } catch (e) {}
        return r;
      }, function () { throw err; });
    });
  };
})();
