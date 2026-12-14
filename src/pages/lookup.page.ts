import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../data/customer';

export class LookupPage {
  readonly panel: Locator;

  constructor(private readonly page: Page) {
    this.panel = page.locator('#rightPanel');
  }

  async goto() {
    await this.page.goto('lookup.htm');
  }

  async find(customer: Customer) {
    const values: Record<string, string> = {
      firstName: customer.firstName,
      lastName: customer.lastName,
      'address.street': customer.street,
      'address.city': customer.city,
      'address.state': customer.state,
      'address.zipCode': customer.zipCode,
      ssn: customer.ssn,
    };
    for (const [id, value] of Object.entries(values)) {
      await this.page.locator(`[id="${id}"]`).fill(value);
    }
    await this.page.getByRole('button', { name: 'Find My Login Info' }).click();
  }
}
