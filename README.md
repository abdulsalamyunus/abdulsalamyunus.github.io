# andu OS (Astro SSG + GitHub Pages)

Proyek **andu OS v2.7** siap pakai untuk **GitHub Pages** dengan dukungan **SEO penuh per aplikasi** (`sitemap.xml`, `robots.txt`, JSON-LD `WebApplication`, serta rute HTML statis terpisah untuk setiap aplikasi seperti `/kalkulator/`, `/catatan/`, `/kamera/`, `/galeri/`, `/pengaturan/`, dll.).

## Cara Deploy ke GitHub Pages

1. Ekstrak seluruh **isi di dalam folder** `.zip` ini langsung ke root repository GitHub Anda (`package.json`, `astro.config.mjs`, `src/`, `.github/`).
2. Commit & push ke branch `main`.
3. Di repository GitHub, buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan otomatis membangun dan memublikasikan situs ke GitHub Pages.

## Integrasi Pesaner di menu Pesan

Menu **Pesan** (`/pesan/`) kini menjalankan **Pesaner** (hanya laman Chat & Profil) secara penuh:

- Sumber: `public/apps/pesaner/index.html` (satu file mandiri), dimuat sebagai iframe satu-origin oleh `BaseLayout.astro` (`embedPath` di `src/data/apps.ts`).
- Login Pesaner disimpan di `localStorage` origin ini; cukup login sekali. Iframe dimuat di latar belakang bila sesi sudah ada, sehingga badge dan notifikasi pesan baru tampil di dock dan Pusat Notifikasi andu OS (lewat `postMessage`).
- File Pesaner ditandai `noindex` dan `/apps/` di-`Disallow` pada `robots.txt`; halaman yang diindeks tetap `/pesan/`.
- Fitur PWA Pesaner (service worker, kartu pasang aplikasi, push FCM) dimatikan saat tampil di dalam andu OS.
