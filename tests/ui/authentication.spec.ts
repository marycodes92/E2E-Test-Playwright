import { expect, test } from '../../src/fixtures/test';
import { knownDefect } from '../../src/fixtures/known-defect';
import { buildCustomer } from '../../src/data/customer';
import { OverviewPage } from '../../src/pages/accounts.page';
import { LoginPage } from '../../src/pages/login.page';
import { LookupPage } from '../../src/pages/lookup.page';

test.describe('Sign in and sign out', () => {
  test(
    'a customer can sign in and see their account',
    { tag: '@smoke' },
    async ({ page, customer }) => {
      const login = new LoginPage(page);
      const overview = new OverviewPage(page);
      await login.goto();

      await login.login(customer.username, customer.password);

      await expect(overview.heading).toBeVisible();
      await expect(overview.row(customer.accountId)).toBeVisible();
    },
  );

  test('a wrong password is refused', async ({ page, customer }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.login(customer.username, 'not-the-password');

    await expect(login.error).toHaveText(
      'The username and password could not be verified.',
    );
    await expect(login.logoutLink).toBeHidden();
  });

  test('blank credentials are refused', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.login('', '');

    await expect(login.error).toHaveText('Please enter a username and password.');
  });

  test('signing out ends the session', async ({ page, signedIn }) => {
    const login = new LoginPage(page);
    const overview = new OverviewPage(page);
    await overview.goto();
    await expect(overview.row(signedIn.accountId)).toBeVisible();

    await login.logoutLink.click();
    await expect(login.submit).toBeVisible();
    await overview.goto();

    await expect(overview.row(signedIn.accountId)).toBeHidden();
    knownDefect('PB-005', 'a protected page shows "internal error" after sign-out');
    await expect(page.getByText('An internal error has occurred')).toBeHidden({
      timeout: 2_000,
    });
  });
});

test.describe('Forgotten login', () => {
  test('matching personal details recover the account', async ({ page, customer }) => {
    const lookup = new LookupPage(page);
    await lookup.goto();

    await lookup.find(customer);

    await expect(lookup.panel).toContainText(
      'Your login information was located successfully',
    );
    await expect(lookup.panel).toContainText(customer.username);
  });

  test('unknown details are refused', async ({ page }) => {
    const lookup = new LookupPage(page);
    await lookup.goto();

    await lookup.find(buildCustomer());

    await expect(lookup.panel).toContainText(
      'The customer information provided could not be found.',
    );
  });
});
