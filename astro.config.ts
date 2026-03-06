import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: import.meta.env?.PUBLIC_SITE_URL ?? 'https://www.swadeshi.it',

  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'de', 'fr', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },

  integrations: [
    react(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  // SSG by default; individual pages can use `export const prerender = false` for SSR
  output: 'static',

  adapter: vercel()
});