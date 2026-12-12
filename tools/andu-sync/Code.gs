// andu OS Sync — proyek Apps Script TERPISAH dari Pesaner.
// Deploy: Web app, Execute as: Me, Access: Anyone. Lalu tempel URL /exec ke public/assets/andu-sso.js
var PESANER_URL = 'https://script.google.com/macros/s/AKfycbyohmBDHfhqdb7Vc8GXp49q0MXzL8eI0LJSZ9eogoRQmHCqGU95bAEBxpPSUx9MhY02/exec';
var TTL = 90 * 864e5, MAX = 6e6;

function doPost(e) {
  var r;
  try { r = handle_(JSON.parse(e.postData.contents)); }
  catch (err) { r = { success: false, message: 'Kesalahan server' }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
function handle_(q) {
  if (q.action === 'login') return login_(String(q.username || '').trim(), String(q.password || ''));
  var s = session_(q.token);
  if (!s) return { success: false, code: 'AUTH', message: 'Sesi tidak berlaku, login ulang Pesaner' };
  // verify: dipakai backend aplikasi lain untuk mengenali pengguna
  if (q.action === 'verify') return { success: true, username: s.u };
  if (q.action === 'logout') { props_().deleteProperty(key_(q.token)); return { success: true }; }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var f = file_(s.u);
    if (q.action === 'meta') return { success: true, updatedAt: f ? f.getLastUpdated().getTime() : 0 };
    if (q.action === 'pull') return { success: true, data: f ? f.getBlob().getDataAsString() : null };
    if (q.action === 'push') {
      var d = String(q.data || '');
      if (!d || d.length > MAX) return { success: false, message: 'Data kosong atau terlalu besar' };
      JSON.parse(d);
      if (f) f.setContent(d); else folder_().createFile(name_(s.u), d, 'application/json');
      return { success: true };
    }
    return { success: false, message: 'Aksi tidak dikenal' };
  } finally { lock.releaseLock(); }
}
function login_(u, p) {
  if (!u || !p) return { success: false, message: 'Data kurang' };
  var cache = CacheService.getScriptCache(), k = 'f_' + hash_(u.toLowerCase()), n = Number(cache.get(k) || 0);
  if (n >= 5) return { success: false, message: 'Terlalu banyak percobaan, tunggu 10 menit' };
  var res = JSON.parse(UrlFetchApp.fetch(PESANER_URL + '?action=login&username=' + encodeURIComponent(u) + '&password=' + encodeURIComponent(p)).getContentText());
  if (!res.success || !res.user) { cache.put(k, String(n + 1), 600); return { success: false, message: 'Login Pesaner gagal' }; }
  clean_();
  var t = Utilities.getUuid() + Utilities.getUuid(), name = String(res.user.username);
  props_().setProperty(key_(t), JSON.stringify({ u: name, exp: Date.now() + TTL }));
  return { success: true, token: t, username: name };
}
function session_(t) {
  if (!t) return null;
  var s = JSON.parse(props_().getProperty(key_(t)) || 'null');
  return s && s.exp > Date.now() ? s : null;
}
function clean_() {
  var all = props_().getProperties();
  Object.keys(all).forEach(function (k) { if (k.indexOf('s_') === 0 && JSON.parse(all[k]).exp < Date.now()) props_().deleteProperty(k); });
}
function props_() { return PropertiesService.getScriptProperties(); }
function key_(t) { return 's_' + hash_(t); }
function hash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s))); }
function name_(u) { return hash_(u.toLowerCase()) + '.json'; }
function folder_() { var it = DriveApp.getFoldersByName('andu-os-sync'); return it.hasNext() ? it.next() : DriveApp.createFolder('andu-os-sync'); }
function file_(u) { var it = folder_().getFilesByName(name_(u)); return it.hasNext() ? it.next() : null; }
