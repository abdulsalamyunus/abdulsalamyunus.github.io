/**
 * =====================================================================
 *  ANDU MARKETPLACE — BACKEND (Google Apps Script + Google Sheets + Drive)
 * =====================================================================
 *  Dasar:   Todipener  (login, sesi, CRUD produk, upload gambar ke Drive)
 *  Chat:    Pesaner    (getConversations, getConversation, sendMessage,
 *                       markConversationRead, uploadChatFile)
 *  Tambahan: akun pembeli, pesanan, pelepasan tautan unduhan setelah lunas,
 *            audit log, token bertanda tangan, pembatasan percobaan.
 *
 *  PEMASANGAN: lihat backend/README.md
 */

// ---------- KONFIGURASI (sama pola dengan Todipener) ----------
const SPREADSHEET_ID  = 'PASTE_SPREADSHEET_ID_ANDA';
const DRIVE_FOLDER_ID = 'PASTE_DRIVE_FOLDER_ID_ANDA';

const CFG = {
  TOKEN_TTL_SEC: 12 * 60 * 60,      // masa berlaku token
  HASH_ROUNDS: 200,                 // putaran hash kata sandi (naikkan jika masih cepat)
  MAX_LOGIN_FAIL: 5,                // percobaan login gagal sebelum dikunci
  LOGIN_LOCK_SEC: 15 * 60,
  // Chat (konfigurasi diambil dari Pesaner)
  CHAT_PAGE_SIZE: 30,
  CHAT_MAX_FILE_BYTES: 25 * 1024 * 1024,
  CHAT_MAX_TEXT: 2000,
  CHAT_RATE_PER_MIN: 30,
  // Produk
  IMAGE_MAX_BYTES: 5 * 1024 * 1024,
  PRODUCT_PAGE_MAX: 100
};

const SHEETS = {
  Users:    ['username', 'nama', 'email', 'telepon', 'role', 'status', 'salt', 'hash', 'tokenVersion', 'createdAt', 'lastLoginAt'],
  Products: ['id', 'nama', 'deskripsi', 'harga', 'hargaCoret', 'stok', 'kategori', 'gambarId', 'gambarUrl', 'linkDownload', 'status', 'penjualUsername', 'createdAt', 'updatedAt'],
  Orders:   ['id', 'username', 'itemsJson', 'total', 'status', 'catatan', 'createdAt', 'updatedAt', 'paidAt'],
  Messages: ['id', 'convKey', 'fromUsername', 'toUsername', 'content', 'type', 'fileUrl', 'fileName', 'mimeType', 'productId', 'createdAt', 'readAt'],
  Log:      ['waktu', 'pelaku', 'aksi', 'detail']
};

// Tipe kolom saat membaca: Sheets bisa mengubah teks "0812" menjadi angka 812, jadi dipulihkan di sini.
const NUM_COLS = { harga: 1, hargaCoret: 1, stok: 1, total: 1, tokenVersion: 1 };
const DATE_COLS = { createdAt: 1, updatedAt: 1, paidAt: 1, readAt: 1, lastLoginAt: 1, waktu: 1 };

const ROLE = { SUPER: 'superadmin', BUYER: 'pembeli' };
const ORDER_STATUS = ['menunggu', 'lunas', 'dibatalkan'];
const ALLOWED_FILE_PREFIX = /^https:\/\/(drive\.google\.com|lh3\.googleusercontent\.com)\//;
const BLOCKED_EXT = /\.(exe|bat|cmd|com|scr|msi|js|vbs|ps1|sh|jar|apk|dll|html?|svg)$/i;
const ALLOWED_MIME = /^(image\/(jpeg|png|gif|webp)|application\/(pdf|zip|x-zip-compressed|msword|vnd\.openxmlformats-officedocument\.[a-z.]+|vnd\.ms-excel|vnd\.ms-powerpoint)|text\/(plain|csv))$/;

// ---------- UTIL DASAR ----------
function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
class UserError extends Error {}
function fail_(msg) { throw new UserError(msg); }

function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }
function setProp_(k, v) { PropertiesService.getScriptProperties().setProperty(k, v); }

function ss_() { return SpreadsheetApp.openById(SPREADSHEET_ID); }

function sheet_(name) {
  const ss = ss_();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Baca seluruh sheet menjadi array objek (+ nomor baris).
function rows_(name) {
  const sh = sheet_(name);
  const last = sh.getLastRow();
  if (last < 2) return [];
  const cols = SHEETS[name];
  const vals = sh.getRange(2, 1, last - 1, cols.length).getValues();
  return vals.map(function (r, i) {
    const o = { _row: i + 2 };
    cols.forEach(function (c, j) {
      const v = r[j];
      if (NUM_COLS[c]) o[c] = Number(v) || 0;
      else if (DATE_COLS[c]) o[c] = v;
      else o[c] = v instanceof Date ? v.toISOString() : String(v == null ? '' : v);
    });
    return o;
  });
}

function writeRow_(name, rowNumber, obj) {
  const cols = SHEETS[name];
  sheet_(name).getRange(rowNumber, 1, 1, cols.length).setValues([cols.map(function (c) { return obj[c] === undefined ? '' : obj[c]; })]);
}

function appendRow_(name, obj) {
  const cols = SHEETS[name];
  sheet_(name).appendRow(cols.map(function (c) { return obj[c] === undefined ? '' : obj[c]; }));
}

// Cegah rumus tersisip ke Sheets (=, +, -, @ di awal sel) dan paksa teks yang
// mirip angka/tanggal tetap berupa teks (tanda petik awal tidak ikut tersimpan).
function cell_(v) {
  const s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s)) return "'" + s;
  if (/^[\d\s.,:\/\-+]+$/.test(s)) return "'" + s;
  return s;
}
function cleanText_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}
function nowIso_() { return new Date().toISOString(); }
function toIso_(v) { return v instanceof Date ? v.toISOString() : String(v || ''); }
function newId_(prefix) { return prefix + '-' + Utilities.getUuid().replace(/-/g, '').slice(0, 10).toUpperCase(); }

