import { expect, test } from '../../src/fixtures/test';

test.describe('API: accounts', () => {
  test('a new customer starts with one funded checking account', async ({
    bank,
    customer,
  }) => {
    const accounts = await bank.getAccounts(customer.id);

    expect(accounts).toEqual([
      {
        id: customer.accountId,
        customerId: customer.id,
        type: 'CHECKING',
        balance: expect.any(Number),
      },
    ]);
    expect(accounts[0].balance).toBeGreaterThan(0);
  });

  test('opening a savings account moves the deposit from the source account', async ({
    bank,
    customer,
  }) => {
    const before = await bank.getBalance(customer.accountId);

    const savings = await bank.createAccount(customer.id, customer.accountId);

    expect(savings.type).toBe('SAVINGS');
    const deposit = await bank.getBalance(savings.id);
    expect(deposit).toBeGreaterThan(0);
    expect(await bank.getBalance(customer.accountId)).toBeCloseTo(before - deposit, 2);
  });

  test('an unknown account returns a clear error', async ({ bank }) => {
    const response = await bank.account(999_999_999);

    expect(response.status()).toBe(400);
    expect(await response.text()).toContain('Could not find account');
  });
});
