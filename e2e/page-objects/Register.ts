import { Locator, Page } from '@playwright/test';
import { IRegister } from '../../interface';

export class Register {
  readonly page: Page;
  readonly register: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phoneNo: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly submitReg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.register = page.locator('a', { hasText: 'Register' });
    this.firstName = page.locator(
      'form[id="customerForm"] input[id="customer.firstName"]',
    );
    this.lastName = page.locator(
      'form[id="customerForm"] input[id="customer.lastName"]',
    );
    this.address = page.locator(
      'form[id="customerForm"] input[id="customer.address.street"]',
    );
    this.city = page.locator(
      'form[id="customerForm"] input[id="customer.address.city"]',
    );
    this.state = page.locator(
      'form[id="customerForm"] input[id="customer.address.state"]',
    );
    this.zipCode = page.locator(
      'form[id="customerForm"] input[id="customer.address.zipCode"]',
    );
    this.phoneNo = page.locator(
      'form[id="customerForm"] input[id="customer.phoneNumber"]',
    );
    this.ssn = page.locator('form[id="customerForm"] input[id="customer.ssn"]');
    this.username = page.locator(
      'form[id="customerForm"] input[id="customer.username"]',
    );
    this.password = page.locator(
      'form[id="customerForm"] input[id="customer.password"]',
    );
    this.confirmPassword = page.locator(
      'form[id="customerForm"] input[id="repeatedPassword"]',
    );
    this.submitReg = page.locator(
      'form[id="customerForm"] input[class="button"]',
    );
  }

  async registration(options: IRegister) {
    await this.register.waitFor();
    await this.register.click();
    await this.firstName.fill(options.firstName);
    await this.lastName.fill(options.lastName);
    await this.address.fill(options.address);
    await this.city.fill(options.city);
    await this.state.fill(options.state);
    await this.zipCode.fill(options.zipCode);
    await this.phoneNo.fill(options.phone_number);
    await this.ssn.fill(options.ssn);
    await this.username.fill(options.username);
    await this.password.fill(options.password);
    await this.confirmPassword.fill(options.confirm_password);
    await this.submitReg.click();
  }
}
