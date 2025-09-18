headless-wp-store/
│── public/                     # Static assets (images, logos, icons)
│── src/
│    ├── app/                   # (Next.js 13+ App Router)
│    │    ├── layout.tsx        # Root layout (header, footer)
│    │    ├── page.tsx          # Homepage
│    │    ├── products/
│    │    │    ├── page.tsx     # Product listing (fetch from WP/Woo)
│    │    │    ├── [slug]/page.tsx  # Product details (single product)
│    │    ├── cart/page.tsx     # Shopping cart
│    │    ├── checkout/page.tsx # Checkout page
│    │    ├── auth/             # Login/Register
│    │    ├── profile/          # User profile, orders
│    │    ├── api/              # Next.js server functions (optional)
│    │
│    ├── components/            # Reusable UI components
│    │    ├── layout/           # Navbar, Footer, Header
│    │    ├── ui/               # Buttons, Inputs, Modals
│    │    ├── product/          # ProductCard, ProductGrid, Filters
│    │    ├── cart/             # CartItem, CartSummary
│    │
│    ├── lib/                   # Utils & API helpers
│    │    ├── wordpress.ts      # WordPress API client (REST/GraphQL)
│    │    ├── wooClient.ts      # WooCommerce REST API client
│    │    ├── auth.ts           # Auth helpers (JWT, WP OAuth)
│    │    ├── format.ts         # formatPrice, date, slug
│    │
│    ├── services/              # Data fetching layer
│    │    ├── productService.ts # getProducts, getProductBySlug
│    │    ├── cartService.ts    # addToCart, removeFromCart
│    │    ├── orderService.ts   # placeOrder, getOrders
│    │
│    ├── store/                 # State management (Zustand/Redux)
│    │    ├── cartStore.ts
│    │    ├── userStore.ts
│    │
│    ├── context/               # React Context Providers (Auth, Cart)
│    ├── hooks/                 # Custom hooks (useCart, useAuth, useProduct)
│    ├── types/                 # TS interfaces (Product, User, Order, Cart)
│    ├── styles/                # Tailwind / global styles
│    ├── config/                # Config (API URLs, constants)
│
│── .env.local                  # WordPress API keys, WooCommerce REST keys
│── next.config.js
│── package.json
│── tsconfig.json


