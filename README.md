# ANDU Marketplace (Jekyll + GitHub Pages + Google Apps Script)

Marketplace produk digital untuk **andu.my.id**. Tampilan mengikuti desain ANDU (Alfagift style, mobile-first).
Chat diambil dari **Pesaner**, dan CRUD superadmin diambil dari **Todipener**.

```
Pembeli / Superadmin (peramban)
   │  halaman statis Jekyll di GitHub Pages  (SEO: tiap produk punya halaman sendiri)
   │  JavaScript sisi klien  ──POST/GET──►  Google Apps Script (backend/Code.gs)
   │                                          ├─ Google Sheets: Users, Products, Orders, Messages, Log
   │                                          └─ Google Drive : gambar produk + lampiran chat
   └─ GitHub Actions (tiap jam) mengambil produk aktif ► membuat halaman produk statis ► deploy
```

## Isi repo

| Bagian | Fungsi |
|---|---|
| `backend/Code.gs` | Seluruh backend: akun, produk (CRUD), pesanan, chat, audit log |
| `backend/test/` | Uji otomatis (`run.js` = backend, `integrasi.js` = JavaScript klien + backend) |
| `scripts/ambil_produk.js` | Saat build: ambil produk aktif ► `_produk/*.md` + `_data/produk.json` |
| `_layouts/`, `_includes/` | Kerangka halaman, SEO (title, description, canonical, Open Graph, JSON-LD Product) |
| `index.html`, `produk/`, `promo.html` | Beranda, katalog (cari/filter/urut), promo & gratis |
| `keranjang.html`, `pesanan.html`, `akun.html` | Keranjang, pesanan + unduhan, daftar/masuk/profil |
| `pesan.html` + `assets/js/chat.js` | **Chat** (logika Pesaner) |
| `superadmin/` + `assets/js/admin-*.js` | **CRUD superadmin** (logika Todipener): dashboard, form produk, pesanan, pengguna |
| `.github/workflows/pages.yml` | Build CSS + ambil produk + Jekyll + deploy, dijadwalkan tiap jam |

## Pemasangan (urut)

1. **Backend**: ikuti [`backend/README.md`](backend/README.md) (Spreadsheet, folder Drive, Apps Script, deploy, `setupAwal`). Catat URL `/exec` dan sandi superadmin yang dicetak sekali di Log.
2. **Repo GitHub**: buat repo (mis. `market`) dan unggah seluruh isi folder ini.
3. **`_config.yml`**: isi `api_url` (URL `/exec`), `url`, `baseurl` (mis. `/market`; kosongkan jika di akar domain), `kontak_email`, `blog_url`, `studio_url`.
4. **GitHub Secrets**: *Settings ▸ Secrets and variables ▸ Actions ▸ New secret* → `GAS_URL` = URL `/exec` yang sama.
5. **GitHub Pages**: *Settings ▸ Pages ▸ Source = GitHub Actions*. Jalankan workflow sekali (*Actions ▸ Run workflow*).
6. Masuk ke `…/superadmin/` dengan akun superadmin, tambahkan produk. Produk muncul di katalog statis pada build berikutnya (maks. 1 jam), atau jalankan workflow manual. Detail harga/stok di halaman produk selalu disegarkan langsung dari backend.
7. Domain: ikuti pola yang sama dengan blog (repo proyek di bawah domain `andu.my.id` otomatis tampil di `andu.my.id/<nama-repo>/`).

Pratinjau lokal: `npm install && npm run css && npm run produk:contoh && bundle install && bundle exec jekyll serve`.

## Alur pembelian

Keranjang ► **Buat pesanan** (server menghitung ulang harga & stok) ► instruksi pembayaran ► pembeli kirim bukti lewat **chat** ► superadmin menandai **Lunas** ► tautan unduhan terbuka di halaman **Pesanan**.
Produk gratis langsung lunas. Pembatalan pesanan lunas mengembalikan stok dan menutup tautan unduhan.

