import type { Locator, Page } from '@playwright/test';

export class TransferPage {
  readonly result: Locator;
  readonly error: Locator;
  readonly amountError: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#showResult');
    this.error = page.locator('#showError');
    this.amountError = page.locator('[id="amount.errors"]:visible');
  }

  async goto() {
    await this.page.goto('transfer.htm');
  }

  async selectAccounts(fromAccountId: number, toAccountId: number) {
    await this.page.locator('#fromAccountId').selectOption(String(fromAccountId));
    await this.page.locator('#toAccountId').selectOption(String(toAccountId));
  }

  async transfer(amount: string, fromAccountId: number, toAccountId: number) {
    await this.selectAccounts(fromAccountId, toAccountId);
    await this.page.locator('#amount').fill(amount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}
