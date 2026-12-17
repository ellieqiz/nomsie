/**
 * Zero-dependency audit script for Google Places API (New).
 * Run directly in Google Cloud Shell (no npm install required):
 *
 *   GOOGLE_PLACES_API_KEY="YOUR_KEY" node check-closed-places.mjs
 */

const PLACES = [
  {
    "id": "xin-yuan-ji",
    "name": "Xin Yuan Ji Fish Soup 新源记",
    "shortName": "Xin Yuan Ji",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "xiang-xiang-hunan",
    "name": "Xiang Xiang Hunan Cuisine 湘香湖南菜",
    "shortName": "Xiang Xiang",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "genki-sushi-westgate",
    "name": "Genki Sushi",
    "shortName": "Genki Sushi",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "toast-box-westgate",
    "name": "Toast Box & Local Kitchen",
    "shortName": "Toast Box",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "din-tai-fung-jem",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "beauty-in-the-pot-jem",
    "name": "Beauty in The Pot 美滋锅",
    "shortName": "Beauty in The Pot",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-orchard",
    "name": "So Pho",
    "shortName": "So Pho",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "violet-oon-ion",
    "name": "Violet Oon Kitchen",
    "shortName": "Violet Oon",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "haidilao-plaza-sing",
    "name": "Haidilao Hot Pot 海底捞",
    "shortName": "Haidilao",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "kam-roast-jewel",
    "name": "Kam’s Roast 甘牌烧味",
    "shortName": "Kam’s Roast",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "tsuta-jewel",
    "name": "Tsuta Japanese Soba Noodles 蔦",
    "shortName": "Tsuta",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "le-shrimp-vivo",
    "name": "Le Shrimp Ramen 乐虾拉面",
    "shortName": "Le Shrimp Ramen",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-jurong",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "lenu-westgate",
    "name": "LeNu Chef Wai's Noodle Bar 乐牛私房面家",
    "shortName": "LeNu Noodle Bar",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "song-fa-jem",
    "name": "Song Fa Bak Kut Teh 松发肉骨茶",
    "shortName": "Song Fa Bak Kut Teh",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "lenu-bugis",
    "name": "LeNu Chef Wai's Noodle Bar 乐牛私房面家",
    "shortName": "LeNu Noodle Bar",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-bugis",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "tanyu-bugis",
    "name": "Tanyu Grilled Fish 探鱼",
    "shortName": "Tanyu 探鱼",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "din-tai-fung-tampines",
    "name": "Din Tai Fung 鼎泰丰",
    "shortName": "Din Tai Fung",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "song-fa-jewel",
    "name": "Song Fa Bak Kut Teh 松发肉骨茶",
    "shortName": "Song Fa Bak Kut Teh",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "yun-nans-jewel",
    "name": "YUN NANS 云海肴",
    "shortName": "YUN NANS 云海肴",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-jewel",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "so-pho-tampines",
    "name": "So Pho",
    "shortName": "So Pho",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "putien-vivo",
    "name": "PUTIEN 莆田",
    "shortName": "PUTIEN 莆田",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "dian-xiao-er-vivo",
    "name": "Dian Xiao Er 店小二",
    "shortName": "Dian Xiao Er",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "jinjja-kitchen-jurong",
    "name": "Jinjja Kitchen",
    "shortName": "Jinjja Kitchen",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "greendot-jurong",
    "name": "Greendot",
    "shortName": "Greendot",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "tim-ho-wan-westgate",
    "name": "Tim Ho Wan 添好运",
    "shortName": "Tim Ho Wan",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "sanook-kitchen-westgate",
    "name": "Sanook Kitchen",
    "shortName": "Sanook Kitchen",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "collins-westgate",
    "name": "Collin's Grille",
    "shortName": "Collin's",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "ichiban-boshi-jem",
    "name": "Ichiban Boshi",
    "shortName": "Ichiban Boshi",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "seorae-jib-jem",
    "name": "Seorae Jib Korean Charcoal BBQ",
    "shortName": "Seorae Jib",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-jem",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "plain-vanilla-ion",
    "name": "Plain Vanilla Bistro",
    "shortName": "Plain Vanilla",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "seorae-plaza",
    "name": "Seorae Korean Charcoal BBQ",
    "shortName": "Seorae Korean BBQ",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "five-guys-plaza",
    "name": "Five Guys",
    "shortName": "Five Guys",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "shake-shack-jewel",
    "name": "Shake Shack",
    "shortName": "Shake Shack",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "wok-hey-tiong-bahru",
    "name": "WOK HEY",
    "shortName": "WOK HEY",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "mincheng-bibimbap-tiong-bahru",
    "name": "Mincheng Bibimbap",
    "shortName": "Mincheng Bibimbap",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-damansara-pan-mee",
    "name": "Damansara Chilli Pan Mee",
    "shortName": "Damansara Chilli Pan Mee",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-penang-hokkien-mee",
    "name": "Penang Gurney Drive Hokkien Mee",
    "shortName": "Penang Hokkien Mee",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-jp-petaling-claypot",
    "name": "Petaling Street Famous Claypot Chicken Rice",
    "shortName": "Petaling Street Claypot Chicken Rice",
    "mallName": "Jurong Point",
    "mapsQuery": ""
  },
  {
    "id": "fc-wg-steamliu-xiaowancai",
    "name": "SteamLiu's 蒸浏记 · 浏阳蒸菜 (小碗菜)",
    "shortName": "SteamLiu's 蒸浏记",
    "mallName": "Westgate",
    "mapsQuery": "Scarlett Supermarket Westgate Singapore"
  },
  {
    "id": "fc-wg-xiang-xiang-hunan",
    "name": "Xiang Xiang Hunan Cuisine 湘香湖南菜",
    "shortName": "Xiang Xiang Hunan Cuisine",
    "mallName": "Westgate",
    "mapsQuery": ""
  },
  {
    "id": "fc-jem-blanco-beef",
    "name": "Blanco Court Beef Noodles",
    "shortName": "Blanco Court Beef Noodles",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "fc-jem-hennessy-duck",
    "name": "Hennessy Duck",
    "shortName": "Hennessy Duck",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "fc-jem-mama-putien",
    "name": "Mama PUTIEN 莆田妈妈",
    "shortName": "Mama PUTIEN",
    "mallName": "JEM",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-penang-ckt",
    "name": "Penang Char Kway Teow",
    "shortName": "Penang Char Kway Teow",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-kl-claypot",
    "name": "Petaling Street Famous Claypot Chicken Rice",
    "shortName": "Petaling Street Claypot Chicken Rice",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-bj-yangs-dumpling",
    "name": "Yang's Dumpling 杨家生煎",
    "shortName": "Yang's Dumpling",
    "mallName": "Bugis Junction",
    "mapsQuery": ""
  },
  {
    "id": "fc-ion-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "fc-ion-wang-ha-ha",
    "name": "Wang Ha Ha Big Prawn Noodle",
    "shortName": "Wang Ha Ha Prawn Noodle",
    "mallName": "ION Orchard",
    "mapsQuery": ""
  },
  {
    "id": "fc-ps-hawker-chan",
    "name": "Hawker Chan 了凡油鸡饭面",
    "shortName": "Hawker Chan",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "fc-ps-shi-hui-yuan",
    "name": "Shi Hui Yuan Hor Fun 实惠园",
    "shortName": "Shi Hui Yuan",
    "mallName": "Plaza Singapura",
    "mapsQuery": ""
  },
  {
    "id": "fc-tm-koo-kee-ytf",
    "name": "Koo Kee Yong Tow Foo Mee 高记酿豆腐面",
    "shortName": "Koo Kee Yong Tow Foo",
    "mallName": "Tampines Mall",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-nana-curry",
    "name": "Na Na Homemade Curry 南南家咖喱",
    "shortName": "Na Na Homemade Curry",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-jw-ai-shan-claypot",
    "name": "Ai Shan Claypot Rice",
    "shortName": "Ai Shan Claypot Rice",
    "mallName": "Jewel Changi Airport",
    "mapsQuery": ""
  },
  {
    "id": "fc-vc-feng-xiang-bkt",
    "name": "Feng Xiang Bak Kut Teh 丰香肉骨茶",
    "shortName": "Feng Xiang Bak Kut Teh",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "fc-vc-sergeant-chicken-rice",
    "name": "Sergeant Hainanese Chicken Rice",
    "shortName": "Sergeant Chicken Rice",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "fc-vc-lixin-fishball",
    "name": "LiXin Teochew Fishball Noodles 立兴潮州鱼圆面",
    "shortName": "LiXin Fishball Noodles",
    "mallName": "VivoCity",
    "mapsQuery": ""
  },
  {
    "id": "fc-tb-pin-wei-ccf",
    "name": "Pin Wei Hong Kong Chee Cheong Fun 品味港式猪肠粉",
    "shortName": "Pin Wei Chee Cheong Fun",
    "mallName": "Tiong Bahru Plaza",
    "mapsQuery": ""
  },
  {
    "id": "fc-tb-lau-di-fang-curry",
    "name": "Lau Di Fang Scissors Cut Curry Rice",
    "shortName": "Lau Di Fang Curry Rice",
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
    console.error("Missing GOOGLE_PLACES_API_KEY. Run:\n  GOOGLE_PLACES_API_KEY=\"YOUR_KEY\" node scripts/check-closed-places.mjs");
    process.exit(1);
  }

  console.log("Checking " + PLACES.length + " curated places via Google Places API (New)...\n");
  console.log("| id | name | mall | status | Google Maps |");
  console.log("|---|---|---|---|---|");

  const permanentlyClosed = [];
  const temporarilyClosed = [];
  const notFound = [];

  for (const r of PLACES) {
    const query = r.mapsQuery || ((r.shortName || r.name) + " " + r.mallName + " Singapore");
    const { place, error } = await queryPlace(apiKey, query);
    if (error) {
      console.error("\nAPI Error while checking " + r.name + ": " + error);
      process.exit(1);
    }

    const status = place ? mapStatus(place.businessStatus) : "Not found";
    const link = place?.googleMapsUri || "-";

    if (status === "Permanently closed") permanentlyClosed.push(r.id + " | " + r.name + " | " + r.mallName + " | " + link);
    else if (status === "Temporarily closed") temporarilyClosed.push(r.id + " | " + r.name + " | " + r.mallName + " | " + link);
    else if (status === "Not found") notFound.push(r.id + " | " + r.name + " | " + r.mallName);

    console.log("| " + r.id + " | " + r.name + " | " + r.mallName + " | " + status + " | " + link + " |");
    await new Promise((resolve) => setTimeout(resolve, 120));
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
  console.log("\nNot found on Maps: " + notFound.length);
  if (notFound.length > 0) {
    for (const line of notFound) console.log(line);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
