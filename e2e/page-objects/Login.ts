import { Locator, Page } from '@playwright/test';
import { ILogin } from '../../interface';
import * as selectors from '../selectors.json';

export class Login {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly submitLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator(selectors.loginPage.username);
    this.password = page.locator(selectors.loginPage.password);
    this.submitLogin = page.locator(selectors.loginPage.login);
  }

  async loginForm(options: ILogin) {
    await this.username.waitFor();
    await this.username.fill(options.username);
    await this.password.fill(options.password);
    await this.submitLogin.click();
  }
}
