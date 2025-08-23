import { test } from '@playwright/test';
import HomePage  from '../../pages/HomePage';
import AmorDetail from '../../pages/AmorDetail';
import { CartPage } from "../../pages/CartPage";

test.beforeEach(async ({ page }) => {
  const cart = new CartPage(page);
  await cart.emptyCart();
});

test('Automation Cart workflow', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    const amorDetail = new AmorDetail(page);
    await amorDetail.goto();
    await amorDetail.getItems();
    await amorDetail.verifyDetails();
    await amorDetail.verifyCartAmount()
})