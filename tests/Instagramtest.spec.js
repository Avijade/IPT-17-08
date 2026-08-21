import { test, webkit } from '@playwright/test';

test("Browser Launch", async () => {
    const browser = await webkit.launch();

    // Context 1 with video recording
    const context1 = await browser.newContext({ recordVideo: { dir: 'videos/' } });
    const page1 = await context1.newPage();
    const page2 = await context1.newPage();
    const page3 = await context1.newPage();

    await page1.goto('https://amazon.com/');
    await page2.goto('https://instagram.com/');

    // Context 2 without video recording
    const context2 = await browser.newContext();
    const page1a = await context2.newPage();
    const page2a = await context2.newPage();
    const page3a = await context2.newPage();

    await page1a.goto('https://flipkart.com/');
    await page2a.goto('https://amazon.com/');
    await page3a.goto('https://www.w3schools.com/');

    await page3a.waitForTimeout(4000);
    await page3a.goBack();
    await page2a.goBack();
    await page1a.goForward();
    await page2a.goForward();
    await page3a.reload();
    await page3a.waitForLoadState();

    await page3a.screenshot({ path: "C:\\Users\\Avinash\\OneDrive\\Pictures\\Screenshots\\imagepl.jpeg" });

});
