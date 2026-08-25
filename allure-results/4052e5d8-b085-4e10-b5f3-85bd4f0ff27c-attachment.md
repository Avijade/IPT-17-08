# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demopractice.spec.js >> Launch and fill the details
- Location: tests\Demopractice.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Target page, context or browser has been closed
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]:
        - generic [ref=e25] [cursor=pointer]: Forms
        - list [ref=e38]:
          - listitem [ref=e39] [cursor=pointer]:
            - link "Practice Form" [ref=e40]:
              - /url: /automation-practice-form
      - generic [ref=e43]: Alerts, Frame & Windows
      - generic [ref=e55]: Widgets
      - generic [ref=e68]: Interactions
      - generic [ref=e80]: Book Store Application
    - generic [ref=e92]: Please select an item from left to start practice.
  - contentinfo [ref=e99]:
    - generic [ref=e100]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
  4  |     await page.goto("https://demoqa.com/");
  5  |     await page.getByText("Forms").click();
  6  |     await page.getByText("Practice Form").click();
> 7  |     await page.locator('#firstName').click();
     |                                      ^ Error: locator.click: Target page, context or browser has been closed
  8  |     await page.locator('#firstName').fill('Avinash');
  9  |     await page.locator('#lastName').click();
  10 |     await page.locator('#lastName').fill('Ponmudi');
  11 |     await page.locator('#userEmail').click();
  12 |     await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
  13 |     await page.getByRole('radio', { name: "Male", exact: true }).check();
  14 |     await page.locator('#userNumber').click();
  15 |     await page.locator('#userNumber').fill('7397409509');
  16 |     await page.locator('#dateOfBirthInput').click();
  17 |     await page.locator('#dateOfBirthInput').fill('03 Sep 2001');
  18 |     await page.locator('#subjectsInput').click();
  19 |     await page.locator('#subjectsInput').fill('Maths, Social Science, Physics, Chemistry');
  20 |     await page.getByRole('checkbox', { name: "Sports" }).click();
  21 |     await page.locator('#currentAddress').click();
  22 |     await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');
  23 |     await page.locator('#react-select-3-input').click();
  24 |     await page.locator('#react-select-3-input').selectText('Tamil Nadu');
  25 |     await page.locator('#submit').click();
  26 |     await page.waitForTimeout(8000);
  27 | })
```