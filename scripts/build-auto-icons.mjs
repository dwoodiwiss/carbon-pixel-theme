// Generates an automatic pixel version of every Carbon icon.
//
//   node scripts/build-auto-icons.mjs
//
// Each 32px icon from @carbon/icons is drawn by Chromium (Playwright) at 64px,
// then reduced to a 16×16 grid: a cell is ink when at least THRESHOLD of it is
// covered. Hand-drawn icons (src/js/icon-data.ts) always win over these.
//
// Writes:
//   src/js/icon-data-auto.ts  every icon as 16 rows of 16 bits, in hex
//   src/js/icons-all.ts       a named React export for every Carbon icon
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, relative, sep } from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

// Source files import siblings as './x.js' (for tsc); point those at the .ts files.
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith('.') && spec.endsWith('.js') && ctx.parentURL) {
      const ts = new URL(spec.replace(/\.js$/, '.ts'), ctx.parentURL);
      if (existsSync(fileURLToPath(ts))) return next(ts.href, ctx);
    }
    return next(spec, ctx);
  },
});
const { signatureOfDescriptor } = await import('../src/js/icon-signature.ts');

const THRESHOLD = 0.4;
const SOURCE = 64;
const GRID = 16;

const require = createRequire(import.meta.url);
const metaPath = require.resolve('@carbon/icons/metadata.json');
const { version } = JSON.parse(readFileSync(metaPath.replace('metadata.json', 'package.json'), 'utf8'));
const icons = JSON.parse(readFileSync(metaPath, 'utf8')).icons;

/** Our key for an icon: Carbon's name in kebab case, namespace first ('watson-health-3d-cursor'). */
export const keyOf = (icon) =>
  [...(icon.namespace ?? []), icon.name.replace(/_/g, '-').replace(/-+/g, '-').toLowerCase()].join('-');

/** The export name @carbon/icons-react uses for an icon. */
const OVERRIDES = {
  '4K': '_4K', '4K--filled': '_4KFilled', 'database--postgreSQL': 'DatabasePostgreSql', MP3: 'Mp3', MP4: 'Mp4',
  MPG2: 'Mpg2', 'HL7-attributes': 'WatsonHealthHl7Attributes', 'iCA-2D': 'WatsonHealthICa_2D',
};
const word = (w) => (/^[A-Z]{2,}$/.test(w) ? w[0] + w.slice(1).toLowerCase() : w[0].toUpperCase() + w.slice(1));
export function reactNameOf(icon) {
  if (OVERRIDES[icon.name]) return OVERRIDES[icon.name];
  const words = icon.name.split(/[-_ ]+/).filter(Boolean);
  const base = words.map((w, i) => (i > 0 && /^\d/.test(w) ? '_' : '') + word(w)).join('');
  const ns = (icon.namespace ?? []).map((n) => n.split('-').map(word).join('')).join('');
  return ns + base;
}

function normalise(svg) {
  svg = svg.replace(/<\?xml[^>]*>/g, '').replace(/<!--[\s\S]*?-->/g, '').trim();
  return svg.replace(/<svg\b[^>]*>/, (tag) =>
    tag.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', `<svg width="32" height="32"`),
  );
}

