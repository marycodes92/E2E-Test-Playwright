import { test, expect, Locator } from '@playwright/test';
import { ForgetPassword } from '../page-objects/ForgetPassword';
import * as data from '../test-data/register.json';

test.describe('Forget Password Module', () => {
  let message: Locator;
  let forgetPassword: ForgetPassword;

  test.beforeEach(async ({ baseURL, page }) => {
    if (!baseURL) throw new Error(baseURL);
    await page.goto(baseURL.toString());

    forgetPassword = new ForgetPassword(page);
  });

  test('Fill forget password form with valid details', async () => {
    await forgetPassword.forgotPasswordForm({
      firstName: data.credentials.firstName,
      lastName: data.credentials.lastName,
      address: data.credentials.address,
      city: data.credentials.city,
      state: data.credentials.state,
      zipCode: data.credentials.zip_code,
      ssn: data.credentials.ssn,
    });
  });

  test('Fill forget password form with invalid details', async ({ page }) => {
    await forgetPassword.forgotPasswordForm({
      firstName: data.invalid_credentials.firstName,
      lastName: data.invalid_credentials.lastName,
      address: data.invalid_credentials.address,
      city: data.invalid_credentials.city,
      state: data.invalid_credentials.state,
      zipCode: data.invalid_credentials.zip_code,
      ssn: data.invalid_credentials.ssn,
    });
    message = page.locator('//*[@id="rightPanel"]/p');
    await expect(message).toBeVisible();
    await expect(message).toContainText(
      'The customer information provided could not be found.',
    );
  });
});
