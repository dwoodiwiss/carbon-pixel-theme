import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Some dependencies ship a literal U+FFFD inside strings. Escape it so the bundle is plain text
// that any host accepts (the escape means the same thing in a JS string).
const escapeReplacementChar: Plugin = {
  name: 'escape-replacement-char',
  generateBundle(_, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk') file.code = file.code.replaceAll('\uFFFD', '\\uFFFD');
    }
  },
};

// Builds the phone-friendly preview gallery into gallery-dist/ as a static site.
export default defineConfig({
  root: 'gallery',
  base: './',
  plugins: [react(), escapeReplacementChar],
  // Same alias as Storybook: @carbon/ibm-products imports '@carbon/react/icons'.
  resolve: { alias: { '@carbon/react/icons': '@carbon/icons-react' } },
  build: { outDir: '../gallery-dist', emptyOutDir: true, assetsInlineLimit: 0 },
});
