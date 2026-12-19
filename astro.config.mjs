import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://interactup.in',
  integrations: [react(), sitemap()],
  output: 'static',
  base: process.env.BASE_PATH || '/',
  build: { inlineStylesheets: 'always' }
});
