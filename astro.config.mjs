import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://minimatch-fast.686f6c61.dev',
  build: {
    assets: '_assets',
    sourcemap: false
  },
  vite: {
    build: {
      sourcemap: false
    }
  }
});
