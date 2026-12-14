/* Daftar orang + permintaan kontak (tab "Tambah kontak" di Telepon). */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';
  var box = document.getElementById('orangList'), cari = document.getElementById('oSearch'), offset = 0, seq = 0, tm;
  function saya() { try { return (JSON.parse(localStorage.getItem('pesaner_user')) || {}).username || ''; } catch (e) { return ''; } }
  function api(o) { return fetch(API + '?' + new URLSearchParams(o), { redirect: 'follow' }).then(function (r) { return r.json(); }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function tombol(label, fn, pri) { var b = el('button', 'btn sm' + (pri ? ' pri' : ''), label); b.type = 'button'; b.onclick = function () { b.disabled = true; fn(); }; return b; }
  function ubah(o) { o.username = saya(); api(o).then(function (j) { if (!j.success) throw 0; muat(true); }).catch(function () { muat(true); }); }
  function baris(u) {
    var row = el('div'); row.style.cssText = 'display:flex;gap:8px;align-items:center;padding:10px 2px;flex-wrap:wrap';
    var nama = el('div'); nama.style.cssText = 'flex:1;min-width:120px';
    nama.append(el('div', '', u.name || u.username), el('div', 'sub', '@' + u.username)); row.append(nama);
    if (u.status === 'diterima') row.append(
      tombol('📞 Telepon', function () { window.quickCallPeer(u.username, false); muat(true); }, true),
      tombol('📹 Video', function () { window.quickCallPeer(u.username, true); muat(true); }),
      tombol('Chat', function () { window.top.location.href = '/apps/pesaner/?chat=' + encodeURIComponent(u.username); }));
    else if (u.status === 'masuk') row.append(
      tombol('Terima', function () { ubah({ action: 'jawabKontak', target: u.username, jawab: 'terima' }); }, true),
      tombol('Tolak', function () { ubah({ action: 'jawabKontak', target: u.username, jawab: 'tolak' }); }));
    else if (u.status === 'menunggu') row.append(el('span', 'sub', 'Menunggu diterima'));
    else row.append(tombol('+ Tambah kontak', function () { ubah({ action: 'mintaKontak', target: u.username }); }, true));
    return row;
  }
  function muat(ulang) {
    if (!saya()) { box.replaceChildren(el('p', 'sub', 'Masuk dulu untuk melihat daftar orang.')); return; }
    if (ulang) { offset = 0; box.replaceChildren(el('p', 'sub', 'Memuat…')); }
    var id = ++seq;
    api({ action: 'listOrang', username: saya(), query: cari.value, offset: offset }).then(function (j) {
      if (id !== seq) return;
      if (!j.success || !j.users) throw 0;
      if (ulang) box.replaceChildren();
      j.users.forEach(function (u) { box.append(baris(u)); });
      offset += j.users.length;
      if (j.hasMore) { var m = tombol('Tampilkan lagi', function () { m.remove(); muat(false); }); box.append(m); }
      if (!offset) box.append(el('p', 'sub', 'Tidak ditemukan.'));
    }).catch(function () { if (id === seq) box.replaceChildren(el('p', 'sub', 'Daftar belum bisa dimuat.'), tombol('Coba lagi', function () { muat(true); })); });
  }
  cari.oninput = function () { clearTimeout(tm); tm = setTimeout(function () { muat(true); }, 500); };
  window.AnduKontak = {
    muat: muat,
    /* hanya menghalangi bila server menyatakan wajib kontak */
    boleh: function (u) {
      return api({ action: 'listOrang', username: saya(), query: u }).then(function (j) {
        return !j.wajib || j.users.some(function (x) { return x.username === u && x.status === 'diterima'; });
      }).catch(function () { return true; });
    }
  };
})();
