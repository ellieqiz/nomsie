/**
 * Zero-dependency audit script for Google Places API (New).
 * Run directly in Google Cloud Shell (no npm install required):
 *
 *   GOOGLE_PLACES_API_KEY="YOUR_KEY" node nomsie/scripts/check-closed-places.mjs
 */

const MALL_TOKENS = {
  "jurong-point": [
    "jurong point",
    "648886",
    "1 jurong west central 2",
    "jurong west central"
  ],
  "westgate": [
    "westgate",
    "608532",
    "3 gateway drive",
    "gateway dr"
  ],
  "jem": [
    "jem",
    "608549",
    "50 jurong gateway road",
    "jurong gateway",
    "50 jurong"
  ],
  "bugis-junction": [
    "bugis junction",
    "188021",
    "200 victoria street",
    "200 victoria",
    "victoria st",
    "bugis"
  ],
  "ion-orchard": [
    "ion orchard",
    "238801",
    "2 orchard turn",
    "orchard turn"
  ],
  "plaza-singapura": [
    "plaza singapura",
    "238839",
    "68 orchard road",
    "68 orchard"
  ],
  "tampines-mall": [
    "tampines mall",
    "529510",
    "4 tampines central 5",
    "4 tampines central",
    "tampines central 5"
  ],
  "jewel-changi": [
    "jewel changi airport",
    "819666",
    "78 airport boulevard",
    "78 airport",
    "airport blvd",
    "jewel",
    "changi airport"
  ],
  "vivocity": [
    "vivocity",
    "098585",
    "1 harbourfront walk",
    "1 harbourfront",
    "harbourfront walk"
  ],
  "tiong-bahru-plaza": [
    "tiong bahru plaza",
    "168732",
    "302 tiong bahru road",
    "302 tiong bahru"
  ]
};

