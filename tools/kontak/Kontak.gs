/** KONTAK: tambah kontak dengan persetujuan. Tambahkan sebagai file baru di proyek Apps Script.
 * Sheet "Kontak": dari | ke | status (menunggu/diterima) | waktu */
var WAJIB_KONTAK = false; // ubah ke true setelah pengguna sempat saling menambah kontak

function kontakRoute(p) {
  var out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  var a = p.action;
  if (a === 'listOrang') return out(listOrang_(p));
  if (a === 'mintaKontak' || a === 'jawabKontak') return out(ubahKontak_(p));
  var call = a === 'callSignal' || (a === 'notifyWebCall' && (!p.callEvent || p.callEvent === 'ring'));
  if (WAJIB_KONTAK && (a === 'sendMessage' || call) && !sudahKontak_(p.fromUsername, p.toUsername))
    return out({ success: false, message: 'Tambahkan kontak dulu dan tunggu diterima' });
  return null; // lanjut ke proses biasa
}

function sheetKontak_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID), s = ss.getSheetByName('Kontak');
  if (!s) { s = ss.insertSheet('Kontak'); s.appendRow(['dari', 'ke', 'status', 'waktu']); }
  return s;
}

/** status tiap orang terhadap "saya": diterima | menunggu (saya meminta) | masuk (dia meminta) */
function relasi_(saya) {
  var r = {};
  // Percakapan dua arah yang sudah ada dianggap kontak
  var kirim = {}, terima = {};
  sheetToObjects(getSheet('Messages')).forEach(function (m) {
    if (m.fromUsername === saya) kirim[m.toUsername] = 1;
    if (m.toUsername === saya) terima[m.fromUsername] = 1;
  });
  Object.keys(kirim).forEach(function (u) { if (terima[u]) r[u] = 'diterima'; });
  sheetKontak_().getDataRange().getValues().slice(1).forEach(function (x) {
    var lain = x[0] === saya ? x[1] : x[1] === saya ? x[0] : null;
    if (!lain || r[lain] === 'diterima') return;
    r[lain] = x[2] === 'diterima' ? 'diterima' : (x[0] === saya ? 'menunggu' : 'masuk');
  });
  return r;
}

function sudahKontak_(a, b) { return !!a && !!b && relasi_(String(a))[String(b)] === 'diterima'; }

function listOrang_(p) {
  var saya = String(p.username || ''), q = String(p.query || '').toLowerCase().trim();
  var users = sheetToObjects(getSheet('Users')).filter(function (u) { return u.id && u.username; });
  if (!users.some(function (u) { return u.username === saya; })) return { success: false, message: 'Masuk dulu' };
  var r = relasi_(saya), urut = { masuk: 0, diterima: 1, menunggu: 2 };
  var rank = function (u) { var s = r[u.username]; return s ? urut[s] : 3; };
  var list = users.filter(function (u) {
    return u.username !== saya && (!q || (u.username + ' ' + u.name).toLowerCase().indexOf(q) !== -1);
  }).sort(function (x, y) { return rank(x) - rank(y) || String(x.name).localeCompare(String(y.name)); });
  var mulai = Number(p.offset) || 0;
  return { success: true, wajib: WAJIB_KONTAK, hasMore: list.length > mulai + 30,
    users: list.slice(mulai, mulai + 30).map(function (u) {
      return { username: u.username, name: u.name, avatarUrl: u.avatarUrl || '', status: r[u.username] || '' };
    }) };
}

function ubahKontak_(p) {
  var saya = String(p.username || ''), lain = String(p.target || '');
  if (!saya || !lain || saya === lain) return { success: false, message: 'Data tidak lengkap' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var s = sheetKontak_(), d = s.getDataRange().getValues();
    for (var i = 1; i < d.length; i++) {
      var saling = (d[i][0] === saya && d[i][1] === lain) || (d[i][0] === lain && d[i][1] === saya);
      if (!saling) continue;
      // hanya penerima permintaan yang boleh menerima atau menolak
      if (d[i][1] === saya) {
        if (p.action === 'jawabKontak' && p.jawab === 'tolak') s.deleteRow(i + 1);
        else s.getRange(i + 1, 3).setValue('diterima');
      }
      return { success: true };
    }
    if (p.action === 'mintaKontak') s.appendRow([saya, lain, 'menunggu', new Date().toISOString()]);
    return { success: true };
  } finally { lock.releaseLock(); }
}
