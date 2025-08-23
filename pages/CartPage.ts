import { Page, expect } from '@playwright/test';


export class CartPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto("/carrito");
  }

  async emptyCart() {
    await this.goto();

    // Delete all items from cart
    const removeButtons = this.page.locator('.remove');
    while (await removeButtons.count() > 0) {
      await removeButtons.first().click();
      await this.page.waitForLoadState("networkidle");
    }
    // Verify cart is empty
    const miniCart = this.page.locator('#cart .mini-cart-items');
    await expect(miniCart).toHaveText("0");

    // Also verify the empty cart message on the cart page
    await expect(this.page.locator(".cart-empty")).toBeVisible();
  }
}
