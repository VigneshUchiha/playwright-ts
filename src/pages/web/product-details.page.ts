import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductDetailsPage extends BasePage {
  private get productName(): Locator {
    return this.page.locator('#inventory_item_container [data-test="inventory-item-name"]');
  }

  get pageIdentifier(): Locator {
    return this.productName;
  }

  private get price(): Locator {
    return this.page.locator('#inventory_item_container [data-test="inventory-item-price"]');
  }

  private get backToProductsButton(): Locator {
    return this.page.locator('[data-test="back-to-products"]');
  }

  async verifyProductName(productName: string): Promise<void> {
    await this.step(`Verify product name "${productName}"`, async () => {
      await expect(this.productName).toHaveText(productName);
    });
  }

  async verifyPrice(price: string): Promise<void> {
    await this.step(`Verify price "${price}"`, async () => {
      await expect(this.price).toHaveText(price);
    });
  }

  async verifyBackToProducts(): Promise<void> {
    await this.step('Verify back to products', async () => {
      await expect(this.backToProductsButton).toBeVisible();
    });
  }
}
