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
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Forms')
    - locator resolved to <h5>Forms</h5>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <footer>…</footer> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <footer>…</footer> intercepts pointer events
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting 100ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4]:
      - /url: https://demoqa.com
  - generic [ref=e7]:
    - link [ref=e9]:
      - /url: https://www.toolsqa.com/selenium-training/
      - img "Selenium Online Training" [ref=e10]
    - generic [ref=e12]:
      - link [ref=e13]:
        - /url: /elements
        - heading "Elements" [level=5] [ref=e21] [cursor=pointer]
      - link [ref=e22]:
        - /url: /forms
        - heading "Forms" [level=5] [ref=e31] [cursor=pointer]
      - link [ref=e32]:
        - /url: /alertsWindows
        - heading "Alerts, Frame & Windows" [level=5] [ref=e40] [cursor=pointer]
      - link [ref=e41]:
        - /url: /widgets
        - heading "Widgets" [level=5] [ref=e50] [cursor=pointer]
      - link [ref=e51]:
        - /url: /interaction
        - heading "Interactions" [level=5] [ref=e59] [cursor=pointer]
      - link [ref=e60]:
        - /url: /books
        - heading "Book Store Application" [level=5] [ref=e68] [cursor=pointer]
  - contentinfo [ref=e69]:
    - generic [ref=e70]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
  4  |     await page.goto("https://demoqa.com/");
> 5  |     await page.getByText("Forms").click();
     |                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  6  |     await page.getByText("Practice Form").click();
  7  |     await page.locator('#firstName').click();
  8  |     await page.locator('#firstName').fill('Avinash');
  9  |     await page.locator('#lastName').click();
  10 |     await page.locator('#lastName').fill('Ponmudi');
  11 |     await page.locator('#userEmail').click();
  12 |     await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
  13 |     await page.getByRole('radio', { name: "Male", exact: true }).check();
  14 |     await page.locator('#userNumber').click();
  15 |     await page.locator('#userNumber').fill('7397-409-509');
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