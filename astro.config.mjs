import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nknverse.nafeka.my.id',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),

  server: {
    host: '0.0.0.0',
    port: 3000,
  },

  security: {
    checkOrigin: false,
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },

  integrations: [sitemap()],
});