import { test } from '@playwright/test';

test('Locators', async ({ page }) => {
    await page.goto('https://www.amazon.in');
    await page.locator('#twotabsearchtextbox').click();
    await page.locator('#twotabsearchtextbox').fill('chain for Ruby Dog');
    await page.waitForTimeout(6000);
    await page.locator('#nav-search-submit-button').click();
    await page.reload();
    await page.goBack();
    await page.waitForLoadState();
    await page.waitForTimeout(4000);
    
});
