# andu OS (Astro SSG + GitHub Pages)

Proyek **andu OS** siap pakai untuk di-deploy ke **GitHub Pages** dengan dukungan **SEO penuh per aplikasi** (`sitemap.xml`, `robots.txt`, JSON-LD `WebApplication`, serta rute HTML statis terpisah untuk setiap aplikasi seperti `/kalkulator/`, `/catatan/`, `/kamera/`, `/galeri/`, `/pengaturan/`, dll.).

## Cara Deploy ke GitHub Pages

1. Ekstrak file `.zip` ini ke folder proyek Anda.
2. Push seluruh isi folder ke repository GitHub Anda (branch `main`).
3. Di repository GitHub, buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan otomatis menjalankan `npm run build` dan memublikasikan folder `dist/` ke GitHub Pages.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```
