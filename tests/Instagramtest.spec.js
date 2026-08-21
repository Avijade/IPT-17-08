import { expect, test } from '@playwright/test';

test('Browser Launch', async ({ page }) => {
    await page.goto('data:text/html,<title>Playwright browser check</title>');
    await expect(page).toHaveTitle('Playwright browser check');
});
