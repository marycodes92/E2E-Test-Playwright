import { test, expect, Locator } from '@playwright/test';
import { Login } from '../page-objects/Login';
import * as data from '../test-data/register.json';
import * as selector from '../selectors.json';

test.describe('Login Module', () => {
  let validateLogin: Locator;
  let message: Locator;
  let login: Login;

  test.beforeEach(async ({ baseURL, page }) => {
    if (!baseURL) throw new Error(baseURL);
    await page.goto(baseURL.toString());

    login = new Login(page);
  });

  test('login with valid details', async ({ page }) => {
    await login.loginForm({
      username: data.credentials.username,
      password: data.credentials.password,
    });
    validateLogin = page.locator(selector.loginPage.validate);
    await expect(validateLogin).toBeVisible();
    await expect(validateLogin).toContainText('Accounts Overview');
  });

  test('login with blank username and password', async ({ page }) => {
    await login.loginForm({
      username: '',
      password: '',
    });
    message = page.locator('//*[@id="rightPanel"]/p');
    await expect(message).toBeVisible();
    await expect(message).toContainText(
      'Please enter a username and password.',
    );
  });
});