function audit_(actor, aksi, detail) {
  try { appendRow_('Log', { waktu: nowIso_(), pelaku: actor, aksi: aksi, detail: cell_(cleanText_(detail, 300)) }); } catch (e) {}
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { if (lock.hasLock()) lock.releaseLock(); }
}

// Pembatas laju sederhana berbasis cache.
function hit_(key, windowSec) {
  const cache = CacheService.getScriptCache();
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), windowSec);
  return n;
}

// ---------- KATA SANDI & TOKEN ----------
function b64_(bytes) { return Utilities.base64Encode(bytes); }
function b64web_(bytesOrStr) { return Utilities.base64EncodeWebSafe(bytesOrStr).replace(/=+$/, ''); }

function hashPassword_(password, salt) {
  const pepper = prop_('PEPPER');
  let h = salt + ':' + password;
  for (let i = 0; i < CFG.HASH_ROUNDS; i++) {
    h = b64_(Utilities.computeHmacSha256Signature(h, pepper + ':' + salt));
  }
  return h;
}
function sameString_(a, b) {
  a = String(a); b = String(b);
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
function newSalt_() { return Utilities.getUuid().replace(/-/g, ''); }

function sign_(payloadB64) {
  return b64web_(Utilities.computeHmacSha256Signature(payloadB64, prop_('TOKEN_SECRET')));
}
function makeToken_(user) {
  const payload = { u: user.username, r: user.role, v: Number(user.tokenVersion) || 0, exp: Math.floor(Date.now() / 1000) + CFG.TOKEN_TTL_SEC };
  const p = b64web_(JSON.stringify(payload));
  return p + '.' + sign_(p);
}

function getUser_(username) {
  const key = 'user:' + username;
  const cache = CacheService.getScriptCache();
  const hitVal = cache.get(key);
  if (hitVal) return JSON.parse(hitVal);
  const u = rows_('Users').filter(function (r) { return r.username === username; })[0];
  if (!u) return null;
  const slim = { _row: u._row, username: u.username, nama: u.nama, email: u.email, telepon: u.telepon, role: u.role, status: u.status, tokenVersion: Number(u.tokenVersion) || 0, createdAt: toIso_(u.createdAt) };
  cache.put(key, JSON.stringify(slim), 60);
  return slim;
}
function dropUserCache_(username) { CacheService.getScriptCache().remove('user:' + username); }

// Mengembalikan pengguna yang sah dari token, atau melempar galat.
function authUser_(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) fail_('Sesi tidak valid. Silakan masuk lagi.');
  if (!sameString_(sign_(parts[0]), parts[1])) fail_('Sesi tidak valid. Silakan masuk lagi.');
  let payload;
  try { payload = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(parts[0])).getDataAsString()); } catch (e) { fail_('Sesi tidak valid.'); }
  if (!payload || payload.exp < Math.floor(Date.now() / 1000)) fail_('Sesi berakhir. Silakan masuk lagi.');
  const user = getUser_(payload.u);
  if (!user || user.status !== 'aktif') fail_('Akun tidak aktif.');
  if (user.tokenVersion !== payload.v) fail_('Sesi sudah berakhir. Silakan masuk lagi.');
  return user;
}
function requireAdmin_(p) {
  const u = authUser_(p.token);
  if (u.role !== ROLE.SUPER) fail_('Akses ditolak.');
  return u;
}
function publicUser_(u) {
  return { username: u.username, nama: u.nama, email: u.email || '', telepon: u.telepon || '', role: u.role };
}

// ---------- ROUTER ----------
const ROUTES = {
  // publik (GET atau POST)
  ping:               { fn: ping_, auth: 'none' },
  getConfig:          { fn: getConfig_, auth: 'none' },
  getPublicProducts:  { fn: getPublicProducts_, auth: 'none' },
  getPublicProduct:   { fn: getPublicProduct_, auth: 'none' },
  register:           { fn: register_, auth: 'none', post: true },
  login:              { fn: login_, auth: 'none', post: true },
  // pengguna masuk (POST)
  logout:             { fn: logout_, auth: 'user', post: true },
  me:                 { fn: me_, auth: 'user', post: true },
  updateProfile:      { fn: updateProfile_, auth: 'user', post: true },
  changePassword:     { fn: changePassword_, auth: 'user', post: true },
  createOrder:        { fn: createOrder_, auth: 'user', post: true },
  getMyOrders:        { fn: getMyOrders_, auth: 'user', post: true },
  // chat (diambil dari Pesaner; identitas dari token, bukan dari parameter)
  getSupportContacts: { fn: getSupportContacts_, auth: 'user', post: true },
  getConversations:   { fn: getConversations_, auth: 'user', post: true },
  getConversation:    { fn: getConversation_, auth: 'user', post: true },
  sendMessage:        { fn: sendMessage_, auth: 'user', post: true },
  markConversationRead: { fn: markConversationRead_, auth: 'user', post: true },
  getUnreadCount:     { fn: getUnreadCount_, auth: 'user', post: true },
  uploadChatFile:     { fn: uploadChatFile_, auth: 'user', post: true },
  // superadmin (CRUD dari Todipener + pengguna, pesanan)
  getStats:           { fn: getStats_, auth: 'admin', post: true },
  getProducts:        { fn: getProducts_, auth: 'admin', post: true },
  getProduct:         { fn: getProduct_, auth: 'admin', post: true },
  addProduct:         { fn: addProduct_, auth: 'admin', post: true },
  updateProduct:      { fn: updateProduct_, auth: 'admin', post: true },
  deleteProduct:      { fn: deleteProduct_, auth: 'admin', post: true },
  uploadImage:        { fn: uploadImage_, auth: 'admin', post: true },
  getUsers:           { fn: getUsers_, auth: 'admin', post: true },
  updateUser:         { fn: updateUser_, auth: 'admin', post: true },
  resetUserPassword:  { fn: resetUserPassword_, auth: 'admin', post: true },
  getOrders:          { fn: getOrders_, auth: 'admin', post: true },
  updateOrderStatus:  { fn: updateOrderStatus_, auth: 'admin', post: true },
  searchUsers:        { fn: searchUsers_, auth: 'admin', post: true }
};

