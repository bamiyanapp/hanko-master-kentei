/* global process */

import { defineConfig, devices } from '@playwright/test';

// next.config.mjsのbasePath算出ロジックと一致させる必要がある
// （GitHub Actions上では/hanko-master-kenteiがbasePathになるため、
// E2Eのアクセス先URLもこれに合わせないと404になる）。
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const basePath = isGithubActions ? '/hanko-master-kentei' : '';
const port = 4173;
const baseURL = `http://localhost:${port}${basePath}/`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `npm run dev -- -p ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
});
