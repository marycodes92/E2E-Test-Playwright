import { Locator, Page } from '@playwright/test';
import * as selectors from '../selectors.json';
import { IForgotPassword } from '../../interface';

export class ForgetPassword {
  readonly page: Page;
  readonly forgetPassword: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zip_code: Locator;
  readonly ssn: Locator;
  readonly submit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.forgetPassword = page.locator(
      selectors.forgotPasswordPage.forgetPasswordLink,
    );
    this.firstName = page.locator(selectors.forgotPasswordPage.firstName);
    this.lastName = page.locator(selectors.forgotPasswordPage.lastName);
    this.address = page.locator(selectors.forgotPasswordPage.address);
    this.city = page.locator(selectors.forgotPasswordPage.city);
    this.state = page.locator(selectors.forgotPasswordPage.state);
    this.zip_code = page.locator(selectors.forgotPasswordPage.zip_code);
    this.ssn = page.locator(selectors.forgotPasswordPage.ssn);
    this.submit = page.locator(selectors.forgotPasswordPage.submit);
  }

  async forgotPasswordForm(options: IForgotPassword) {
    await this.forgetPassword.waitFor();
    await this.forgetPassword.click();
    await this.firstName.fill(options.firstName);
    await this.lastName.fill(options.lastName);
    await this.address.fill(options.address);
    await this.city.fill(options.city);
    await this.state.fill(options.state);
    await this.zip_code.fill(options.zipCode);
    await this.ssn.fill(options.ssn);
    await this.submit.click();
  }
}
