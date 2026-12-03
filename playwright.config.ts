import { defineConfig } from '@playwright/test';

// Baselines are owned by CI (Linux, the Playwright Docker image), so local
// runs write to a separate, git-ignored folder and never clash with them.
const snapshotRoot = process.env.CI ? 'ci' : 'local';

export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate: `tests/__screenshots__/${snapshotRoot}/{arg}{ext}`,
  fullyParallel: true,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github']] : [['list']],
  use: {
    baseURL: 'http://localhost:6007',
    viewport: { width: 900, height: 600 },
    deviceScaleFactor: 1,
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: 'disabled', caret: 'hide' },
  },
  webServer: {
    command: 'node scripts/serve.mjs storybook-static 6007',
    url: 'http://localhost:6007/index.json',
    timeout: 20_000,
    reuseExistingServer: !process.env.CI,
  },
});