function handle_(params, method) {
  try {
    const route = ROUTES[String((params && params.action) || '')];
    if (!route) fail_('Aksi tidak dikenal.');
    if (route.post && method !== 'POST') fail_('Aksi ini harus dikirim dengan POST.');
    if (route.auth === 'user') authUser_(params.token);
    if (route.auth === 'admin') requireAdmin_(params);
    return jsonOut_(route.fn(params));
  } catch (err) {
    if (err instanceof UserError) return jsonOut_({ success: false, message: err.message });
    try { Logger.log('GALAT: ' + (err && err.stack || err)); } catch (e) {}
    return jsonOut_({ success: false, message: 'Terjadi kesalahan di server.' });
  }
}

function doGet(e) { return handle_((e && e.parameter) || {}, 'GET'); }
function doPost(e) {
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) {
    return jsonOut_({ success: false, message: 'Isi permintaan bukan JSON yang valid.' });
  }
  return handle_(body, 'POST');
}

// ---------- PUBLIK ----------
function ping_() { return { success: true, waktu: nowIso_() }; }

function getConfig_() {
  return { success: true, paymentInfo: prop_('PAYMENT_INFO') || 'Hubungi admin lewat chat untuk instruksi pembayaran.', supportUsername: prop_('SUPPORT_USERNAME') || 'andu', allowRegister: prop_('ALLOW_REGISTER') !== 'false' };
}

// Tanpa linkDownload: tautan unduhan hanya diberikan setelah pesanan lunas.
function publicProduct_(p) {
  return {
    id: p.id, nama: p.nama, deskripsi: p.deskripsi, harga: Number(p.harga) || 0, hargaCoret: Number(p.hargaCoret) || 0,
    stok: Number(p.stok) || 0, kategori: p.kategori, gambarId: p.gambarId, gambarUrl: p.gambarUrl,
    penjualUsername: p.penjualUsername || (prop_('SUPPORT_USERNAME') || 'andu'), createdAt: toIso_(p.createdAt), updatedAt: toIso_(p.updatedAt)
  };
}

function getPublicProducts_(p) {
  let list = rows_('Products').filter(function (r) { return r.status === 'aktif'; });
  const kat = cleanText_(p.kategori, 40), q = cleanText_(p.q, 60).toLowerCase();
  if (kat) list = list.filter(function (r) { return r.kategori === kat; });
  if (q) list = list.filter(function (r) { return (r.nama + ' ' + r.deskripsi).toLowerCase().indexOf(q) !== -1; });
  list.sort(function (a, b) { return toIso_(b.createdAt) < toIso_(a.createdAt) ? -1 : 1; });
  const total = list.length;
  const offset = Math.max(0, parseInt(p.offset, 10) || 0);
  const limit = Math.min(CFG.PRODUCT_PAGE_MAX, Math.max(1, parseInt(p.limit, 10) || 50));
  return { success: true, products: list.slice(offset, offset + limit).map(publicProduct_), total: total, offset: offset, limit: limit, hasMore: offset + limit < total };
}

function getPublicProduct_(p) {
  const id = cleanText_(p.id, 40);
  const r = rows_('Products').filter(function (x) { return x.id === id && x.status === 'aktif'; })[0];
  if (!r) fail_('Produk tidak ditemukan.');
  return { success: true, product: publicProduct_(r) };
}

// ---------- AKUN ----------
function validUsername_(u) { return /^[a-z0-9_]{3,20}$/.test(u); }

function register_(p) {
  if (prop_('ALLOW_REGISTER') === 'false') fail_('Pendaftaran sedang ditutup.');
  const username = cleanText_(p.username, 20).toLowerCase();
  const nama = cleanText_(p.nama, 60);
  const password = String(p.password || '');
  if (!validUsername_(username)) fail_('Username 3-20 karakter: huruf kecil, angka, atau garis bawah.');
  if (nama.length < 2) fail_('Nama wajib diisi.');
  if (password.length < 8 || password.length > 100) fail_('Kata sandi minimal 8 karakter.');
  const email = cleanText_(p.email, 100);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail_('Format email tidak valid.');
  if (hit_('reg:all', 3600) > 60) fail_('Terlalu banyak pendaftaran. Coba lagi nanti.');
  return withLock_(function () {
    if (rows_('Users').some(function (r) { return r.username === username; })) fail_('Username sudah dipakai.');
    const salt = newSalt_();
    appendRow_('Users', { username: cell_(username), nama: cell_(nama), email: cell_(email), telepon: cell_(cleanText_(p.telepon, 20)), role: ROLE.BUYER, status: 'aktif', salt: salt, hash: hashPassword_(password, salt), tokenVersion: 1, createdAt: nowIso_(), lastLoginAt: '' });
    audit_(username, 'register', '');
    return { success: true, message: 'Pendaftaran berhasil. Silakan masuk.' };
  });
}

function login_(p) {
  const username = cleanText_(p.username, 20).toLowerCase();
  const password = String(p.password || '');
  if (!username || !password) fail_('Username dan kata sandi wajib diisi.');
  const failKey = 'lgfail:' + username;
  if (Number(CacheService.getScriptCache().get(failKey) || 0) >= CFG.MAX_LOGIN_FAIL) fail_('Terlalu banyak percobaan. Coba lagi beberapa menit lagi.');
  const row = rows_('Users').filter(function (r) { return r.username === username; })[0];
  const ok = row && row.status === 'aktif' && sameString_(hashPassword_(password, row.salt), row.hash);
  if (!ok) {
    hit_(failKey, CFG.LOGIN_LOCK_SEC);
    fail_('Username atau kata sandi salah.'); // pesan sama agar tidak membocorkan akun
  }
  CacheService.getScriptCache().remove(failKey);
  sheet_('Users').getRange(row._row, SHEETS.Users.indexOf('lastLoginAt') + 1).setValue(nowIso_());
  dropUserCache_(username);
  const user = getUser_(username);
  return { success: true, token: makeToken_(user), user: publicUser_(user), expiresInSec: CFG.TOKEN_TTL_SEC };
}

