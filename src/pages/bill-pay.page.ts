import type { Locator, Page } from '@playwright/test';

export interface Payee {
  name: string;
  accountNumber: string;
  verifyAccountNumber?: string;
  amount: string;
}

export class BillPayPage {
  readonly result: Locator;
  readonly form: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#billpayResult');
    this.form = page.locator('#billpayForm');
  }

  async goto() {
    await this.page.goto('billpay.htm');
  }

  validation(field: string): Locator {
    return this.page.locator(`#validationModel-${field}`);
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Send Payment' }).click();
  }

  async pay(payee: Payee, fromAccountId: number) {
    const values: Record<string, string> = {
      'payee.name': payee.name,
      'payee.address.street': '1 Vendor Street',
      'payee.address.city': 'Lagos',
      'payee.address.state': 'LA',
      'payee.address.zipCode': '100001',
      'payee.phoneNumber': '08000000001',
      'payee.accountNumber': payee.accountNumber,
      verifyAccount: payee.verifyAccountNumber ?? payee.accountNumber,
      amount: payee.amount,
    };
    // The account list loads asynchronously; wait for it before submitting.
    await this.page
      .locator('select[name="fromAccountId"]')
      .selectOption(String(fromAccountId));
    for (const [name, value] of Object.entries(values)) {
      await this.page.locator(`input[name="${name}"]`).fill(value);
    }
    await this.submit();
  }
}
