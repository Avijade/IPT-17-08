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
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://demoqa.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e7]:
    - generic [ref=e8]:
      - link "Selenium Online Training":
        - /url: https://www.toolsqa.com/selenium-training/
        - img "Selenium Online Training"
    - generic [ref=e10]:
      - link [ref=e11] [cursor=pointer]:
        - /url: /elements
        - heading "Elements" [level=5] [ref=e19]
      - link [ref=e20] [cursor=pointer]:
        - /url: /forms
        - heading "Forms" [level=5] [ref=e29]
      - link [ref=e30] [cursor=pointer]:
        - /url: /alertsWindows
        - heading "Alerts, Frame & Windows" [level=5] [ref=e38]
      - link [ref=e39] [cursor=pointer]:
        - /url: /widgets
        - heading "Widgets" [level=5] [ref=e48]
      - link [ref=e49] [cursor=pointer]:
        - /url: /interaction
        - heading "Interactions" [level=5] [ref=e57]
      - link [ref=e58] [cursor=pointer]:
        - /url: /books
        - heading "Book Store Application" [level=5] [ref=e66]
  - contentinfo [ref=e67]:
    - generic [ref=e68]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
> 4  |     await page.goto("https://demoqa.com/");
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5  |     await page.getByText("Forms").click();
  6  |     await page.waitForTimeout(4000);
  7  |     await page.getByText("Practice Form").click();
  8  |     await page.waitForTimeout(2000);
  9  |     await page.locator('#firstName').click();
  10 |     await page.locator('#firstName').fill('Avinash');
  11 |     await page.locator('#lastName').click();
  12 |     await page.locator('#lastName').fill('Ponmudi');
  13 |     await page.locator('#userEmail').click();
  14 |     await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
  15 |     await page.getByRole('radio', { name: "Male", exact: true }).check();
  16 |     await page.locator('#userNumber').click();
  17 |     await page.locator('#userNumber').fill('7397-409-509');
  18 |     await page.locator('#dateOfBirthInput').click();
  19 |     await page.locator('#dateOfBirthInput').fill('03 Sep 2001');
  20 |     await page.locator('#subjectsInput').click();
  21 |     await page.locator('#subjectsInput').fill('Maths, Social Science, Physics, Chemistry');
  22 |     await page.getByRole('checkbox', { name: "Sports" }).click();
  23 |     await page.locator('#currentAddress').click();
  24 |     await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');
  25 |     await page.locator('#react-select-3-input').click();
  26 |     await page.locator('#react-select-3-input').selectText('Tamil Nadu');
  27 |     await page.locator('#submit').click();
  28 |     await page.waitForTimeout(8000);
  29 | })
```