const PLACES = [
  {
    "id": "xin-yuan-ji",
    "name": "Xin Yuan Ji Fish Soup 新源记",
    "shortName": "Xin Yuan Ji",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "xiang-xiang-hunan",
    "name": "Xiang Xiang Hunan Cuisine 湘香湖南菜",
    "shortName": "Xiang Xiang",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-westgate",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "toast-box-westgate",
    "name": "Toast Box & Local Kitchen",
    "shortName": "Toast Box",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "din-tai-fung-jem",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "violet-oon-ion",
    "name": "Violet Oon Kitchen",
    "shortName": "Violet Oon",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "haidilao-plaza-sing",
    "name": "Haidilao Hot Pot 海底捞",
    "shortName": "Haidilao",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "kam-roast-jewel",
    "name": "Kam’s Roast 甘牌烧味",
    "shortName": "Kam’s Roast",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "tsuta-jewel",
    "name": "Tsuta Japanese Soba Noodles 蔦",
    "shortName": "Tsuta",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "le-shrimp-vivo",
    "name": "Le Shrimp Ramen 乐虾拉面",
    "shortName": "Le Shrimp Ramen",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-jurong",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "lenu-westgate",
    "name": "LeNu Chef Wai's Noodle Bar 乐牛私房面家",
    "shortName": "LeNu Noodle Bar",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "song-fa-jem",
    "name": "Song Fa Bak Kut Teh 松发肉骨茶",
    "shortName": "Song Fa Bak Kut Teh",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "lenu-bugis",
    "name": "LeNu Chef Wai's Noodle Bar 乐牛私房面家",
    "shortName": "LeNu Noodle Bar",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-bugis",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "tanyu-bugis",
    "name": "Tanyu Grilled Fish 探鱼",
    "shortName": "Tanyu 探鱼",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "din-tai-fung-tampines",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "song-fa-jewel",
    "name": "Song Fa Bak Kut Teh 松发肉骨茶",
    "shortName": "Song Fa Bak Kut Teh",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "yun-nans-jewel",
    "name": "YUN NANS 云海肴",
    "shortName": "YUN NANS 云海肴",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-jewel",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-tampines",
    "name": "So Pho",
    "shortName": "So Pho",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "putien-vivo",
    "name": "PUTIEN 莆田",
    "shortName": "PUTIEN 莆田",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "dian-xiao-er-vivo",
    "name": "Dian Xiao Er 店小二",
    "shortName": "Dian Xiao Er",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "jinjja-kitchen-jurong",
    "name": "Jinjja Kitchen",
    "shortName": "Jinjja Kitchen",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "greendot-jurong",
    "name": "Greendot",
    "shortName": "Greendot",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "tim-ho-wan-westgate",
    "name": "Tim Ho Wan 添好运",
    "shortName": "Tim Ho Wan",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-westgate",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "collins-westgate",
    "name": "Collin's Grille",
    "shortName": "Collin's",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "ichiban-boshi-jem",
    "name": "Ichiban Boshi",
    "shortName": "Ichiban Boshi",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "seorae-jib-jem",
    "name": "Seorae Jib Korean Charcoal BBQ",
    "shortName": "Seorae Jib",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-jem",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "seorae-plaza",
    "name": "Seorae Korean Charcoal BBQ",
    "shortName": "Seorae Korean BBQ",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "five-guys-plaza",
    "name": "Five Guys",
    "shortName": "Five Guys",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "shake-shack-jewel",
    "name": "Shake Shack",
    "shortName": "Shake Shack",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-tiong-bahru",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "mincheng-bibimbap-tiong-bahru",
    "name": "Mincheng Bibimbap",
    "shortName": "Mincheng Bibimbap",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-damansara-pan-mee",
    "name": "Damansara Chilli Pan Mee",
    "shortName": "Damansara Chilli Pan Mee",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-penang-hokkien-mee",
    "name": "Penang Gurney Drive Hokkien Mee",
    "shortName": "Penang Hokkien Mee",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-petaling-claypot",
    "name": "Petaling Street Famous Claypot Chicken Rice",
    "shortName": "Petaling Street Claypot Chicken Rice",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-wg-steamliu-xiaowancai",
    "name": "SteamLiu's 蒸浏记 · 浏阳蒸菜 (小碗菜)",
    "shortName": "SteamLiu's 蒸浏记",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": "Scarlett Supermarket Westgate Singapore"
  },
  {
    "id": "fc-wg-xiang-xiang-hunan",
    "name": "Xiang Xiang Hunan Cuisine 湘香湖南菜",
    "shortName": "Xiang Xiang Hunan Cuisine",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "fc-jem-hennessy-duck",
    "name": "Hennessy Duck",
    "shortName": "Hennessy Duck",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-penang-ckt",
    "name": "Penang Char Kway Teow",
    "shortName": "Penang Char Kway Teow",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-kl-claypot",
    "name": "Petaling Street Famous Claypot Chicken Rice",
    "shortName": "Petaling Street Claypot Chicken Rice",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-yangs-dumpling",
    "name": "Yang's Dumpling 杨家生煎",
    "shortName": "Yang's Dumpling",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-ion-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "fc-ion-wang-ha-ha",
    "name": "Wang Ha Ha Big Prawn Noodle",
    "shortName": "Wang Ha Ha Prawn Noodle",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "fc-tm-koo-kee-ytf",
    "name": "Koo Kee Yong Tow Foo Mee 高记酿豆腐面",
    "shortName": "Koo Kee Yong Tow Foo",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-nana-curry",
    "name": "Na Na Homemade Curry 南南家咖喱",
    "shortName": "Na Na Homemade Curry",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-ai-shan-claypot",
    "name": "Ai Shan Claypot Rice",
    "shortName": "Ai Shan Claypot Rice",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-vc-sergeant-chicken-rice",
    "name": "Sergeant Hainanese Chicken Rice",
    "shortName": "Sergeant Chicken Rice",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "fc-vc-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "fc-tb-pin-wei-ccf",
    "name": "Pin Wei Hong Kong Chee Cheong Fun 品味港式猪肠粉",
    "shortName": "Pin Wei Chee Cheong Fun",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "fc-tb-lau-di-fang-curry",
    "name": "Lau Di Fang Scissors Cut Curry Rice",
    "shortName": "Lau Di Fang Curry Rice",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "dtf-jurong-point",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "sushi-tei-jurong-point",
    "name": "Sushi Tei",
    "shortName": "Sushi Tei",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "swensens-jurong-point",
    "name": "Swensen's",
    "shortName": "Swensen's",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-jurong-point",
    "name": "So Pho",
    "shortName": "So Pho",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "yakun-jurong-point",
    "name": "Ya Kun Kaya Toast 亚坤",
    "shortName": "Ya Kun Kaya Toast",
    "locationId": "jurong-point",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "putien-westgate",
    "name": "PUTIEN 莆田",
    "shortName": "PUTIEN 莆田",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "tanyu-westgate",
    "name": "Tanyu Grilled Fish 探鱼",
    "shortName": "Tanyu 探鱼",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "sukiya-westgate",
    "name": "Sukiya Tokyo Bowls & Noodles",
    "shortName": "Sukiya",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "encik-tan-westgate",
    "name": "Encik Tan",
    "shortName": "Encik Tan",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "greendot-westgate",
    "name": "Greendot",
    "shortName": "Greendot",
    "locationId": "westgate",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "marche-jem",
    "name": "Marché Mövenpick",
    "shortName": "Marché Mövenpick",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-jem",
    "name": "So Pho",
    "shortName": "So Pho",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-jem",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "mos-burger-jem",
    "name": "MOS Burger",
    "shortName": "MOS Burger",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "yakun-jem",
    "name": "Ya Kun Kaya Toast 亚坤",
    "shortName": "Ya Kun Kaya Toast",
    "locationId": "jem",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "putien-ion",
    "name": "PUTIEN 莆田",
    "shortName": "PUTIEN 莆田",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "sen-ryo-ion",
    "name": "sen-ryo 千両",
    "shortName": "sen-ryo 千両",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "poulet-ion",
    "name": "Poulet",
    "shortName": "Poulet",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "4fingers-ion",
    "name": "4Fingers Crispy Chicken",
    "shortName": "4Fingers",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "paris-baguette-ion",
    "name": "Paris Baguette",
    "shortName": "Paris Baguette",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "toast-box-ion",
    "name": "Toast Box",
    "shortName": "Toast Box",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-ion",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "surrey-hills-ion",
    "name": "Surrey Hills Grocer",
    "shortName": "Surrey Hills Grocer",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "taste-paradise-ion",
    "name": "Taste Paradise 味之楼",
    "shortName": "Taste Paradise",
    "locationId": "ion-orchard",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "nandos-plaza",
    "name": "Nando's",
    "shortName": "Nando's",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-plaza",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "swensens-plaza",
    "name": "Swensen's",
    "shortName": "Swensen's",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "dian-xiao-er-plaza",
    "name": "Dian Xiao Er 店小二",
    "shortName": "Dian Xiao Er",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-plaza",
    "name": "So Pho",
    "shortName": "So Pho",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-plaza",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "yakun-plaza",
    "name": "Ya Kun Kaya Toast 亚坤",
    "shortName": "Ya Kun Kaya Toast",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "ajisen-ramen-plaza",
    "name": "Ajisen Ramen 味千拉面",
    "shortName": "Ajisen Ramen",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "hoshino-coffee-plaza",
    "name": "Hoshino Coffee",
    "shortName": "Hoshino Coffee",
    "locationId": "plaza-singapura",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "dtf-jewel",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "sushi-tei-jewel",
    "name": "Sushi Tei",
    "shortName": "Sushi Tei",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "bitp-jewel",
    "name": "Beauty in The Pot 美滋锅",
    "shortName": "Beauty in The Pot",
    "locationId": "jewel-changi",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "bitp-vivocity",
    "name": "Beauty in The Pot 美滋锅",
    "shortName": "Beauty in The Pot",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-vivocity",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "poulet-vivocity",
    "name": "Poulet",
    "shortName": "Poulet",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "swensens-vivocity",
    "name": "Swensen's",
    "shortName": "Swensen's",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-vivocity",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "yakun-vivocity",
    "name": "Ya Kun Kaya Toast 亚坤",
    "shortName": "Ya Kun Kaya Toast",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "marche-vivocity",
    "name": "Marché Mövenpick",
    "shortName": "Marché Mövenpick",
    "locationId": "vivocity",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-bugis",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "ajisen-ramen-bugis",
    "name": "Ajisen Ramen 味千拉面",
    "shortName": "Ajisen Ramen",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "nandos-bugis",
    "name": "Nando's",
    "shortName": "Nando's",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "swensens-bugis",
    "name": "Swensen's",
    "shortName": "Swensen's",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "toast-box-bugis",
    "name": "Toast Box",
    "shortName": "Toast Box",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "kfc-bugis",
    "name": "KFC",
    "shortName": "KFC",
    "locationId": "bugis-junction",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-tampines",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "swensens-tampines",
    "name": "Swensen's",
    "shortName": "Swensen's",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "4fingers-tampines",
    "name": "4Fingers Crispy Chicken",
    "shortName": "4Fingers",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-tampines",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-tampines",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "toast-box-tampines",
    "name": "Toast Box",
    "shortName": "Toast Box",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "dian-xiao-er-tampines",
    "name": "Dian Xiao Er 店小二",
    "shortName": "Dian Xiao Er",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "ajisen-ramen-tampines",
    "name": "Ajisen Ramen 味千拉面",
    "shortName": "Ajisen Ramen",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "greendot-tampines",
    "name": "Greendot",
    "shortName": "Greendot",
    "locationId": "tampines-mall",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-tiong-bahru",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "collins-tiong-bahru",
    "name": "Collin's Grille",
    "shortName": "Collin's",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "dian-xiao-er-tiong-bahru",
    "name": "Dian Xiao Er 店小二",
    "shortName": "Dian Xiao Er",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-tiong-bahru",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "yakun-tiong-bahru",
    "name": "Ya Kun Kaya Toast 亚坤",
    "shortName": "Ya Kun Kaya Toast",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "4fingers-tiong-bahru",
    "name": "4Fingers Crispy Chicken",
    "shortName": "4Fingers",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "mos-burger-tiong-bahru",
    "name": "MOS Burger",
    "shortName": "MOS Burger",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "subway-tiong-bahru",
    "name": "Subway",
    "shortName": "Subway",
    "locationId": "tiong-bahru-plaza",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  }
];

