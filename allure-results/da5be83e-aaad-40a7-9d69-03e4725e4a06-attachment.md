# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demopractice.spec.js >> Launch and fill the details
- Location: tests\Demopractice.spec.js:3:5

# Error details

```
TypeError: page.dialog is not a function
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e7]:
    - link [ref=e9] [cursor=pointer]:
      - /url: https://www.toolsqa.com/selenium-training/
      - img "Selenium Online Training" [ref=e10]
    - generic [ref=e12]:
      - link [ref=e13] [cursor=pointer]:
        - /url: /elements
        - heading "Elements" [level=5] [ref=e21]
      - link [active] [ref=e22] [cursor=pointer]:
        - /url: /forms
        - heading "Forms" [level=5] [ref=e31]
      - link [ref=e32] [cursor=pointer]:
        - /url: /alertsWindows
        - heading "Alerts, Frame & Windows" [level=5] [ref=e40]
      - link [ref=e41] [cursor=pointer]:
        - /url: /widgets
        - heading "Widgets" [level=5] [ref=e50]
      - link [ref=e51] [cursor=pointer]:
        - /url: /interaction
        - heading "Interactions" [level=5] [ref=e59]
      - link [ref=e60] [cursor=pointer]:
        - /url: /books
        - heading "Book Store Application" [level=5] [ref=e68]
  - contentinfo [ref=e69]:
    - generic [ref=e70]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
  4  |     await page.goto("https://demoqa.com/");
  5  |     await page.getByText("Forms").click();
  6  |     await page.waitForTimeout(4000);
> 7  |     await page.dialog().dismiss();
     |                ^ TypeError: page.dialog is not a function
  8  |     await page.getByText("Practice Form").click();
  9  |     await page.waitForTimeout(2000);
  10 |     await page.locator('#firstName').click();
  11 |     await page.locator('#firstName').fill('Avinash');
  12 |     await page.locator('#lastName').click();
  13 |     await page.locator('#lastName').fill('Ponmudi');
  14 |     await page.locator('#userEmail').click();
  15 |     await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
  16 |     await page.getByRole("radio", { name: "Male" }).check();
  17 |     await page.locator('#userNumber').click();
  18 |     await page.locator('#userNumber').fill('7397-409-509');
  19 |     await page.locator('#dateOfBirthInput').click();
  20 |     await page.locator('#dateOfBirthInput').fill('03 Sep 2001');
  21 |     await page.locator('#subjectsInput').click();
  22 |     await page.locator('#subjectsInput').fill('Maths, Social Science, Physics, Chemistry');
  23 |     await page.getByRole("checkbox", { name: "Sports" }).click();
  24 |     await page.locator('#currentAddress').click();
  25 |     await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');
  26 |     await page.locator('#react-select-3-input').click();
  27 |     await page.locator('#react-select-3-input').selectText('Tamil Nadu');
  28 |     await page.waitForLoadState(3000);
  29 | })
```