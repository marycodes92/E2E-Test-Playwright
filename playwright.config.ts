import { PlaywrightTestConfig, devices } from '@playwright/test';

process.env['URL'] = 'https://parabank.parasoft.com/parabank';

console.log('URL:', process.env['URL']);
const config: PlaywrightTestConfig = {
  timeout: 30_000,
  retries: 1,

  preserveOutput: 'always',
  // reporter: [
  //   ['junit', { outputFile: 'reports/result-junits.xml' }],
  //   ['html', { outputFolder: 'reports/html' }],
  // ],

  maxFailures: 0,
  workers: 1,

  use: {
    baseURL: process.env['URL'],
    trace: 'off',
    acceptDownloads: true,
    screenshot: 'off',
    contextOptions: {
      ignoreHTTPSErrors: true,
    },
  },

  projects: [
    {
      name: 'chrome:desktop',
      use: { ...devices['Desktop Chrome'] },
    },
    /*
    {
      name: 'chrome:mobile',
      use: {
        ...devices['Pixel 5'],
      },
    },
    */
  ],
};
export default config;
