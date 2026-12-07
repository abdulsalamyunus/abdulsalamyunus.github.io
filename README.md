# andu OS (Astro SSG + GitHub Pages)

Proyek **andu OS v2.7** siap pakai untuk **GitHub Pages** dengan dukungan **SEO penuh per aplikasi** (`sitemap.xml`, `robots.txt`, JSON-LD `WebApplication`, serta rute HTML statis terpisah untuk setiap aplikasi seperti `/kalkulator/`, `/catatan/`, `/kamera/`, `/galeri/`, `/pengaturan/`, dll.).

## Cara Deploy ke GitHub Pages

1. Ekstrak seluruh **isi di dalam folder** `.zip` ini langsung ke root repository GitHub Anda (`package.json`, `astro.config.mjs`, `src/`, `.github/`).
2. Commit & push ke branch `main`.
3. Di repository GitHub, buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan otomatis membangun dan memublikasikan situs ke GitHub Pages.

## Domain: os.andu.my.id

1. Berkas `public/CNAME` sudah berisi `os.andu.my.id`.
2. DNS: buat record **CNAME** `os` → `abdulsalamyunus.github.io`.
3. GitHub: Settings → Pages → Source **GitHub Actions**, Custom domain `os.andu.my.id`, centang **Enforce HTTPS**.
4. Jika API key Firebase dibatasi referrer di Google Cloud Console, tambahkan `https://os.andu.my.id/*`.

## Pembagian tugas Pesaner di dalam OS

- **Pesan**: hanya Chat. Tombol Profil dan Keluar tidak ada di sini; mengetuk avatar lawan bicara membuka Profil di Pengaturan.
- **Pengaturan**: grup *Akun Pesaner* (Profil, Keluar) dan *Aplikasi & Notifikasi* (pasang PWA, izin notifikasi). Profil memakai iframe Pesaner yang sama (konteks `settings`).
- **Musik** (+ Dynamic Island + widget homescreen): menggantikan tombol 🎵 di header Pesaner. Playlist otomatis dari postingan `#musik` di Feed, diputar lewat YouTube. Kunci penyimpanan sama dengan Pesaner lama.

## PWA tanpa bentrok

- OS **tidak punya** service worker. Satu-satunya SW adalah `apps/pesaner/sw.js` dengan scope `/apps/pesaner/` (didaftarkan iframe), jadi halaman OS tidak ter-cache/ter-intercept.
- Kartu pasang aplikasi dan izin notifikasi ditampilkan OS (iframe tidak pernah menerima `beforeinstallprompt`); status diteruskan ke Pesaner lewat `postMessage`. Yang terpasang adalah **andu OS** (`manifest.webmanifest`).
- Push FCM: token didaftarkan iframe ke SW Pesaner; klik notifikasi membuka `/pesan/` di chat yang tepat.

## Pesaner ringan (v2.8)

`apps/pesaner/index.html` dari ±2,5 MB menjadi ±0,6 MB: logo base64 ×3 diganti `icons/logo-64.png`; 15 aplikasi monster dipindah ke `mapp/*.html` (dimuat hanya saat skill dibuka); Tailwind runtime diganti `pesaner.css` (±40 KB, dibuat sekali lewat Tailwind CLI); GTM, Firebase Analytics, Chart.js, Font Awesome, dan font Fredoka/Caveat/Newsreader dibuang; Leaflet dimuat saat "Bagikan Lokasi" dibuka; Material Symbols dipangkas ke ikon yang dipakai.
Tema di dalam OS ditimpa oleh blok `<style id="os-theme">` (aktif hanya jika `html[data-ctx]`), mengikuti mode gelap/terang OS lewat pesan `theme`.
Jika menambah kelas Tailwind baru ke `index.html`, bangun ulang `pesaner.css` (`npx tailwindcss -c tools/tailwind.config.js -i tools/in.css -o public/apps/pesaner/pesaner.css --minify`).

## Capata (menu Cuaca)

