import { Page, Locator, expect } from '@playwright/test';

export default class AmorDetail {
    readonly page: Page;
    readonly amorTitle: Locator;
    readonly itemsContainer: Locator;
    readonly addToCartButton: Locator;

    randomProduct1!: Locator;
    randomProduct2!: Locator;
    itemTitle1: string = '';
    itemTitle2: string = '';
    itemPrice1: string = '';
    itemPrice2: string = '';

    constructor(page: Page) {
        this.page = page;
        this.amorTitle = page.locator('#primary-menu').getByRole('link', { name: 'Amor' })
        this.itemsContainer = page.locator('#content .products-grid .product');
        this.addToCartButton = page.getByRole('button', { name: 'AÑADIR AL CARRITO' })
    }

    async goto() {
        await this.amorTitle.click();
        await expect(this.page.getByRole('heading', { name: 'Amor' })).toBeVisible();
    }

    async getItems() {
        //From the list of items displayed, randomly select two different items and add them to the cart.
        const randomItems = await this.itemsContainer.all();
        const randonIndex1 = Math.floor(Math.random() * randomItems.length);
        this.randomProduct1 = randomItems[randonIndex1];

        await this.randomProduct1.click();
        this.itemTitle1 = (await this.page.locator('.product_title').textContent()) ?? '';
        await expect(this.page.locator('.product_title')).toBeVisible();

        await this.addToCartButton.click();
        await this.validateAddToCart(1);

        await this.goto()

        //Select a different random item
        const randonIndex2 = Math.floor(Math.random() * randomItems.length);
        this.randomProduct2 = randomItems[randonIndex2];

        await this.randomProduct2.click();
        this.itemTitle2 = (await this.page.locator('.product_title').textContent()) ?? '';
        await expect(this.page.locator('.product_title')).toBeVisible();

        await this.addToCartButton.click();
        await this.validateAddToCart(2);
    }

    async verifyDetails() {

        /* Extract the details (price and name) from each product's details and compare and verify that 
        they match what is in the cart.*/

        const row1 = this.page.locator('tr.cart_item', {
            has: this.page.locator('td.product-name', { hasText: this.itemTitle1 }),
        });

        await expect(row1.locator('td.product-name')).toContainText(this.itemTitle1);
        await expect(row1.locator('td.product-price')).toContainText(this.itemPrice1);

        const row2 = this.page.locator('tr.cart_item', {
            has: this.page.locator('td.product-name', { hasText: this.itemTitle2 }),
        });

        await expect(row2.locator('td.product-name')).toContainText(this.itemTitle2);
        await expect(row2.locator('td.product-price')).toContainText(this.itemPrice2);
    }

    async verifyCartAmount() {
        // Verify that the cart has 2 products.
        await expect(this.page.locator('tr.cart_item')).toHaveCount(2);
    }

    async validateAddToCart(expectedCount: number) {
        const response = await this.page.waitForResponse(res =>
            res.url().includes('wc-ajax=get_refreshed_fragments') && res.status() === 200
        );

        expect(response.ok()).toBeTruthy();

        const json = await response.json();
        expect(json).toHaveProperty('fragments');

        // Take the first key returned by WooCommerce
        const fragmentKey = Object.keys(json.fragments)[0];
        const miniCartHtml = json.fragments[fragmentKey];

        // Trying to count items within HTML
        const itemsInCart = (miniCartHtml.match(/mini_cart_item/g) || []).length;

        expect(itemsInCart).toBe(expectedCount);

        return itemsInCart;
    }
}
