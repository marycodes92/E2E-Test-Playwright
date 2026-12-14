import { defineConfig, devices } from '@playwright/test';
import { BASE_URL } from './src/config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  // Serial on purpose: ParaBank fails when accounts are created concurrently (PB-007).
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: isCI
    ? [['list'], ['html', { open: 'never' }], ['github']]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /app\.setup\.ts/ },
    { name: 'api', testDir: './tests/api', dependencies: ['setup'] },
    {
      name: 'chromium',
      testMatch: /(ui|a11y)\/.*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
  ],
});
