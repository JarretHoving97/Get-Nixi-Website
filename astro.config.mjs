// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://getnixi.app',
  integrations: [
    vue(),
    sitemap({
      filter: (url) => !/^\/nfc\/?$/.test(new URL(url).pathname),
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});
