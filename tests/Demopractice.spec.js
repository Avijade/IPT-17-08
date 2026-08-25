import { test, } from '@playwright/test';

test("Launch and fill the details", async ({ page }) => {
    await page.goto("https://demoqa.com/");
    await page.getByText("Forms").click();
    await page.getByText("Practice Form").click();
    await page.locator('#firstName').click();
    await page.locator('#firstName').fill('Avinash');
    await page.locator('#lastName').click();
    await page.locator('#lastName').fill('Ponmudi');
    await page.locator('#userEmail').click();
    await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
    await page.getByRole('radio', { name: "Male", exact: true }).check();
    await page.locator('#userNumber').click();
    await page.locator('#userNumber').fill('7397409509');
    await page.locator('#dateOfBirthInput').click();
    await page.locator('#dateOfBirthInput').fill('03 Sep 2001');
    await page.locator('#subjectsInput').click();
    await page.locator('#subjectsInput').fill('Maths, Social Science, Physics, Chemistry');
    await page.getByRole('checkbox', { name: "Sports" }).click();
    await page.locator('#currentAddress').click();
    await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');
    await page.locator('#react-select-3-input').click();
    await page.locator('#react-select-3-input').selectText('Tamil Nadu');
    await page.locator('#submit').click();
    await page.waitForTimeout(8000);
})