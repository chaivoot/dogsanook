import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { getLivePosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getLivePosts();
  // Pages that exist in both languages carry reciprocal hreflang alternates.
  const homeAlternates = [
    { hreflang: 'th', href: `${site.domain}/` },
    { hreflang: 'en', href: `${site.domain}/en` },
    { hreflang: 'x-default', href: `${site.domain}/` },
  ];
  const urls: {
    loc: string;
    priority: string;
    lastmod?: string;
    alternates?: { hreflang: string; href: string }[];
  }[] = [
    { loc: `${site.domain}/`, priority: '1.0', alternates: homeAlternates },
    // English site (phase 1: landing).
    { loc: `${site.domain}/en`, priority: '0.9', alternates: homeAlternates },
    { loc: `${site.domain}/course`, priority: '0.8' },
    { loc: `${site.domain}/free-assessment`, priority: '0.8' },
    { loc: `${site.domain}/dog-trainer`, priority: '0.7' },
    { loc: `${site.domain}/mommam`, priority: '0.6' },
    // Service hub pages (commercial-intent landing pages).
    { loc: `${site.domain}/puppy-training`, priority: '0.9' },
    // Zone landing pages - config-driven so new zones appear automatically.
    // Each zone now exists in both languages, so emit th + en with reciprocal
    // hreflang alternates.
    ...Object.values(site.zonePages).flatMap((p) => {
      const alt = [
        { hreflang: 'th', href: `${site.domain}${p}` },
        { hreflang: 'en', href: `${site.domain}/en${p}` },
        { hreflang: 'x-default', href: `${site.domain}${p}` },
      ];
      return [
        { loc: `${site.domain}${p}`, priority: '0.9', alternates: alt },
        { loc: `${site.domain}/en${p}`, priority: '0.8', alternates: alt },
      ];
    }),
    // /hand-target is intentionally excluded - it's a LINE-only gated guide (noindex).
    { loc: `${site.domain}/blog`, priority: '0.8' },
    { loc: `${site.domain}/gear`, priority: '0.5' },
    { loc: `${site.domain}/terms`, priority: '0.3' },
    { loc: `${site.domain}/privacy`, priority: '0.3' },
    ...posts.map((p) => ({
      loc: `${site.domain}/blog/${p.id}`,
      priority: '0.6',
      lastmod: p.data.pubDate.toISOString().split('T')[0],
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc>${
        u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''
      }<priority>${u.priority}</priority>${
        u.alternates
          ? u.alternates
              .map(
                (a) =>
                  `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`
              )
              .join('')
          : ''
      }</url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
