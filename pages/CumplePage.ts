import { Page, expect, Locator } from '@playwright/test';


export default class CumplePage {
    readonly page: Page;
    readonly cumpleTitle: Locator;
    readonly itemsContainer: Locator;
    readonly addToCartButton: Locator;

    randomProduct!: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cumpleTitle = page.locator('#primary-menu').getByRole('link', { name: 'Cumpleaños' })
        this.itemsContainer = page.locator('#content .products-grid .product');
        this.addToCartButton = page.getByRole('button', { name: 'AÑADIR AL CARRITO' })
    }   


    async goto() {
        await this.cumpleTitle.click();
        await expect(this.page.getByRole('heading', { name: 'Cumpleaños' })).toBeVisible();
    }


    async addRandomItemToCart() {
        //From the list of items displayed, randomly select an item and add it to the cart.
        const randomItems = await this.itemsContainer.all();
        const randonIndex = Math.floor(Math.random() * randomItems.length);
        this.randomProduct = randomItems[randonIndex];

        await this.randomProduct.click();
        await expect(this.page.locator('.product_title')).toBeVisible();

        await this.addToCartButton.click();
        await expect(this.page.getByRole('heading', { name: 'Carrito', exact: true })).toBeVisible();
        
    }
    
    async deleteItemFromCart() {
        //Try to remove the product from the cart
        await this.page.screenshot({ path: './Screenshots/screenshotBefore.png', fullPage: true });
        await this.page.getByRole('link', { name: 'Remove this item' }).click();
        await expect(this.page.getByText('Tu carrito está vacío.')).toBeVisible();
        await this.page.screenshot({ path: './Screenshots/screenshotAfter.png', fullPage: true });
    }
}