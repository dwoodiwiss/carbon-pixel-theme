// Scans every story at every pixel level and theme for icons that still render
// as Carbon's original drawing. Run after `npm run build:storybook`:
//   node scripts/audit-icons.mjs [port]
// Exits non-zero when any visible stock icon is found.
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.argv[2] ?? 6113);
const server = spawn('node', ['scripts/serve.mjs', 'storybook-static', String(port)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'));
const stories = Object.values(index.entries).filter(
  (e) => e.type === 'story' && (e.tags?.includes('visual') || e.tags?.includes('gallery')),
);
const LEVELS = ['block', 'dither', 'bitmap', 'bitmap-1bit'];
const THEMES = ['white', 'g100'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
await page.route(/s81c\.com/, (r) => r.abort());
const problems = new Map();
let checked = 0;
for (const s of stories) {
  for (const theme of THEMES) {
    for (const level of LEVELS) {
      await page.goto(`http://localhost:${port}/iframe.html?id=${s.id}&viewMode=story&globals=pixelLevel:${level};carbonTheme:${theme}`);
      await page.waitForFunction((l) => document.documentElement.getAttribute('data-pixel-level') === l, level);
      await page.waitForTimeout(450);
      const found = await page.evaluate(() => {
        const out = [];
        for (const svg of document.querySelectorAll('svg')) {
          if (svg.hasAttribute('data-cdsp-pixel') || svg.hasAttribute('data-cdsp-icon')) continue;
          if (svg.closest('[data-cdsp-pixel]')) continue;
          const r = svg.getBoundingClientRect();
          const cs = getComputedStyle(svg);
          if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) continue;
          // Hidden by an ancestor?
          if (!svg.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue;
          // Swapped by the stylesheet (masked with a pixel drawing).
          const mask = cs.maskImage || cs.webkitMaskImage;
          if (mask && mask !== 'none') continue;
          // Not an icon: big illustrations, spinners, charts.
          if (svg.closest('.cds--loading, .cds--inline-loading__animation, .cds--progress-bar')) continue;
          const host = svg.parentElement?.closest('[class]');
          const cls = (host?.className?.baseVal ?? host?.className ?? '').toString().split(/\s+/).filter((c) => /^(cds|c4p)--/.test(c)).slice(0, 2).join('.');
          out.push(`${cls || host?.tagName.toLowerCase()} :: ${(svg.getAttribute('class') ?? '').slice(0, 40)} vb=${svg.getAttribute('viewBox')} ${svg.innerHTML.slice(0, 60)}`);
        }
        return out;
      });
      checked++;
      for (const f of found) {
        const k = `${s.id} | ${f}`;
        problems.set(k, [...(problems.get(k) ?? []), `${level}/${theme}`]);
      }
    }
  }
}
await browser.close();
server.kill();
console.log(`checked ${stories.length} stories × ${LEVELS.length} levels × ${THEMES.length} themes (${checked} pages)`);
for (const [k, v] of problems) console.log(`${k}  [${v.length === LEVELS.length * THEMES.length ? 'all' : v.join(' ')}]`);
console.log(`${problems.size} stock icons found`);
process.exit(problems.size ? 1 : 0);
