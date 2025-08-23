import { Page, expect } from '@playwright/test';

export default class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://www.floristeriamundoflor.com', { waitUntil: 'domcontentloaded' });
        await expect(this.page).toHaveURL('https://www.floristeriamundoflor.com/');
    }
}