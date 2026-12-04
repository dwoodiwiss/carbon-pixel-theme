import { defineConfig } from 'vite';
import gallery from '../../vite.gallery.config';

// Builds the "Commerce and business" icon contact sheet into sheets-dist/commerce-business/.
// Run from the repo root: npx vite build -c gallery/sheets/commerce-business.vite.config.ts
export default defineConfig({
  root: 'gallery/sheets',
  base: './',
  plugins: gallery.plugins,
  build: {
    outDir: '../../sheets-dist/commerce-business',
    emptyOutDir: true,
    rollupOptions: { input: { 'commerce-business': 'gallery/sheets/commerce-business.html' } },
  },
});