`public/apps/capata/index.html` adalah Capata (data BMKG) yang di-embed lewat iframe kedua `#appEmbedExt`. GTM dibuang; Tailwind CDN diganti `capata.css` (±17 KB). Jika menambah kelas Tailwind baru, bangun ulang: `npx tailwindcss -c tools/capata.tailwind.config.js -i tools/in.css -o public/apps/capata/capata.css --minify`. SW `apps/capata/sw.js` (scope `/apps/capata/`) men-cache halaman untuk offline (tanpa push; notifikasi gempa dari Pesaner); tidak bentrok dengan SW Pesaner. Widget cuaca homescreen membaca IndexedDB `cuacaGempaKitaDB` milik Capata.

## Peta

`public/apps/peta/index.html` (Leaflet + OpenStreetMap, pencarian Nominatim, GPS, pin yang bisa digeser) di-embed di menu Peta lewat iframe `#appEmbedExt`, dengan referensi dari fitur Bagikan Lokasi di Pesaner.

## Kalkulator

Mode Dasar/Ilmiah memakai mesin ekspresi sendiri (tanpa eval): urutan operasi, tanda kurung, perkalian implisit, DEG/RAD, sin/cos/tan (+invers lewat 2nd), ln, log, √, x², xʸ, x⁻¹, eˣ, 10ˣ, n!, π, e, Ans, ±, 
## Kalkulator

Mode Dasar/Ilmiah memakai mesin ekspresi sendiri (tanpa eval): urutan operasi, tanda kurung, perkalian implisit, DEG/RAD, sin/cos/tan (+invers lewat 2nd), ln, log, √, x², xʸ, x⁻¹, eˣ, 10ˣ, n!, π, e, Ans, ±, %. Logika ada di `BaseLayout.astro` (`calcEvalNum`, `calcInput`).

## Kalender

Kalender bulanan Masehi / Hijriyah / Keduanya memakai `Intl` (islamic-umalqura atau islamic-civil), tanpa library. Preferensi tersimpan di `localStorage` kunci `andu_cal_prefs`. Hari besar Islam dihitung dari tanggal Hijriyah; hari nasional hanya yang tanggalnya tetap (cuti bersama dan libur yang bergeser tidak disertakan).

## Equalizer (menu Musik)

Panel **Equalizer** ada di app Musik (di bawah kontrol putar, tertutup secara bawaan; saklar on/off ada di barisnya). Berasal dari `advanzer.html`, ditulis ulang agar memakai tema OS (gelap/terang) dan state pemutar Musik. Isinya: 10 preset, 10 pita (32 Hz–16 kHz, ±12 dB, fader vertikal), pre-gain, bass/treble boost, reverb (8 mode), echo (7 mode, ping-pong stereo sungguhan), visualisasi (kurva/spektrum/gelombang), dan ekspor WAV.

- **Hanya untuk berkas audio lokal.** Tombol *Berkas audio* (di grup *Tambah Lagu*) memasukkan mp3/m4a/wav/ogg/flac dari perangkat ke antrean (ikon 🎧). Berkas diputar lewat elemen `<audio>` + Web Audio API. Lagu YouTube diputar di iframe lintas-origin sehingga browser tidak mengizinkan audionya diproses; panel menampilkan keterangan ini saat lagu YouTube aktif.
- **Berlaku sebelum dan saat memutar.** Pengaturan disimpan di `localStorage` (`andu_eq_v1`) dan dipakai otomatis pada lagu lokal berikutnya. Menggeser kontrol saat EQ mati menyalakannya kembali. Saklar mati = bypass penuh (suara asli).
- **Equalizer untuk YouTube (opsional, Chrome/Edge di komputer).** Bagian *Equalizer untuk YouTube* di panel membuka jendela kecil `public/apps/eq/index.html`. Di sana pengguna memilih tab andu OS dan mencentang *Bagikan audio tab*; audio tab ditangkap (`getDisplayMedia` dengan `suppressLocalAudioPlayback`), diproses dengan DSP yang sama, lalu diputar dari jendela itu. Harus jendela terpisah: bila diputar di tab yang sama, keluaran EQ ikut tertangkap lagi sehingga terjadi umpan balik. Pengaturan dan volume disinkronkan lewat `BroadcastChannel('andu-eq-v1')`. Selama mode ini aktif, EQ lokal di-bypass dan volume YouTube/master dipatok 100% agar tidak diproses atau diredam dua kali; semuanya kembali normal saat jendela ditutup atau berbagi dihentikan. Suara tertunda sekitar 0,1–0,3 dtk dari gambar, tidak tersedia di ponsel, Firefox, dan Safari.
- **Volume** mengikuti tombol volume OS (master gain di ujung rantai, setelah analyser).
- Berkas lokal tidak disimpan ke playlist (URL blob hanya hidup selama sesi), jadi tidak ikut tersimpan ke `pesaner_pl_<user>` dan tidak pernah dibagikan ke Feed.
- Perubahan di `BaseLayout.astro`: modul `EQ_*`/`eq*` sebelum `initMusic()`, cabang "lokal" pada `playTrack`, `togglePlay`, `prevTrack`, `stopMusic`, `musicSeek`, `tickMusicProgress`, `setMusicVolume`, Media Session, dan antrean; semua handler baru diekspor di `Object.assign(window, …)`.

