import { test, expect } from '@playwright/test';

test("Launch and verify instagram, facebook", async ({ page }) => 
    {
    await page.goto('https://www.instagram.com/');
    await page.click('text=Forgot password?');
    console.log(await page.title());
    console.log(await page.url());

    await page.goto('https://facebook.com/');
    console.log(await page.title());
    console.log(await page.url());
});
