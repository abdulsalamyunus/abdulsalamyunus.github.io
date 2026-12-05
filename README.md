# andu OS (Astro SSG + GitHub Pages)

Proyek **andu OS v2.7** siap pakai untuk **GitHub Pages** dengan dukungan **SEO penuh per aplikasi** (`sitemap.xml`, `robots.txt`, JSON-LD `WebApplication`, serta rute HTML statis terpisah untuk setiap aplikasi seperti `/kalkulator/`, `/catatan/`, `/kamera/`, `/galeri/`, `/pengaturan/`, dll.).

## Cara Deploy ke GitHub Pages

1. Ekstrak seluruh **isi di dalam folder** `.zip` ini langsung ke root repository GitHub Anda (`package.json`, `astro.config.mjs`, `src/`, `.github/`).
2. Commit & push ke branch `main`.
3. Di repository GitHub, buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan otomatis membangun dan memublikasikan situs ke GitHub Pages.
