import { expect, test } from '../../src/fixtures/test';
import { knownDefect } from '../../src/fixtures/known-defect';
import { BillPayPage } from '../../src/pages/bill-pay.page';
import { TransferPage } from '../../src/pages/transfer.page';

test.describe('Transfers', () => {
  test(
    'a transfer is confirmed and both balances change',
    { tag: '@smoke' },
    async ({ page, bank, signedIn }) => {
      const savings = await bank.createAccount(signedIn.id, signedIn.accountId);
      const before = await bank.getBalance(signedIn.accountId);
      const transfer = new TransferPage(page);
      await transfer.goto();

      await transfer.transfer('40.00', signedIn.accountId, savings.id);

      await expect(transfer.result).toContainText('Transfer Complete!');
      await expect(transfer.result).toContainText('$40.00 has been transferred');
      expect(await bank.getBalance(signedIn.accountId)).toBeCloseTo(before - 40, 2);
      expect(await bank.getBalance(savings.id)).toBeCloseTo(savings.balance + 140, 2);
    },
  );

  test('a blank amount shows a validation message', async ({ page, signedIn }) => {
    const transfer = new TransferPage(page);
    await transfer.goto();

    await transfer.transfer('', signedIn.accountId, signedIn.accountId);

    // Wait until the app has reacted in any way before judging the reaction.
    const outcome = transfer.result.or(transfer.error).or(transfer.amountError);
    await expect(outcome.filter({ visible: true }).first()).toBeVisible();
    knownDefect('PB-006', 'a blank amount produces "internal error"');
    await expect(transfer.error).toBeHidden({ timeout: 2_000 });
  });
});

test.describe('Bill pay', () => {
  test('a bill can be paid', async ({ page, bank, signedIn }) => {
    const before = await bank.getBalance(signedIn.accountId);
    const billPay = new BillPayPage(page);
    await billPay.goto();

    await billPay.pay(
      { name: 'Power Company', accountNumber: '13579', amount: '30' },
      signedIn.accountId,
    );

    await expect(billPay.result).toContainText(
      'Bill Payment to Power Company in the amount of $30.00',
    );
    expect(await bank.getBalance(signedIn.accountId)).toBeCloseTo(before - 30, 2);
  });

  test('an empty form is blocked with field messages', async ({ page, signedIn }) => {
    const billPay = new BillPayPage(page);
    await billPay.goto();
    await expect(page.locator('select[name="fromAccountId"]')).toHaveValue(
      String(signedIn.accountId),
    );

    await billPay.submit();

    for (const field of ['name', 'address', 'account-empty', 'amount-empty']) {
      await expect.soft(billPay.validation(field)).toBeVisible();
    }
    await expect(billPay.result).toBeHidden();
  });

  test('mismatched account numbers are blocked', async ({ page, bank, signedIn }) => {
    const before = await bank.getBalance(signedIn.accountId);
    const billPay = new BillPayPage(page);
    await billPay.goto();

    await billPay.pay(
      {
        name: 'Power Company',
        accountNumber: '13579',
        verifyAccountNumber: '97531',
        amount: '30',
      },
      signedIn.accountId,
    );

    await expect(billPay.validation('verifyAccount-mismatch')).toBeVisible();
    await expect(billPay.result).toBeHidden();
    expect(await bank.getBalance(signedIn.accountId)).toBe(before);
  });
});
