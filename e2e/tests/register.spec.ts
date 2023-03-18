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
      firstName: data.valid_details.firstName,
      lastName: data.valid_details.lastName,
      address: data.valid_details.address,
      city: data.valid_details.city,
      state: data.valid_details.state,
      zipCode: data.valid_details['zip-code'],
      phone_number: data.valid_details.phone,
      ssn: data.valid_details.ssn,
      username: username,
      password: data.valid_details.password,
      confirm_password: data.valid_details.password,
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
});