function logout_(p) {
  const u = authUser_(p.token);
  bumpTokenVersion_(u.username);
  return { success: true };
}
function bumpTokenVersion_(username) {
  const row = rows_('Users').filter(function (r) { return r.username === username; })[0];
  if (!row) return;
  sheet_('Users').getRange(row._row, SHEETS.Users.indexOf('tokenVersion') + 1).setValue((Number(row.tokenVersion) || 0) + 1);
  dropUserCache_(username);
}

function me_(p) { return { success: true, user: publicUser_(authUser_(p.token)) }; }

function updateProfile_(p) {
  const u = authUser_(p.token);
  const nama = cleanText_(p.nama, 60);
  if (nama.length < 2) fail_('Nama wajib diisi.');
  const email = cleanText_(p.email, 100);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail_('Format email tidak valid.');
  const row = rows_('Users').filter(function (r) { return r.username === u.username; })[0];
  const sh = sheet_('Users');
  sh.getRange(row._row, SHEETS.Users.indexOf('nama') + 1).setValue(cell_(nama));
  sh.getRange(row._row, SHEETS.Users.indexOf('email') + 1).setValue(cell_(email));
  sh.getRange(row._row, SHEETS.Users.indexOf('telepon') + 1).setValue(cell_(cleanText_(p.telepon, 20)));
  dropUserCache_(u.username);
  return { success: true, user: publicUser_(getUser_(u.username)) };
}

function changePassword_(p) {
  const u = authUser_(p.token);
  const row = rows_('Users').filter(function (r) { return r.username === u.username; })[0];
  if (!sameString_(hashPassword_(String(p.oldPassword || ''), row.salt), row.hash)) fail_('Kata sandi lama salah.');
  const baru = String(p.newPassword || '');
  if (baru.length < 8 || baru.length > 100) fail_('Kata sandi baru minimal 8 karakter.');
  setPassword_(row, baru);
  audit_(u.username, 'ganti_sandi', '');
  return { success: true, message: 'Kata sandi diperbarui. Silakan masuk lagi.' };
}
function setPassword_(row, password) {
  const salt = newSalt_();
  const sh = sheet_('Users');
  sh.getRange(row._row, SHEETS.Users.indexOf('salt') + 1).setValue(salt);
  sh.getRange(row._row, SHEETS.Users.indexOf('hash') + 1).setValue(hashPassword_(password, salt));
  sh.getRange(row._row, SHEETS.Users.indexOf('tokenVersion') + 1).setValue((Number(row.tokenVersion) || 0) + 1);
  dropUserCache_(row.username);
}

// ---------- PESANAN ----------
function orderView_(o, withDownloads, productsById) {
  const items = JSON.parse(o.itemsJson || '[]');
  const view = { id: o.id, username: o.username, items: items, total: Number(o.total) || 0, status: o.status, catatan: o.catatan || '', createdAt: toIso_(o.createdAt), paidAt: toIso_(o.paidAt) };
  if (withDownloads && o.status === 'lunas') {
    view.downloads = items.map(function (it) {
      const pr = productsById[it.id];
      return { productId: it.id, nama: it.nama, link: pr ? String(pr.linkDownload || '') : '' };
    });
  }
  return view;
}
function productsById_() {
  const m = {};
  rows_('Products').forEach(function (r) { m[r.id] = r; });
  return m;
}

function createOrder_(p) {
  const u = authUser_(p.token);
  const req = Array.isArray(p.items) ? p.items.slice(0, 20) : [];
  if (!req.length) fail_('Keranjang kosong.');
  if (hit_('ord:' + u.username, 3600) > 20) fail_('Terlalu banyak pesanan. Coba lagi nanti.');
  return withLock_(function () {
    const pmap = productsById_();
    const seen = {};
    const items = [];
    let total = 0;
    req.forEach(function (it) {
      const id = cleanText_(it && it.id, 40);
      if (!id || seen[id]) return;
      seen[id] = true;
      const pr = pmap[id];
      if (!pr || pr.status !== 'aktif') fail_('Salah satu produk sudah tidak tersedia.');
      if ((Number(pr.stok) || 0) < 1) fail_('Stok "' + pr.nama + '" habis.');
      const harga = Number(pr.harga) || 0;   // harga SELALU dari server, bukan dari klien
      items.push({ id: pr.id, nama: pr.nama, harga: harga, penjualUsername: pr.penjualUsername || '' });
      total += harga;
    });
    if (!items.length) fail_('Keranjang kosong.');
    const gratis = total === 0;
    const order = { id: newId_('INV'), username: cell_(u.username), itemsJson: JSON.stringify(items), total: total, status: gratis ? 'lunas' : 'menunggu', catatan: cell_(cleanText_(p.catatan, 200)), createdAt: nowIso_(), updatedAt: nowIso_(), paidAt: gratis ? nowIso_() : '' };
    if (gratis) adjustStock_(items, -1);
    appendRow_('Orders', order);
    audit_(u.username, 'buat_pesanan', order.id + ' total=' + total);
    const view = orderView_(order, true, productsById_());
    return { success: true, order: view, paymentInfo: gratis ? '' : (prop_('PAYMENT_INFO') || 'Hubungi admin lewat chat untuk instruksi pembayaran.') };
  });
}

// delta: -1 saat lunas (kurangi stok), +1 saat batal setelah lunas (kembalikan)
function adjustStock_(items, delta) {
  const sh = sheet_('Products');
  const col = SHEETS.Products.indexOf('stok') + 1;
  const pmap = productsById_();
  items.forEach(function (it) {
    const pr = pmap[it.id];
    if (!pr) return;
    const baru = (Number(pr.stok) || 0) + delta;
    if (baru < 0) fail_('Stok "' + pr.nama + '" tidak mencukupi.');
    sh.getRange(pr._row, col).setValue(baru);
  });
}

function getMyOrders_(p) {
  const u = authUser_(p.token);
  const pmap = productsById_();
  const list = rows_('Orders').filter(function (o) { return o.username === u.username; })
    .sort(function (a, b) { return toIso_(b.createdAt) < toIso_(a.createdAt) ? -1 : 1; })
    .map(function (o) { return orderView_(o, true, pmap); });
  return { success: true, orders: list };
}

// ---------- CHAT (diambil dari Pesaner) ----------
function convKey_(a, b) { return [a, b].sort().join('|'); }

