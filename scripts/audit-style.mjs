// Scans every story at every pixel level for stock-Carbon styling that isn't
// pixel: rounded corners, blurred shadows and blur filters. Run after
// `npm run build:storybook`:  node scripts/audit-style.mjs
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = 6114;
const server = spawn('node', ['scripts/serve.mjs', 'storybook-static', String(port)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'));
const stories = Object.values(index.entries).filter((e) => e.type === 'story' && e.tags?.includes('visual'));
const LEVELS = ['block', 'dither', 'bitmap', 'bitmap-1bit'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
await page.route(/s81c\.com/, (r) => r.abort());
const problems = new Map();
for (const s of stories) {
  for (const level of LEVELS) {
    await page.goto(`http://localhost:${port}/iframe.html?id=${s.id}&viewMode=story&globals=pixelLevel:${level};carbonTheme:white`);
    await page.waitForFunction((l) => document.documentElement.getAttribute('data-pixel-level') === l, level);
    await page.waitForTimeout(450);
    const found = await page.evaluate(() => {
      const out = [];
      const blurred = (v) => v && v !== 'none' && v.split(/,(?![^(]*\))/).some((sh) => {
        const nums = sh.replace(/rgba?\([^)]*\)|inset/g, '').trim().split(/\s+/).map(parseFloat).filter((n) => !isNaN(n));
        return (nums[2] ?? 0) > 0.5;
      });
      for (const el of document.querySelectorAll('#storybook-root *, body > *:not(#storybook-root) *')) {
        if (el.closest('.cdsp-switcher, [data-cdsp-pixel]')) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) continue;
        if (!el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue;
        for (const pseudo of [null, '::before', '::after']) {
          const cs = getComputedStyle(el, pseudo);
          if (pseudo && (cs.content === 'none' || cs.content === 'normal')) continue;
          const issues = [];
          const radius = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].map((k) => parseFloat(cs[k]) || 0);
          if (Math.max(...radius) >= 1.5 && cs.overflow !== 'visible' | (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.borderTopWidth !== '0px' || cs.boxShadow !== 'none')) issues.push('radius ' + Math.max(...radius));
          if (blurred(cs.boxShadow)) issues.push('shadow ' + cs.boxShadow.slice(0, 50));
          if (/blur\(/.test(cs.filter) || /blur\(/.test(cs.backdropFilter)) issues.push('blur');
          if (issues.length) {
            const cls = [...el.classList].filter((c) => /^(cds|c4p|flatpickr)/.test(c)).slice(0, 2).join('.') || el.tagName.toLowerCase();
            out.push(`${cls}${pseudo ?? ''}: ${issues.join('; ')}`);
          }
        }
      }
      return [...new Set(out)];
    });
    for (const f of found) problems.set(f, [...(problems.get(f) ?? []), `${s.id.replace('components-', '')}@${level}`]);
  }
}
await browser.close();
server.kill();
for (const [k, v] of problems) console.log(`${k}   <- ${[...new Set(v.map((x) => x.split('@')[0]))].slice(0, 3).join(', ')} [${[...new Set(v.map((x) => x.split('@')[1]))].join(' ')}]`);
console.log(`${problems.size} non-pixel styles found`);
process.exit(problems.size ? 1 : 0);
