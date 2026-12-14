import type { Locator, Page } from '@playwright/test';

export class OverviewPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Accounts Overview' });
  }

  async goto() {
    await this.page.goto('overview.htm');
  }

  row(accountId: number): Locator {
    return this.page.locator('#accountTable tr', {
      has: this.page.getByRole('link', { name: String(accountId) }),
    });
  }
}

export class OpenAccountPage {
  readonly result: Locator;
  readonly newAccountId: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#openAccountResult');
    this.newAccountId = page.locator('#newAccountId');
  }

  async goto() {
    await this.page.goto('openaccount.htm');
  }

  async open(type: 'CHECKING' | 'SAVINGS', fromAccountId: number) {
    await this.page.locator('#type').selectOption({ label: type });
    // The account list loads asynchronously; selectOption waits for the option.
    await this.page.locator('#fromAccountId').selectOption(String(fromAccountId));
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
  }
}
