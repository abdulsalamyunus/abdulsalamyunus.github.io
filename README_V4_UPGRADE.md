# andu OS v4.0 — Next-Gen Edition (Upgrade Package v2)

Paket ini berisi pembaruan **andu OS v4.0** di atas struktur repositori `abdulsalamyunus.github.io` (`os.andu.my.id`):

## Penting Sebelum Ekstrak ke Repositori GitHub Anda
* **Pertahankan `public/apps/pesaner/index.html` milik Anda yang sudah ada**: Berkas tersebut terkompresi RAR5 solid/method-3 pada arsip asli sehingga tidak ikut diekstrak ulang di paket upgrade ini. Cukup ekstrak paket ZIP ini menimpa berkas di folder repositori lokal Anda (jangan hapus folder `public/apps/pesaner/index.html` eksisting).
* Setelah ekstrak, jalankan `npm install` (bila perlu) lalu `npm run build` dan push ke branch `main`.

## Apa Saja yang Ditingkatkan di v4.0 (v2 — Fix Verified)
1. **SEO 100% Full Completed**:
   * `astro.config.mjs`, `sitemap.xml.ts` (+ `<lastmod>`), `robots.txt.ts`, `SeoHead.astro` (canonical `os.andu.my.id`, `hreflang="id-ID"`, OG/Twitter, JSON-LD `WebSite`, `SoftwareApplication`, `Organization`, `ItemList`, `WebApplication`, `BreadcrumbList`, `FAQPage`), serta `SeoAppGuide.astro`.
2. **Desain Liquid Glass v4.0 & UX Newbie-Friendly**:
   * Preset tema **Aurora Dark**, **Crystal Light**, dan **Obsidian OLED** + **8 Warna Aksen**, **Mode Mudah (Easy Mode)**, **Spotlight Search (`Ctrl/Cmd + K`)**, **Tur Onboarding Maskot Piner**, dan **Ekspor/Impor Cadangan JSON**.
3. **4 Aplikasi Inti Ditingkatkan Penuh (Zero 404 / Native Render)**:
   * **andu AI (`/andu-ai/`)**, **Saham (`/saham/`)**, **Keamanan (`/keamanan/`)**, dan **Telepon (`/telepon/`)** kini berjalan penuh secara native di dalam OS.
4. **Kompatibilitas Ekosistem Terjaga**:
   * Tanpa Service Worker di root `/` OS (SW tetap di `/apps/pesaner/sw.js` & `/apps/capata/sw.js`), `beforeinstallprompt` (`__anduBip`), loader Piner (`piner-loader.css`), Capata BMKG, AnduMedia, dan Musik/EQ 10-pita tetap utuh 100%.

## Pembaruan v4.1 — Super New OS Edition & Fix Menu Cuaca (Capata)
* **Fix Topbar Bocor di Cuaca & Progita**: Menghapus blok `<!-- andu:topbar:mulai --> ... <!-- andu:topbar:selesai -->` (`andu.my.idStudioPesanerMarketPortalBlogNewsProfil`) dari `public/apps/capata/index.html` dan `public/apps/progita/index.html`.
* **Desain Cuaca Super New OS Edition**: Menambahkan sinkronisasi tema otomatis (Aurora Dark / Obsidian OLED / Crystal Light + 8 warna aksen), latar langit kosmik atmosferik, kartu Liquid Glass ber-specular rim, layout responsif lega di desktop (`max-w-2xl`), serta floating glass pill dock di bagian bawah.
* **Desain Shell andu OS Super New OS Edition**: Aurora Mesh bergerak halus, Status Bar kaca cair, Dynamic Island v2 bercahaya, 3D specular squircle app icons, VisionOS/macOS Dock dengan magnifikasi hover di desktop, dan tombol jendela traffic-light interaktif.