const items = icons.map((i) => {
  const asset = i.assets.find((a) => a.size === 32) ?? i.assets.at(-1);
  return { key: keyOf(i), react: reactNameOf(i), svg: normalise(asset.source) };
});

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(`<canvas id="c" width="${SOURCE}" height="${SOURCE}"></canvas>`);
const grids = {};
for (let k = 0; k < items.length; k += 200) {
  const chunk = items.slice(k, k + 200);
  Object.assign(
    grids,
    await page.evaluate(
      async ({ chunk, SOURCE, GRID, THRESHOLD }) => {
        const ctx = document.getElementById('c').getContext('2d', { willReadFrequently: true });
        const cell = SOURCE / GRID;
        const out = {};
        for (const it of chunk) {
          const img = new Image();
          img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(it.svg);
          await img.decode();
          ctx.clearRect(0, 0, SOURCE, SOURCE);
          ctx.drawImage(img, 0, 0, SOURCE, SOURCE);
          const d = ctx.getImageData(0, 0, SOURCE, SOURCE).data;
          const cover = [];
          for (let y = 0; y < GRID; y++)
            for (let x = 0; x < GRID; x++) {
              let s = 0;
              for (let yy = 0; yy < cell; yy++)
                for (let xx = 0; xx < cell; xx++) s += d[((y * cell + yy) * SOURCE + x * cell + xx) * 4 + 3];
              cover.push(s / (cell * cell * 255));
            }
          // Very thin drawings can vanish at the threshold; fall back to a lower one.
          let t = THRESHOLD;
          while (t > 0.1 && !cover.some((c) => c >= t)) t -= 0.1;
          out[it.key] = cover.map((c) => c >= t);
        }
        return out;
      },
      { chunk, SOURCE, GRID, THRESHOLD },
    ),
  );
}
await browser.close();

const hex = (cells) => {
  let s = '';
  for (let y = 0; y < GRID; y++) {
    let v = 0;
    for (let x = 0; x < GRID; x++) v = (v << 1) | (cells[y * GRID + x] ? 1 : 0);
    s += v.toString(16).padStart(4, '0');
  }
  return s;
};

const keys = items.map((i) => i.key).sort();
writeFileSync(
  'src/js/icon-data-auto.ts',
  `// Generated by scripts/build-auto-icons.mjs from @carbon/icons ${version}. Do not edit.
// Every Carbon icon reduced to a 16×16 pixel grid: 16 rows of 4 hex digits,
// most significant bit on the left. Hand-drawn icons in icon-data.ts win.
export const AUTO_ICON_DATA: Record<string, string> = {
${keys.map((k) => `  '${k}': '${hex(grids[k])}',`).join('\n')}
};
`,
);

const byReact = [...items].sort((a, b) => a.react.localeCompare(b.react));
writeFileSync(
  'src/js/icons-all.ts',
  `// Generated by scripts/build-auto-icons.mjs from @carbon/icons ${version}. Do not edit.
// One export per Carbon icon, named as in @carbon/icons-react, so switching an
// import is a one-line change. Each draws the hand-drawn pixel icon where one
// exists and the automatic 16×16 conversion otherwise.
import { named } from './icons.js';

export { PixelIcon } from './icons.js';

${byReact.map((i) => `export const ${i.react} = named('${i.key}', '${i.react}');`).join('\n')}
`,
);
// Fingerprints of every size of every icon, as @carbon/icons-react renders them,
// so the runtime can recognise Carbon icons in the page.
const esRoot = metaPath.replace('metadata.json', 'es');
const validKeys = new Set(items.map((i) => i.key));
const signatures = {};
const walkDir = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walkDir(p);
    else if (/^\d+\.js$/.test(f)) {
      const parts = relative(esRoot, dir).split(sep);
      const name = parts.pop();
      const key = keyOf({ name, namespace: parts });
      if (validKeys.has(key)) signatures[p] = key;
    }
  }
};
walkDir(esRoot);
const sigMap = {};
for (const [file, key] of Object.entries(signatures)) {
  const desc = (await import(pathToFileURL(file).href)).default;
  const sig = signatureOfDescriptor(desc);
  if (!(sig in sigMap)) sigMap[sig] = key;
}
const sigKeys = Object.keys(sigMap).sort();
writeFileSync(
  'src/js/icon-signatures.ts',
  `// Generated by scripts/build-auto-icons.mjs from @carbon/icons ${version}. Do not edit.
// Fingerprint (see icon-signature.ts) of every size of every Carbon icon, to its key.
export const CARBON_ICON_SIGNATURES: Record<string, string> = {
${sigKeys.map((k) => `  '${k}': '${sigMap[k]}',`).join('\n')}
};
`,
);
console.log(`wrote ${items.length} icons (threshold ${THRESHOLD}), ${sigKeys.length} fingerprints`);