function previewOf_(m) {
  if (m.type === 'image') return '📷 Foto';
  if (m.type === 'file') return '📎 ' + (m.fileName || 'Berkas');
  return String(m.content || '').slice(0, 80);
}

function userBrief_(username) {
  const u = getUser_(username);
  return u ? { username: u.username, nama: u.nama, role: u.role } : { username: username, nama: username, role: '' };
}

function isSellerOfAnyProduct_(username) {
  return rows_('Products').some(function (p) { return p.status === 'aktif' && p.penjualUsername === username; });
}

function getSupportContacts_(p) {
  const support = prop_('SUPPORT_USERNAME') || 'andu';
  const out = {};
  out[support] = true;
  rows_('Products').forEach(function (r) { if (r.status === 'aktif' && r.penjualUsername) out[r.penjualUsername] = true; });
  const list = Object.keys(out).map(userBrief_).filter(function (u) { return u.role; });
  return { success: true, contacts: list, supportUsername: support };
}

function getConversations_(p) {
  const me = authUser_(p.token).username;
  const byKey = {};
  rows_('Messages').forEach(function (m) {
    if (m.fromUsername !== me && m.toUsername !== me) return;
    const other = m.fromUsername === me ? m.toUsername : m.fromUsername;
    const c = byKey[other] || (byKey[other] = { username: other, unread: 0, lastAt: '', last: null });
    const at = toIso_(m.createdAt);
    if (!c.last || at >= c.lastAt) { c.last = m; c.lastAt = at; }
    if (m.toUsername === me && !m.readAt) c.unread++;
  });
  const list = Object.keys(byKey).map(function (k) {
    const c = byKey[k], b = userBrief_(k);
    return { username: k, nama: b.nama, role: b.role, lastMessage: previewOf_(c.last), lastAt: c.lastAt, lastFromMe: c.last.fromUsername === me, unread: c.unread };
  }).sort(function (a, b) { return a.lastAt < b.lastAt ? 1 : -1; });
  return { success: true, conversations: list };
}

function getConversation_(p) {
  const me = authUser_(p.token).username;
  const other = cleanText_(p.otherUsername, 20).toLowerCase();
  if (!other) fail_('Lawan bicara tidak valid.');
  const key = convKey_(me, other);
  const all = rows_('Messages').filter(function (m) { return m.convKey === key; })
    .sort(function (a, b) { return toIso_(a.createdAt) < toIso_(b.createdAt) ? -1 : 1; });
  const offset = Math.max(0, parseInt(p.offset, 10) || 0);
  const limit = Math.min(100, Math.max(1, parseInt(p.limit, 10) || CFG.CHAT_PAGE_SIZE));
  const end = all.length - offset;
  const start = Math.max(0, end - limit);
  const slice = end > 0 ? all.slice(start, end) : [];
  const names = {};
  names[me] = userBrief_(me).nama; names[other] = userBrief_(other).nama;
  return {
    success: true,
    messages: slice.map(function (m) {
      return { id: m.id, fromUsername: m.fromUsername, fromName: names[m.fromUsername] || m.fromUsername, toUsername: m.toUsername, content: m.content, type: m.type || 'text', fileUrl: m.fileUrl || '', fileName: m.fileName || '', mimeType: m.mimeType || '', productId: m.productId || '', createdAt: toIso_(m.createdAt), read: !!m.readAt };
    }),
    hasMore: start > 0,
    total: all.length
  };
}

function canMessage_(me, target) {
  if (me.username === target.username) return false;
  if (me.role === ROLE.SUPER || target.role === ROLE.SUPER) return true;
  return isSellerOfAnyProduct_(target.username) || isSellerOfAnyProduct_(me.username);
}

function sendMessage_(p) {
  const me = authUser_(p.token);
  const to = getUser_(cleanText_(p.toUsername, 20).toLowerCase());
  if (!to || to.status !== 'aktif') fail_('Penerima tidak ditemukan.');
  if (!canMessage_(me, to)) fail_('Anda tidak dapat mengirim pesan ke pengguna ini.');
  const type = ['text', 'image', 'file'].indexOf(p.type) !== -1 ? p.type : 'text';
  const content = cleanText_(p.content, CFG.CHAT_MAX_TEXT);
  let fileUrl = '', fileName = '', mimeType = '';
  if (type !== 'text') {
    fileUrl = String(p.fileUrl || '');
    if (!ALLOWED_FILE_PREFIX.test(fileUrl) || fileUrl.length > 500) fail_('Alamat berkas tidak valid.');
    fileName = cleanText_(p.fileName, 120);
    mimeType = cleanText_(p.mimeType, 100);
  } else if (!content) fail_('Pesan kosong.');
  if (hit_('msg:' + me.username, 60) > CFG.CHAT_RATE_PER_MIN) fail_('Terlalu cepat. Tunggu sebentar.');
  const msg = { id: newId_('MSG'), convKey: convKey_(me.username, to.username), fromUsername: cell_(me.username), toUsername: cell_(to.username), content: cell_(content), type: type, fileUrl: fileUrl, fileName: cell_(fileName), mimeType: mimeType, productId: cleanText_(p.productId, 40), createdAt: nowIso_(), readAt: '' };
  appendRow_('Messages', msg);
  return { success: true, messageId: msg.id, createdAt: msg.createdAt };
}

function markConversationRead_(p) {
  const me = authUser_(p.token).username;
  const other = cleanText_(p.otherUsername, 20).toLowerCase();
  const sh = sheet_('Messages');
  const col = SHEETS.Messages.indexOf('readAt') + 1;
  const key = convKey_(me, other);
  let n = 0;
  const t = nowIso_();
  rows_('Messages').forEach(function (m) {
    if (m.convKey === key && m.toUsername === me && !m.readAt) { sh.getRange(m._row, col).setValue(t); n++; }
  });
  return { success: true, marked: n };
}

function getUnreadCount_(p) {
  const me = authUser_(p.token).username;
  const n = rows_('Messages').filter(function (m) { return m.toUsername === me && !m.readAt; }).length;
  return { success: true, unread: n };
}

