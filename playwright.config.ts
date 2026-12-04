import { defineConfig } from '@playwright/test';

// No GitHub-hosted CI: baselines are recorded in Claude's Linux cloud session
// and committed to tests/__screenshots__/baseline. Set SNAPSHOTS=local to write
// to a git-ignored folder instead (useful on a Mac, where fonts render differently).
const snapshotRoot = process.env.SNAPSHOTS === 'local' ? 'local' : 'baseline';

export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate: `tests/__screenshots__/${snapshotRoot}/{arg}{ext}`,
  fullyParallel: true,
  reporter: [['list']],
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
    reuseExistingServer: true,
  },
});
