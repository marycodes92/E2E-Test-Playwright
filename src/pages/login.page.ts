import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.username = page.locator('#loginPanel input[name="username"]');
    this.password = page.locator('#loginPanel input[name="password"]');
    this.submit = page.getByRole('button', { name: 'Log In' });
    this.error = page.locator('#rightPanel p.error');
    this.logoutLink = page.getByRole('link', { name: 'Log Out' });
  }

  async goto() {
    await this.page.goto('index.htm');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