## Pembaruan v4.2 — Live Real-Time IHSG & Saham BEI (`public/apps/saham/index.html`)
* **Data Pasar Real-Time / Resmi Bursa**: Mengganti data statis lama (7.384) dengan integrasi langsung **TradingView Official Live Widgets** (`IDX:COMPOSITE` IHSG, `IDX:LQ45`, `IDX:BBCA`, `IDX:BBRI`, `IDX:BMRI`, `IDX:ASII`, `IDX:TLKM`, `FX_IDC:USDIDR`, `OANDA:XAUUSD`, `BINANCE:BTCUSDT`) plus pencarian **semua emiten BEI** (`IDX:<KODE>`).
* **Live JSON Quote Sync**: Mengambil kurs `USD/IDR` real-time (Open ER-API), `BTC/IDR` real-time (CoinGecko), serta kutipan saham/IHSG dari Yahoo Finance Chart API v8 dengan referensi awal akurat penutupan Desember 2026 (`IHSG 5.357,99`).
* **Perbaikan Bug Simulator Portofolio**: Portofolio kini disimpan terpisah per kode saham (1 lot = 100 lembar) dan tidak lagi mengalikan indeks IHSG dengan harga rata-rata saham lain.

## Pembaruan v4.2.2 — Fix Browser andu OS (Anti-Blokir DuckDuckGo di Indonesia)
* **Ganti Mesin Pencari Bawaan ke Google**: Mengganti `duckduckgo.com` (yang terkena `ERR_CONNECTION_REFUSED` oleh ISP/DNS Indonesia) menjadi **Google** secara bawaan, ditambah pemilih cepat **Google / Bing / Wikipedia ID / YouTube** di bawah kotak pencarian.
* **Rapikan Riwayat & Label**: Menghapus duplikasi kartu `andu.my.id` di bagian *Terakhir Dibuka*, menampilkan label ramah (`Berita ANDU`, `Blog`, `andu.my.id/news`), menambah tombol **Bersihkan Riwayat**, memperbaiki teks `OpenStreetMap` yang terpotong, serta menyesuaikan tampilan **Liquid Glass v4** mengikuti tema & aksen OS.

## Pembaruan v4.3 — Real Phone Edition (`public/apps/telepon/index.html`)
* **Telepon Suara & Video Real-Time (WebRTC Gratis)**: Panggilan suara dan video HD nyata antar perangkat pengguna `andu OS` menggunakan WebRTC (`PeerJS` + Google STUN) lengkap dengan modal panggilan masuk (Terima/Tolak), kontrol Mute, Kamera On/Off, timer durasi, dan tautan undangan panggilan (`os.andu.my.id/telepon/?call=<id>`).
* **Dialer Nyata + Nada DTMF + Bug Fixed**: Memperbaiki bug *"Memanggil Memanggil..."* pada tombol keypad, menambahkan sintesis nada DTMF standar ITU-T lewat Web Audio API, serta membuat tautan **Panggil via HP (`tel:`)** dan **WhatsApp (`wa.me`)** selalu sinkron dengan nomor yang diketik.
* **Buku Kontak & vCard (`.vcf`) + Riwayat Panggilan**: Tambah/cari/hapus kontak, ekspor & impor berkas standar `.vcf`, dan pencatatan riwayat panggilan lokal.

## Pembaruan v4.3.1 — Fix Real-Time Call Signaling & Global Incoming Popup
* **Timer Akurat (Tidak Berjalan Sebelum Diangkat)**: Timer `00:00` hanya mulai berjalan setelah penerima benar-benar menekan **Terima** dan stream suara/video tersambung; selama menunggu, tampil status `Menghubungi…` → `Berdering…` disertai nada sambung (`ringback`) dan batas waktu tidak dijawab 40 detik.
* **Popup Panggilan Masuk Global di Semua Layar**: Menambahkan iframe persisten `#appEmbedPhone` yang otomatis aktif di latar belakang saat `andu OS` dibuka + banner panggilan masuk global (`#osCallBanner`) lengkap dengan tombol **✓ Terima** dan **✕ Tolak** + notifikasi sistem, sehingga penerima langsung melihat panggilan meski sedang berada di Beranda, Pesan, Cuaca, atau Browser.
* **Sinyal Tolak / Sibuk / Batal / Offline Real-Time**: Menggunakan jalur signaling `PeerJS DataConnection` terpisah sehingga saat penerima menekan **Tolak**, pemanggil langsung berhenti dalam hitungan milidetik dengan status jelas *"Panggilan ditolak oleh @penerima"*, serta merapikan tampilan panggilan suara dengan kartu *Liquid Glass Voice Stage*.