Product json:
{
  "id": 96538,
  "name": "Almost Heaven Audra 2-4 Person Canopy Barrel Sauna Rustic Red Cedar",
  "slug": "almost-heaven-audra-2-4-person-canopy-barrel-sauna-rustic-red-cedar",
  "permalink": "https://s.ntplstaging.com/product/almost-heaven-audra-2-4-person-canopy-barrel-sauna-rustic-red-cedar/",
  "date_created": "2024-07-19T06:39:26",
  "date_created_gmt": "2024-07-19T10:39:26",
  "date_modified": "2024-07-19T06:41:13",
  "date_modified_gmt": "2024-07-19T10:41:13",
  "type": "simple",
  "status": "publish",
  "featured": false,
  "catalog_visibility": "visible",
  "description": "<section class=\"pd_0tb\">\n<div class=\"container\">\n<div class=\"row\">\n<div class=\"wpb_column hcode-column-container  col-xs-mobile-fullwidth\" data-front-class=\"col-xs-mobile-fullwidth front-column-class\">\n<div class=\"vc-column-innner-wrapper\">\n<div class=\"custom-exp-section\">\n    <button class=\"exp-header\"><br />\n        <span class=\"exp-title\" style=\"color:#000000;font-weight:bold; font-size:desktop:32px;; line-height:desktop:36px;;\"><br />\n            Description        </span><br />\n        <span class=\"exp-icon\" data-icon-open=\"Defaults-chevron-up\" data-icon-close=\"Defaults-chevron-down\"><br />\n            <i class=\"Defaults-chevron-down ult_ex_icon\"></i><br />\n        </span><br />\n    </button></p>\n<div class=\"exp-content\" style=\"background-color:#ffffff; color:#000000;\">\n<h1 class=\"product-single__title\">Almost Heaven Audra 2-4 Person Canopy Barrel Sauna</h1>\n<h4>Rustic fir or rustic red cedar</h4>\n<p>Check your worries at the door on the exterior benches before entering the Almost Heaven Audra Canopy Barrel Sauna for a refreshing sauna session. Measuring 6’ x 6’, this canopy style barrel can fit up to four people at once. When the high temperatures become too hot, cool off on the exterior benches before hopping back in.</p>\n<p>Properly installed, the heater you select for your sauna should consistently achieve temperatures of 80 - 85°C (175 - 185°F) in 45 - 60 minutes. Delay the sauna start time up to eight hours using the timer on the heater. Enjoy a traditional sauna experience with up to four people in your Almost Heaven Audra Canopy Barrel Sauna!</p>\n<p>Have more questions? Feel free to <a href=\"/?page_id=115\">contact us</a> and our experts will be glad to help you!</p>\n<p><strong>WARNING! Sauna barrels with a 6' diameter do not pass inspection. If your sauna is required to pass inspection, please opt for a 7' diameter model.</strong></p>\n</p></div>\n</div>\n<div class=\"custom-exp-section\">\n    <button class=\"exp-header\"><br />\n        <span class=\"exp-title\" style=\"color:#000000;font-weight:bold; font-size:desktop:32px;; line-height:desktop:36px;;\"><br />\n            Technical Information        </span><br />\n        <span class=\"exp-icon\" data-icon-open=\"Defaults-chevron-up\" data-icon-close=\"Defaults-chevron-down\"><br />\n            <i class=\"Defaults-chevron-down ult_ex_icon\"></i><br />\n        </span><br />\n    </button></p>\n<div class=\"exp-content\" style=\"background-color:#ffffff; color:#000000;\">\n<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\">\n<tbody>\n<tr>\n<td valign=\"top\" width=\"295\">\n<div class=\"field--label\">Minimum heater size</div>\n</td>\n<td valign=\"top\" width=\"295\">4.5kW, 240V, 30-amp requirement, hard-wire connect</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Lighting electrical</td>\n<td valign=\"top\" width=\"295\">110V, 15-amp service, plug-in connect</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Assembled size</td>\n<td valign=\"top\" width=\"295\">\n<div class=\"product--variation-field--variation_field_package_width__8624 field field--name-field-package-width field--type-string field--label-inline\">\n<div class=\"field--item\">72″W x 72″D x 77″H</div>\n</div>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Interior room size</td>\n<td valign=\"top\" width=\"295\">71″W x 51″D x 71″H</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Interior bench dimensions</td>\n<td valign=\"top\" width=\"295\">18″W x 51″L x 17″H</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Shipping weight</td>\n<td valign=\"top\" width=\"295\">845 lbs</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"295\">Shipping size</td>\n<td valign=\"top\" width=\"295\">74″L x 41″W x 48″H</td>\n</tr>\n</tbody>\n</table></div>\n</div>\n<div class=\"custom-exp-section\">\n    <button class=\"exp-header\"><br />\n        <span class=\"exp-title\" style=\"color:#000000;font-weight:bold; font-size:desktop:32px;; line-height:desktop:36px;;\"><br />\n            Installation Instructions        </span><br />\n        <span class=\"exp-icon\" data-icon-open=\"Defaults-chevron-up\" data-icon-close=\"Defaults-chevron-down\"><br />\n            <i class=\"Defaults-chevron-down ult_ex_icon\"></i><br />\n        </span><br />\n    </button></p>\n<div class=\"exp-content\" style=\"background-color:#ffffff; color:#000000;\">\n<div><span style=\"color: #ff0000;\">Read and follow at all times the Almost Heaven </span><a style=\"text-decoration: underline;\" href=\"https://s.ntplstaging.com/pdf/Barrel_Instruction_Manual_2022_7.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Instructions for installation and use</a>.</div>\n</p></div>\n</div>\n<div class=\"custom-exp-section\">\n    <button class=\"exp-header\"><br />\n        <span class=\"exp-title\" style=\"color:#000000;font-weight:bold; font-size:desktop:32px;; line-height:desktop:36px;;\"><br />\n            Required for this product        </span><br />\n        <span class=\"exp-icon\" data-icon-open=\"Defaults-chevron-up\" data-icon-close=\"Defaults-chevron-down\"><br />\n            <i class=\"Defaults-chevron-down ult_ex_icon\"></i><br />\n        </span><br />\n    </button></p>\n<div class=\"exp-content\" style=\"background-color:#ffffff; color:#000000;\">\n            </div>\n</div></div>\n</div>\n</div>\n</div>\n</section>\n",
  "short_description": "<h4>Rustic fir or rustic red cedar</h4>\n<p>Check your worries at the door on the exterior benches before entering the Almost Heaven Audra Canopy Barrel Sauna for a refreshing sauna session. Measuring 6’ x 6’, this canopy style barrel can fit up to four people at once. When the high temperatures become too hot, cool off on the exterior benches before hopping back in.</p>\n<p>Properly installed, the heater you select for your sauna should consistently achieve temperatures of 80 &#8211; 85°C (175 &#8211; 185°F) in 45 &#8211; 60 minutes. Delay the sauna start time up to eight hours using the timer on the heater. Enjoy a traditional sauna experience with up to four people in your Almost Heaven Audra Canopy Barrel Sauna!</p>\n<p>Have more questions? Feel free to <a href=\"/?page_id=115\">contact us</a> and our experts will be glad to help you!</p>\n<p><strong>WARNING! Sauna barrels with a 6&#8242; diameter do not pass inspection. If your sauna is required to pass inspection, please opt for a 7&#8242; diameter model.</strong></p>\n<p>Need help finding the right heater for your sauna? Use our sauna calculator <span style=\"text-decoration: underline;\"><a href=\"https://s.ntplstaging.com/sauna-calculator/\">here</a></span>.</p>\n",
  "sku": "AHCPY66RU-1",
  "price": "7299.95",
  "regular_price": "7299.95",
  "sale_price": "",
  "date_on_sale_from": null,
  "date_on_sale_from_gmt": null,
  "date_on_sale_to": null,
  "date_on_sale_to_gmt": null,
  "on_sale": false,
  "purchasable": true,
  "total_sales": 0,
  "virtual": false,
  "downloadable": false,
  "downloads": [],
  "download_limit": -1,
  "download_expiry": -1,
  "external_url": "",
  "button_text": "",
  "tax_status": "taxable",
  "tax_class": "",
  "manage_stock": false,
  "stock_quantity": null,
  "backorders": "no",
  "backorders_allowed": false,
  "backordered": false,
  "low_stock_amount": null,
  "sold_individually": false,
  "weight": "845",
  "dimensions": {
    "length": "74",
    "width": "41",
    "height": "48"
  },
  "shipping_required": true,
  "shipping_taxable": true,
  "shipping_class": "",
  "shipping_class_id": 0,
  "reviews_allowed": false,
  "average_rating": "0.00",
  "rating_count": 0,
  "upsell_ids": [
    18537,
    18552,
    70806
  ],
  "cross_sell_ids": [
    18454,
    70990,
    18427
  ],
  "parent_id": 0,
  "purchase_note": "",
  "categories": [
    {
      "id": 2576,
      "name": "Canopy Barrels",
      "slug": "canopy-barrels"
    },
    {
      "id": 2574,
      "name": "Sauna Barrels",
      "slug": "sauna-barrels"
    }
  ],
  "brands": [],
  "tags": [
    {
      "id": 2837,
      "name": "2 Person",
      "slug": "2-person"
    },
    {
      "id": 2838,
      "name": "4 Person",
      "slug": "4-person"
    },
    {
      "id": 2642,
      "name": "Audra",
      "slug": "audra"
    },
    {
      "id": 2619,
      "name": "Barrel",
      "slug": "barrel"
    },
    {
      "id": 2644,
      "name": "Canopy",
      "slug": "canopy"
    },
    {
      "id": 873,
      "name": "Medium",
      "slug": "medium"
    },
    {
      "id": 2839,
      "name": "Outdoor",
      "slug": "outdoor"
    },
    {
      "id": 794,
      "name": "Sauna",
      "slug": "sauna"
    },
    {
      "id": 877,
      "name": "Small",
      "slug": "small"
    }
  ],
  "images": [
    {
      "id": 76745,
      "date_created": "2022-09-30T04:41:52",
      "date_created_gmt": "2022-09-30T12:41:52",
      "date_modified": "2022-11-11T12:04:08",
      "date_modified_gmt": "2022-11-11T22:04:08",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Canopy_Audra__white_background_1024x1024@2x.webp",
      "name": "almost_heaven_audra_2-4_person_canopy_barrel_sauna",
      "alt": "Almost Heaven Audra 2-4 Person Canopy Barrel Sauna"
    },
    {
      "id": 76747,
      "date_created": "2022-09-30T04:42:48",
      "date_created_gmt": "2022-09-30T12:42:48",
      "date_modified": "2022-09-30T04:42:48",
      "date_modified_gmt": "2022-09-30T12:42:48",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Canopy_Audra_Setting_1024x1024@2x.webp",
      "name": "Barrel_Canopy_Audra_Setting_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 78503,
      "date_created": "2022-10-13T23:50:53",
      "date_created_gmt": "2022-10-14T07:50:53",
      "date_modified": "2022-10-13T23:50:53",
      "date_modified_gmt": "2022-10-14T07:50:53",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Canopy_Charleston_Side_View_1_1024x1024@2x.webp",
      "name": "Barrel_Canopy_Charleston_Side_View_1_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 78507,
      "date_created": "2022-10-13T23:51:36",
      "date_created_gmt": "2022-10-14T07:51:36",
      "date_modified": "2022-10-13T23:51:36",
      "date_modified_gmt": "2022-10-14T07:51:36",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Canopy_Charleston_Back_View_1_1_1024x1024@2x.webp",
      "name": "Barrel_Canopy_Charleston_Back_View_1_1_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 78949,
      "date_created": "2022-10-18T06:36:30",
      "date_created_gmt": "2022-10-18T14:36:30",
      "date_modified": "2022-10-18T06:36:30",
      "date_modified_gmt": "2022-10-18T14:36:30",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/ScreenShot2022-08-04at12.13.29PM_1024x1024@2x.webp",
      "name": "ScreenShot2022-08-04at12.13.29PM_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 76910,
      "date_created": "2022-10-04T04:33:51",
      "date_created_gmt": "2022-10-04T12:33:51",
      "date_modified": "2022-10-04T04:33:51",
      "date_modified_gmt": "2022-10-04T12:33:51",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Detail_Cradle_1024x1024@2x.webp",
      "name": "Barrel_Detail_Cradle_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 76908,
      "date_created": "2022-10-04T04:33:23",
      "date_created_gmt": "2022-10-04T12:33:23",
      "date_modified": "2022-10-04T04:33:23",
      "date_modified_gmt": "2022-10-04T12:33:23",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Detail_Band_2_1024x1024@2x.webp",
      "name": "Barrel_Detail_Band_2_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 76912,
      "date_created": "2022-10-04T04:34:18",
      "date_created_gmt": "2022-10-04T12:34:18",
      "date_modified": "2022-10-04T04:34:18",
      "date_modified_gmt": "2022-10-04T12:34:18",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Detail_Band_12_1024x1024@2x.webp",
      "name": "Barrel_Detail_Band_12_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 76916,
      "date_created": "2022-10-04T04:35:05",
      "date_created_gmt": "2022-10-04T12:35:05",
      "date_modified": "2022-10-04T04:35:05",
      "date_modified_gmt": "2022-10-04T12:35:05",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Detail_Door_Hinge_1024x1024@2x.webp",
      "name": "Barrel_Detail_Door_Hinge_1024x1024@2x",
      "alt": ""
    },
    {
      "id": 76914,
      "date_created": "2022-10-04T04:34:44",
      "date_created_gmt": "2022-10-04T12:34:44",
      "date_modified": "2022-10-04T04:34:44",
      "date_modified_gmt": "2022-10-04T12:34:44",
      "src": "https://s.ntplstaging.com/wp-content/uploads/2022/09/Barrel_Detail_Door_Handle_1024x1024@2x.webp",
      "name": "Barrel_Detail_Door_Handle_1024x1024@2x",
      "alt": ""
    }
  ],
  "attributes": [
    {
      "id": 0,
      "name": "Lumber Type",
      "slug": "Lumber Type",
      "position": 0,
      "visible": true,
      "variation": true,
      "options": [
        "Rustic Fir",
        "Rustic Red Cedar"
      ]
    }
  ],
  "default_attributes": [],
  "variations": [],
  "grouped_products": [],
  "menu_order": 1008,
  "price_html": "<span class=\"woocommerce-Price-amount amount\"><bdi><span class=\"woocommerce-Price-currencySymbol\">&#36;</span>7,299.95</bdi></span>",
  "related_ids": [
    21498,
    20578,
    21420,
    21346,
    20554
  ],
  "meta_data": [
    {
      "id": 1625246,
      "key": "ma_data",
      "value": "a:1:{s:11:\"campaign_id\";s:15:\"175715597196538\";}"
    },
    {
      "id": 1625247,
      "key": "ma_disabled",
      "value": "0"
    },
    {
      "id": 1625248,
      "key": "_alp_processed",
      "value": "1721385673"
    },
    {
      "id": 1625280,
      "key": "ma_data",
      "value": "a:1:{s:11:\"campaign_id\";s:15:\"175715597196538\";}"
    },
    {
      "id": 1625281,
      "key": "ma_disabled",
      "value": "0"
    },
    {
      "id": 1625282,
      "key": "_alp_processed",
      "value": "1721385673"
    },
    {
      "id": 1625283,
      "key": "_wpml_media_featured",
      "value": "1"
    },
    {
      "id": 1625284,
      "key": "_wpml_media_duplicate",
      "value": "1"
    },
    {
      "id": 1625285,
      "key": "_alp_processed",
      "value": "1721385673"
    },
    {
      "id": 1625286,
      "key": "_wpml_media_featured",
      "value": "1"
    },
    {
      "id": 1625287,
      "key": "_wpml_media_duplicate",
      "value": "1"
    },
    {
      "id": 1625288,
      "key": "_alp_processed",
      "value": "1721385673"
    },
    {
      "id": 1625289,
      "key": "_wpml_word_count",
      "value": "{\"total\":488,\"to_translate\":{\"fr\":488}}"
    },
    {
      "id": 1625290,
      "key": "_wpml_media_featured",
      "value": "1"
    },
    {
      "id": 1625291,
      "key": "_wpml_media_duplicate",
      "value": "1"
    },
    {
      "id": 1625292,
      "key": "_alp_processed",
      "value": "1721385673"
    },
    {
      "id": 1625293,
      "key": "_wpml_location_migration_done",
      "value": "1"
    },
    {
      "id": 1625294,
      "key": "cwg_total_subscribers",
      "value": "0"
    },
    {
      "id": 1625295,
      "key": "pisol_enable_bogo",
      "value": "no"
    },
    {
      "id": 1625296,
      "key": "woobt_ids",
      "value": "67284/100%/1,19092/100%/1,18540/100%/1,71046/100%/1,18528/100%/1,18531/100%/1,32699/100%/1,18399/100%/1,18439/100%/1,19066/100%/1,18489/100%/1"
    },
    {
      "id": 1625297,
      "key": "woobt_checked_all",
      "value": "off"
    },
    {
      "id": 1625298,
      "key": "woobt_separately",
      "value": "off"
    },
    {
      "id": 1625299,
      "key": "woobt_selection",
      "value": "multiple"
    },
    {
      "id": 1625300,
      "key": "woobt_custom_qty",
      "value": "off"
    },
    {
      "id": 1625301,
      "key": "woobt_sync_qty",
      "value": "on"
    },
    {
      "id": 1625302,
      "key": "woobt_limit_each_min_default",
      "value": "off"
    },
    {
      "id": 1625303,
      "key": "woobt_limit_each_min",
      "value": ""
    },
    {
      "id": 1625304,
      "key": "woobt_limit_each_max",
      "value": ""
    },
    {
      "id": 1625305,
      "key": "hcode_feature_product_order",
      "value": ""
    },
    {
      "id": 1625306,
      "key": "hcode_feature_product_shop",
      "value": ""
    },
    {
      "id": 1625307,
      "key": "hcode_product_tabs_options",
      "value": [
        []
      ]
    },
    {
      "id": 1625308,
      "key": "yikes_woo_products_tabs",
      "value": []
    },
    {
      "id": 1625309,
      "key": "_wpb_vc_js_status",
      "value": "true"
    },
    {
      "id": 1625310,
      "key": "hcode_new_product_shop",
      "value": ""
    },
    {
      "id": 1625311,
      "key": "hcode_size_tab",
      "value": ""
    },
    {
      "id": 1625312,
      "key": "hcode_washing_instruction",
      "value": ""
    },
    {
      "id": 1625313,
      "key": "_yoast_wpseo_focuskw",
      "value": "Audra Canopy Barrel Sauna"
    },
    {
      "id": 1625314,
      "key": "_yoast_wpseo_title",
      "value": "Almost Heaven Audra 2-4 Person Canopy Barrel Sauna"
    },
    {
      "id": 1625315,
      "key": "_yoast_wpseo_linkdex",
      "value": "65"
    },
    {
      "id": 1625316,
      "key": "_yoast_wpseo_content_score",
      "value": "60"
    },
    {
      "id": 1625317,
      "key": "_yoast_wpseo_focuskeywords",
      "value": ""
    },
    {
      "id": 1625318,
      "key": "_yoast_wpseo_keywordsynonyms",
      "value": ""
    },
    {
      "id": 1625319,
      "key": "_yoast_wpseo_estimated-reading-time-minutes",
      "value": "5"
    },
    {
      "id": 1625320,
      "key": "_yoast_wpseo_wordproof_timestamp",
      "value": ""
    },
    {
      "id": 1625321,
      "key": "_yoast_post_redirect_info",
      "value": {
        "origin": "product/salem-2-person-barrel-sauna-2",
        "target": "product/audra-2-4-person-canopy-barrel-sauna",
        "type": 301,
        "format": "plain"
      }
    },
    {
      "id": 1625322,
      "key": "_yoast_wpseo_primary_product_cat",
      "value": "2574"
    },
    {
      "id": 1625323,
      "key": "_yoast_wpseo_primary_product_brand",
      "value": ""
    },
    {
      "id": 1625324,
      "key": "_yoast_wpseo_metadesc",
      "value": "The Almost Heaven Audra 2-4 Person Canopy Barrel Sauna is built to accommodate two to four people, this barrel sauna will be at home in any backyard."
    },
    {
      "id": 1625325,
      "key": "badge_image",
      "value": ""
    },
    {
      "id": 1625326,
      "key": "pisol_product_quantity",
      "value": ""
    },
    {
      "id": 1625327,
      "key": "pisol_free_product_quantity",
      "value": ""
    },
    {
      "id": 1625328,
      "key": "pisol_max_free_product_quantity",
      "value": ""
    },
    {
      "id": 1625329,
      "key": "pisol_free_product_id",
      "value": ""
    },
    {
      "id": 1625330,
      "key": "pisol_free_product_msg",
      "value": ""
    },
    {
      "id": 1625331,
      "key": "pisol_bogo_start_time",
      "value": ""
    },
    {
      "id": 1625332,
      "key": "pisol_bogo_end_time",
      "value": ""
    },
    {
      "id": 1625333,
      "key": "pisol_deal_type",
      "value": "aa"
    },
    {
      "id": 1625334,
      "key": "pisol_free_product_before_offer_msg",
      "value": ""
    },
    {
      "id": 1625335,
      "key": "pisol_apply_bogo_to_all_variation",
      "value": "all"
    },
    {
      "id": 1625336,
      "key": "pisol_selected_variations",
      "value": []
    },
    {
      "id": 1625337,
      "key": "alternate_free_product",
      "value": []
    },
    {
      "id": 1625338,
      "key": "alternate_free_product_from_category",
      "value": []
    },
    {
      "id": 1625339,
      "key": "alternate_free_product_rule",
      "value": ""
    },
    {
      "id": 1625340,
      "key": "pi_discount_type",
      "value": "free"
    },
    {
      "id": 1625341,
      "key": "pi_discount_amount",
      "value": ""
    },
    {
      "id": 1625342,
      "key": "pisol_set_from_variation",
      "value": ""
    },
    {
      "id": 1625343,
      "key": "pi_bogo_disable_add_to_cart",
      "value": ""
    },
    {
      "id": 1625344,
      "key": "pi_bogo_hide_price",
      "value": ""
    },
    {
      "id": 1625346,
      "key": "_yoast_wpseo_primary_woo-feed-brand",
      "value": ""
    },
    {
      "id": 1625347,
      "key": "ma_data",
      "value": "a:1:{s:11:\"campaign_id\";s:15:\"175715597196538\";}"
    },
    {
      "id": 1625348,
      "key": "custom_payment_type",
      "value": "offline"
    },
    {
      "id": 1625349,
      "key": "_yoast_indexnow_last_ping",
      "value": "1721385673"
    },
    {
      "id": 1625350,
      "key": "wpseo_global_identifier_values",
      "value": {
        "gtin8": "",
        "gtin12": "",
        "gtin13": "",
        "gtin14": "",
        "isbn": "",
        "mpn": ""
      }
    },
    {
      "id": 1625351,
      "key": "_wpb_post_custom_layout",
      "value": "default"
    },
    {
      "id": 1625462,
      "key": "_wcml_average_rating",
      "value": ""
    },
    {
      "id": 1625463,
      "key": "_wcml_review_count",
      "value": ""
    },
    {
      "id": 1625464,
      "key": "_wcml_rating_count",
      "value": ""
    }
  ],
  "stock_status": "instock",
  "has_options": false,
  "post_password": "",
  "global_unique_id": "",
  "translations": {
    "fr": "96539",
    "en": "96538"
  },
  "lang": "en",
  "_links": {
    "self": [
      {
        "href": "https://s.ntplstaging.com/wp-json/wc/v3/products/96538",
        "targetHints": {
          "allow": [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE"
          ]
        }
      }
    ],
    "collection": [
      {
        "href": "https://s.ntplstaging.com/wp-json/wc/v3/products"
      }
    ]
  }
}