import { Locator, Page } from '@playwright/test';
import { IRegister } from '../../interface';
import * as selectors from '../selectors.json';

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
    this.register = page.locator(selectors.registerPage.register);
    this.firstName = page.locator(selectors.registerPage.firstName);
    this.lastName = page.locator(selectors.registerPage.lastName);
    this.address = page.locator(selectors.registerPage.address);
    this.city = page.locator(selectors.registerPage.city);
    this.state = page.locator(selectors.registerPage.state);
    this.zipCode = page.locator(selectors.registerPage.zip_code);
    this.phoneNo = page.locator(selectors.registerPage.phone);
    this.ssn = page.locator(selectors.registerPage.ssn);
    this.username = page.locator(selectors.registerPage.username);
    this.password = page.locator(selectors.registerPage.password);
    this.confirmPassword = page.locator(
      selectors.registerPage.confirm_password,
    );
    this.submitReg = page.locator(selectors.registerPage.submit);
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
