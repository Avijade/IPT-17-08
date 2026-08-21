# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Locators.spec.js >> Locators
- Location: tests\Locators.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - navigation "Shortcuts menu" [ref=f3e3]:
    - heading "Skip to" [level=2] [ref=f3e4]
    - list "Skip to" [ref=f3e5]:
      - listitem [ref=f3e6]:
        - link "main content" [ref=f3e7] [cursor=pointer]:
          - /url: "#skippedLink"
          - text: Main content
    - separator [ref=f3e8]
  - banner [ref=f3e9]:
    - navigation "Primary" [ref=f3e10]:
      - generic [ref=f3e11]:
        - generic [ref=f3e12]:
          - link "Amazon.in" [ref=f3e14] [cursor=pointer]:
            - /url: /ref=nav_logo
            - generic: .in
          - button "Delivering to Chennai 600009 Update location" [ref=f3e17] [cursor=pointer]:
            - generic [ref=f3e19]:
              - generic [ref=f3e20]: Delivering to Chennai 600009
              - generic [ref=f3e21]: Update location
        - search [ref=f3e24]:
          - generic [ref=f3e27]:
            - generic [ref=f3e28]: All
            - combobox "Select the department you want to search in" [ref=f3e31] [cursor=pointer]:
              - option "All Categories" [selected]
              - option "Alexa Skills"
              - option "Amazon Devices"
              - option "Amazon Fashion"
              - option "Amazon Fresh"
              - option "Amazon Fresh Meat"
              - option "Amazon Pharmacy"
              - option "Appliances"
              - option "Apps & Games"
              - option "Audible Audiobooks"
              - option "Baby"
              - option "Beauty"
              - option "Books"
              - option "Car & Motorbike"
              - option "Clothing & Accessories"
              - option "Collectibles"
              - option "Computers & Accessories"
              - option "Deals"
              - option "Electronics"
              - option "Furniture"
              - option "Garden & Outdoors"
              - option "Gift Cards"
              - option "Grocery & Gourmet Foods"
              - option "Health & Personal Care"
              - option "Home & Kitchen"
              - option "Industrial & Scientific"
              - option "Jewellery"
              - option "Kindle Store"
              - option "Luggage & Bags"
              - option "Luxury Beauty"
              - option "Movies & TV Shows"
              - option "MP3 Music"
              - option "Music"
              - option "Musical Instruments"
              - option "Office Products"
              - option "Pet Supplies"
              - option "Prime Video"
              - option "Shoes & Handbags"
              - option "Software"
              - option "Sports, Fitness & Outdoors"
              - option "Subscribe & Save"
              - option "Tools & Home Improvement"
              - option "Toys & Games"
              - option "Under ₹500"
              - option "Video Games"
              - option "Watches"
          - searchbox "Search Amazon.in" [ref=f3e34]
          - generic "Go" [ref=f3e37] [cursor=pointer]:
            - button "Go" [ref=f3e38]
        - generic [ref=f3e40]:
          - link "Choose a language for shopping in Amazon India. The current selection is English (EN)." [ref=f3e42] [cursor=pointer]:
            - /url: /customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=topnav_lang
            - generic [ref=f3e45]:
              - img "India" [ref=f3e46]
              - generic [ref=f3e47]: EN
          - link "Hello, sign in Account & Lists" [ref=f3e49] [cursor=pointer]:
            - /url: https://www.amazon.in/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.in%2F%3F_encoding%3DUTF8%26ref_%3Dnav_ya_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=inflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0
            - generic [ref=f3e50]: Hello, sign in
            - generic [ref=f3e52]: Account & Lists
          - link "Returns & Orders" [ref=f3e53] [cursor=pointer]:
            - /url: /gp/css/order-history?ref_=nav_orders_first
            - generic [ref=f3e54]: Returns
            - generic [ref=f3e55]: "& Orders"
          - link "0 items in cart" [ref=f3e56] [cursor=pointer]:
            - /url: /gp/cart/view.html?ref_=nav_cart
            - generic [ref=f3e57]: "0"
            - generic [ref=f3e60]: Cart
      - generic [ref=f3e62]:
        - button "Open All Categories Menu" [ref=f3e64] [cursor=pointer]:
          - generic [ref=f3e66]: All
        - list [ref=f3e70]:
          - listitem [ref=f3e71]:
            - link "Fresh" [ref=f3e73] [cursor=pointer]:
              - /url: /fresh?ref_=nav_cs_grocery
          - listitem [ref=f3e74]:
            - link "Prime Video" [ref=f3e76] [cursor=pointer]:
              - /url: https://www.primevideo.com/offers/nonprimehomepage/ref_=nav_dvm_crs_in_s_gw_bt_dk_p_hamburgr?ref_=avod_desktop_topnav
          - listitem [ref=f3e77]:
            - link "Sell" [ref=f3e79] [cursor=pointer]:
              - /url: /b/32702023031?node=32702023031&ld=AZINSOANavDesktop_T3&ref_=nav_cs_sell_T3
          - listitem [ref=f3e80]:
            - link "Bestsellers" [ref=f3e82] [cursor=pointer]:
              - /url: /gp/bestsellers/?ref_=nav_cs_bestsellers
          - listitem [ref=f3e83]:
            - link "Today's Deals" [ref=f3e85] [cursor=pointer]:
              - /url: /deals?ref_=nav_cs_gb
          - listitem [ref=f3e86]:
            - link "Customer Service" [ref=f3e88] [cursor=pointer]:
              - /url: /gp/help/customer/display.html?nodeId=200507590&ref_=nav_cs_help
          - listitem [ref=f3e89]:
            - link "Mobiles" [ref=f3e91] [cursor=pointer]:
              - /url: /mobile-phones/b/?ie=UTF8&node=1389401031&ref_=nav_cs_mobiles
          - listitem [ref=f3e92]:
            - link "New Releases" [ref=f3e94] [cursor=pointer]:
              - /url: /gp/new-releases/?ref_=nav_cs_newreleases
          - listitem [ref=f3e95]:
            - link "Prime" [ref=f3e97] [cursor=pointer]:
              - /url: /prime?ref_=nav_cs_primelink_nonmember
          - listitem [ref=f3e98]:
            - link "Amazon Pay" [ref=f3e100] [cursor=pointer]:
              - /url: /gp/sva/dashboard?ref_=nav_cs_apay
          - listitem [ref=f3e101]:
            - link "Electronics" [ref=f3e103] [cursor=pointer]:
              - /url: /electronics/b/?ie=UTF8&node=976419031&ref_=nav_cs_electronics
          - listitem [ref=f3e104]:
            - link "Home & Kitchen" [ref=f3e106] [cursor=pointer]:
              - /url: /Home-Kitchen/b/?ie=UTF8&node=976442031&ref_=nav_cs_home
          - listitem [ref=f3e107]:
            - link "Fashion" [ref=f3e109] [cursor=pointer]:
              - /url: /gp/browse.html?node=6648217031&ref_=nav_cs_fashion
          - listitem [ref=f3e110]:
            - link "Computers" [ref=f3e112] [cursor=pointer]:
              - /url: /computers-and-accessories/b/?ie=UTF8&node=976392031&ref_=nav_cs_pc
          - listitem [ref=f3e113]:
            - link "Beauty & Personal Care" [ref=f3e115] [cursor=pointer]:
              - /url: /beauty/b/?ie=UTF8&node=1355016031&ref_=nav_cs_beauty
          - listitem [ref=f3e116]:
            - link "Toys & Games" [ref=f3e118] [cursor=pointer]:
              - /url: /Toys-Games/b/?ie=UTF8&node=1350380031&ref_=nav_cs_toys
          - listitem [ref=f3e119]:
            - link "Car & Motorbike" [ref=f3e121] [cursor=pointer]:
              - /url: /Car-Motorbike-Store/b/?ie=UTF8&node=4772060031&ref_=nav_cs_automotive
          - listitem [ref=f3e122]:
            - link "Sports, Fitness & Outdoors" [ref=f3e124] [cursor=pointer]:
              - /url: /Sports/b/?ie=UTF8&node=1984443031&ref_=nav_cs_sports
          - listitem [ref=f3e125]:
            - link "Gift Cards" [ref=f3e127] [cursor=pointer]:
              - /url: /gift-card-store/b/?ie=UTF8&node=3704982031&ref_=nav_cs_gc
          - listitem [ref=f3e128]:
            - link "Home Improvement" [ref=f3e130] [cursor=pointer]:
              - /url: /Home-Improvement/b/?ie=UTF8&node=4286640031&ref_=nav_cs_hi
          - listitem [ref=f3e131]:
            - link "Video Games" [ref=f3e133] [cursor=pointer]:
              - /url: /video-games/b/?ie=UTF8&node=976460031&ref_=nav_cs_video_games
          - listitem [ref=f3e134]:
            - link "Grocery & Gourmet Foods" [ref=f3e136] [cursor=pointer]:
              - /url: /Gourmet-Specialty-Foods/b/?ie=UTF8&node=2454178031&ref_=nav_cs_grocery
          - listitem [ref=f3e137]:
            - link "Custom Products" [ref=f3e139] [cursor=pointer]:
              - /url: /Amazon-Custom/b/?ie=UTF8&node=32615889031&ref_=nav_cs_custom
          - listitem [ref=f3e140]:
            - link "Pet Supplies" [ref=f3e142] [cursor=pointer]:
              - /url: /Pet-Supplies/b/?ie=UTF8&node=2454181031&ref_=nav_cs_pets
          - listitem [ref=f3e143]:
            - link "Health, Household & Personal Care" [ref=f3e145] [cursor=pointer]:
              - /url: /health-and-personal-care/b/?ie=UTF8&node=1350384031&ref_=nav_cs_hpc
          - listitem [ref=f3e146]:
            - link "Baby" [ref=f3e148] [cursor=pointer]:
              - /url: /Baby/b/?ie=UTF8&node=1571274031&ref_=nav_cs_baby
          - listitem [ref=f3e149]:
            - link "Audible" [ref=f3e151] [cursor=pointer]:
              - /url: /Audible-Books-and-Originals/b/?ie=UTF8&node=17941593031&ref_=nav_cs_audible
          - listitem [ref=f3e152]:
            - link "AmazonBasics" [ref=f3e154] [cursor=pointer]:
              - /url: /b/?node=6637738031&ref_=nav_cs_amazonbasics
          - listitem [ref=f3e155]:
            - link "Subscribe & Save" [ref=f3e157] [cursor=pointer]:
              - /url: /auto-deliveries/landing?ref_=nav_cs_sns
          - listitem [ref=f3e158]:
            - link "Kindle eBooks" [ref=f3e160] [cursor=pointer]:
              - /url: /Kindle-eBooks/b/?ie=UTF8&node=1634753031&ref_=nav_cs_kindle_books
          - listitem [ref=f3e161]:
            - link "Books" [ref=f3e163] [cursor=pointer]:
              - /url: /Books/b/?ie=UTF8&node=976389031&ref_=nav_cs_books
          - listitem [ref=f3e164]:
            - link "Flights" [ref=f3e166] [cursor=pointer]:
              - /url: /flights?ref_=nav_cs_apay_desktop_topnav_flights
  - main [ref=f3e170]:
    - list [ref=f3e175]:
      - listitem [ref=f3e176]:
        - generic [ref=f3e180]:
          - link "Under ₹699 Bags & backpacks Kurta Kurta *T&C apply" [ref=f3e181] [cursor=pointer]:
            - /url: https://www.amazon.in/s/?_encoding=UTF8&i=luggage&rh=n%3A2917431031%2Cp_28%3A-card-plug-weighing-Torch-Keychain-Adapter-Kids%252BToys-Bilb-Lifelong-Water-Jockey-Wipro-Temperia-Chocolate-Boldfit-Perfora-Lyrovo-Necavu-Frido-ETSAP-Niwlix-Docoss-Xianco-GLUN&s=exact-aware-popularity-rank&qid=1785946900&rnid=1318502031&ref=sr_nr_p_36_0_0&low-price=&high-price=710&pd_rd_w=dbWSY&content-id=amzn1.sym.62b9414b-ebfa-436a-9133-c35d65294e8c&pf_rd_p=62b9414b-ebfa-436a-9133-c35d65294e8c&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_unk
            - generic:
              - generic:
                - generic:
                  - heading "Under ₹699" [level=3]
                  - generic: Bags & backpacks
                - generic:
                  - img "Kurta"
            - img "Kurta" [ref=f3e182]
            - generic [ref=f3e183]: "*T&C apply"
          - generic: "*T&C apply"
      - listitem [ref=f3e184]:
        - generic [ref=f3e188]:
          - link "Starting ₹99 Gardening Essentials Tools, pots & more & more Pots & planters *T&C apply" [ref=f3e189] [cursor=pointer]:
            - /url: /l/216440134031/?_encoding=UTF8&pd_rd_w=RWATS&content-id=amzn1.sym.e765911b-14ca-4fdb-8070-3d8b37806cc8&pf_rd_p=e765911b-14ca-4fdb-8070-3d8b37806cc8&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_unk
            - generic:
              - generic:
                - generic:
                  - heading "Starting ₹99" [level=3]
                  - generic: Gardening Essentials Tools, pots & more
                - generic:
                  - img "& more"
            - img "Pots & planters" [ref=f3e190]
            - generic [ref=f3e191]: "*T&C apply"
          - generic: "*T&C apply"
      - listitem [ref=f3e192]:
        - generic [ref=f3e196]:
          - link "Starting ₹99 Vehicle accessories & care havell hss *T&C apply" [ref=f3e197] [cursor=pointer]:
            - /url: /l/100881737031/?_encoding=UTF8&pd_rd_w=rRqN1&content-id=amzn1.sym.05c68152-be97-40d7-a3a9-d4b5b68ba007&pf_rd_p=05c68152-be97-40d7-a3a9-d4b5b68ba007&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_unk
            - generic:
              - generic:
                - generic:
                  - heading "Starting ₹99" [level=3]
                  - generic: Vehicle accessories & care
                - generic:
                  - img "havell"
            - img "hss" [ref=f3e198]
            - generic [ref=f3e199]: "*T&C apply"
          - generic: "*T&C apply"
      - listitem [ref=f3e200]:
        - generic [ref=f3e204]:
          - generic:
            - generic:
              - generic:
                - generic:
                  - heading "Win up to ₹300 back" [level=3]
                - generic:
                  - img "fz"
          - link "Funzone" [ref=f3e208] [cursor=pointer]:
            - /url: /game/gW532CG/ref=UnRec_AugBAUWD/?_encoding=UTF8&_encoding=UTF8&ref_=pd_hp_d_r_stg_unk&pd_rd_w=HoUzY&content-id=amzn1.sym.aba0b856-3a98-4a85-8113-a6da67da95d5&pf_rd_p=aba0b856-3a98-4a85-8113-a6da67da95d5&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=gBpBo&pd_rd_r=cc92e6af-44e8-4bc5-b968-48ae2c5c8dab
            - img "Funzone"
      - listitem [ref=f3e210]:
        - generic [ref=f3e216]:
          - link [ref=f3e217] [cursor=pointer]:
            - /url: /events/deals/?_encoding=UTF8&_encoding=UTF8&ref_=dealz_wd_pd_see_more&bubble-id=deals-contextual-link&dynamicBubble=%7B%2522collectionId%2522%3A%2522deals-contextual-link%2522%2C%2522departmentsIncluded%2522%3A%5B7110213031%2C27274025031%2C1968255031%2C1374529031%5D%7D&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07
            - heading "Shop popular deals" [level=3] [ref=f3e221]
          - list [ref=f3e225]:
            - listitem [ref=f3e226]:
              - generic [ref=f3e228]:
                - link [ref=f3e230] [cursor=pointer]:
                  - /url: /Eastman-Hydraulic-Bottle-Universal-Colour/dp/B09F9CBHTH/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                - link "Hydraulic Bottle Jack 3 Ton Heavy Duty Steel Jack for Car, SUV, Truck Portable Hydraulic Lift Tool with Easy Pump Handle & Wide Base for Stability 23% off" [ref=f3e236] [cursor=pointer]:
                  - /url: /Eastman-Hydraulic-Bottle-Universal-Colour/dp/B09F9CBHTH/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                  - generic [ref=f3e237]: Hydraulic Bottle Jack 3 Ton Heavy Duty Steel Jack for Car, SUV, Truck Portable Hydraulic Lift Tool with Easy Pump Handle & Wide Base for Stability
                  - generic [ref=f3e238]: 23% off
            - listitem [ref=f3e240]:
              - generic [ref=f3e242]:
                - link [ref=f3e244] [cursor=pointer]:
                  - /url: /FOVERA-Armrest-Premium-Ergonomic-Comfortable/dp/B0CCWBJWL2/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                - link "FOVERA Gel Armrest Pads for Office & Gaming Chair, Premium Soft Gel Top with Memory Foam Base, Ergonomic Elbow Pillow for Comfortable Arm Support and Arm & Elbow Pain Relief (2 PCs) 30% off" [ref=f3e250] [cursor=pointer]:
                  - /url: /FOVERA-Armrest-Premium-Ergonomic-Comfortable/dp/B0CCWBJWL2/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                  - generic [ref=f3e251]: FOVERA Gel Armrest Pads for Office & Gaming Chair, Premium Soft Gel Top with Memory Foam Base, Ergonomic Elbow Pillow for Comfortable Arm Support and Arm & Elbow Pain Relief (2 PCs)
                  - generic [ref=f3e252]: 30% off
            - listitem [ref=f3e254]:
              - generic [ref=f3e256]:
                - link [ref=f3e258] [cursor=pointer]:
                  - /url: /ANNI-DESIGNER-Straight-ABP-Maroon-NW/dp/B0CNXMH781/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                - link "ANNI DESIGNER Women's Cotton Blend Straight Printed Kurta with Palazzo (ABP Maroon-NW_S_Wine_Small) 80% off" [ref=f3e264] [cursor=pointer]:
                  - /url: /ANNI-DESIGNER-Straight-ABP-Maroon-NW/dp/B0CNXMH781/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                  - generic [ref=f3e265]: ANNI DESIGNER Women's Cotton Blend Straight Printed Kurta with Palazzo (ABP Maroon-NW_S_Wine_Small)
                  - generic [ref=f3e266]: 80% off
            - listitem [ref=f3e268]:
              - generic [ref=f3e270]:
                - link [ref=f3e272] [cursor=pointer]:
                  - /url: /Kuber-Industries-Unbreakable-Multipurpose-KUBMART3182/dp/B08FMRSQMZ/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                - link "Kuber Industries Floral Print Unbreakable Plastic Multipurpose Bath Tub/Washing Tub 40 LTR (Cream)-KUBMART3182 58% off" [ref=f3e278] [cursor=pointer]:
                  - /url: /Kuber-Industries-Unbreakable-Multipurpose-KUBMART3182/dp/B08FMRSQMZ/?_encoding=UTF8&pd_rd_w=T4AxR&content-id=amzn1.sym.30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_p=30f99614-79d7-4c06-9657-812ef583ee6e&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_dealz_wd_pd
                  - generic [ref=f3e279]: Kuber Industries Floral Print Unbreakable Plastic Multipurpose Bath Tub/Washing Tub 40 LTR (Cream)-KUBMART3182
                  - generic [ref=f3e280]: 58% off
      - listitem [ref=f3e282]:
        - generic [ref=f3e286]:
          - link "Up to 80% off Printers & more bosch, ibell Tools, cleaners & more *T&C apply" [ref=f3e287] [cursor=pointer]:
            - /url: /b/ref=dp_bc_3/?_encoding=UTF8&ie=UTF8&node=11029546031&pd_rd_w=TFXuo&content-id=amzn1.sym.9383f1ce-63a7-46c9-8908-9021cc3e4bbe&pf_rd_p=9383f1ce-63a7-46c9-8908-9021cc3e4bbe&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_unk
            - generic:
              - generic:
                - generic:
                  - heading "Up to 80% off" [level=3]
                  - generic: Printers & more
                - generic:
                  - img "bosch, ibell"
            - img "Tools, cleaners & more" [ref=f3e288]
            - generic [ref=f3e289]: "*T&C apply"
          - generic: "*T&C apply"
      - listitem [ref=f3e290]:
        - generic [ref=f3e294]:
          - link "Starting ₹149 Monsoon home essentials Bathla & more Floor lamps *T&C apply" [ref=f3e295] [cursor=pointer]:
            - /url: https://www.amazon.in/s/?_encoding=UTF8&i=kitchen&srs=84948183031&rh=n%3A84948183031&s=popularity-rank&fs=true&ref=lp_84948183031_sar&pd_rd_w=joi37&content-id=amzn1.sym.6cb9357d-9186-44c5-8560-35d3ed975d07&pf_rd_p=6cb9357d-9186-44c5-8560-35d3ed975d07&pf_rd_r=X7QTBH86JWV84F4H2B9Z&pd_rd_wg=cYr8z&pd_rd_r=feb5832d-c5d3-40d5-a576-645d35878f07&ref_=pd_hp_d_r_atf_unk
            - generic:
              - generic:
                - generic:
                  - heading "Starting ₹149" [level=3]
                  - generic: Monsoon home essentials
                - generic:
                  - img "Bathla & more"
            - img "Floor lamps" [ref=f3e296]
            - generic [ref=f3e297]: "*T&C apply"
          - generic: "*T&C apply"
      - listitem "Loading more" [ref=f3e298]
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | 
  3  | test('Locators', async ({ page }) => {
  4  |     await page.goto('https://www.amazon.in');
  5  |     await page.locator('#twotabsearchtextbox').click();
  6  |     await page.locator('#twotabsearchtextbox').fill('chain for Ruby Dog');
> 7  |     await page.waitForTimeout(4000);
     |                ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  8  |     await page.locator('#nav-search-submit-button').click();
  9  |     await page.waitForLoadState();
  10 |     await page.waitForTimeout(6000);
  11 |     
  12 | });
  13 | 
```