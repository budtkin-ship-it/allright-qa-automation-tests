import type { Locator, Page } from '@playwright/test';

const productNameTestId = 'inventory-item-name';
const productPriceTestId = 'inventory-item-price';

export class InventoryPage {
  private readonly title: Locator;
  private readonly products: Locator;
  private readonly sortControl: Locator;
  private readonly activeSortOption: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.products = page.getByTestId('inventory-item');
    this.sortControl = page.getByRole('combobox', { name: 'Sort products', exact: true });
    this.activeSortOption = page.getByTestId('active-option').filter({ visible: true });
  }

  getTitle(): Locator {
    return this.title;
  }

  getProducts(): Locator {
    return this.products;
  }

  getProductNames(): Locator {
    return this.products.getByTestId(productNameTestId);
  }

  getProductPrices(): Locator {
    return this.products.getByTestId(productPriceTestId);
  }

  getActiveSortOption(): Locator {
    return this.activeSortOption;
  }

  async sortProducts(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortControl.selectOption(value);
  }

  getProduct(index: number) {
    const container = this.products.nth(index);
    return {
      container,
      name: container.getByTestId(productNameTestId),
      description: container.getByTestId('inventory-item-desc'),
      image: container.getByRole('img'),
      price: container.getByTestId(productPriceTestId),
      addToCart: container.getByRole('button', { name: 'Add to cart', exact: true }),
    };
  }
}
