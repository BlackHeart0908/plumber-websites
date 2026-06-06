import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://indoreplumberservice.pages.dev',
  integrations: [
    sitemap(),
  ],
  image: {
    domains: [],
  },
});
