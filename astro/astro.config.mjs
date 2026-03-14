import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  server: {
    host: true,
    port: 8090,
  },
  vite: {
    server: {
      strictPort: true,
      allowedHosts: ['dev-bdf.netbird.selfhosted'],
      hmr: {
        host: 'dev-bdf.netbird.selfhosted',
        clientPort: 8090
      }
    },
    ssr: {
      external: ['node:buffer']
    }
  }
});
