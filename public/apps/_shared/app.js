/* Util bersama untuk modul andu OS yang memakai akun Pesaner (Dompet, Catatan). Halaman ini satu origin dengan OS. */
(function () {
  var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';
  function syncTheme() { try { var pd = parent.document.documentElement; document.documentElement.setAttribute('data-theme', pd.getAttribute('data-theme') || 'dark'); document.documentElement.setAttribute('data-perf', pd.getAttribute('data-perf') || 'normal'); } catch (e) {} }
  syncTheme();
  try { if (window.parent !== window) new MutationObserver(syncTheme).observe(parent.document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-perf'] }); } catch (e) {}
  var AO = window.AO = {
    user: function () { try { var u = JSON.parse(localStorage.getItem('pesaner_user') || 'null'); return u && u.username ? u : null; } catch (e) { return null; } },
    api: function (action, data) {
      var p = new URLSearchParams(Object.assign({ action: action }, data || {})); p.delete('_silent');
      var pr = fetch(SCRIPT_URL + '?' + p.toString(), { method: 'GET', redirect: 'follow' }).then(function (r) { return r.text(); }).then(function (t) {
        try { return JSON.parse(t); } catch (e) { throw new Error('Respons server tidak valid'); }
      });
      // v6.14: pil loading Piner untuk permintaan yang lambat (lewati dengan data._silent untuk proses latar)
      if (!(data && data._silent) && window.PinerBusy) window.PinerBusy.wrap(pr);
      return pr;
    },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    rp: function (n) { n = Number(n) || 0; return (n < 0 ? '−' : '') + 'Rp ' + Math.abs(n).toLocaleString('id-ID', { maximumFractionDigits: 0 }); },
    date: function (v, withTime) {
      var d = new Date(String(v || '').replace(' ', 'T')); if (isNaN(d)) return String(v || '');
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + (withTime ? ', ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '');
    },
    toast: function (msg, err) {
      var t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg; document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 2600);
    },
    cacheGet: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    cacheSet: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    openPesan: function () { try { parent.openPesanerProfile(); } catch (e) { AO.toast('Buka Pengaturan › Profil untuk masuk.', true); } },
    loginCard: function (what) {
      return '<div class="card empty"><div style="font-size:34px">🔐</div><p><b>Masuk dulu di Pengaturan › Profil</b></p><p class="sub">' + what + ' memakai akun Pesaner yang sama, sehingga data ikut tersinkron.</p><button class="btn pri mt" onclick="AO.openPesan()">Masuk sekarang</button></div>';
    },
    onSessionChange: function (fn) {
      window.addEventListener('storage', function (e) { if (e.key === 'pesaner_user') fn(); });
      // Pindah aplikasi di dalam andu OS terjadi di tab yang sama (visibilitychange tidak terpicu), jadi dengarkan sinyal OS
      window.addEventListener('message', function (ev) {
        if (ev.origin !== window.location.origin) return;
        var d = ev.data;
        if (d && d.source === 'andu-os' && d.type === 'session-changed') fn();
      });
      try {
        if ('BroadcastChannel' in window) {
          var sb = new BroadcastChannel('andu-session-bus');
          sb.onmessage = function (ev) { if (ev.data && ev.data.type === 'session-changed') fn(); };
        }
      } catch (e) {}
      document.addEventListener('visibilitychange', function () { if (!document.hidden) fn(true); });
    }
  };
  // v6.2: beri tahu andu OS saat DOM siap agar loader langsung hilang
  function notifyAppReady() { if (window.parent && window.parent !== window) { try { window.parent.postMessage({ source: 'andu-app', type: 'app-ready' }, window.location.origin); } catch (e) {} } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notifyAppReady, { once: true });
  else requestAnimationFrame(notifyAppReady);
  // v6.6: aplikasi yang dibuka langsung (di luar andu OS) juga ikut memakai SW bersama
  if ('serviceWorker' in navigator && window.isSecureContext && window.parent === window) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/apps/sw.js', { scope: '/apps/' }).catch(function () {}); }, { once: true });
  }
  // v6.14: muat PinerBusy (pil loading bersama) sekali, tanpa menghalangi render
  if (!window.PinerBusy && !document.getElementById('pinerBusyJs')) {
    var pb = document.createElement('script'); pb.id = 'pinerBusyJs'; pb.async = true; pb.src = '/assets/piner/piner-busy.js'; document.head.appendChild(pb);
  }
})();
