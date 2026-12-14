import { expect, test } from '../../src/fixtures/test';
import { knownDefect } from '../../src/fixtures/known-defect';
import type { ParaBankClient } from '../../src/api/parabank-client';
import type { RegisteredCustomer } from '../../src/fixtures/test';

async function openSecondAccount(bank: ParaBankClient, customer: RegisteredCustomer) {
  const source = customer.accountId;
  const target = (await bank.createAccount(customer.id, source)).id;
  const balances = async () => ({
    source: await bank.getBalance(source),
    target: await bank.getBalance(target),
  });
  return { source, target, balances };
}

test.describe('API: transfers', () => {
  test(
    'moves the exact amount and records both sides',
    { tag: '@smoke' },
    async ({ bank, customer }) => {
      const { source, target, balances } = await openSecondAccount(bank, customer);
      const before = await balances();

      await expect(await bank.transfer(source, target, '25.75')).toBeOK();

      const after = await balances();
      expect(after.source).toBeCloseTo(before.source - 25.75, 2);
      expect(after.target).toBeCloseTo(before.target + 25.75, 2);
      expect(await bank.getTransactions(source)).toContainEqual(
        expect.objectContaining({ type: 'Debit', amount: 25.75 }),
      );
      expect(await bank.getTransactions(target)).toContainEqual(
        expect.objectContaining({ type: 'Credit', amount: 25.75 }),
      );
    },
  );

  test('a negative amount is rejected', async ({ bank, customer }) => {
    const { source, target } = await openSecondAccount(bank, customer);

    const response = await bank.transfer(source, target, -50);

    knownDefect('PB-002', 'negative transfers are accepted');
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('more than the available balance is rejected', async ({ bank, customer }) => {
    const { source, target } = await openSecondAccount(bank, customer);

    const response = await bank.transfer(source, target, 1_000_000);

    knownDefect('PB-003', 'transfers can overdraw an account without limit');
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('a sub-cent amount leaves the account readable', async ({ bank, customer }) => {
    const { source, target } = await openSecondAccount(bank, customer);

    await bank.transfer(source, target, '0.001');
    const response = await bank.account(source);

    knownDefect('PB-004', 'a sub-cent transfer makes the account unreadable (500)');
    expect(response.status()).toBe(200);
  });

  test('a non-numeric amount does not change balances', async ({ bank, customer }) => {
    const { source, target, balances } = await openSecondAccount(bank, customer);
    const before = await balances();

    const response = await bank.transfer(source, target, 'abc');

    expect(response.ok()).toBe(false);
    expect(await balances()).toEqual(before);
  });
});
