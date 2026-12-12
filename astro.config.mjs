import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import tailwind from '@astrojs/tailwind';

// Production origin used for canonical URLs, robots.txt and the sitemap.
// PUBLIC_SITE_URL may override it (e.g. after a custom domain is added), but only with an https origin,
// so a missing or localhost value can never leak into the production HTML again.
const DEFAULT_SITE = 'https://portfolio-f0v.pages.dev';
const envSite = (process.env.PUBLIC_SITE_URL || '').trim();
const site = /^https:\/\//.test(envSite) && !/localhost|127\.0\.0\.1/.test(envSite) ? envSite : DEFAULT_SITE;

export default defineConfig({
  output: 'static',
  integrations: [icon(), tailwind()],
  site,
  // Cloudflare Pages serves /about/ and 308-redirects /about → /about/, so canonical URLs end with a slash.
  trailingSlash: 'always',
  vite: {
    define: {
      __BUILD_DATE__: JSON.stringify(new Date().toISOString())
    }
  }
});