## Dompet & Catatan (akun Pesaner)

`public/apps/dompet/` (Keuangan) dan `public/apps/catatan/` (Jurnal + catatan lokal) di-embed lewat iframe `#appEmbedExt`. Keduanya memakai backend Apps Script Pesaner (aksi `getFinanceData`, `saveFinanceTx`, `getJournalEntries`, dst.) dengan `username` dari `localStorage.pesaner_user`, jadi data sama dengan Pesaner. Util bersama ada di `public/apps/_shared/` (tema mengikuti OS). Tanpa login Pesaner, halaman meminta masuk lewat menu Pesan; catatan lokal tetap jalan (kunci `andu_notes`).

## App Market (andu.my.id/market)

Menu **App Market** memuat marketplace `https://andu.my.id/market/` di iframe kedua `#appEmbedExt` (`embedUrl` pada `src/data/apps.ts`). Repo market tetap dibangun dan diterbitkan sendiri (Jekyll, katalog disegarkan tiap jam), jadi tidak ada salinan yang bisa basi di repo OS.

- **Sesi login**: `andu.my.id` dan `os.andu.my.id` satu situs (same-site), sehingga login market di `localStorage` andu.my.id tetap berlaku di dalam OS. Jika market kelak dipindah ke situs lain, browser dapat memisahkan penyimpanan iframe dan pengguna harus masuk ulang.
- **Badge**: market (mode di dalam OS) mengirim jumlah chat belum dibaca lewat `postMessage` (`source: 'andu-market'`); OS memeriksa `origin` dan `source` lalu memasang badge di ikon App Market (disimpan di `andu_market_unread`). Badge hanya diperbarui saat App Market pernah dibuka di sesi itu.
- **Perubahan di repo market** (lihat `market-embed-patch`): kelas `in-os` pada `<html>` bila dimuat di iframe, menyembunyikan bilah ekosistem dan footer; `core.js` mengirim badge. Tanpa patch itu iframe tetap jalan, hanya tampil dengan bilah dan footer tambahan.
- Notifikasi tiruan "2 Pembaruan Tersedia" dan badge statis "2" dihapus.
- Market selalu bertema terang/royal; belum mengikuti mode gelap OS.

## PROGITA

`public/apps/progita/index.html` (Program Digitalisasi Arsip Kecamatan Jatisampurna) di-embed lewat iframe `#appEmbedExt` dan muncul di homescreen halaman 2 (ikon "Progita", rute `/progita/`). Aplikasi tetap mandiri: login email/sandi PROGITA sendiri dan backend Apps Script sendiri (`GAS_URL` di dalam berkas), tidak memakai akun Pesaner. Cache respons di IndexedDB `progita-cache` (origin OS). Perubahan dari berkas asli: GTM/gtag dibuang dan ditambah `noindex`. Tema PROGITA (navy/teal) belum mengikuti mode gelap/terang OS.

### Login PROGITA dengan akun Pesaner
Form login Progita memakai **username + sandi Pesaner** (username terakhir otomatis terisi dari `pesaner_user`, sandi tetap diketik). Server Progita memverifikasi sandi ke Pesaner dan hanya mengizinkan akun yang dipetakan Super Admin (kolom "Pesaner Username"). Tautan "Masuk dengan email PROGITA" tersedia sebagai cadangan. Perubahan server: lihat `progita-sso/` (`progita-sso.gs`, `CATATAN-DEPLOY.md`).

