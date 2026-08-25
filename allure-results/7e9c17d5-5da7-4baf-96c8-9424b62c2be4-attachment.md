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
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]:
        - generic [ref=e25] [cursor=pointer]: Forms
        - list [ref=e38]:
          - listitem [ref=e39] [cursor=pointer]:
            - link "Practice Form" [active] [ref=e40]:
              - /url: /automation-practice-form
      - generic [ref=e43]: Alerts, Frame & Windows
      - generic [ref=e55]: Widgets
      - generic [ref=e68]: Interactions
      - generic [ref=e80]: Book Store Application
    - generic [ref=e92]:
      - generic [ref=e93]:
        - heading "Practice Form" [level=1] [ref=e94]
        - heading "Student Registration Form" [level=5] [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - generic [ref=e98]: Name
            - textbox "First Name" [ref=e101]
            - textbox "Last Name" [ref=e103]
          - generic [ref=e104]:
            - generic [ref=e105]: Email
            - textbox "name@example.com" [ref=e108]
          - generic [ref=e109]:
            - generic [ref=e110]: Gender
            - generic [ref=e111]:
              - generic [ref=e112]:
                - radio "Male" [ref=e113]
                - generic [ref=e114]: Male
              - generic [ref=e115]:
                - radio "Female" [ref=e116]
                - generic [ref=e117]: Female
              - generic [ref=e118]:
                - radio "Other" [ref=e119]
                - generic [ref=e120]: Other
          - generic [ref=e121]:
            - generic [ref=e122]: Mobile(10 Digits)
            - textbox "Mobile Number" [ref=e125]
          - generic [ref=e126]:
            - generic [ref=e127]: Date of Birth
            - textbox [ref=e132]: 24 Aug 2026
          - generic [ref=e133]:
            - generic [ref=e134]: Subjects
            - generic [ref=e137]:
              - log [ref=e139]
              - combobox [ref=e143]
          - generic [ref=e146]:
            - generic [ref=e147]: Hobbies
            - generic [ref=e149]:
              - generic [ref=e150]:
                - checkbox "Sports" [ref=e151]
                - generic [ref=e152]: Sports
              - generic [ref=e153]:
                - checkbox "Reading" [ref=e154]
                - generic [ref=e155]: Reading
              - generic [ref=e156]:
                - checkbox "Music" [ref=e157]
                - generic [ref=e158]: Music
          - generic [ref=e159]:
            - generic [ref=e160]: Picture
            - button "Choose File" [ref=e163] [cursor=pointer]
          - generic [ref=e164]:
            - generic [ref=e165]: Current Address
            - textbox "Current Address" [ref=e168]
          - generic [ref=e169]:
            - generic [ref=e170]: State and City
            - generic [ref=e173]:
              - log [ref=e175]
              - generic [ref=e177]:
                - generic [ref=e178]: Select State
                - combobox [ref=e180]
            - generic [ref=e186]:
              - generic:
                - log
                - generic: Select City
          - button "Submit" [ref=e189] [cursor=pointer]
      - iframe [ref=e193]:
        - generic [ref=f3e1]:
          - generic [ref=f3e5]:
            - generic [ref=f3e6]:
              - generic "zoho.com" [ref=f3e7]:
                - link "Get a Personalized Quote" [ref=f3e9] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cf_5ffFmMav_LN-Gz9fwPr_Dl6A_d9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQIYlmQr821GPuACAKgDAcgDCqoEkwJP0P-lQHTIND-6W3MJILEN5qyEEVLt3xDfXnZLFEsO8XrtgTrP5meklYqH_nnavv_H5LwXgyY5tngcf17MlYB4VwkMBtbsQ-VPUavmO6BREoreNeT2ur8foa3oZF6sWM27sfEZMnSaxOK-y0rQRqfjwjIJZzeMEGbjPARb9mV5xrF5_Ur-B-4Lxl4rmSgbUvjF5UBURnswEjVnn96vY_KMdlkNvQlb779lOnGliuhZbm0NXAiynXWVLsGs-Ji8au_gbQAtVnityVv5vHnOYVXUlF8uVWg3-8KFgwmJEUwcIwVbF6tXNttxbc56Hnq-sACX8lHDI68bg2eHGgWZb9L6PT3lewy8ZXkYKKqqMkXhwCNZn8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY_Yjng8G5lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDA8qCgoIjt-xApXisQKQAQGqDQJJTsgNAeINEwi74ueDwbmWAxXhWZ0JHS94Gf3qDRMI2cLog8G5lgMV4VmdCR0veBn98A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAM6vJUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE&num=1&cid=CAQSnwIAQM4h3AvQUZc3dlqp4q_yHzJd9KEtPZB0oNzVzZK_-x6kGtGysyX3A9WiPrKJIh-XZ8Sweqh0J4vrBGC1i7hwxZukuGx5h-suhcv1Q_WFsRIe-f_8vTZOVWVc6RfphMaJAmhdHpgZGlmRKXVdRRQPNW8W-tGwBQWsWUNOAdcZjII0c87GMoZ4d_Ni5d232kjMVJdHqv2Y_tnuhbjT342fb8yW7gdg8y1HRFVigO2ASURjxfpCGQ9LH7TVdMJaGYaaQOZuO3iuciAAvRKLt0qej0A_x56oT3WJDrKtkbu_DevZIsyjcLqbn6dtNRxL7aIAyiTcZIIAY_HNuJxyiz54EckpJWeT8S3llyNIqhXYp3ZMXy2uGlKXGr6BSyQGIRgB&sig=AOD64_2JmrJHwm5gxMEnR-9UEhijXZtE0g&client=ca-pub-4573231550355221&rf=4&nb=0&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE
              - generic "zoho.com" [ref=f3e10]:
                - link "Digital Signature Software" [ref=f3e11] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cf_5ffFmMav_LN-Gz9fwPr_Dl6A_d9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQIYlmQr821GPuACAKgDAcgDCqoEkwJP0P-lQHTIND-6W3MJILEN5qyEEVLt3xDfXnZLFEsO8XrtgTrP5meklYqH_nnavv_H5LwXgyY5tngcf17MlYB4VwkMBtbsQ-VPUavmO6BREoreNeT2ur8foa3oZF6sWM27sfEZMnSaxOK-y0rQRqfjwjIJZzeMEGbjPARb9mV5xrF5_Ur-B-4Lxl4rmSgbUvjF5UBURnswEjVnn96vY_KMdlkNvQlb779lOnGliuhZbm0NXAiynXWVLsGs-Ji8au_gbQAtVnityVv5vHnOYVXUlF8uVWg3-8KFgwmJEUwcIwVbF6tXNttxbc56Hnq-sACX8lHDI68bg2eHGgWZb9L6PT3lewy8ZXkYKKqqMkXhwCNZn8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY_Yjng8G5lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDA8qCgoIjt-xApXisQKQAQGqDQJJTsgNAeINEwi74ueDwbmWAxXhWZ0JHS94Gf3qDRMI2cLog8G5lgMV4VmdCR0veBn98A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAM6vJUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE&num=1&cid=CAQSnwIAQM4h3AvQUZc3dlqp4q_yHzJd9KEtPZB0oNzVzZK_-x6kGtGysyX3A9WiPrKJIh-XZ8Sweqh0J4vrBGC1i7hwxZukuGx5h-suhcv1Q_WFsRIe-f_8vTZOVWVc6RfphMaJAmhdHpgZGlmRKXVdRRQPNW8W-tGwBQWsWUNOAdcZjII0c87GMoZ4d_Ni5d232kjMVJdHqv2Y_tnuhbjT342fb8yW7gdg8y1HRFVigO2ASURjxfpCGQ9LH7TVdMJaGYaaQOZuO3iuciAAvRKLt0qej0A_x56oT3WJDrKtkbu_DevZIsyjcLqbn6dtNRxL7aIAyiTcZIIAY_HNuJxyiz54EckpJWeT8S3llyNIqhXYp3ZMXy2uGlKXGr6BSyQGIRgB&sig=AOD64_2JmrJHwm5gxMEnR-9UEhijXZtE0g&client=ca-pub-4573231550355221&rf=4&nb=0&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE
              - link "Securely eSign documents online in just a few simple steps. Free enterprise trial!" [ref=f3e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cf_5ffFmMav_LN-Gz9fwPr_Dl6A_d9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQIYlmQr821GPuACAKgDAcgDCqoEkwJP0P-lQHTIND-6W3MJILEN5qyEEVLt3xDfXnZLFEsO8XrtgTrP5meklYqH_nnavv_H5LwXgyY5tngcf17MlYB4VwkMBtbsQ-VPUavmO6BREoreNeT2ur8foa3oZF6sWM27sfEZMnSaxOK-y0rQRqfjwjIJZzeMEGbjPARb9mV5xrF5_Ur-B-4Lxl4rmSgbUvjF5UBURnswEjVnn96vY_KMdlkNvQlb779lOnGliuhZbm0NXAiynXWVLsGs-Ji8au_gbQAtVnityVv5vHnOYVXUlF8uVWg3-8KFgwmJEUwcIwVbF6tXNttxbc56Hnq-sACX8lHDI68bg2eHGgWZb9L6PT3lewy8ZXkYKKqqMkXhwCNZn8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY_Yjng8G5lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDA8qCgoIjt-xApXisQKQAQGqDQJJTsgNAeINEwi74ueDwbmWAxXhWZ0JHS94Gf3qDRMI2cLog8G5lgMV4VmdCR0veBn98A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAM6vJUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE&num=1&cid=CAQSnwIAQM4h3AvQUZc3dlqp4q_yHzJd9KEtPZB0oNzVzZK_-x6kGtGysyX3A9WiPrKJIh-XZ8Sweqh0J4vrBGC1i7hwxZukuGx5h-suhcv1Q_WFsRIe-f_8vTZOVWVc6RfphMaJAmhdHpgZGlmRKXVdRRQPNW8W-tGwBQWsWUNOAdcZjII0c87GMoZ4d_Ni5d232kjMVJdHqv2Y_tnuhbjT342fb8yW7gdg8y1HRFVigO2ASURjxfpCGQ9LH7TVdMJaGYaaQOZuO3iuciAAvRKLt0qej0A_x56oT3WJDrKtkbu_DevZIsyjcLqbn6dtNRxL7aIAyiTcZIIAY_HNuJxyiz54EckpJWeT8S3llyNIqhXYp3ZMXy2uGlKXGr6BSyQGIRgB&sig=AOD64_2JmrJHwm5gxMEnR-9UEhijXZtE0g&client=ca-pub-4573231550355221&rf=4&nb=7&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE
            - generic [ref=f3e16]:
              - generic "zoho.com" [ref=f3e18]:
                - link "zoho.com" [ref=f3e19] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cf_5ffFmMav_LN-Gz9fwPr_Dl6A_d9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQIYlmQr821GPuACAKgDAcgDCqoEkwJP0P-lQHTIND-6W3MJILEN5qyEEVLt3xDfXnZLFEsO8XrtgTrP5meklYqH_nnavv_H5LwXgyY5tngcf17MlYB4VwkMBtbsQ-VPUavmO6BREoreNeT2ur8foa3oZF6sWM27sfEZMnSaxOK-y0rQRqfjwjIJZzeMEGbjPARb9mV5xrF5_Ur-B-4Lxl4rmSgbUvjF5UBURnswEjVnn96vY_KMdlkNvQlb779lOnGliuhZbm0NXAiynXWVLsGs-Ji8au_gbQAtVnityVv5vHnOYVXUlF8uVWg3-8KFgwmJEUwcIwVbF6tXNttxbc56Hnq-sACX8lHDI68bg2eHGgWZb9L6PT3lewy8ZXkYKKqqMkXhwCNZn8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY_Yjng8G5lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDA8qCgoIjt-xApXisQKQAQGqDQJJTsgNAeINEwi74ueDwbmWAxXhWZ0JHS94Gf3qDRMI2cLog8G5lgMV4VmdCR0veBn98A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAM6vJUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE&num=1&cid=CAQSnwIAQM4h3AvQUZc3dlqp4q_yHzJd9KEtPZB0oNzVzZK_-x6kGtGysyX3A9WiPrKJIh-XZ8Sweqh0J4vrBGC1i7hwxZukuGx5h-suhcv1Q_WFsRIe-f_8vTZOVWVc6RfphMaJAmhdHpgZGlmRKXVdRRQPNW8W-tGwBQWsWUNOAdcZjII0c87GMoZ4d_Ni5d232kjMVJdHqv2Y_tnuhbjT342fb8yW7gdg8y1HRFVigO2ASURjxfpCGQ9LH7TVdMJaGYaaQOZuO3iuciAAvRKLt0qej0A_x56oT3WJDrKtkbu_DevZIsyjcLqbn6dtNRxL7aIAyiTcZIIAY_HNuJxyiz54EckpJWeT8S3llyNIqhXYp3ZMXy2uGlKXGr6BSyQGIRgB&sig=AOD64_2JmrJHwm5gxMEnR-9UEhijXZtE0g&client=ca-pub-4573231550355221&rf=4&nb=1&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE
              - link "OPEN" [ref=f3e22] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cf_5ffFmMav_LN-Gz9fwPr_Dl6A_d9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQIYlmQr821GPuACAKgDAcgDCqoEkwJP0P-lQHTIND-6W3MJILEN5qyEEVLt3xDfXnZLFEsO8XrtgTrP5meklYqH_nnavv_H5LwXgyY5tngcf17MlYB4VwkMBtbsQ-VPUavmO6BREoreNeT2ur8foa3oZF6sWM27sfEZMnSaxOK-y0rQRqfjwjIJZzeMEGbjPARb9mV5xrF5_Ur-B-4Lxl4rmSgbUvjF5UBURnswEjVnn96vY_KMdlkNvQlb779lOnGliuhZbm0NXAiynXWVLsGs-Ji8au_gbQAtVnityVv5vHnOYVXUlF8uVWg3-8KFgwmJEUwcIwVbF6tXNttxbc56Hnq-sACX8lHDI68bg2eHGgWZb9L6PT3lewy8ZXkYKKqqMkXhwCNZn8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY_Yjng8G5lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDA8qCgoIjt-xApXisQKQAQGqDQJJTsgNAeINEwi74ueDwbmWAxXhWZ0JHS94Gf3qDRMI2cLog8G5lgMV4VmdCR0veBn98A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAAM6vJUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE&num=1&cid=CAQSnwIAQM4h3AvQUZc3dlqp4q_yHzJd9KEtPZB0oNzVzZK_-x6kGtGysyX3A9WiPrKJIh-XZ8Sweqh0J4vrBGC1i7hwxZukuGx5h-suhcv1Q_WFsRIe-f_8vTZOVWVc6RfphMaJAmhdHpgZGlmRKXVdRRQPNW8W-tGwBQWsWUNOAdcZjII0c87GMoZ4d_Ni5d232kjMVJdHqv2Y_tnuhbjT342fb8yW7gdg8y1HRFVigO2ASURjxfpCGQ9LH7TVdMJaGYaaQOZuO3iuciAAvRKLt0qej0A_x56oT3WJDrKtkbu_DevZIsyjcLqbn6dtNRxL7aIAyiTcZIIAY_HNuJxyiz54EckpJWeT8S3llyNIqhXYp3ZMXy2uGlKXGr6BSyQGIRgB&sig=AOD64_2JmrJHwm5gxMEnR-9UEhijXZtE0g&client=ca-pub-4573231550355221&rf=4&nb=8&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMI__nog8G5lgMV4VmdCR0veBn9EAEYASAAEgI6DfD_BwE
          - generic [ref=f3e26]:
            - link [ref=f3e28] [cursor=pointer]:
              - /url: https://adssettings.google.com/whythisad?source=display&reasons=AcFEiJVNPuJISuG2yhjHJlrY93ACpIZ0j2PqrMEUBbw4Fs0-KhMttZi4g50zPKBn38ASV4mKf_7SWz64Wflm4ACPN_9sXhZhRX083XeMhcDs1tPmhloi1tWyjLnInBfJ0QV_zH9Ow5fA3BgMPIcNjpwM-w6joPTk94i49s1K3E5CICqKxaoyGQMZL7rwO0xV-o3Cril-B9GngWBYC9maTsdw66Z7-_vbtYNZoRxsacyJriMMe7eoeRO0I72Nl0uA_Sdv-kyIP43ZCG3rfmW_28g9xd-voRshv7_Od6B9M_fm2K3WlDrMP8dHytyHBnW6c0-5LZJrC__d_Ntem4teNEiqKcsZN-TL4dtWQxUMHgPQU3pAirN_yR0hRCBxo2rlNREa-bwsg1JEk4i_3pKoQisAWt_xCHo5Cv0wfIS7liy1POO7zmsIV10eHUI3PIPK7inzI-qNruo-5dSCoiE0qPlnZB3InSnLgf_fD-D4iNtq9Jsd2AItP7wa0vSCQjZZiJujtapLclNMsBluFkpfTfLdUMOAAfMll2ATmRTk0sGWJX52utwM00ANr5W5OOu4CZZcrNLMHkd758N5ywdbnVCLKeuJC16zgldb0d4sRilNb49HNILwvkmXbKjqDl_jCmxWyPelKdG3ateytQPYXy0zyAOv2U1ctUyNH_pGCt_wLEMs3q9eD0UCNWMwc1SXU4YoWWKAa-EUPqlsjaSzCPjAL17VKoPQU8iYAMF26aIMCqKhLN3mwKkPmaIrdpT4dteOFgwV-8K56UC6QtrbHRFqD3TJH7bJGGUjiNB_UOA23EK5miSmp8hrxdPLp5Xmq75JioXH1eEFTEOy6_WtOqnh22YRvqajN79qvdCjJp3S6RjUudwJwcaASFOpIVrfdkQMLDrDnUCk-mVZzOgwCVj0uHvne6HK4wJHw95xL_2t3ksfhlzUJ2jSukW2ZXH5iARLqIcScVLzKugymWwCbfoZbobsWxgkeBchRdz1qLBL2e-mJ1EUcjMkRoV0CPgoBgAQgLFRy3kF8y7NQ9S95j0XxiPEkoXTICG9-Cx1gcUIAo5PRNwJPvv69T_3Fs3rgPygSvZDwHR59nK5xRJFUGZFmjMi_nXlh16hJZs_oJI93rhb39MqQI6hODrJn591DVbv5iBofThsULjBo1USY6r5BNDWL4YSXGUVhz4vnMkbqD03vF9Ai0sLy8f84-xIM2eB0J4U5ODV22fsWfBnod6M66wPnBeIYIAV9deBaDEBZ4ULliPCRIVjVF9RbR68nYEyogYEKrol-alN8KbjxA66LFOMoaGjjbhP-ncUXhXmRdCFMDrpSQMVA6EvXEt9t-p2d32outUuugBD4cFvJ9ZsEITiw00hea27TQ1kK0pAs5MG0o3RyQjvE9La4sqSbgssQzXzfXnHOHATVXWzqy7T-ezIyc1XtgzCqX4GGWuBz1raqNB6CorHkOj0z2El0c9p3X1Eafwsi9Hif7yj2sJaRSZxpyRl_ruAo4zZRuMaRRqokTa8Q0eYsXJMHn17sOy3fr6T6dhOSXyqtYB5zSp_yCQhoN85R1kaBu-wwfl_5d2WeENMc2inwPcHOp530Rc-ezY2ICbJpGJthYs7lZgBLqAegi1fNoQik-kziHuqRkJ15PZCzgSLFwlKTTVsXgES4wYidjOGgBjUDdeLH2lKanFjfv80_0WzVARFtrRIB7_dvzGbUHt_grqAqP_PFBq77ePimQ8TmwbsaHiHWiuZ8qIEZVaudqkDe9d0S0tvdYphrNOXGv7PKSblFGG9zmTh807fHFHbrVMlB6I38HliQNYjhrbPce28ZTBoc6u7QCQsg2XJyJOK0__qGvGRDIDfMDfX8gOq5u9WzTrjwBhN48oFdnxmqpnwav_w6r3bPjOV2KENgaPyiDtzQu9etyhHQMMbuybKkt8tnEE1K7qcFJh5pJh1FLR3qfh5WCQlNEU84GHr9-BajeiJ1nAzSfwXb1B0wWoQWO3Fh162AwaPR7VpTB460A47EJJtforie-VvvOdyOTXW9Mh7S3p40PagXYt_AZpO6f3TQQ4YG0ixkJMu24Lq8dGF-tPPyIzMB3PlIbjn71-8aWCWhS9zG5h-34WXcDx5g3xcJVVnxwRjaKhkpR_xjyQt4DBxic9qjYvjidjXCZmiL6e7vFQ3Z8nvVqzl7OGO7CxJgQdPHs8yr_5rAqbEYX5J8LGmMv867_taCYaY2CfdMCNboX9EkrnX51yXgkvxx4r0JqYaVXQhY6XexJd4WTentH7izm18vPDSCFeeqSH2z0GO_CWp0-1Pwd80NexkWC6AYaxua4xXE2LjtF1lwIWMGr-bLUB-wul_cPIiOaPBHwsiXEd83DnIPIoM6GwizKpJRQOG0jPkFoL7WZOgnXsJ2Zuh8aG8bL-hNkrKiAslP8FaB04lfBzlVCrXx_DLMlXwHUdf5z5GajxDjaffbOzWgZpW7zEALhbf3FUP7sGnLfPxcTa82eBbQDzEanv_WJ_AouPIWfGtbPTZMkW33gLDHcHEQPw39ksigSYJUlbLTsqZnqIa6JViITdkHzEioMkuyVh170lJc2y-dlF1v2xEhJnMDQLKT2kvbiLvSHw_8d7myIaX64ypZ2PANRqHWY4Nmux_43Yd5sD8urIADe9htcOMz5mdjK_cEE2ZByUNVQP3meqLzxqZwqn6m1DQf9ICeyavQNf1uXIF5rTwTABW2fjHVNWhOOUMi3nePKxVzRyNgDHCcuti5bsVL_B6SBYJ0ufpYAYtXsfV_6tqJ1xx_2L-rLeUbsBhvVsLfsB2NcVadbJ-0UguXyy3JKkPyGI0vUgpXWAsoOIU2kxJWjTf7RK9ZC_opZ3jM-d7Eqvi_-zdJsDmW_oFOPgHK2T-sKQT8VIOXhtqlkT5vDfp4zVFckp15N3P4BCMIK0v5FRbhIpQPd2rPuer77THh152tm9l8MTOyG6INQ4BSKXY3GyVC2jCsDn2hg463KSMFgspwBrbhX2E0kB5y4YApWTqcNWR5jCmaUksEK4HI8CDjNzaHI8XmQZ2KAkYt0SXix8RaRc2ZR127rfR_ILIP7lRPMFy-eGs-ZhQkBgkTo2k0Oz8dgMDH_GNUTP9YVYT7VORBpOQ3XNlrsw2C58sgInCtISfS_QeE8QYos2s_j0OrclVzV7kuH2wiDYdY2NL4yoPCeLKdHV93DFwzFM-t7ExUetcCiOrlYZteRk3NKaV&opi=122715837
            - link [ref=f3e32] [cursor=pointer]:
              - /url: https://adssettings.google.com/whythisad?source=display&reasons=AcFEiJVNPuJISuG2yhjHJlrY93ACpIZ0j2PqrMEUBbw4Fs0-KhMttZi4g50zPKBn38ASV4mKf_7SWz64Wflm4ACPN_9sXhZhRX083XeMhcDs1tPmhloi1tWyjLnInBfJ0QV_zH9Ow5fA3BgMPIcNjpwM-w6joPTk94i49s1K3E5CICqKxaoyGQMZL7rwO0xV-o3Cril-B9GngWBYC9maTsdw66Z7-_vbtYNZoRxsacyJriMMe7eoeRO0I72Nl0uA_Sdv-kyIP43ZCG3rfmW_28g9xd-voRshv7_Od6B9M_fm2K3WlDrMP8dHytyHBnW6c0-5LZJrC__d_Ntem4teNEiqKcsZN-TL4dtWQxUMHgPQU3pAirN_yR0hRCBxo2rlNREa-bwsg1JEk4i_3pKoQisAWt_xCHo5Cv0wfIS7liy1POO7zmsIV10eHUI3PIPK7inzI-qNruo-5dSCoiE0qPlnZB3InSnLgf_fD-D4iNtq9Jsd2AItP7wa0vSCQjZZiJujtapLclNMsBluFkpfTfLdUMOAAfMll2ATmRTk0sGWJX52utwM00ANr5W5OOu4CZZcrNLMHkd758N5ywdbnVCLKeuJC16zgldb0d4sRilNb49HNILwvkmXbKjqDl_jCmxWyPelKdG3ateytQPYXy0zyAOv2U1ctUyNH_pGCt_wLEMs3q9eD0UCNWMwc1SXU4YoWWKAa-EUPqlsjaSzCPjAL17VKoPQU8iYAMF26aIMCqKhLN3mwKkPmaIrdpT4dteOFgwV-8K56UC6QtrbHRFqD3TJH7bJGGUjiNB_UOA23EK5miSmp8hrxdPLp5Xmq75JioXH1eEFTEOy6_WtOqnh22YRvqajN79qvdCjJp3S6RjUudwJwcaASFOpIVrfdkQMLDrDnUCk-mVZzOgwCVj0uHvne6HK4wJHw95xL_2t3ksfhlzUJ2jSukW2ZXH5iARLqIcScVLzKugymWwCbfoZbobsWxgkeBchRdz1qLBL2e-mJ1EUcjMkRoV0CPgoBgAQgLFRy3kF8y7NQ9S95j0XxiPEkoXTICG9-Cx1gcUIAo5PRNwJPvv69T_3Fs3rgPygSvZDwHR59nK5xRJFUGZFmjMi_nXlh16hJZs_oJI93rhb39MqQI6hODrJn591DVbv5iBofThsULjBo1USY6r5BNDWL4YSXGUVhz4vnMkbqD03vF9Ai0sLy8f84-xIM2eB0J4U5ODV22fsWfBnod6M66wPnBeIYIAV9deBaDEBZ4ULliPCRIVjVF9RbR68nYEyogYEKrol-alN8KbjxA66LFOMoaGjjbhP-ncUXhXmRdCFMDrpSQMVA6EvXEt9t-p2d32outUuugBD4cFvJ9ZsEITiw00hea27TQ1kK0pAs5MG0o3RyQjvE9La4sqSbgssQzXzfXnHOHATVXWzqy7T-ezIyc1XtgzCqX4GGWuBz1raqNB6CorHkOj0z2El0c9p3X1Eafwsi9Hif7yj2sJaRSZxpyRl_ruAo4zZRuMaRRqokTa8Q0eYsXJMHn17sOy3fr6T6dhOSXyqtYB5zSp_yCQhoN85R1kaBu-wwfl_5d2WeENMc2inwPcHOp530Rc-ezY2ICbJpGJthYs7lZgBLqAegi1fNoQik-kziHuqRkJ15PZCzgSLFwlKTTVsXgES4wYidjOGgBjUDdeLH2lKanFjfv80_0WzVARFtrRIB7_dvzGbUHt_grqAqP_PFBq77ePimQ8TmwbsaHiHWiuZ8qIEZVaudqkDe9d0S0tvdYphrNOXGv7PKSblFGG9zmTh807fHFHbrVMlB6I38HliQNYjhrbPce28ZTBoc6u7QCQsg2XJyJOK0__qGvGRDIDfMDfX8gOq5u9WzTrjwBhN48oFdnxmqpnwav_w6r3bPjOV2KENgaPyiDtzQu9etyhHQMMbuybKkt8tnEE1K7qcFJh5pJh1FLR3qfh5WCQlNEU84GHr9-BajeiJ1nAzSfwXb1B0wWoQWO3Fh162AwaPR7VpTB460A47EJJtforie-VvvOdyOTXW9Mh7S3p40PagXYt_AZpO6f3TQQ4YG0ixkJMu24Lq8dGF-tPPyIzMB3PlIbjn71-8aWCWhS9zG5h-34WXcDx5g3xcJVVnxwRjaKhkpR_xjyQt4DBxic9qjYvjidjXCZmiL6e7vFQ3Z8nvVqzl7OGO7CxJgQdPHs8yr_5rAqbEYX5J8LGmMv867_taCYaY2CfdMCNboX9EkrnX51yXgkvxx4r0JqYaVXQhY6XexJd4WTentH7izm18vPDSCFeeqSH2z0GO_CWp0-1Pwd80NexkWC6AYaxua4xXE2LjtF1lwIWMGr-bLUB-wul_cPIiOaPBHwsiXEd83DnIPIoM6GwizKpJRQOG0jPkFoL7WZOgnXsJ2Zuh8aG8bL-hNkrKiAslP8FaB04lfBzlVCrXx_DLMlXwHUdf5z5GajxDjaffbOzWgZpW7zEALhbf3FUP7sGnLfPxcTa82eBbQDzEanv_WJ_AouPIWfGtbPTZMkW33gLDHcHEQPw39ksigSYJUlbLTsqZnqIa6JViITdkHzEioMkuyVh170lJc2y-dlF1v2xEhJnMDQLKT2kvbiLvSHw_8d7myIaX64ypZ2PANRqHWY4Nmux_43Yd5sD8urIADe9htcOMz5mdjK_cEE2ZByUNVQP3meqLzxqZwqn6m1DQf9ICeyavQNf1uXIF5rTwTABW2fjHVNWhOOUMi3nePKxVzRyNgDHCcuti5bsVL_B6SBYJ0ufpYAYtXsfV_6tqJ1xx_2L-rLeUbsBhvVsLfsB2NcVadbJ-0UguXyy3JKkPyGI0vUgpXWAsoOIU2kxJWjTf7RK9ZC_opZ3jM-d7Eqvi_-zdJsDmW_oFOPgHK2T-sKQT8VIOXhtqlkT5vDfp4zVFckp15N3P4BCMIK0v5FRbhIpQPd2rPuer77THh152tm9l8MTOyG6INQ4BSKXY3GyVC2jCsDn2hg463KSMFgspwBrbhX2E0kB5y4YApWTqcNWR5jCmaUksEK4HI8CDjNzaHI8XmQZ2KAkYt0SXix8RaRc2ZR127rfR_ILIP7lRPMFy-eGs-ZhQkBgkTo2k0Oz8dgMDH_GNUTP9YVYT7VORBpOQ3XNlrsw2C58sgInCtISfS_QeE8QYos2s_j0OrclVzV7kuH2wiDYdY2NL4yoPCeLKdHV93DFwzFM-t7ExUetcCiOrlYZteRk3NKaV&opi=122715837
          - generic [ref=f3e35] [cursor=pointer]
          - generic [ref=f3e47]:
            - generic [ref=f3e48] [cursor=pointer]: Seen this ad multiple times
            - generic [ref=f3e51] [cursor=pointer]: Ad covered content
            - generic [ref=f3e54] [cursor=pointer]: Not interested in this ad
            - generic [ref=f3e57] [cursor=pointer]: Ad was inappropriate
          - generic [ref=f3e60]: Thanks. Feedback improves Google ads
          - generic [ref=f3e64]: Ad closed by
  - contentinfo [ref=e199]:
    - generic [ref=e200]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
  4  |     await page.goto("https://demoqa.com/");
  5  |     await page.getByText("Forms").click();
  6  |     await page.waitForTimeout(4000);
  7  |     await page.getByText("Practice Form").click();
> 8  |     await page.waitForTimeout(2000);
     |                ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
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
  27 |     await page.waitForLoadState(3000);
  28 | })
```