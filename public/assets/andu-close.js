/* Tombol tutup untuk aplikasi yang dibuka layar penuh (di luar jendela andu OS). */
(function () {
  if (window.self !== window.top) return;
  var css = document.createElement('style');
  css.textContent = '#andu-close{position:fixed;z-index:2147483000;top:calc(12px + env(safe-area-inset-top,0px));right:12px;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:9px 16px;font:700 13px system-ui,sans-serif;background:rgba(15,23,42,.85);color:#fff;cursor:pointer}' +
    /* layar sempit: tab kecil di tepi kiri agar tidak menutupi tombol header */
    '@media (max-width:899px){#andu-close{top:50%;right:auto;left:0;border-radius:0 999px 999px 0;padding:10px 10px 10px 6px;opacity:.75}#andu-close span{display:none}}';
  var b = document.createElement('button');
  b.id = 'andu-close';
  b.type = 'button';
  b.setAttribute('aria-label', 'Tutup dan kembali ke andu OS');
  b.innerHTML = '✕<span> Tutup</span>';
  b.onclick = function () { location.href = '/'; };
  document.head.appendChild(css);
  document.body.appendChild(b);
})();
