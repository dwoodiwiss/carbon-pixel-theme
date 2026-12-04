import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import gallery from './vite.gallery.config';

// Builds the icon contact sheets in gallery/sheets/ into sheets-dist/.
export default defineConfig({
  root: 'gallery/sheets',
  base: './',
  plugins: gallery.plugins,
  build: { outDir: '../../sheets-dist', emptyOutDir: true, rollupOptions: { input: { 'core-actions': 'gallery/sheets/core-actions.html' } } },
});
