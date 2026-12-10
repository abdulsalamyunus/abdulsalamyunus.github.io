import type { APIRoute } from 'astro';
import { ALL_APPS } from '../data/apps';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://os.andu.my.id';
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const lastmod = new Date().toISOString().split('T')[0];

  const entries = [
    { loc: `${origin}${base}`, priority: '1.0', changefreq: 'daily' },
    ...ALL_APPS.map((app) => ({
      loc: `${origin}${base}${app.slug}/`,
      priority: app.page === 'dock' ? '0.9' : '0.85',
      changefreq: 'weekly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