function mapStatus(status) {
  if (status === "OPERATIONAL") return "Open";
  if (status === "CLOSED_PERMANENTLY") return "Permanently closed";
  if (status === "CLOSED_TEMPORARILY") return "Temporarily closed";
  return "Not found";
}

function matchesMall(locationId, place) {
  const tokens = MALL_TOKENS[locationId] || [];
  const haystack = ((place?.displayName?.text || "") + " " + (place?.formattedAddress || "")).toLowerCase();
  return tokens.some((t) => haystack.includes(t));
}

async function queryPlace(apiKey, textQuery) {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.businessStatus,places.googleMapsUri",
    },
    body: JSON.stringify({ textQuery, regionCode: "SG", maxResultCount: 1 }),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error?.message || "HTTP " + res.status };
  return { place: data.places?.[0] };
}

async function main() {
  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || "").trim();
  if (!apiKey) {
    console.error("Missing GOOGLE_PLACES_API_KEY. Run:\n  GOOGLE_PLACES_API_KEY=\"YOUR_KEY\" node nomsie/scripts/check-closed-places.mjs");
    process.exit(1);
  }

  console.log("Checking " + PLACES.length + " curated places via Google Places API (New)...\n");
  console.log("| id | name | mall | status | mallMatch | Google Maps |");
  console.log("|---|---|---|---|---|---|");

  const permanentlyClosed = [];
  const temporarilyClosed = [];
  const notFound = [];
  const wrongMall = [];

  for (const r of PLACES) {
    const query = r.mapsQuery || ((r.shortName || r.name) + " " + r.mallName + " Singapore");
    const { place, error } = await queryPlace(apiKey, query);
    if (error) {
      console.error("\nAPI Error while checking " + r.name + ": " + error);
      process.exit(1);
    }

    const status = place ? mapStatus(place.businessStatus) : "Not found";
    const link = place?.googleMapsUri || "-";
    const isSameMall = place ? matchesMall(r.locationId, place) : false;
    const matchedName = place?.displayName?.text || "-";
    const matchedAddr = place?.formattedAddress || "-";

    if (status === "Permanently closed") {
      permanentlyClosed.push(r.id + " | " + r.name + " | " + r.mallName + " | " + matchedAddr + " | " + link);
    } else if (status === "Temporarily closed") {
      temporarilyClosed.push(r.id + " | " + r.name + " | " + r.mallName + " | " + matchedAddr + " | " + link);
    } else if (status === "Not found") {
      notFound.push(r.id + " | " + r.name + " | " + r.mallName);
    } else if (!isSameMall) {
      wrongMall.push(r.id + " | " + r.name + " | expected: " + r.mallName + " | got: " + matchedName + " @ " + matchedAddr + " | " + link);
    }

    console.log("| " + r.id + " | " + r.name + " | " + r.mallName + " | " + status + " | " + (isSameMall ? "OK" : "CHECK") + " | " + link + " |");
    await new Promise((resolve) => setTimeout(resolve, 110));
  }

  console.log("\n================ SUMMARY ================");
  console.log("Total checked: " + PLACES.length);
  console.log("Permanently closed: " + permanentlyClosed.length);
  if (permanentlyClosed.length > 0) {
    console.log("\n--- Permanently Closed (copy & send back) ---");
    for (const line of permanentlyClosed) console.log(line);
  }
  console.log("\nTemporarily closed: " + temporarilyClosed.length);
  if (temporarilyClosed.length > 0) {
    for (const line of temporarilyClosed) console.log(line);
  }
  console.log("\nWrong mall / branch check needed: " + wrongMall.length);
  if (wrongMall.length > 0) {
    console.log("--- Wrong Mall / Verify Branch (copy & send back) ---");
    for (const line of wrongMall) console.log(line);
  }
  console.log("\nNot found on Maps: " + notFound.length);
  if (notFound.length > 0) {
    for (const line of notFound) console.log(line);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
