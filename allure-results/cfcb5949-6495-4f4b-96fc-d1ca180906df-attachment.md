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
  - waiting for getByText('Practice Form')
    - locator resolved to <span class="text">Practice Form</span>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  26 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <iframe width="970" height="250" tabindex="0" scrolling="no" marginwidth="0" frameborder="0" marginheight="0" data-load-complete="true" aria-label="Advertisement" title="3rd party ad content" data-google-container-id="1" id="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0" name="google_ads_iframe_/21849154601,22343295815/Ad.Plus-970x250-2_0"></iframe> from <div class="col-12 mt-4 col-md-6 col-xl-7">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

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
            - link "Practice Form" [ref=e40]:
              - /url: /automation-practice-form
      - generic [ref=e43]: Alerts, Frame & Windows
      - generic [ref=e55]: Widgets
      - generic [ref=e68]: Interactions
      - generic [ref=e80]: Book Store Application
    - generic [ref=e92]:
      - text: Please select an item from left to start practice.
      - iframe [active] [ref=e96]:
        - generic [active] [ref=f8e1]:
          - generic [ref=f8e5]:
            - generic [ref=f8e6]:
              - generic "zoho.com" [ref=f8e7]:
                - link "Get a Personalized Quote" [ref=f8e9] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CkbheG7yLaujEPO6bssUP8drgqAzd9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQLl1r-C-W9GPuACAKgDAcgDCqoEmQJP0CF-VWpG6RntrYuXzpXiyVxU5EHDEDEm2d7s2NKxKXkejv_sk2NTL4suiNMnTEQodfTnyZbVq43T5Pzg5LAb71V0ggQURV4JjwvY6Fl8Bx90iZeXi-1GwwMPzTb7j8X18Hw_sU-Zks4jD5g-GF5aeoHxeXmTJM4f_O99B0EMKCasa8gG5CM7wo5BT5yY20jHPsN8KE4mtX6yqznBFPVGjEcb7AHdG1liuYJZ1z2HpEWGx_ste4dewPoz5v8r7ViKdqQGBXjkkI2BNMWmtUr4jhzG6Ti4kI00uQA8TtRzGgJLHgijPiX482M4qnX5gwAVhYiZzqtNOVLBXjYmIvJCphIVBkmTtpSr6HATOMDK1Hh4EXDnWbkEH8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY-vao-Kq4lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwjqvan4qriWAxXujawCHXEtGMXqDRMIu5qq-Kq4lgMV7o2sAh1xLRjF8A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAADQ-KUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE&num=1&cid=CAQSoAIAQM4h3JqK6GFTbAZxGuf2w6qvf3KE2_xrBhfCvfSX5SB1eqhEnvmdlskUmWKL1Z8n62SGjF48zTq2DkjI0K5oaZuQoU9vCHu34gmbPexR-Cp0-8lxWHQhn2kW0G_aPcPQQqThVSFkH2KhmOdUcsMGRIf3XflMJPG1whBSTbVB5HFoHlP7-EF8iWrhv10TnGU7UeHkL7GSnDLubz0p3i5k-5UQ_sBFARKD_1YrUZeGGTPKuotAeuKiwt-877WKrTrCtcTPHQIfvEc379u1m3rQ-Sd3Q6faCJFKxGqNs8NpuiZsd5AoBtgWLPTOA357JyWnWMTu67q5tI7tIS3PTYFgTYDYdv3c-zlOwGhi4ybJ9vTC-vgnbfmzA-NEH0OkUggYAQ&sig=AOD64_0HXvK9tC3CslEF5mE0ka7t2jIjng&client=ca-pub-4573231550355221&rf=4&nb=0&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE
              - generic "zoho.com" [ref=f8e10]:
                - link "Digital Signature Software" [ref=f8e11] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CkbheG7yLaujEPO6bssUP8drgqAzd9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQLl1r-C-W9GPuACAKgDAcgDCqoEmQJP0CF-VWpG6RntrYuXzpXiyVxU5EHDEDEm2d7s2NKxKXkejv_sk2NTL4suiNMnTEQodfTnyZbVq43T5Pzg5LAb71V0ggQURV4JjwvY6Fl8Bx90iZeXi-1GwwMPzTb7j8X18Hw_sU-Zks4jD5g-GF5aeoHxeXmTJM4f_O99B0EMKCasa8gG5CM7wo5BT5yY20jHPsN8KE4mtX6yqznBFPVGjEcb7AHdG1liuYJZ1z2HpEWGx_ste4dewPoz5v8r7ViKdqQGBXjkkI2BNMWmtUr4jhzG6Ti4kI00uQA8TtRzGgJLHgijPiX482M4qnX5gwAVhYiZzqtNOVLBXjYmIvJCphIVBkmTtpSr6HATOMDK1Hh4EXDnWbkEH8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY-vao-Kq4lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwjqvan4qriWAxXujawCHXEtGMXqDRMIu5qq-Kq4lgMV7o2sAh1xLRjF8A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAADQ-KUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE&num=1&cid=CAQSoAIAQM4h3JqK6GFTbAZxGuf2w6qvf3KE2_xrBhfCvfSX5SB1eqhEnvmdlskUmWKL1Z8n62SGjF48zTq2DkjI0K5oaZuQoU9vCHu34gmbPexR-Cp0-8lxWHQhn2kW0G_aPcPQQqThVSFkH2KhmOdUcsMGRIf3XflMJPG1whBSTbVB5HFoHlP7-EF8iWrhv10TnGU7UeHkL7GSnDLubz0p3i5k-5UQ_sBFARKD_1YrUZeGGTPKuotAeuKiwt-877WKrTrCtcTPHQIfvEc379u1m3rQ-Sd3Q6faCJFKxGqNs8NpuiZsd5AoBtgWLPTOA357JyWnWMTu67q5tI7tIS3PTYFgTYDYdv3c-zlOwGhi4ybJ9vTC-vgnbfmzA-NEH0OkUggYAQ&sig=AOD64_0HXvK9tC3CslEF5mE0ka7t2jIjng&client=ca-pub-4573231550355221&rf=4&nb=0&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE
              - link "Securely eSign documents online in just a few simple steps. Free enterprise trial!" [ref=f8e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CkbheG7yLaujEPO6bssUP8drgqAzd9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQLl1r-C-W9GPuACAKgDAcgDCqoEmQJP0CF-VWpG6RntrYuXzpXiyVxU5EHDEDEm2d7s2NKxKXkejv_sk2NTL4suiNMnTEQodfTnyZbVq43T5Pzg5LAb71V0ggQURV4JjwvY6Fl8Bx90iZeXi-1GwwMPzTb7j8X18Hw_sU-Zks4jD5g-GF5aeoHxeXmTJM4f_O99B0EMKCasa8gG5CM7wo5BT5yY20jHPsN8KE4mtX6yqznBFPVGjEcb7AHdG1liuYJZ1z2HpEWGx_ste4dewPoz5v8r7ViKdqQGBXjkkI2BNMWmtUr4jhzG6Ti4kI00uQA8TtRzGgJLHgijPiX482M4qnX5gwAVhYiZzqtNOVLBXjYmIvJCphIVBkmTtpSr6HATOMDK1Hh4EXDnWbkEH8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY-vao-Kq4lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwjqvan4qriWAxXujawCHXEtGMXqDRMIu5qq-Kq4lgMV7o2sAh1xLRjF8A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAADQ-KUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE&num=1&cid=CAQSoAIAQM4h3JqK6GFTbAZxGuf2w6qvf3KE2_xrBhfCvfSX5SB1eqhEnvmdlskUmWKL1Z8n62SGjF48zTq2DkjI0K5oaZuQoU9vCHu34gmbPexR-Cp0-8lxWHQhn2kW0G_aPcPQQqThVSFkH2KhmOdUcsMGRIf3XflMJPG1whBSTbVB5HFoHlP7-EF8iWrhv10TnGU7UeHkL7GSnDLubz0p3i5k-5UQ_sBFARKD_1YrUZeGGTPKuotAeuKiwt-877WKrTrCtcTPHQIfvEc379u1m3rQ-Sd3Q6faCJFKxGqNs8NpuiZsd5AoBtgWLPTOA357JyWnWMTu67q5tI7tIS3PTYFgTYDYdv3c-zlOwGhi4ybJ9vTC-vgnbfmzA-NEH0OkUggYAQ&sig=AOD64_0HXvK9tC3CslEF5mE0ka7t2jIjng&client=ca-pub-4573231550355221&rf=4&nb=7&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE
            - generic [ref=f8e16]:
              - generic "zoho.com" [ref=f8e18]:
                - link "zoho.com" [ref=f8e19] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CkbheG7yLaujEPO6bssUP8drgqAzd9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQLl1r-C-W9GPuACAKgDAcgDCqoEmQJP0CF-VWpG6RntrYuXzpXiyVxU5EHDEDEm2d7s2NKxKXkejv_sk2NTL4suiNMnTEQodfTnyZbVq43T5Pzg5LAb71V0ggQURV4JjwvY6Fl8Bx90iZeXi-1GwwMPzTb7j8X18Hw_sU-Zks4jD5g-GF5aeoHxeXmTJM4f_O99B0EMKCasa8gG5CM7wo5BT5yY20jHPsN8KE4mtX6yqznBFPVGjEcb7AHdG1liuYJZ1z2HpEWGx_ste4dewPoz5v8r7ViKdqQGBXjkkI2BNMWmtUr4jhzG6Ti4kI00uQA8TtRzGgJLHgijPiX482M4qnX5gwAVhYiZzqtNOVLBXjYmIvJCphIVBkmTtpSr6HATOMDK1Hh4EXDnWbkEH8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY-vao-Kq4lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwjqvan4qriWAxXujawCHXEtGMXqDRMIu5qq-Kq4lgMV7o2sAh1xLRjF8A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAADQ-KUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE&num=1&cid=CAQSoAIAQM4h3JqK6GFTbAZxGuf2w6qvf3KE2_xrBhfCvfSX5SB1eqhEnvmdlskUmWKL1Z8n62SGjF48zTq2DkjI0K5oaZuQoU9vCHu34gmbPexR-Cp0-8lxWHQhn2kW0G_aPcPQQqThVSFkH2KhmOdUcsMGRIf3XflMJPG1whBSTbVB5HFoHlP7-EF8iWrhv10TnGU7UeHkL7GSnDLubz0p3i5k-5UQ_sBFARKD_1YrUZeGGTPKuotAeuKiwt-877WKrTrCtcTPHQIfvEc379u1m3rQ-Sd3Q6faCJFKxGqNs8NpuiZsd5AoBtgWLPTOA357JyWnWMTu67q5tI7tIS3PTYFgTYDYdv3c-zlOwGhi4ybJ9vTC-vgnbfmzA-NEH0OkUggYAQ&sig=AOD64_0HXvK9tC3CslEF5mE0ka7t2jIjng&client=ca-pub-4573231550355221&rf=4&nb=1&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE
              - link "OPEN" [ref=f8e22] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CkbheG7yLaujEPO6bssUP8drgqAzd9NqEiQGGm62s1hLAjbcBEAEgxvvWeWDlkuiD2A6gAcGNuroCyAEBqQLl1r-C-W9GPuACAKgDAcgDCqoEmQJP0CF-VWpG6RntrYuXzpXiyVxU5EHDEDEm2d7s2NKxKXkejv_sk2NTL4suiNMnTEQodfTnyZbVq43T5Pzg5LAb71V0ggQURV4JjwvY6Fl8Bx90iZeXi-1GwwMPzTb7j8X18Hw_sU-Zks4jD5g-GF5aeoHxeXmTJM4f_O99B0EMKCasa8gG5CM7wo5BT5yY20jHPsN8KE4mtX6yqznBFPVGjEcb7AHdG1liuYJZ1z2HpEWGx_ste4dewPoz5v8r7ViKdqQGBXjkkI2BNMWmtUr4jhzG6Ti4kI00uQA8TtRzGgJLHgijPiX482M4qnX5gwAVhYiZzqtNOVLBXjYmIvJCphIVBkmTtpSr6HATOMDK1Hh4EXDnWbkEH8AEuPmCiOEE4AQBiAXr1p25T6AGZoAHp_LFxQGoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB_7osQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB6brsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDIIgGEQARgdMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY-vao-Kq4lgNgAfIIG2FkeC1zdWJzeW4tMzUyMDYxNzM0MTY2NTU5MrEJX730RUOJGpGACgOYCwHICwGiDAOQAQGqDQJJTsgNAeINEwjqvan4qriWAxXujawCHXEtGMXqDRMIu5qq-Kq4lgMV7o2sAh1xLRjF8A0CiA7___________8B2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNjE2ODU3NjUwNVAGuhcCOAGqGBcJAAAAADQ-KUESCjYxNjg1NzY1MDUYAbIYCRICsV8YZiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE&num=1&cid=CAQSoAIAQM4h3JqK6GFTbAZxGuf2w6qvf3KE2_xrBhfCvfSX5SB1eqhEnvmdlskUmWKL1Z8n62SGjF48zTq2DkjI0K5oaZuQoU9vCHu34gmbPexR-Cp0-8lxWHQhn2kW0G_aPcPQQqThVSFkH2KhmOdUcsMGRIf3XflMJPG1whBSTbVB5HFoHlP7-EF8iWrhv10TnGU7UeHkL7GSnDLubz0p3i5k-5UQ_sBFARKD_1YrUZeGGTPKuotAeuKiwt-877WKrTrCtcTPHQIfvEc379u1m3rQ-Sd3Q6faCJFKxGqNs8NpuiZsd5AoBtgWLPTOA357JyWnWMTu67q5tI7tIS3PTYFgTYDYdv3c-zlOwGhi4ybJ9vTC-vgnbfmzA-NEH0OkUggYAQ&sig=AOD64_0HXvK9tC3CslEF5mE0ka7t2jIjng&client=ca-pub-4573231550355221&rf=4&nb=8&adurl=https://www.zoho.com/sign/get-quote.html%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D21326424939%26creative%3D700753745938%26matchtype%3D%26adposition%3D%26placement%3Ddemoqa.com%26adgroup%3D163494018232%26gad_source%3D5%26gad_campaignid%3D21326424939%26gclid%3DEAIaIQobChMIqL7I-Kq4lgMV7o2sAh1xLRjFEAEYASAAEgLQd_D_BwE
          - generic [ref=f8e26]:
            - link [ref=f8e28] [cursor=pointer]:
              - /url: https://adssettings.google.com/whythisad?source=display&reasons=AcFEiJVKvK9rQduqSBLD9J6uitI0Gb4OOblv604sGKPUVihdVsV1aY3lExxKcu9csgNhgXoJ5ENU9FdaoKrR2Pfc3vviHHuwqSEwvNyPnWJtlO71IJjfmVWjBrbBkuI5m72ui7MwbNpa5zq6e-9Nx0DhtLwJ459hce96qqDB_4AB78j-nnvImNrF2NlIfcGCcvvF1OiiRgMTxYax0kSKmBIxsWTiNeBUskg4zn-XK04A2hnMpTFaDE2JrhpzgAIDufzU-oW-EK2kZKjljyuYbHyWm_CXXMWAU99Saairnj7LXWTuLCK5nPXPUCq_D3lTZQ4WIOHQNeCz0dgm_r5Y7Rkv4gaphOXj-R_4H7S_FmTeh795QcVwoeYFq-fcWSK9THo9bfWOT0FWWmJppRCa8bbkMdiZIPDks7Zkh3HecOK6KNq09JZHwm5D3XPku01USsTB6YFvxVr_JOhPkoqAZo83M0P9TkMdPfhMNVI1MWLbi6fI8Ifp2gFaYbXOK2MMVAfgzqEgVB2b2NbipuhlLqt6PKGR906TIiys87BSMrJS9zTJZR4i_j921RhvvKk7bVHBdYYzmrSmCcxrrneo8MWIf3iHqpN3mbLg1PcuHyLS6zvK-0MH7AmZ9HHSxGOMzV5DAtaiVCbXNknlQsglQqfmYs5JW4VoG_DKQCnr7UFU18m5qtk02L4QB4cCuynksWQSSfG4I3KCybjZH-EP-aj8YnXgrVLjpwT4XjTh6yobj2q9_CaPLcAaOu6QiIsi5MjnG1v8enVeCgoyVTChH5TiSWejlIGA5UY3Mxvklxl9b-CQwL-5RpJR9T3JAJ9skPEJhWoHvkHZe2IfimyON4dtORQCFtY1eKPJw-rFmHeqOgOiS4zde-VjT_xOnyQThBnjZSTUfU5cMouZGbXsW5hvp25rAG-a601lJj1fpnI0Cn_dWe-fK-n_0-u7-vbZ_rEresImAvQ4tvvWAhWgcx5EE6X846PmpYhGQ9M-XAzTYVrmlpDBYXxw3ZI-anr3wwbg9IkEWw1h4XtT0NdfoVqeJcL5DXHZdoCQB8lgCyoRGu0RsIllzRMwEFyhf5D2jSiBThHSfC4wI9ptaomyZF5agOz6NABDbpJ1bwrktW9VbbNyEjY-pPF8mGUMv2NWmqgd31eSQLZpSHBeQfd4SPCZwA0M4tDPR1TNZVFHnjZURDYoD9ip8UPMDEYrLfzG6U1CrVFD-qph23bdJc6gUY-Zl42TPajUV6SVorDC_O9K5TKdrv-hhrrGzi1z7eghGjNCpujdb7OB3lJxPJ8O6peT_8jtUC07JVZ0pXLRxSOc_k6_o03cWheEnNW1zNaXenABbikqZK8khzVBvAS7_5aGtspN9ykuwSUjjsscwa4LN8ZsjVaxXvjsgjTp_7TOqyiHYyLOqzL-GAQPTt5PjGPLeQ08IWNG8SStJmoIJs0cjp0WjNMAUdDfo7o7bY-lcxLSCvkpo-r1QDnwi6VAEss_US151NbQm3DokUDhu5ciiyZfd82J-bfpqZc13xvt_QCFORJCAh9LlyQuoANrU8XtDVn98ykY58FNzqEWSG51T2yxnoN8hKVp1Ao6OvTIQutNIL0YolJ0QfZNgD-HqRDjz2HkWqa6PApYHcbWCo2EX55r14qjEJ2vs3VqfhSCJcn8Wi_yEHhk9wSK-z-cOFoADDkxrMKklZxjX5m0jOnAzWciOlw1lVq-Bl4z-xs98YLz62AI17AygUbSwMrH3GJsZ6SoMpzpmHAc3dDsrH62HCVVJJrGldVAtK-I_v7mvjxj9ZetJfWa9z4UmeiroYRS_9He_Qd7Qx6g1VtcoPs9WSPFHbyixZQi67zFt980IS3EKqHt-ImunubFIKY15gS6_UNiMXjyCZivPYPxdrl7azGSgQHScY_A4BdapNAvcUXb0vohdTKOjyJuBuRHZn2s4KZgrN6O4XFMesJIYzlci-idbQH9HGYdHpKzFU_5fy93n5_DqccoTf9_vz7M84LKQ9RmFSrMf96N0JTsOu1btE9_FKUaXv5OUMIEPu-Jz67XnZ23uQe8SFlP_gzKik2EHcQwyK3ldn-77lUDA0nfaC9_LPT3eyH8Tsir070UlzTh0SiIqS203bcWhyhHDQED6SI1uajFvcuU5kIH-bZZbU7N5PAWfbYN0YG2CS8_2ZLdNPYdn1EugY7rZrvEpqYysUjbhbRdud78z3emnQ28v4h6DqPq5DNweC-oghIB8vNlR1JBiNbxOPNPv8Wp7GIMWC83fTVkXtmKpojhoSwNB4PwZcplx1sQBLSf8LU78ALo5Ttexj7q9BwT9uHPnwcz0ncWnc5LX0w8LkmR_koLRt0hQ680kj6xQPwObBZ7jlPnky48EnFvGLN6bTj-lx1h3j_Vij-KWI8VGcrKRRAY4QtZKFt6cvzWQaBI9Qqio7L595yEF9tNYHO2illEGRHsmUAgK9pwcuaz4FEMyUEhOeYhtI-kMfJ5mzmu_gTp3ZC6ZRJ1PHNh-8bSGTp5698svH6C0wHnw2ZuYJzUwPXWj5jEp2TtRplL8Ub8RHvJ7vGHUXrEzC2cHEx1mLDdZkY6mAGKXDKPm-FCKKjot9HSgotXm9JCatXUGpNYmecdUUWpTw9LDIRV3kfbQr_GRsXurWcfBnkCf8E4pt2EKWs1IPisg2dcmxOJvL-UmLpYUxpQKfeACItjoLsB6dqh1bGPvTwcMRMD0urU_7jhXKVRAOCn3CRhJ6d5S1QFOcxOuifAz_iXocgwBDRn5qQVNYO-BtRJcywTCDJIEpaUtXpy8JuekZscYzIJorSQVTRUD5HnD9OJaTvygByc-lzUh78DvO2Q103_wgrpoV14Gkuj00K2CEktrrbLuUP9mvAM8sLmWrSA9V3O-h6noZRz-ig5XnxA1HIqqSoYL6fAkE-vZWmfFbHndz1UzqOUVDjjRV3Yu0PJsWBYr0LabXWVsFXl1zErDUAoa6i-BqPSbN1-4mArLS1VIWZVCPdcbuGNMHNS5bEuqUiKYY0ee0h5V8OlNqfHcThUmsdtAAYo7hyieSKOr05w1P4t5ccdVppDPyf2KxMdsImGVWA1NylIgr8mwFrd4asrhSy2bDGbG-YgkzhLnFgc-6D5NyarTXOGokmITi1rknXK0FNuzhXB5JD6KOidAnVkMnbex5bbcI3xj5jIeFLQyYgFgnhW4MC1qyAB_s7tSaagrIZtJPJW9p2m&opi=122715837
            - link [ref=f8e32] [cursor=pointer]:
              - /url: https://adssettings.google.com/whythisad?source=display&reasons=AcFEiJVKvK9rQduqSBLD9J6uitI0Gb4OOblv604sGKPUVihdVsV1aY3lExxKcu9csgNhgXoJ5ENU9FdaoKrR2Pfc3vviHHuwqSEwvNyPnWJtlO71IJjfmVWjBrbBkuI5m72ui7MwbNpa5zq6e-9Nx0DhtLwJ459hce96qqDB_4AB78j-nnvImNrF2NlIfcGCcvvF1OiiRgMTxYax0kSKmBIxsWTiNeBUskg4zn-XK04A2hnMpTFaDE2JrhpzgAIDufzU-oW-EK2kZKjljyuYbHyWm_CXXMWAU99Saairnj7LXWTuLCK5nPXPUCq_D3lTZQ4WIOHQNeCz0dgm_r5Y7Rkv4gaphOXj-R_4H7S_FmTeh795QcVwoeYFq-fcWSK9THo9bfWOT0FWWmJppRCa8bbkMdiZIPDks7Zkh3HecOK6KNq09JZHwm5D3XPku01USsTB6YFvxVr_JOhPkoqAZo83M0P9TkMdPfhMNVI1MWLbi6fI8Ifp2gFaYbXOK2MMVAfgzqEgVB2b2NbipuhlLqt6PKGR906TIiys87BSMrJS9zTJZR4i_j921RhvvKk7bVHBdYYzmrSmCcxrrneo8MWIf3iHqpN3mbLg1PcuHyLS6zvK-0MH7AmZ9HHSxGOMzV5DAtaiVCbXNknlQsglQqfmYs5JW4VoG_DKQCnr7UFU18m5qtk02L4QB4cCuynksWQSSfG4I3KCybjZH-EP-aj8YnXgrVLjpwT4XjTh6yobj2q9_CaPLcAaOu6QiIsi5MjnG1v8enVeCgoyVTChH5TiSWejlIGA5UY3Mxvklxl9b-CQwL-5RpJR9T3JAJ9skPEJhWoHvkHZe2IfimyON4dtORQCFtY1eKPJw-rFmHeqOgOiS4zde-VjT_xOnyQThBnjZSTUfU5cMouZGbXsW5hvp25rAG-a601lJj1fpnI0Cn_dWe-fK-n_0-u7-vbZ_rEresImAvQ4tvvWAhWgcx5EE6X846PmpYhGQ9M-XAzTYVrmlpDBYXxw3ZI-anr3wwbg9IkEWw1h4XtT0NdfoVqeJcL5DXHZdoCQB8lgCyoRGu0RsIllzRMwEFyhf5D2jSiBThHSfC4wI9ptaomyZF5agOz6NABDbpJ1bwrktW9VbbNyEjY-pPF8mGUMv2NWmqgd31eSQLZpSHBeQfd4SPCZwA0M4tDPR1TNZVFHnjZURDYoD9ip8UPMDEYrLfzG6U1CrVFD-qph23bdJc6gUY-Zl42TPajUV6SVorDC_O9K5TKdrv-hhrrGzi1z7eghGjNCpujdb7OB3lJxPJ8O6peT_8jtUC07JVZ0pXLRxSOc_k6_o03cWheEnNW1zNaXenABbikqZK8khzVBvAS7_5aGtspN9ykuwSUjjsscwa4LN8ZsjVaxXvjsgjTp_7TOqyiHYyLOqzL-GAQPTt5PjGPLeQ08IWNG8SStJmoIJs0cjp0WjNMAUdDfo7o7bY-lcxLSCvkpo-r1QDnwi6VAEss_US151NbQm3DokUDhu5ciiyZfd82J-bfpqZc13xvt_QCFORJCAh9LlyQuoANrU8XtDVn98ykY58FNzqEWSG51T2yxnoN8hKVp1Ao6OvTIQutNIL0YolJ0QfZNgD-HqRDjz2HkWqa6PApYHcbWCo2EX55r14qjEJ2vs3VqfhSCJcn8Wi_yEHhk9wSK-z-cOFoADDkxrMKklZxjX5m0jOnAzWciOlw1lVq-Bl4z-xs98YLz62AI17AygUbSwMrH3GJsZ6SoMpzpmHAc3dDsrH62HCVVJJrGldVAtK-I_v7mvjxj9ZetJfWa9z4UmeiroYRS_9He_Qd7Qx6g1VtcoPs9WSPFHbyixZQi67zFt980IS3EKqHt-ImunubFIKY15gS6_UNiMXjyCZivPYPxdrl7azGSgQHScY_A4BdapNAvcUXb0vohdTKOjyJuBuRHZn2s4KZgrN6O4XFMesJIYzlci-idbQH9HGYdHpKzFU_5fy93n5_DqccoTf9_vz7M84LKQ9RmFSrMf96N0JTsOu1btE9_FKUaXv5OUMIEPu-Jz67XnZ23uQe8SFlP_gzKik2EHcQwyK3ldn-77lUDA0nfaC9_LPT3eyH8Tsir070UlzTh0SiIqS203bcWhyhHDQED6SI1uajFvcuU5kIH-bZZbU7N5PAWfbYN0YG2CS8_2ZLdNPYdn1EugY7rZrvEpqYysUjbhbRdud78z3emnQ28v4h6DqPq5DNweC-oghIB8vNlR1JBiNbxOPNPv8Wp7GIMWC83fTVkXtmKpojhoSwNB4PwZcplx1sQBLSf8LU78ALo5Ttexj7q9BwT9uHPnwcz0ncWnc5LX0w8LkmR_koLRt0hQ680kj6xQPwObBZ7jlPnky48EnFvGLN6bTj-lx1h3j_Vij-KWI8VGcrKRRAY4QtZKFt6cvzWQaBI9Qqio7L595yEF9tNYHO2illEGRHsmUAgK9pwcuaz4FEMyUEhOeYhtI-kMfJ5mzmu_gTp3ZC6ZRJ1PHNh-8bSGTp5698svH6C0wHnw2ZuYJzUwPXWj5jEp2TtRplL8Ub8RHvJ7vGHUXrEzC2cHEx1mLDdZkY6mAGKXDKPm-FCKKjot9HSgotXm9JCatXUGpNYmecdUUWpTw9LDIRV3kfbQr_GRsXurWcfBnkCf8E4pt2EKWs1IPisg2dcmxOJvL-UmLpYUxpQKfeACItjoLsB6dqh1bGPvTwcMRMD0urU_7jhXKVRAOCn3CRhJ6d5S1QFOcxOuifAz_iXocgwBDRn5qQVNYO-BtRJcywTCDJIEpaUtXpy8JuekZscYzIJorSQVTRUD5HnD9OJaTvygByc-lzUh78DvO2Q103_wgrpoV14Gkuj00K2CEktrrbLuUP9mvAM8sLmWrSA9V3O-h6noZRz-ig5XnxA1HIqqSoYL6fAkE-vZWmfFbHndz1UzqOUVDjjRV3Yu0PJsWBYr0LabXWVsFXl1zErDUAoa6i-BqPSbN1-4mArLS1VIWZVCPdcbuGNMHNS5bEuqUiKYY0ee0h5V8OlNqfHcThUmsdtAAYo7hyieSKOr05w1P4t5ccdVppDPyf2KxMdsImGVWA1NylIgr8mwFrd4asrhSy2bDGbG-YgkzhLnFgc-6D5NyarTXOGokmITi1rknXK0FNuzhXB5JD6KOidAnVkMnbex5bbcI3xj5jIeFLQyYgFgnhW4MC1qyAB_s7tSaagrIZtJPJW9p2m&opi=122715837
          - generic [ref=f8e35] [cursor=pointer]
          - generic [ref=f8e48]:
            - generic [ref=f8e49] [cursor=pointer]
            - generic [ref=f8e53]: Ads by
            - generic [ref=f8e58]:
              - generic [ref=f8e59]: Ad options
              - generic [ref=f8e62]: Send feedback
              - link [ref=f8e66] [cursor=pointer]:
                - /url: https://adssettings.google.com/whythisad?source=display&reasons=AcFEiJVKvK9rQduqSBLD9J6uitI0Gb4OOblv604sGKPUVihdVsV1aY3lExxKcu9csgNhgXoJ5ENU9FdaoKrR2Pfc3vviHHuwqSEwvNyPnWJtlO71IJjfmVWjBrbBkuI5m72ui7MwbNpa5zq6e-9Nx0DhtLwJ459hce96qqDB_4AB78j-nnvImNrF2NlIfcGCcvvF1OiiRgMTxYax0kSKmBIxsWTiNeBUskg4zn-XK04A2hnMpTFaDE2JrhpzgAIDufzU-oW-EK2kZKjljyuYbHyWm_CXXMWAU99Saairnj7LXWTuLCK5nPXPUCq_D3lTZQ4WIOHQNeCz0dgm_r5Y7Rkv4gaphOXj-R_4H7S_FmTeh795QcVwoeYFq-fcWSK9THo9bfWOT0FWWmJppRCa8bbkMdiZIPDks7Zkh3HecOK6KNq09JZHwm5D3XPku01USsTB6YFvxVr_JOhPkoqAZo83M0P9TkMdPfhMNVI1MWLbi6fI8Ifp2gFaYbXOK2MMVAfgzqEgVB2b2NbipuhlLqt6PKGR906TIiys87BSMrJS9zTJZR4i_j921RhvvKk7bVHBdYYzmrSmCcxrrneo8MWIf3iHqpN3mbLg1PcuHyLS6zvK-0MH7AmZ9HHSxGOMzV5DAtaiVCbXNknlQsglQqfmYs5JW4VoG_DKQCnr7UFU18m5qtk02L4QB4cCuynksWQSSfG4I3KCybjZH-EP-aj8YnXgrVLjpwT4XjTh6yobj2q9_CaPLcAaOu6QiIsi5MjnG1v8enVeCgoyVTChH5TiSWejlIGA5UY3Mxvklxl9b-CQwL-5RpJR9T3JAJ9skPEJhWoHvkHZe2IfimyON4dtORQCFtY1eKPJw-rFmHeqOgOiS4zde-VjT_xOnyQThBnjZSTUfU5cMouZGbXsW5hvp25rAG-a601lJj1fpnI0Cn_dWe-fK-n_0-u7-vbZ_rEresImAvQ4tvvWAhWgcx5EE6X846PmpYhGQ9M-XAzTYVrmlpDBYXxw3ZI-anr3wwbg9IkEWw1h4XtT0NdfoVqeJcL5DXHZdoCQB8lgCyoRGu0RsIllzRMwEFyhf5D2jSiBThHSfC4wI9ptaomyZF5agOz6NABDbpJ1bwrktW9VbbNyEjY-pPF8mGUMv2NWmqgd31eSQLZpSHBeQfd4SPCZwA0M4tDPR1TNZVFHnjZURDYoD9ip8UPMDEYrLfzG6U1CrVFD-qph23bdJc6gUY-Zl42TPajUV6SVorDC_O9K5TKdrv-hhrrGzi1z7eghGjNCpujdb7OB3lJxPJ8O6peT_8jtUC07JVZ0pXLRxSOc_k6_o03cWheEnNW1zNaXenABbikqZK8khzVBvAS7_5aGtspN9ykuwSUjjsscwa4LN8ZsjVaxXvjsgjTp_7TOqyiHYyLOqzL-GAQPTt5PjGPLeQ08IWNG8SStJmoIJs0cjp0WjNMAUdDfo7o7bY-lcxLSCvkpo-r1QDnwi6VAEss_US151NbQm3DokUDhu5ciiyZfd82J-bfpqZc13xvt_QCFORJCAh9LlyQuoANrU8XtDVn98ykY58FNzqEWSG51T2yxnoN8hKVp1Ao6OvTIQutNIL0YolJ0QfZNgD-HqRDjz2HkWqa6PApYHcbWCo2EX55r14qjEJ2vs3VqfhSCJcn8Wi_yEHhk9wSK-z-cOFoADDkxrMKklZxjX5m0jOnAzWciOlw1lVq-Bl4z-xs98YLz62AI17AygUbSwMrH3GJsZ6SoMpzpmHAc3dDsrH62HCVVJJrGldVAtK-I_v7mvjxj9ZetJfWa9z4UmeiroYRS_9He_Qd7Qx6g1VtcoPs9WSPFHbyixZQi67zFt980IS3EKqHt-ImunubFIKY15gS6_UNiMXjyCZivPYPxdrl7azGSgQHScY_A4BdapNAvcUXb0vohdTKOjyJuBuRHZn2s4KZgrN6O4XFMesJIYzlci-idbQH9HGYdHpKzFU_5fy93n5_DqccoTf9_vz7M84LKQ9RmFSrMf96N0JTsOu1btE9_FKUaXv5OUMIEPu-Jz67XnZ23uQe8SFlP_gzKik2EHcQwyK3ldn-77lUDA0nfaC9_LPT3eyH8Tsir070UlzTh0SiIqS203bcWhyhHDQED6SI1uajFvcuU5kIH-bZZbU7N5PAWfbYN0YG2CS8_2ZLdNPYdn1EugY7rZrvEpqYysUjbhbRdud78z3emnQ28v4h6DqPq5DNweC-oghIB8vNlR1JBiNbxOPNPv8Wp7GIMWC83fTVkXtmKpojhoSwNB4PwZcplx1sQBLSf8LU78ALo5Ttexj7q9BwT9uHPnwcz0ncWnc5LX0w8LkmR_koLRt0hQ680kj6xQPwObBZ7jlPnky48EnFvGLN6bTj-lx1h3j_Vij-KWI8VGcrKRRAY4QtZKFt6cvzWQaBI9Qqio7L595yEF9tNYHO2illEGRHsmUAgK9pwcuaz4FEMyUEhOeYhtI-kMfJ5mzmu_gTp3ZC6ZRJ1PHNh-8bSGTp5698svH6C0wHnw2ZuYJzUwPXWj5jEp2TtRplL8Ub8RHvJ7vGHUXrEzC2cHEx1mLDdZkY6mAGKXDKPm-FCKKjot9HSgotXm9JCatXUGpNYmecdUUWpTw9LDIRV3kfbQr_GRsXurWcfBnkCf8E4pt2EKWs1IPisg2dcmxOJvL-UmLpYUxpQKfeACItjoLsB6dqh1bGPvTwcMRMD0urU_7jhXKVRAOCn3CRhJ6d5S1QFOcxOuifAz_iXocgwBDRn5qQVNYO-BtRJcywTCDJIEpaUtXpy8JuekZscYzIJorSQVTRUD5HnD9OJaTvygByc-lzUh78DvO2Q103_wgrpoV14Gkuj00K2CEktrrbLuUP9mvAM8sLmWrSA9V3O-h6noZRz-ig5XnxA1HIqqSoYL6fAkE-vZWmfFbHndz1UzqOUVDjjRV3Yu0PJsWBYr0LabXWVsFXl1zErDUAoa6i-BqPSbN1-4mArLS1VIWZVCPdcbuGNMHNS5bEuqUiKYY0ee0h5V8OlNqfHcThUmsdtAAYo7hyieSKOr05w1P4t5ccdVppDPyf2KxMdsImGVWA1NylIgr8mwFrd4asrhSy2bDGbG-YgkzhLnFgc-6D5NyarTXOGokmITi1rknXK0FNuzhXB5JD6KOidAnVkMnbex5bbcI3xj5jIeFLQyYgFgnhW4MC1qyAB_s7tSaagrIZtJPJW9p2m&opi=122715837
                - generic [ref=f8e67]: Why this ad?
          - generic [ref=f8e70]:
            - generic [ref=f8e71] [cursor=pointer]: Ad covered content
            - generic [ref=f8e74] [cursor=pointer]: Not interested in this ad
            - generic [ref=f8e77] [cursor=pointer]: Ad was inappropriate
            - generic [ref=f8e80] [cursor=pointer]: Seen this ad multiple times
          - generic [ref=f8e83]: Thanks. Feedback improves Google ads
          - generic [ref=f8e89]: Ad closed by
          - generic [ref=f8e102]:
            - generic [ref=f8e103] [cursor=pointer]
            - generic [ref=f8e107]:
              - generic [ref=f8e109]:
                - text: Personalize ads on this site
                - generic [ref=f8e111] [cursor=pointer]
              - link [ref=f8e113] [cursor=pointer]:
                - /url: https://support.google.com/ads/answer/10923348
                - generic [ref=f8e114]: Learn more
  - contentinfo [ref=e102]:
    - generic [ref=e103]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, } from '@playwright/test';
  2  | 
  3  | test("Launch and fill the details", async ({ page }) => {
  4  |     await page.goto("https://demoqa.com/");
  5  |     await page.getByText("Forms").click();
  6  |     await page.waitForTimeout(4000);
> 7  |     await page.getByText("Practice Form").click();
     |                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  |     await page.waitForTimeout(2000);
  9  |     await page.locator('#firstName').click();
  10 |     await page.locator('#firstName').fill('Avinash');
  11 |     await page.locator('#lastName').click();
  12 |     await page.locator('#lastName').fill('Ponmudi');
  13 |     await page.locator('#userEmail').click();
  14 |     await page.locator('#userEmail').fill('avinashponmudi@gmail.com');
  15 |     await page.getByRole("radio", { name: "Male" }).check();
  16 |     await page.locator('#userNumber').click();
  17 |     await page.locator('#userNumber').fill('7397-409-509');
  18 |     await page.locator('#dateOfBirthInput').click();
  19 |     await page.locator('#dateOfBirthInput').fill('03 Sep 2001');
  20 |     await page.locator('#subjectsInput').click();
  21 |     await page.locator('#subjectsInput').fill('Maths, Social Science, Physics, Chemistry');
  22 |     await page.getByRole("checkbox", { name: "Sports" }).click();
  23 |     await page.locator('#currentAddress').click();
  24 |     await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');
  25 |     await page.locator('#react-select-3-input').click();
  26 |     await page.locator('#react-select-3-input').selectText('Tamil Nadu');
  27 |     await page.waitForLoadState(3000);
  28 | })
```