## Progita: akun Masyarakat & pengajuan petugas

Akun Pesaner otomatis menjadi **Masyarakat** di Progita (hanya arsip privat milik sendiri + pelacakan layanan). Mengajukan diri lewat menu "Ajukan Petugas"; Super Admin menyetujui di "Pengajuan Petugas" → role Admin. Semua batasan dijaga di server: lihat `progita-masyarakat/progita-masyarakat.gs` dan `CATATAN-DEPLOY-MASYARAKAT.md`.

## Kamera & Galeri (AnduMedia)

Satu modul `public/assets/andu-media/media.js` untuk dua aplikasi (IndexedDB `anduMediaDB`, pengaturan di `andu_cam_prefs_v1`), dimuat malas saat Kamera/Galeri dibuka. Galeri juga dipakai untuk memilih foto wallpaper (Pengaturan → Wallpaper → Pilih dari Galeri; disimpan di IndexedDB `anduWallpaperDB`).

## Kompas

`public/apps/kompas/index.html` (iframe `#appEmbedExt`): kompas dari sensor orientasi (Android `deviceorientationabsolute`, iOS `webkitCompassHeading` dengan izin), 8 mata angin + derajat, dan arah **kiblat** dari lokasi GPS (getar saat tepat). Iframe diberi izin `accelerometer; gyroscope; magnetometer`. Perangkat tanpa magnetometer (kebanyakan komputer) hanya menampilkan pesan.

## Terjemahan

`public/apps/terjemahan/index.html` di-embed lewat iframe `#appEmbedExt`; tema mengikuti OS (`_shared`). 20 bahasa (termasuk Jawa dan Sunda), deteksi bahasa otomatis, dengar hasil (`speechSynthesis`), salin, bagikan, dikte (`SpeechRecognition`, bila ada), dan riwayat 20 terjemahan terakhir (`localStorage` kunci `andu_trans_hist`).
- **Mesin utama**: API Translator bawaan Chrome (di perangkat; teks tidak dikirim ke server mana pun). Terjemahan otomatis saat mengetik hanya berjalan bila model bahasa sudah terunduh; jika belum, unduhan dimulai saat tombol *Terjemahkan* ditekan.
- **Cadangan**: MyMemory (`api.mymemory.translated.net`, teks dikirim ke layanan itu; kuota gratis harian terbatas). Teks dipecah per kalimat ≤450 byte karena batas per permintaan.
- Deteksi bahasa bawaan memakai alfabet dan kata umum (Indonesia, Inggris, Jawa, Sunda, Prancis, Jerman, Spanyol, Portugis, Italia, Belanda, Arab, Mandarin, Jepang, Korea, Rusia, Thai, Hindi); teks sangat pendek mungkin tidak terdeteksi.

## Berkas

`public/apps/berkas/index.html` (iframe `#appEmbedExt`, `embedPath` di `src/data/apps.ts`) adalah manajer berkas mandiri; tidak ada perubahan di `BaseLayout.astro`. Semua data **hanya di perangkat** (IndexedDB `anduFilesDB`: store `nodes` untuk metadata dan `blobs` untuk isi berkas, jadi daftar tetap cepat walau berkasnya besar); tidak ada yang dikirim ke server.
- **Fitur**: folder bertingkat, unggah berkas/folder (tombol dan seret-lepas, folder ikut terbaca), pratinjau gambar/video/audio/PDF, editor teks (≤2 MB, Ctrl+S, tanya sebelum menutup bila belum disimpan), ganti nama, pindahkan (pemilih folder), pilih banyak (tekan lama di layar sentuh, spasi di keyboard), unduh, bagikan (Web Share), cari, urutkan, tampilan daftar/kisi, dan **Sampah** (pulihkan, urungkan lewat toast, otomatis dikosongkan setelah 30 hari). Empat folder awal (Dokumen, Gambar, Musik, Unduhan) dibuat sekali saat pertama dibuka.
- **Keamanan**: nama berkas tidak pernah dimasukkan lewat `innerHTML`; HTML/JS hanya ditampilkan sebagai teks dan tidak pernah dirender; PDF dibuka dengan tipe dipaksa `application/pdf`; SVG hanya lewat `<img>`.
- **Tema**: halaman membaca `data-theme` dan variabel `--app-*` / `--accent` dari OS (iframe sama-origin, dipantau lewat `MutationObserver`), jadi ikut mode gelap/terang dan warna aksen OS. Dibuka sendiri di luar OS, ia memakai `prefers-color-scheme`. Berkas ini tidak bergantung pada `apps/_shared/`.
- **Batas**: kapasitas mengikuti kuota peramban (bar di bawah menampilkan pemakaian; tombol *Jaga data* memanggil `navigator.storage.persist()`). Mengunduh folder utuh belum ada (unduh berkas di dalamnya). Data terikat ke peramban dan perangkat itu; menghapus data situs menghapus Berkas juga.

