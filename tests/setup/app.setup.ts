import { expect, test as setup } from '@playwright/test';
import { IS_LOCAL } from '../../src/config/env';

setup('application is ready', async ({ request }) => {
  setup.setTimeout(180_000);

  // A fresh container needs time for Tomcat to start.
  await expect
    .poll(
      async () => {
        try {
          return (await request.get('register.htm')).status();
        } catch {
          return 0;
        }
      },
      { message: 'ParaBank did not start', timeout: 150_000, intervals: [2_000] },
    )
    .toBe(200);

  // Reset seed data, but never on a shared environment.
  // eslint-disable-next-line playwright/no-conditional-in-test
  if (IS_LOCAL) {
    // eslint-disable-next-line playwright/no-conditional-expect
    await expect(await request.post('services/bank/initializeDB')).toBeOK();
  }
});
