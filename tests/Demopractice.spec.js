import { test, } from '@playwright/test';

test("Launch and fill the details", async ({ page }) => {
    await page.goto("https://demoqa.com/");
    await page.getByText("Forms");
    await page.waitForTimeout(4000);
})