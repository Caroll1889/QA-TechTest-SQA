import { test } from '@playwright/test';
import HomePage from '../../pages/HomePage';
import { CartPage } from "../../pages/CartPage";
import CumplePage from '../../pages/CumplePage';


test.beforeEach(async ({ page }) => {
    const cart = new CartPage(page);
    await cart.emptyCart();
});

test.describe('Cumpleaños Page - E2E Tests', () => {
    
    /* I use retry ONLY in this test because:
    1. Selecting a random product can generate inconsistent results.
    2. Rendering the product page and the remove from cart button sometimes 
    takes longer than expected. This makes it a “flaky” test. 
    Retry helps filter out false failures without hiding real bugs. */

    test.describe.configure({ retries: 2 });
    test('Automation delete items workflow', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();

        const cumplePage = new CumplePage(page);
        await cumplePage.goto();
        await cumplePage.addRandomItemToCart();
        await cumplePage.deleteItemFromCart();

    })
})

