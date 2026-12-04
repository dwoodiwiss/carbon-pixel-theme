// Checks what components look like while they move. For every visual story at
// every pixel level, it hovers and clicks each interactive part, slows the
// page's animations down tenfold and samples frames mid-transition. A frame
// fails when it shows a stock Carbon icon, or when something on screen moves
// with smooth (non-stepped) timing. Run after `npm run build:storybook`:
//   node scripts/audit-motion.mjs [port] [story-filter] [shard/shards]
// Exits non-zero when anything is found.
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.argv[2] ?? 6115);
const filter = process.argv[3] || '';
const [shard, shards] = (process.argv[4] ?? '1/1').split('/').map(Number);
const server = spawn('node', ['scripts/serve.mjs', 'storybook-static', String(port)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'));
const stories = Object.values(index.entries).filter(
  (e) => e.type === 'story' && e.tags?.includes('visual') && (!filter || e.id.includes(filter)),
).filter((_, i) => i % shards === shard - 1);
const LEVELS = ['block', 'dither', 'bitmap', 'bitmap-1bit'];
const THEMES = { block: 'white', dither: 'g100', bitmap: 'white', 'bitmap-1bit': 'g100' };
const TARGETS = [
  '.cds--toggle__button', '.cds--checkbox-label', '.cds--radio-button__label', '.cds--accordion__heading',
  '.cds--overflow-menu', '.cds--list-box__field', '.cds--tabs__nav-link', '.cds--tree-node__label',
  '.cds--btn', '.cds--tile--clickable', '.cds--tile--selectable', '.cds--tile--expandable',
  '.cds--header__menu-title', '.cds--header__action', '.cds--side-nav__submenu', '.cds--content-switcher-btn',
  '.cds--table-expand__button', '.cds--table-sort', '.cds--number__control-btn', '.cds--toggletip-button',
  '.cds--popover-container button', '.cds--search-input', '.cds--text-input', '.cds--link',
  '.cds--pagination__button', '.cds--copy-btn', '.cds--snippet-btn--expand', '.cds--tag--filter .cds--tag__close-icon',
  '.cds--date-picker__input', '.cds--select-input', '.cds--slider__thumb', '.cds--progress-step-button',
  '.cds--inline-notification__close-button', '.cds--actionable-notification__close-button',
  '.cds--side-nav__toggle', '.cds--chat-button', '.cds--ai-label__button', '.c4p--side-panel__close-button',
];
const MAX_PER_PAGE = 14;

// Runs in the page: what's wrong in the current frame.
const inspect = () => {
  const out = [];
  const label = (el) => {
    const host = el.closest('[class]');
    const c = (host?.className?.baseVal ?? host?.className ?? '').toString().split(/\s+/).filter((x) => /^(cds|c4p|flatpickr)/.test(x));
    return c.slice(0, 2).join('.') || el.tagName.toLowerCase();
  };
  for (const svg of document.querySelectorAll('svg')) {
    if (svg.hasAttribute('data-cdsp-pixel') || svg.closest('[data-cdsp-pixel]')) continue;
    if (svg.hasAttribute('data-cdsp-icon')) continue;
    const r = svg.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (!svg.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const cs = getComputedStyle(svg);
    if ((cs.maskImage || cs.webkitMaskImage) !== 'none') continue;
    if (svg.closest('.cds--loading, .cds--inline-loading__animation, .cds--progress-bar, #cdsp-switcher')) continue;
    out.push(`stock icon in ${label(svg.parentElement ?? svg)}`);
  }
  const stepped = (e) => /^(steps|step-)/.test(e);
  for (const a of document.getAnimations()) {
    if (a.playState !== 'running') continue;
    const el = a.effect?.target;
    if (!el || el.closest?.('#cdsp-switcher')) continue;
    if (!el.closest('[data-pixel-level]') || el.closest('[data-pixel-level="off"]')) continue;
    const timing = a.effect.getTiming();
    if (!timing.duration || timing.duration < 1) continue;
    const kf = a.effect.getKeyframes().slice(0, -1).map((k) => k.easing);
    if (stepped(timing.easing) || (kf.length && kf.every(stepped))) continue;
    const what = a.transitionProperty ?? `animation ${a.animationName}`;
    if (['visibility', 'display', 'content-visibility', 'overlay'].includes(what)) continue;
    // Spinners and the progress bar are allowed to turn smoothly only if stepped; no exception.
    out.push(`smooth ${what} (${timing.easing}/${kf[0] ?? '-'}) on ${label(el)}${a.effect.pseudoElement ?? ''}`);
  }
  return out;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
await page.route(/s81c\.com/, (r) => r.abort());
const cdp = await page.context().newCDPSession(page);
await cdp.send('Animation.enable');
const problems = new Map();
let frames = 0;
const record = (story, level, action, list) => {
  for (const f of list) {
    const k = `${story} | ${f}`;
    const v = problems.get(k) ?? { levels: new Set(), action };
    v.levels.add(level);
    problems.set(k, v);
  }
};
const sample = async (story, level, action) => {
  for (const wait of [50, 250]) {
    await page.waitForTimeout(wait);
    record(story, level, action, await page.evaluate(inspect));
    frames++;
  }
};

for (const s of stories) {
  for (const level of LEVELS) {
    const url = `http://localhost:${port}/iframe.html?id=${s.id}&viewMode=story&globals=pixelLevel:${level};carbonTheme:${THEMES[level]}`;
    await page.goto(url);
    await page.waitForFunction((l) => document.documentElement.getAttribute('data-pixel-level') === l, level);
    await page.waitForTimeout(400);
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.1 });
    const count = await page.evaluate(
      ({ sel, max }) => {
        let i = 0;
        for (const el of document.querySelectorAll(sel)) {
          if (i >= max) break;
          if (el.closest('#cdsp-switcher, [aria-disabled="true"], :disabled')) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          el.setAttribute('data-motion-target', String(i++));
        }
        return i;
      },
      { sel: TARGETS.join(','), max: MAX_PER_PAGE },
    );
    for (let i = 0; i < count; i++) {
      const t = page.locator(`[data-motion-target="${i}"]`);
      if (!(await t.count()) || !(await t.isVisible().catch(() => false))) continue;
      const name = await t.evaluate((el) => el.className.baseVal ?? el.className);
      try {
        await t.hover({ timeout: 1500 });
        await sample(s.id, level, `hover ${name}`);
        await t.click({ timeout: 1500, noWaitAfter: true });
        await sample(s.id, level, `click ${name}`);
        // Put it back: a second click, or Escape for anything that opened.
        await page.keyboard.press('Escape');
        await sample(s.id, level, `close ${name}`);
      } catch {
        // Covered or detached after an earlier click: skip it.
      }
      if (!page.url().includes(s.id)) {
        await page.goto(url);
        await page.waitForTimeout(400);
        await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.1 });
      }
    }
  }
}
await browser.close();
server.kill();
console.log(`checked ${stories.length} stories × ${LEVELS.length} levels, ${frames} mid-transition frames`);
for (const [k, v] of problems) console.log(`${k}  [${[...v.levels].join(' ')}] after ${v.action}`);
console.log(`${problems.size} motion problems found`);
process.exit(problems.size ? 1 : 0);
