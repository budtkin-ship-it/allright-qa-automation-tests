import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly title: Locator;
  private readonly products: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.products = page.getByTestId('inventory-item');
  }

  getTitle(): Locator {
    return this.title;
  }

  getProducts(): Locator {
    return this.products;
  }

  getProduct(index: number) {
    const container = this.products.nth(index);
    return {
      container,
      name: container.getByTestId('inventory-item-name'),
      description: container.getByTestId('inventory-item-desc'),
      image: container.getByRole('img'),
      price: container.getByTestId('inventory-item-price'),
      addToCart: container.getByRole('button', { name: 'Add to cart', exact: true }),
    };
  }
}
