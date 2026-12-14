import type { Locator, Page } from '@playwright/test';

export class LoanPage {
  readonly status: Locator;
  readonly newAccountId: Locator;

  constructor(private readonly page: Page) {
    this.status = page.locator('#loanStatus');
    this.newAccountId = page.locator('#newAccountId');
  }

  async goto() {
    await this.page.goto('requestloan.htm');
  }

  async apply(amount: string, downPayment: string, fromAccountId: number) {
    await this.page.locator('#fromAccountId').selectOption(String(fromAccountId));
    await this.page.locator('#amount').fill(amount);
    await this.page.locator('#downPayment').fill(downPayment);
    await this.page.getByRole('button', { name: 'Apply Now' }).click();
  }
}