function searchUsers_(p) {
  const q = cleanText_(p.q, 40).toLowerCase();
  if (q.length < 3) fail_('Ketik minimal 3 huruf.');
  const list = rows_('Users').filter(function (u) { return u.status === 'aktif' && (u.username.indexOf(q) !== -1 || String(u.nama).toLowerCase().indexOf(q) !== -1); })
    .slice(0, 20).map(function (u) { return { username: u.username, nama: u.nama, role: u.role }; });
  return { success: true, users: list };
}

function bytesOf_(base64) {
  const clean = String(base64 || '').replace(/^data:[^;]+;base64,/, '');
  return Utilities.base64Decode(clean);
}
function sniffImage_(bytes) {
  const b = function (i) { return (bytes[i] + 256) % 256; };
  if (b(0) === 0xFF && b(1) === 0xD8 && b(2) === 0xFF) return 'image/jpeg';
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4E && b(3) === 0x47) return 'image/png';
  if (b(0) === 0x47 && b(1) === 0x49 && b(2) === 0x46) return 'image/gif';
  if (b(0) === 0x52 && b(1) === 0x49 && b(2) === 0x46 && b(3) === 0x46 && b(8) === 0x57 && b(9) === 0x45) return 'image/webp';
  return '';
}
function folder_(sub) {
  const root = DriveApp.getFolderById(DRIVE_FOLDER_ID);
  if (!sub) return root;
  const it = root.getFoldersByName(sub);
  return it.hasNext() ? it.next() : root.createFolder(sub);
}
function shareFile_(file) {
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
}

function uploadChatFile_(p) {
  const me = authUser_(p.token);
  if (hit_('upl:' + me.username, 60) > 6) fail_('Terlalu banyak unggahan. Tunggu sebentar.');
  const fileName = cleanText_(p.fileName, 120) || 'berkas';
  if (BLOCKED_EXT.test(fileName)) fail_('Jenis berkas tidak diizinkan.');
  const bytes = bytesOf_(p.base64Data);
  if (!bytes.length) fail_('Berkas kosong.');
  if (bytes.length > CFG.CHAT_MAX_FILE_BYTES) fail_('Ukuran berkas maksimal 25 MB.');
  let mime = String(p.mimeType || '');
  const sniff = sniffImage_(bytes);
  if (mime.indexOf('image/') === 0 && sniff) mime = sniff;
  else if (mime.indexOf('image/') === 0 && !sniff) fail_('Berkas gambar tidak valid.');
  if (!ALLOWED_MIME.test(mime)) fail_('Jenis berkas tidak diizinkan.');
  const blob = Utilities.newBlob(bytes, mime, newId_('F') + '_' + fileName.replace(/[^\w.\-]+/g, '_'));
  const file = folder_('chat').createFile(blob);
  shareFile_(file);
  const id = file.getId();
  return {
    success: true, fileId: id, fileName: fileName, mimeType: mime,
    directUrl: mime.indexOf('image/') === 0 ? 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1200' : 'https://drive.google.com/file/d/' + id + '/view',
    viewUrl: 'https://drive.google.com/file/d/' + id + '/view'
  };
}

