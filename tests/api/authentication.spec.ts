import { expect, test } from '../../src/fixtures/test';
import { knownDefect } from '../../src/fixtures/known-defect';

test.describe('API: authentication and access control', () => {
  test(
    'valid credentials return the matching customer',
    { tag: '@smoke' },
    async ({ bank, customer }) => {
      const response = await bank.login(customer.username, customer.password);

      await expect(response).toBeOK();
      expect(await response.json()).toMatchObject({
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
      });
    },
  );

  test('a wrong password is rejected', async ({ bank, customer }) => {
    const response = await bank.login(customer.username, 'not-the-password');

    expect(response.status()).toBe(400);
    expect(await response.text()).toContain('Invalid username and/or password');
  });

  test(
    'customer data is not readable without signing in',
    { tag: '@security' },
    async ({ customer, playwright, baseURL }) => {
      const anonymous = await playwright.request.newContext({ baseURL });
      const response = await anonymous.get(`services/bank/customers/${customer.id}`, {
        headers: { Accept: 'application/json' },
      });
      const status = response.status();
      await anonymous.dispose();

      knownDefect('PB-001', 'customer PII is served to unauthenticated callers');
      expect([401, 403]).toContain(status);
    },
  );
});
