import { expect, test } from '../../src/fixtures/test';
import { OpenAccountPage, OverviewPage } from '../../src/pages/accounts.page';
import { LoanPage } from '../../src/pages/loan.page';

test.describe('Accounts and lending', () => {
  test('a customer can open a savings account', async ({ page, bank, signedIn }) => {
    const openAccount = new OpenAccountPage(page);
    const overview = new OverviewPage(page);
    await openAccount.goto();

    await openAccount.open('SAVINGS', signedIn.accountId);

    await expect(openAccount.result).toContainText('your account is now open');
    await expect(openAccount.newAccountId).toHaveText(/^\d+$/);
    const newId = Number(await openAccount.newAccountId.innerText());
    expect(await bank.getAccounts(signedIn.id)).toContainEqual(
      expect.objectContaining({ id: newId, type: 'SAVINGS' }),
    );
    await overview.goto();
    await expect(overview.row(newId)).toBeVisible();
  });

  test('an affordable loan is approved and creates a loan account', async ({
    page,
    bank,
    signedIn,
  }) => {
    const loan = new LoanPage(page);
    await loan.goto();

    await loan.apply('100', '10', signedIn.accountId);

    await expect(loan.status).toHaveText('Approved');
    await expect(loan.newAccountId).toHaveText(/^\d+$/);
    const newId = Number(await loan.newAccountId.innerText());
    expect(await bank.getAccounts(signedIn.id)).toContainEqual(
      expect.objectContaining({ id: newId, type: 'LOAN' }),
    );
  });

  test('an unaffordable loan is denied', async ({ page, signedIn }) => {
    const loan = new LoanPage(page);
    await loan.goto();

    await loan.apply('10000000', '100', signedIn.accountId);

    await expect(loan.status).toHaveText('Denied');
  });
});
