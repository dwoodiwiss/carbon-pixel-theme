import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the phone-friendly preview gallery into gallery-dist/ as a static site.
export default defineConfig({
  root: 'gallery',
  base: './',
  plugins: [react()],
  build: { outDir: '../gallery-dist', emptyOutDir: true, assetsInlineLimit: 0 },
});
