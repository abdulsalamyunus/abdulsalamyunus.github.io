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
- **Volume** mengikuti tombol volume OS (master gain di ujung rantai, setelah analyser).
- Berkas lokal tidak disimpan ke playlist (URL blob hanya hidup selama sesi), jadi tidak ikut tersimpan ke `pesaner_pl_<user>` dan tidak pernah dibagikan ke Feed.
- Perubahan di `BaseLayout.astro`: modul `EQ_*`/`eq*` sebelum `initMusic()`, cabang "lokal" pada `playTrack`, `togglePlay`, `prevTrack`, `stopMusic`, `musicSeek`, `tickMusicProgress`, `setMusicVolume`, Media Session, dan antrean; semua handler baru diekspor di `Object.assign(window, …)`.
