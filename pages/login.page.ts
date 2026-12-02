import { expect, type Locator, type Page } from '@playwright/test';
import type { Credentials } from '../types/credentials.types';

export class LoginPage {
  private readonly error: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username', { exact: true });
    this.password = page.getByPlaceholder('Password', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.error = page.getByRole('alert');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(credentials: Credentials): Promise<void> {
    await this.username.fill(credentials.username);
    await this.password.fill(credentials.password);
    await this.loginButton.click();
  }

  async expectErrorVisible(): Promise<void> {
    await expect(this.error).toBeVisible();
  }

  async expectErrorText(expectedError: string): Promise<void> {
    await expect(this.error).toHaveText(expectedError);
  }
}
