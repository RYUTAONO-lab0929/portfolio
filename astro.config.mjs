import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  integrations: [icon(), tailwind()],
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  vite: {
    define: {
      __BUILD_DATE__: JSON.stringify(new Date().toISOString())
    }
  }
});
