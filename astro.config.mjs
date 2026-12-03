// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  // We use our own D1-backed admin sessions, so Astro's KV sessions are turned off.
  session: false,
  security: { checkOrigin: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
