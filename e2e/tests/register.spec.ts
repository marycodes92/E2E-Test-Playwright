import { expect, test } from '@playwright/test';
import { Register } from '../page-objects/Register';
import * as data from '../test-data/register.json';
import { generateUsername } from '../../helpers';

test.describe('Registration Module', () => {
  const username = generateUsername();
  let validateRegistration;
  let message;
  let register: Register;
  test.beforeEach(async ({ baseURL, page }) => {
    if (!baseURL) throw new Error(baseURL);
    await page.goto(baseURL.toString());

    register = new Register(page);
  });

  test('Register with valid credentials', async ({ page }) => {
    await register.registration({
      firstName: data.credentials.firstName,
      lastName: data.credentials.lastName,
      address: data.credentials.address,
      city: data.credentials.city,
      state: data.credentials.state,
      zipCode: data.credentials.zip_code,
      phone_number: data.credentials.phone,
      ssn: data.credentials.ssn,
      username: username,
      password: data.credentials.password,
      confirm_password: data.credentials.password,
    });
    validateRegistration = page.locator(
      'div[id="rightPanel"] h1[class="title"]',
    );
    message = page.locator('div[id="rightPanel"] > p');
    await expect(validateRegistration).toBeVisible();
    await expect(validateRegistration).toContainText(`Welcome ${username}`);
    await expect(message).toBeVisible();
    await expect(message).toContainText(
      'Your account was created successfully. You are now logged in.',
    );
  });

  test('Register with an existing username', async ({ page }) => {
    await register.registration({
      firstName: data.credentials.firstName,
      lastName: data.credentials.lastName,
      address: data.credentials.address,
      city: data.credentials.city,
      state: data.credentials.state,
      zipCode: data.credentials.zip_code,
      phone_number: data.credentials.phone,
      ssn: data.credentials.ssn,
      username: data.credentials.username,
      password: data.credentials.password,
      confirm_password: data.credentials.password,
    });
    message = page.locator(
      'div[id="rightPanel"] span[id="customer.username.errors"]',
    );
    await expect(message).toBeVisible();
    await expect(message).toContainText('This username already exists.');
  });

  test('Register with invalid confirm password', async ({ page }) => {
    await register.registration({
      firstName: data.credentials.firstName,
      lastName: data.credentials.lastName,
      address: data.credentials.address,
      city: data.credentials.city,
      state: data.credentials.state,
      zipCode: data.credentials.zip_code,
      phone_number: data.credentials.phone,
      ssn: data.credentials.ssn,
      username: data.credentials.username,
      password: data.credentials.password,
      confirm_password: data.credentials.confirm_password,
    });
    message = page.locator(
      'div[id="rightPanel"] span[id="repeatedPassword.errors"]',
    );
    await expect(message).toBeVisible();
    await expect(message).toContainText('Passwords did not match.');
  });
});
