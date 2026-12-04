import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import gallery from './vite.gallery.config';

// Every .html page in gallery/sheets/ is a contact sheet entry.
const input = Object.fromEntries(
  readdirSync('gallery/sheets')
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace(/\.html$/, ''), `gallery/sheets/${f}`]),
);

// Builds the icon contact sheets in gallery/sheets/ into sheets-dist/.
export default defineConfig({
  root: 'gallery/sheets',
  base: './',
  plugins: gallery.plugins,
  build: { outDir: '../../sheets-dist', emptyOutDir: true, rollupOptions: { input } },
});
