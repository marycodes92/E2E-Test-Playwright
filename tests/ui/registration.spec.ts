import { expect, test } from '../../src/fixtures/test';
import { buildCustomer } from '../../src/data/customer';
import { RegisterPage } from '../../src/pages/register.page';

test.describe('Registration', () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.goto();
  });

  test('a new customer can sign up', { tag: '@smoke' }, async () => {
    const customer = buildCustomer();

    await registerPage.register(customer);

    await expect(registerPage.heading).toHaveText(`Welcome ${customer.username}`);
    await expect(registerPage.message).toContainText(
      'Your account was created successfully',
    );
  });

  test('submitting an empty form flags every mandatory field', async () => {
    await registerPage.submit.click();

    const mandatory = [
      'customer.firstName',
      'customer.lastName',
      'customer.address.street',
      'customer.address.city',
      'customer.address.state',
      'customer.address.zipCode',
      'customer.ssn',
      'customer.username',
      'customer.password',
      'repeatedPassword',
    ];
    for (const field of mandatory) {
      await expect.soft(registerPage.error(field)).toContainText('required');
    }
    await expect(registerPage.error('customer.phoneNumber')).toBeHidden();
  });

  test('a taken username is rejected', async ({ customer }) => {
    await registerPage.register(buildCustomer({ username: customer.username }));

    await expect(registerPage.error('customer.username')).toHaveText(
      'This username already exists.',
    );
  });

  test('mismatched passwords are rejected', async () => {
    await registerPage.register(buildCustomer(), 'something-else');

    await expect(registerPage.error('repeatedPassword')).toHaveText(
      'Passwords did not match.',
    );
  });
});
