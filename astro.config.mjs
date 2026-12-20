import { defineConfig } from 'astro/config';
import rehypeSourceNote from './src/plugins/rehype-source-note.mjs';
import noEmDash from './src/plugins/no-em-dash.mjs';

// Static marketing site (Astro) for dogsanook.com.
// Deployed on Vercel (framework auto-detected → `astro build` → dist/).
// Phase 2 course platform lives on a separate subdomain (games.dogsanook.com,
// Next.js) - it does NOT touch this project. See CLAUDE.md §2.
export default defineConfig({
  site: 'https://dogsanook.com',
  output: 'static',
  trailingSlash: 'ignore',
  // Bilingual: Thai (default) stays at "/" with NO prefix so existing ranking
  // URLs never move; English lives under "/en/". English pages are authored
  // manually under src/pages/en/. See src/i18n/index.ts for helpers + hreflang.
  i18n: {
    locales: ['th', 'en'],
    defaultLocale: 'th',
    routing: { prefixDefaultLocale: false },
  },
  build: {
    inlineStylesheets: 'auto',
  },
  // The owner never uses em dashes: any em dash in src/ or the built site
  // fails the build (and so blocks the Vercel deploy). See CLAUDE.md §9.
  integrations: [noEmDash()],
  // Every blog post gets a "written and published at dogsanook.com" line
  // mid-article (anti-scraper attribution). See src/plugins/rehype-source-note.mjs.
  markdown: {
    rehypePlugins: [rehypeSourceNote],
  },
});
