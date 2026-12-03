import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Every story tagged "visual" is captured at every pixel level (plus Off,
// as a stock-Carbon reference) on a light and a dark Carbon theme.
const LEVELS = ['off', 'block', 'dither', 'bitmap', 'bitmap-1bit'];
const THEMES = ['white', 'g100'];

interface IndexEntry { id: string; title: string; name: string; type: string; tags?: string[] }
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as { entries: Record<string, IndexEntry> };
const stories = Object.values(index.entries).filter((e) => e.type === 'story' && e.tags?.includes('visual'));
const only = process.env.STORY_FILTER;

for (const story of stories) {
  if (only && !story.id.includes(only)) continue;
  for (const theme of THEMES) {
    for (const level of LEVELS) {
      test(`${story.title} / ${story.name} [${level}, ${theme}]`, async ({ page }) => {
        // Carbon's CSS also points at IBM's font CDN; block it so results never depend on the network.
        await page.route(/s81c\.com/, (route) => route.abort());
        await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=pixelLevel:${level};carbonTheme:${theme}`);
        await page.waitForSelector('#storybook-root > *', { state: 'attached' });
        await page.evaluate(() => document.fonts.ready);
        // Give play functions (which open menus) time to finish.
        await page.waitForTimeout(400);
        await page.waitForFunction(
          ([l]) => document.documentElement.getAttribute('data-pixel-level') === l,
          [level],
        );
        await expect(page).toHaveScreenshot(`${story.id}--${level}--${theme}.png`, { fullPage: true });
      });
    }
  }
}
