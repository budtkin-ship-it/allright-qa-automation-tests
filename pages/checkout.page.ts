import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly error: Locator;
  private readonly informationTitle: Locator;
  private readonly overviewTitle: Locator;
  private readonly overviewItems: Locator;
  private readonly subtotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;
  private readonly finishButton: Locator;
  private readonly confirmation: Locator;

  constructor(page: Page) {
    this.firstName = page.getByPlaceholder('First Name', { exact: true });
    this.lastName = page.getByPlaceholder('Last Name', { exact: true });
    this.postalCode = page.getByPlaceholder('Zip/Postal Code', { exact: true });
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.error = page.getByRole('alert');
    this.informationTitle = page.getByText('Checkout: Your Information', { exact: true });
    this.overviewTitle = page.getByText('Checkout: Overview', { exact: true });
    this.overviewItems = page.getByTestId('cart-list').getByTestId('inventory-item');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish', exact: true });
    this.confirmation = page.getByTestId('complete-header');
  }

  async fillFirstName(value: string): Promise<void> {
    await this.firstName.fill(value);
  }

  async fillLastName(value: string): Promise<void> {
    await this.lastName.fill(value);
  }

  async fillPostalCode(value: string): Promise<void> {
    await this.postalCode.fill(value);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  getError(): Locator {
    return this.error;
  }

  getInformationTitle(): Locator {
    return this.informationTitle;
  }

  getOverviewTitle(): Locator {
    return this.overviewTitle;
  }

  getOverviewProducts() {
    return {
      name: this.overviewItems.getByTestId('inventory-item-name'),
      price: this.overviewItems.getByTestId('inventory-item-price'),
    };
  }

  getTotals() {
    return { subtotal: this.subtotal, tax: this.tax, total: this.total };
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  getConfirmation(): Locator {
    return this.confirmation;
  }
}
