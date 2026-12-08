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
