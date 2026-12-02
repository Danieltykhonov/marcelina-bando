import { defineConfig } from 'vite';

// base: './' — щоб збірка працювала на GitHub Pages у будь-якій папці репозиторію
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true },
});