// ---------- SUPERADMIN: PRODUK (CRUD dari Todipener) ----------
function productFromInput_(inp, existing) {
  const nama = cleanText_(inp.nama, 120);
  const deskripsi = cleanText_(inp.deskripsi, 2000);
  const harga = Number(inp.harga), stok = Number(inp.stok);
  const kategori = cleanText_(inp.kategori, 40);
  if (!nama) fail_('Nama produk wajib diisi.');
  if (!deskripsi) fail_('Deskripsi wajib diisi.');
  if (!isFinite(harga) || harga < 0) fail_('Harga tidak valid.');
  if (!isFinite(stok) || stok < 0 || Math.floor(stok) !== stok) fail_('Stok harus bilangan bulat 0 atau lebih.');
  if (!kategori) fail_('Kategori wajib diisi.');
  const hargaCoret = inp.hargaCoret === '' || inp.hargaCoret == null ? 0 : Number(inp.hargaCoret);
  if (!isFinite(hargaCoret) || hargaCoret < 0) fail_('Harga coret tidak valid.');
  const link = cleanText_(inp.linkDownload, 500);
  if (link && !/^https:\/\//i.test(link)) fail_('Tautan unduhan harus diawali https://');
  const status = inp.status === 'nonaktif' ? 'nonaktif' : 'aktif';
  const penjual = cleanText_(inp.penjualUsername, 20).toLowerCase() || (prop_('SUPPORT_USERNAME') || 'andu');
  if (!getUser_(penjual)) fail_('Username penjual tidak ditemukan.');
  const gid = cleanText_(inp.gambarId, 120);
  return {
    id: existing ? existing.id : newId_('PRD'),
    nama: cell_(nama), deskripsi: cell_(deskripsi), harga: harga, hargaCoret: hargaCoret, stok: stok,
    kategori: cell_(kategori), gambarId: gid,
    gambarUrl: gid ? 'https://drive.google.com/thumbnail?id=' + gid + '&sz=w800' : '',
    linkDownload: link, status: status, penjualUsername: cell_(penjual),
    createdAt: existing ? existing.createdAt : nowIso_(), updatedAt: nowIso_()
  };
}

function productAdminView_(r) {
  return { id: r.id, nama: r.nama, deskripsi: r.deskripsi, harga: Number(r.harga) || 0, hargaCoret: Number(r.hargaCoret) || 0, stok: Number(r.stok) || 0, kategori: r.kategori, gambarId: r.gambarId, gambarUrl: r.gambarUrl, linkDownload: r.linkDownload, status: r.status, penjualUsername: r.penjualUsername, createdAt: toIso_(r.createdAt), updatedAt: toIso_(r.updatedAt) };
}

function getProducts_(p) {
  const all = rows_('Products');
  let list = all.slice();
  const q = cleanText_(p.q, 60).toLowerCase(), st = cleanText_(p.status, 10), kat = cleanText_(p.kategori, 40);
  if (st) list = list.filter(function (r) { return r.status === st; });
  if (kat) list = list.filter(function (r) { return r.kategori === kat; });
  if (q) list = list.filter(function (r) { return (r.id + ' ' + r.nama + ' ' + r.kategori).toLowerCase().indexOf(q) !== -1; });
  list.sort(function (a, b) { return toIso_(b.createdAt) < toIso_(a.createdAt) ? -1 : 1; });
  const offset = Math.max(0, parseInt(p.offset, 10) || 0);
  const limit = Math.min(CFG.PRODUCT_PAGE_MAX, Math.max(1, parseInt(p.limit, 10) || 20));
  const kategori = {};
  all.forEach(function (r) { if (r.kategori) kategori[r.kategori] = true; });
  return {
    success: true,
    products: list.slice(offset, offset + limit).map(productAdminView_),
    total: all.length, filtered: list.length, offset: offset, limit: limit,
    totalAktif: all.filter(function (r) { return r.status === 'aktif'; }).length,
    totalHabis: all.filter(function (r) { return (Number(r.stok) || 0) === 0; }).length,
    totalKategori: Object.keys(kategori).length,
    kategoriList: Object.keys(kategori).sort()
  };
}

function getProduct_(p) {
  const id = cleanText_(p.id, 40);
  const r = rows_('Products').filter(function (x) { return x.id === id; })[0];
  if (!r) fail_('Produk tidak ditemukan.');
  return { success: true, product: productAdminView_(r) };
}

function addProduct_(p) {
  const admin = requireAdmin_(p);
  return withLock_(function () {
    const prod = productFromInput_(p.product || {}, null);
    appendRow_('Products', prod);
    audit_(admin.username, 'tambah_produk', prod.id + ' ' + prod.nama);
    return { success: true, id: prod.id };
  });
}

function updateProduct_(p) {
  const admin = requireAdmin_(p);
  return withLock_(function () {
    const inp = p.product || {};
    const existing = rows_('Products').filter(function (x) { return x.id === cleanText_(inp.id, 40); })[0];
    if (!existing) fail_('Produk tidak ditemukan.');
    const prod = productFromInput_(inp, existing);
    writeRow_('Products', existing._row, prod);
    audit_(admin.username, 'ubah_produk', prod.id + ' ' + prod.nama);
    return { success: true };
  });
}

function deleteProduct_(p) {
  const admin = requireAdmin_(p);
  return withLock_(function () {
    const id = cleanText_(p.id, 40);
    const existing = rows_('Products').filter(function (x) { return x.id === id; })[0];
    if (!existing) fail_('Produk tidak ditemukan.');
    const dipakai = rows_('Orders').some(function (o) { return o.status === 'lunas' && String(o.itemsJson).indexOf('"' + id + '"') !== -1; });
    if (dipakai) fail_('Produk sudah pernah terjual. Ubah statusnya menjadi nonaktif agar pembeli tetap bisa mengunduh.');
    sheet_('Products').deleteRow(existing._row);
    audit_(admin.username, 'hapus_produk', id + ' ' + existing.nama);
    return { success: true };
  });
}

function uploadImage_(p) {
  const admin = requireAdmin_(p);
  const bytes = bytesOf_(p.base64);
  if (!bytes.length) fail_('Berkas kosong.');
  if (bytes.length > CFG.IMAGE_MAX_BYTES) fail_('Ukuran gambar maksimal 5 MB.');
  const mime = sniffImage_(bytes);
  if (!mime) fail_('Hanya gambar JPEG, PNG, GIF, atau WebP yang diizinkan.');
  const nama = newId_('IMG') + '_' + cleanText_(p.filename, 80).replace(/[^\w.\-]+/g, '_');
  const file = folder_('produk').createFile(Utilities.newBlob(bytes, mime, nama));
  shareFile_(file);
  audit_(admin.username, 'unggah_gambar', file.getId());
  return { success: true, fileId: file.getId(), thumbnailUrl: 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w800' };
}

// ---------- SUPERADMIN: STATISTIK, PENGGUNA, PESANAN ----------
function getStats_() {
  const prods = rows_('Products'), orders = rows_('Orders'), users = rows_('Users');
  const lunas = orders.filter(function (o) { return o.status === 'lunas'; });
  const kategori = {};
  prods.forEach(function (r) { if (r.kategori) kategori[r.kategori] = true; });
  return {
    success: true,
    produk: { total: prods.length, aktif: prods.filter(function (r) { return r.status === 'aktif'; }).length, habis: prods.filter(function (r) { return (Number(r.stok) || 0) === 0; }).length, kategori: Object.keys(kategori).length },
    pesanan: { total: orders.length, menunggu: orders.filter(function (o) { return o.status === 'menunggu'; }).length, lunas: lunas.length, pendapatan: lunas.reduce(function (s, o) { return s + (Number(o.total) || 0); }, 0) },
    pengguna: { total: users.length, pembeli: users.filter(function (u) { return u.role === ROLE.BUYER; }).length }
  };
}

function getUsers_(p) {
  const q = cleanText_(p.q, 40).toLowerCase();
  let list = rows_('Users');
  if (q) list = list.filter(function (u) { return (u.username + ' ' + u.nama + ' ' + u.email).toLowerCase().indexOf(q) !== -1; });
  const total = list.length;
  const offset = Math.max(0, parseInt(p.offset, 10) || 0), limit = Math.min(100, Math.max(1, parseInt(p.limit, 10) || 30));
  return { success: true, total: total, users: list.slice(offset, offset + limit).map(function (u) {
    return { username: u.username, nama: u.nama, email: u.email, telepon: u.telepon, role: u.role, status: u.status, createdAt: toIso_(u.createdAt), lastLoginAt: toIso_(u.lastLoginAt) };
  }) };
}

function updateUser_(p) {
  const admin = requireAdmin_(p);
  const username = cleanText_(p.username, 20).toLowerCase();
  const row = rows_('Users').filter(function (u) { return u.username === username; })[0];
  if (!row) fail_('Pengguna tidak ditemukan.');
  if (username === admin.username) fail_('Anda tidak dapat mengubah akun Anda sendiri di sini.');
  const sh = sheet_('Users');
  if (p.role !== undefined) {
    if ([ROLE.SUPER, ROLE.BUYER].indexOf(p.role) === -1) fail_('Peran tidak valid.');
    sh.getRange(row._row, SHEETS.Users.indexOf('role') + 1).setValue(p.role);
  }
  if (p.status !== undefined) {
    if (['aktif', 'nonaktif'].indexOf(p.status) === -1) fail_('Status tidak valid.');
    sh.getRange(row._row, SHEETS.Users.indexOf('status') + 1).setValue(p.status);
  }
  bumpTokenVersion_(username);
  audit_(admin.username, 'ubah_pengguna', username + ' role=' + (p.role || '-') + ' status=' + (p.status || '-'));
  return { success: true };
}

function resetUserPassword_(p) {
  const admin = requireAdmin_(p);
  const username = cleanText_(p.username, 20).toLowerCase();
  const row = rows_('Users').filter(function (u) { return u.username === username; })[0];
  if (!row) fail_('Pengguna tidak ditemukan.');
  const baru = String(p.newPassword || '');
  if (baru.length < 8 || baru.length > 100) fail_('Kata sandi baru minimal 8 karakter.');
  setPassword_(row, baru);
  audit_(admin.username, 'reset_sandi', username);
  return { success: true };
}

function getOrders_(p) {
  const st = cleanText_(p.status, 12), q = cleanText_(p.q, 40).toLowerCase();
  let list = rows_('Orders');
  if (st) list = list.filter(function (o) { return o.status === st; });
  if (q) list = list.filter(function (o) { return (o.id + ' ' + o.username).toLowerCase().indexOf(q) !== -1; });
  list.sort(function (a, b) { return toIso_(b.createdAt) < toIso_(a.createdAt) ? -1 : 1; });
  const total = list.length;
  const offset = Math.max(0, parseInt(p.offset, 10) || 0), limit = Math.min(100, Math.max(1, parseInt(p.limit, 10) || 30));
  const pmap = productsById_();
  return { success: true, total: total, orders: list.slice(offset, offset + limit).map(function (o) { return orderView_(o, false, pmap); }) };
}

function updateOrderStatus_(p) {
  const admin = requireAdmin_(p);
  const status = cleanText_(p.status, 12);
  if (ORDER_STATUS.indexOf(status) === -1) fail_('Status pesanan tidak valid.');
  return withLock_(function () {
    const o = rows_('Orders').filter(function (x) { return x.id === cleanText_(p.id, 40); })[0];
    if (!o) fail_('Pesanan tidak ditemukan.');
    if (o.status === status) return { success: true };
    const items = JSON.parse(o.itemsJson || '[]');
    if (status === 'lunas') adjustStock_(items, -1);
    if (o.status === 'lunas' && status !== 'lunas') adjustStock_(items, +1);
    const sh = sheet_('Orders');
    sh.getRange(o._row, SHEETS.Orders.indexOf('status') + 1).setValue(status);
    sh.getRange(o._row, SHEETS.Orders.indexOf('updatedAt') + 1).setValue(nowIso_());
    sh.getRange(o._row, SHEETS.Orders.indexOf('paidAt') + 1).setValue(status === 'lunas' ? nowIso_() : '');
    audit_(admin.username, 'status_pesanan', o.id + ' -> ' + status);
    return { success: true };
  });
}

// ---------- SETUP (jalankan manual dari editor Apps Script) ----------
/** Membuat sheet, rahasia acak, dan akun superadmin. Sandi dicetak SEKALI di Log. */
function setupAwal() {
  if (SPREADSHEET_ID.indexOf('PASTE_') === 0 || DRIVE_FOLDER_ID.indexOf('PASTE_') === 0) {
    throw new Error('Isi SPREADSHEET_ID dan DRIVE_FOLDER_ID di bagian atas Code.gs dulu.');
  }
  Object.keys(SHEETS).forEach(sheet_);
  if (!prop_('TOKEN_SECRET')) setProp_('TOKEN_SECRET', newSalt_() + newSalt_());
  if (!prop_('PEPPER')) setProp_('PEPPER', newSalt_() + newSalt_());
  if (!prop_('SUPPORT_USERNAME')) setProp_('SUPPORT_USERNAME', 'andu');
  const username = prop_('SUPPORT_USERNAME');
  if (rows_('Users').some(function (u) { return u.username === username; })) {
    Logger.log('Akun "' + username + '" sudah ada. Gunakan setSandiSuperadmin() untuk mengganti sandi.');
    return;
  }
  const sandi = Utilities.getUuid().replace(/-/g, '').slice(0, 14) + 'A!';
  const salt = newSalt_();
  appendRow_('Users', { username: cell_(username), nama: 'ANDU Support', email: '', telepon: '', role: ROLE.SUPER, status: 'aktif', salt: salt, hash: hashPassword_(sandi, salt), tokenVersion: 1, createdAt: nowIso_(), lastLoginAt: '' });
  Logger.log('SUPERADMIN DIBUAT. Username: ' + username + ' | Sandi: ' + sandi + ' (catat, lalu ganti segera)');
}

/** Ganti sandi superadmin: ubah nilai sandiBaru di bawah lalu jalankan. */
function setSandiSuperadmin() {
  const username = prop_('SUPPORT_USERNAME') || 'andu';
  const sandiBaru = 'GANTI_DENGAN_SANDI_KUAT_MINIMAL_12_KARAKTER';
  if (sandiBaru.indexOf('GANTI_') === 0) throw new Error('Isi sandiBaru dulu.');
  const row = rows_('Users').filter(function (u) { return u.username === username; })[0];
  if (!row) throw new Error('Akun tidak ditemukan. Jalankan setupAwal() dulu.');
  setPassword_(row, sandiBaru);
  Logger.log('Sandi "' + username + '" diperbarui.');
}

/** Atur info pembayaran yang tampil ke pembeli setelah membuat pesanan. */
function setInfoPembayaran() {
  setProp_('PAYMENT_INFO', 'Transfer ke Bank XXX 0000000000 a.n. NAMA. Kirim bukti transfer lewat chat dengan menyebut nomor pesanan.');
}

function testSetup() {
  Logger.log('Sheets: ' + Object.keys(SHEETS).map(function (n) { return n + '=' + (sheet_(n).getLastRow() - 1); }).join(', '));
  Logger.log('TOKEN_SECRET ada: ' + !!prop_('TOKEN_SECRET'));
}
