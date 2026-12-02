import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  private readonly title: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Products', { exact: true });
  }

  async expectTitleVisible(): Promise<void> {
    await expect(this.title).toBeVisible();
  }
}