## Browser

`public/apps/browser/index.html` (iframe `#appEmbedExt`): bilah alamat, mundur/maju (riwayat sendiri), muat ulang, penanda dan riwayat (localStorage `andu_browser_bm`, `andu_browser_hist`), pintasan ekosistem. Hanya `http(s)`; halaman satu origin dengan OS dimuat dengan sandbox tanpa `allow-same-origin`. Pencarian dibuka di tab baru (mesin pencari menolak di-frame). Situs yang menolak di-frame (daftar `NOFRAME`) menampilkan tombol buka di tab baru.

## Kesehatan

`public/apps/kesehatan/index.html` (iframe, tema mengikuti OS). Pelacak air (target bawaan ±30 ml/kg), log tidur (melewati tengah malam), berat badan + BMI (ambang Asia-Pasifik/Kemenkes: <18,5 kurus, ≤25 normal, ≤27 gemuk, >27 obesitas) dengan grafik, kebutuhan kalori (Mifflin-St Jeor × aktivitas; batas bawah 1200/1500 kkal untuk tujuan menurunkan berat), dan catatan tekanan darah (kategori dewasa menurut rujukan AHA; angka sangat tinggi menyarankan bantuan medis). Semua data di `localStorage` kunci `andu_health_v1` (per perangkat/peramban, tidak dikirim ke server); tersedia ekspor JSON dan hapus semua. Bukan alat diagnosis.

## Podcast

`public/apps/podcast/index.html` (iframe). Direktori dan episode dari **Apple iTunes Search/Lookup API** (tanpa kunci; `fetch`, dengan cadangan JSONP bila diblokir CORS) dan daftar populer dari `rss.applemarketingtools.com`. Audio diputar langsung dari server pemilik podcast lewat `<audio>` (tautan `http://` dinaikkan ke `https://`; episode tanpa tautan audio tidak ditampilkan). Langganan, posisi per episode, tanda selesai, dan kecepatan disimpan di `localStorage` kunci `andu_pod_v1`. Kontrol layar kunci lewat Media Session. Pemutaran tetap berjalan saat jendela app ditutup selama iframe tidak diganti app lain; pemutaran ini tidak otomatis menghentikan Musik OS.

## Ikon OS

`public/icons/os-*.png`, `apple-touch-icon.png`, dan `public/favicon.png` dibuat untuk andu OS (dipakai kartu "Pasang andu OS", favicon, dan manifest).

## Loader Piner (animasi loading maskot)

Semua loading di andu OS memakai maskot Piner (`public/assets/piner/piner-loader.css` + `piner-loader.webp`).
Pakai: `<span class="piner-loader"></span>` (ukuran `pl-xs` · `pl-sm` · `pl-md` · bawaan · `pl-lg`), atau dengan teks:
`<div class="piner-loading"><span class="piner-loader pl-md"></span><span>Memuat…</span></div>`.
Gambar dirujuk relatif dari berkas CSS, jadi aman di base path mana pun. Animasi mati otomatis bila perangkat memakai "reduce motion".

Yang sudah memakainya: loader aplikasi iframe di OS (`#embedLoader`), sinkronisasi Musik, Kamera/Galeri (`.am-busy`),
Pesaner (semua `.spinner` + tombol "muat lebih"), Podcast (daftar populer, hasil cari, episode), Progita (overlay, daftar, tabel, ikon AI), Capata (pengganti skeleton),
Dompet, Catatan, Terjemahan, Peta, Kompas, dan Browser.