## Pembaruan v4.4 — FCM Push Notification Panggilan Masuk + Full-Screen Overlay
* **Layar Penuh Panggilan Masuk di Semua Layar `andu OS` (`#osCallOverlay`)**: Saat penerima berada di Beranda, Pesan, Cuaca, Saham, atau Browser, layar langsung menampilkan tampilan khusus panggilan masuk layar penuh (avatar berdenyut, nama pemanggil, jenis Suara/Video, tombol besar **✕ Tolak** dan **✓ Terima**) melalui jalur ganda `postMessage` + `BroadcastChannel('andu-phone-bus-v4')`.
* **Push Notification FCM Panggilan Masuk (`public/apps/pesaner/sw.js` + `pesaner-fcm-call-patch.gs`)**: Menggunakan infrastruktur FCM Pesaner yang sudah ada! Meski `andu OS` sedang diminimize/di latar belakang/ditutup, notifikasi sistem muncul dengan tombol **✓ Terima** & **✕ Tolak**. Saat pemanggil menelpon, sistem otomatis retry sambungan WebRTC tiap 3 detik selama 45 detik agar begitu penerima mengetuk notifikasi langsung tersambung.

## Pembaruan v5.0 — Ultra Real-Time Call, Zero-Lag FCM Push & Windows 11 Readiness
* **Zero Redirect ke Menu Pesan**: Push notification panggilan masuk (`type: 'incoming_call'`) kini membawa `targetRoute: '/telepon/'` dan ditangani lebih dulu oleh `handleLaunchParams()` serta `BroadcastChannel('andu-phone-bus-v5')`, sehingga klik notifikasi langsung membuka `/telepon/` & layar terima panggilan.
* **Anti-Stale Push & TTL 45 Detik (`pesaner-fcm-call-v5.gs`)**: Notifikasi dering dikirim dengan `TTL: 45` dan `sentAt`. Jika laptop Windows atau HP baru menyala setelah panggilan lewat > 50 detik, Service Worker otomatis mengubahnya menjadi notifikasi senyap **Panggilan Tak Terjawab** (tidak berdering palsu).
* **Dynamic Island Active Call Pill & Audio Focus**: Menutup/minimize jendela Telepon saat panggilan berlangsung menampilkan pil panggilan aktif berwarna hijau di Dynamic Island (dengan timer berjalan & ketuk cepat kembali ke panggilan) sekaligus menjeda Musik OS otomatis.
* **Call Readiness Checker & Tes Push 1-Klik**: Deteksi status akun, izin notifikasi, SW v5, panduan background apps khusus Windows 11, dan tombol **🔔 Tes Push Notif** langsung dari tab *andu Call*.

## Pembaruan v6.0.2 — 100% Real Telemetry, Zero-Fake & Verified Ultra-Lite Shell
* **Fix Crash & Cache-Buster**: Memperbaiki `ReferenceError: toggleSystemState is not defined` & `persistNotifs is not defined`, mengganti `state.netSpeed`/`state.ping` yang tersisa di Pengaturan, menambahkan `is:inline` pada `#anduBootData`, serta menambahkan cache-buster `?v=6.0.2` pada `os-shell.css` & `os-shell.js`.
* **100% Data & Kontrol Asli**: Menghapus seluruh indikator & notifikasi palsu (`Wi-Fi 6E`, `5G+ Aktif`, `Isi Daya`, `+ Simulasi`, kontak fiktif) dan menggantinya dengan Web API asli (`navigator.onLine`, `navigator.connection`, `navigator.getBattery()`, `requestFullscreen()`, dan Android *Contact Picker API*).
* **Ultra-Lightweight (93,2% Lebih Ringan per Halaman)**: `BaseLayout.astro` turun dari ~319 KB menjadi ~21,8 KB dengan aset eksternal tercache `os-shell.css` & `os-shell.js`, `contain: layout style paint`, jeda otomatis animasi wallpaper saat jendela terbuka, dan pembersihan memori iframe eksternal non-persisten saat kembali ke Home.
