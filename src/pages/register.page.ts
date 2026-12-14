import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../data/customer';

export class RegisterPage {
  readonly heading: Locator;
  readonly message: Locator;
  readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('#rightPanel h1.title');
    this.message = page.locator('#rightPanel > p');
    this.submit = page.getByRole('button', { name: 'Register' });
  }

  async goto() {
    await this.page.goto('register.htm');
  }

  /** ParaBank's inputs have no accessible labels, so they are located by id. */
  field(id: string): Locator {
    return this.page.locator(`[id="${id}"]`);
  }

  error(id: string): Locator {
    return this.page.locator(`[id="${id}.errors"]`);
  }

  async register(customer: Customer, confirmPassword = customer.password) {
    const values: Record<string, string> = {
      'customer.firstName': customer.firstName,
      'customer.lastName': customer.lastName,
      'customer.address.street': customer.street,
      'customer.address.city': customer.city,
      'customer.address.state': customer.state,
      'customer.address.zipCode': customer.zipCode,
      'customer.phoneNumber': customer.phoneNumber,
      'customer.ssn': customer.ssn,
      'customer.username': customer.username,
      'customer.password': customer.password,
      repeatedPassword: confirmPassword,
    };
    for (const [id, value] of Object.entries(values)) {
      await this.field(id).fill(value);
    }
    await this.submit.click();
  }
}