## Yang diambil dari Pesaner dan Todipener

**Chat (Pesaner):** `getConversations`, `getConversation`, `sendMessage`, `markConversationRead`, `uploadChatFile`; 30 pesan per halaman ("Muat pesan sebelumnya"), polling thread 4 dtk / daftar 10 dtk / lencana 20 dtk, batas berkas 25 MB, kirim optimistis dengan status ⏳ ✓ ✓✓, coba ulang, **antrean offline**, notifikasi peramban, pencarian pengguna minimal 3 huruf (superadmin), balasan cepat, banner konteks produk/pesanan.
Tidak dibawa: grup, voice note, kirim kontak, dan fitur khusus Android.

**CRUD superadmin (Todipener):** login dengan token sesi, dashboard statistik, tabel produk (cari ber-debounce, filter status/kategori, paginasi), form tambah/ubah (validasi, unggah gambar base64 ke Drive maks 5 MB, seret-lepas), hapus dengan konfirmasi.

## Perbaikan keamanan dibanding Todipener/Pesaner asli

- Kata sandi **di-hash dengan salt + pepper** (bukan teks polos di sheet). Akun superadmin dibuat dengan sandi **acak**, bukan `password123`.
- **Tautan unduhan tidak pernah publik**: endpoint katalog tidak mengirimnya; hanya dirilis untuk pesanan lunas.
- Token **bertanda tangan** dengan masa berlaku, dicabut saat ganti sandi/logout/nonaktif; login dibatasi 5 percobaan; semua aksi sensitif lewat **POST**.
- Chat memakai **identitas dari token** (di Pesaner asli identitas dikirim sebagai parameter sehingga percakapan orang lain bisa dibaca).
- Pembeli hanya bisa chat dengan dukungan/penjual (anti-spam); pembatas laju pesan & unggahan; berkas diperiksa tanda tangan dan jenisnya.
- Seluruh keluaran HTML di-escape; tautan di pesan diberi `rel="ugc nofollow noopener"`; sel Sheets dilindungi dari injeksi rumus.
- Hanya superadmin yang bisa CRUD (Todipener asli membolehkan admin mana pun mengubah produk siapa pun); setiap aksi tercatat di sheet `Log`.

## Pengujian

`npm install && npm run uji`
- `backend/test/run.js`: **98 uji** backend dengan simulasi Sheets/Drive/Cache (termasuk perilaku Sheets yang mengubah "0812" jadi angka).
- `backend/test/integrasi.js`: **87 uji** JavaScript klien di jsdom terhubung ke backend: daftar/masuk, keranjang, pesanan, unduhan, chat (kirim, balas, dibaca, lampiran, offline, paginasi, XSS), serta form dan dashboard superadmin.

## Batasan yang perlu Anda ketahui

- Saya **belum bisa menjalankan Apps Script asli maupun build Jekyll** di lingkungan saya. Kode diuji lewat simulasi dan pengurai Liquid. Build pertama di GitHub Actions adalah uji sesungguhnya; periksa log jika ada galat.
- Pembayaran **manual** (transfer + verifikasi admin). Integrasi gateway/QRIS belum ada.
- Chat memakai **polling**, bukan koneksi langsung, dan Apps Script punya kuota harian. Cocok untuk toko kecil-menengah; untuk trafik besar pindahkan chat ke layanan realtime.
- Sheets dibaca penuh tiap permintaan. Nyaman sampai ribuan baris; arsipkan sheet `Messages`/`Log` secara berkala.
- Berkas Drive (gambar produk, lampiran chat) dapat dibuka siapa pun yang memegang tautannya.
- Belum ada: poin loyalitas, ulasan/rating, flash sale, akademi, direktori studio, dan halaman toko kreator (ada di desain, tidak diminta). Kerangkanya siap ditambah.
- Teks syarat dan privasi hanyalah kerangka. Mohon ditinjau sebelum dipakai.
