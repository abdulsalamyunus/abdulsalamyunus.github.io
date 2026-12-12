/* PinerBusy — pil loading maskot Piner untuk proses yang lambat (ringan: 1 elemen, dibuat saat pertama dibutuhkan).
   PinerBusy.begin(teks?) / PinerBusy.end()  ·  PinerBusy.wrap(promise, teks?) → promise yang sama
   Baru tampil jika proses > 350 ms (proses cepat tidak berkedip), dan otomatis padam maks. 45 dtk. */
(function () {
  if (window.PinerBusy) return;
  var here = (document.currentScript && document.currentScript.src) || '';
  var dir = here ? here.replace(/[^\/]*$/, '') : '/assets/piner/';
  var has = false, ls = document.querySelectorAll('link[rel="stylesheet"]');
  for (var i = 0; i < ls.length; i++) if ((ls[i].href || '').indexOf('piner-loader.css') > -1) has = true;
  if (!has) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = dir + 'piner-loader.css'; document.head.appendChild(l); }
  var n = 0, el = null, label = null, showTm = 0, hideTm = 0, dogTm = 0, shownAt = 0, text = 'Memuat…';
  function build() {
    if (el) return;
    el = document.createElement('div'); el.className = 'piner-busy'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<span class="piner-loader pl-xs"></span><span></span>'; label = el.lastChild;
    (document.body || document.documentElement).appendChild(el);
  }
  function show() { showTm = 0; if (!n) return; build(); label.textContent = text; shownAt = Date.now(); el.classList.add('on'); }
  function hide() { hideTm = 0; if (el && !n) el.classList.remove('on'); }
  function begin(t) {
    n++; if (t) text = t; else if (n === 1) text = 'Memuat…';
    clearTimeout(hideTm); hideTm = 0;
    if (el && el.classList.contains('on')) label.textContent = text; else if (!showTm) showTm = setTimeout(show, 350);
    clearTimeout(dogTm); dogTm = setTimeout(function () { n = 0; clearTimeout(showTm); showTm = 0; hide(); }, 45000);
  }
  function end() {
    n = Math.max(0, n - 1); if (n) return;
    clearTimeout(dogTm); clearTimeout(showTm); showTm = 0;
    if (el && el.classList.contains('on')) hideTm = setTimeout(hide, Math.max(0, 280 - (Date.now() - shownAt)));
  }
  function wrap(p, t) {
    begin(t);
    var done = false, fin = function () { if (!done) { done = true; end(); } };
    Promise.resolve(p).then(fin, fin); return p;
  }
  window.PinerBusy = { begin: begin, end: end, wrap: wrap };
})();
