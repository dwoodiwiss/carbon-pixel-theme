import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import gallery from './vite.gallery.config';

// Builds every icon contact sheet in gallery/sheets/ (one .html per batch) into sheets-dist/.
const input = Object.fromEntries(
  readdirSync('gallery/sheets')
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace(/\.html$/, ''), `gallery/sheets/${f}`]),
);

export default defineConfig({
  root: 'gallery/sheets',
  base: './',
  plugins: gallery.plugins,
  build: { outDir: '../../sheets-dist', emptyOutDir: true, rollupOptions: { input } },
});
