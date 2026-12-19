import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://interactup.in',
  integrations: [react(), sitemap()],
  output: 'static',
  build: { inlineStylesheets: 'always' }
});
