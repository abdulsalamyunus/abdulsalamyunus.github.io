/* Menyisipkan sesi Pesaner (sid) ke setiap permintaan ke server Pesaner */
(function () {
  var ID = 'AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02', asli = window.fetch;
  function sid() {
    var keys = ['pesaner_user', 'siplokal_kom_user'];
    if (location.pathname.indexOf('/siplokal/') > -1) keys.reverse();
    for (var i = 0; i < keys.length; i++) {
      var u = JSON.parse(localStorage.getItem(keys[i]) || 'null');
      if (u && u.sid) return u.sid;
    }
  }
  window.fetch = function (input, init) {
    try {
      var url = String(input && input.url || input), s;
      if (url.indexOf(ID) > -1 && (s = sid())) {
        if (init && String(init.method).toUpperCase() === 'POST') {
          var b = init.body;
          if (b instanceof URLSearchParams) b.set('sid', s);
          else if (typeof b === 'string' && b.charAt(0) === '{') { var o = JSON.parse(b); o.sid = s; init = Object.assign({}, init, { body: JSON.stringify(o) }); }
        } else if (typeof input === 'string') input += (input.indexOf('?') < 0 ? '?' : '&') + 'sid=' + encodeURIComponent(s);
      }
    } catch (e) {}
    return asli.call(this, input, init);
  };
})();
