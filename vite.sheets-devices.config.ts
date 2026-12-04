import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import gallery from './vite.gallery.config';

// Builds the "Devices, cloud and dev" icon contact sheet into sheets-dist/devices-cloud-dev/.
export default defineConfig({
  root: 'gallery/sheets',
  base: './',
  plugins: gallery.plugins,
  build: { outDir: '../../sheets-dist/devices-cloud-dev', emptyOutDir: true, rollupOptions: { input: { 'devices-cloud-dev': 'gallery/sheets/devices-cloud-dev.html' } } },
});
