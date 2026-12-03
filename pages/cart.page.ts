import type { Locator, Page } from '@playwright/test';

const productNameTestId = 'inventory-item-name';

export class CartPage {
  private readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('cart-list').getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  getItems(): Locator {
    return this.items;
  }

  getItem(productName: string) {
    const nameLocator = this.page.getByTestId(productNameTestId)
      .and(this.page.getByText(productName, { exact: true }));
    const cartItem = this.items.filter({ has: nameLocator });

    return {
      name: cartItem.getByTestId(productNameTestId),
      quantity: cartItem.getByTestId('item-quantity'),
      description: cartItem.getByTestId('inventory-item-desc'),
      price: cartItem.getByTestId('inventory-item-price'),
      remove: cartItem.getByRole('button', { name: 'Remove', exact: true }),
    };
  }
}
