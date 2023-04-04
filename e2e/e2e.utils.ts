import { request } from 'undici';
import {
  PlaywrightTestOptions,
  PlaywrightTestArgs,
  Page,
} from '@playwright/test';

export type TPlaywrightProps = Partial<
  PlaywrightTestArgs & PlaywrightTestOptions
>;

const url = process.env['URL'];

export const setupLogin = async (
  page: Page,
  login?: { username: string; password: string },
) => {
  login = !login
    ? {
        username: process.env['USERNAME'] as string,
        password: process.env['PASSWORD'] as string,
      }
    : login;

  const { statusCode, body } = await request(url + '/overview.htm', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(login),
  });
  if (statusCode !== 200)
    throw new Error(JSON.stringify(await body.json(), null, 2));
  const { access_token } = (await body.json()) as { access_token: string };

  await page.addInitScript((token) => {
    window.localStorage.setItem(
      'authStore',
      JSON.stringify({
        state: { token, keepLoggedIn: false },
        version: 0,
      }),
    );
  }, access_token);
};
