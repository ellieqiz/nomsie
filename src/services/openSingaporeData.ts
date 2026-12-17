import { FOOD_PHOTOS } from '../components/FoodPhoto';
import {
  CLOSED_OUTLETS_BY_LOCATION,
  CLOSED_PLACE_BLOCKLIST,
} from '../data/closedBlocklist';
import { SG_HAWKER_CENTRES } from '../data/hawkerCentresSg';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  IllustrationKind,
  LocationHub,
  Restaurant,
  TastePreference,
} from '../types';

/**
 * Priority rank for ordering results: curated (0) -> hawker/Data.gov.sg (1) -> OpenStreetMap (2).
 */
export function getDataSourceSortRank(restaurant: Restaurant): number {
  if (!restaurant.dataSource || restaurant.dataSource === 'curated') return 0;
  if (restaurant.dataSource === 'datagov') return 1;
  return 2;
}

/**
 * Sorts restaurants so OpenStreetMap results appear after curated and hawker results.
 */
export function sortByDataSourcePriority(list: Restaurant[]): Restaurant[] {
  return [...list].sort(
    (a, b) => getDataSourceSortRank(a) - getDataSourceSortRank(b)
  );
}

type PhotoKey = keyof typeof FOOD_PHOTOS;

const EXACT_OSM_CUISINE_PHOTO: Record<string, PhotoKey> = {
  soup: 'soup',
  fish_soup: 'soup',
  noodle: 'noodles',
  noodles: 'noodles',
  ramen: 'ramen',
  udon: 'ramen',
  soba: 'ramen',
  fried_rice: 'friedRice',
  chinese: 'friedRice',
  hotpot: 'hotpot',
  grill: 'westernGrill',
  grilled: 'westernGrill',
  bbq: 'westernGrill',
  barbecue: 'westernGrill',
  steak_house: 'westernGrill',
  western: 'westernGrill',
  italian: 'westernGrill',
  pizza: 'westernGrill',
  pasta: 'westernGrill',
  chicken: 'friedChicken',
  fried_chicken: 'friedChicken',
  fish_and_chips: 'friedChicken',
  burger: 'burger',
  american: 'burger',
  seafood: 'seafood',
  vietnamese: 'light',
  salad: 'cafeBrunch',
  sandwich: 'bakeryPastry',
  cafe: 'bakeryPastry',
  coffee_shop: 'bakeryPastry',
  bakery: 'bakeryPastry',
  breakfast: 'kayaToast',
  vegetarian: 'cafeBrunch',
  vegan: 'cafeBrunch',
  dim_sum: 'dimsum',
  dumpling: 'dimsum',
  roast_duck: 'roastDuck',
  duck: 'roastDuck',
  cantonese: 'roastDuck',
  bak_kut_teh: 'bakKutTeh',
  sushi: 'sushi',
  japanese: 'sushi',
  bibimbap: 'bibimbap',
  korean: 'bibimbap',
  curry: 'curry',
  indian: 'curry',
  thai: 'curry',
  malay: 'curry',
  malaysian: 'curry',
  indonesian: 'curry',
  peranakan: 'curry',
  laksa: 'curry',
  chicken_rice: 'chickenRice',
  local: 'chickenRice',
  singaporean: 'chickenRice',
};

function getExactCuisinePhotoUrl(osmCuisine: string): string {
  if (!osmCuisine.trim()) return '';
  const tags = osmCuisine
    .split(/[;,]/)
    .map((t) => t.trim().toLowerCase().replace(/\s+/g, '_'))
    .filter(Boolean);
  for (const tag of tags) {
    const key = EXACT_OSM_CUISINE_PHOTO[tag];
    if (key) return FOOD_PHOTOS[key];
  }
  return '';
}

function isBlocklistedPlaceName(name: string, locationId?: string): boolean {
  const normalized = name.trim().toLowerCase();
  if (!normalized) return false;

  const mallSpecific = locationId
    ? CLOSED_OUTLETS_BY_LOCATION[locationId] ?? []
    : [];
  const entries = [...CLOSED_PLACE_BLOCKLIST, ...mallSpecific];

  return entries.some((entry) => {
    const target = entry.trim().toLowerCase();
    return target.length > 0 && normalized.includes(target);
  });
}

const OVERPASS_ENDPOINTS = [
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
];

const osmCache = new Map<string, Restaurant[]>();

/**
 * Walking-adjusted distance in meters between two lat/lng coordinates.
 */
export function haversineWalkingM(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const straight = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(50, Math.round((straight * 1.18) / 10) * 10);
}

function inferSgRegion(lat: number, lng: number): LocationHub['region'] {
  if (lng < 103.78) return 'west';
  if (lng > 103.89) return 'east';
  if (lat < 1.29) return 'south';
  return 'central';
}

interface PhotonFeature {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    osm_id?: number;
    name?: string;
    street?: string;
    housenumber?: string;
    postcode?: string;
    district?: string;
    locality?: string;
    countrycode?: string;
    country?: string;
  };
}

interface NominatimItem {
  osm_id?: number;
  lat?: string;
  lon?: string;
  name?: string;
  display_name?: string;
  address?: {
    road?: string;
    house_number?: string;
    suburb?: string;
    neighbourhood?: string;
    city_district?: string;
    postcode?: string;
  };
}

/**
 * Live free Singapore place/postal-code/MRT search via Photon + OpenStreetMap Nominatim fallback.
 */
export async function searchSingaporeLocations(
  query: string,
  signal?: AbortSignal
): Promise<LocationHub[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const searchText = /singapore/i.test(trimmed)
    ? trimmed
    : `${trimmed} Singapore`;

  const seen = new Set<string>();
  const results: LocationHub[] = [];

  // 1) Try Photon (fast & forgiving autocomplete)
  try {
    const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      searchText
    )}&lat=1.3521&lon=103.8198&limit=8`;
    const response = await fetch(photonUrl, { signal });
    if (response.ok) {
      const data = (await response.json()) as { features?: PhotonFeature[] };
      for (const feat of data.features ?? []) {
        const coords = feat.geometry?.coordinates;
        const p = feat.properties;
        if (!coords || !p) continue;
        const [lng, lat] = coords;
        const isSg =
          p.countrycode?.toUpperCase() === 'SG' ||
          (lat >= 1.16 && lat <= 1.48 && lng >= 103.6 && lng <= 104.05);
        if (!isSg) continue;

        const name = (p.name || p.street || p.district || '').trim();
        if (!name) continue;
        const key = `${name.toLowerCase()}-${p.postcode ?? ''}`;
        if (seen.has(key)) continue;
        seen.add(key);

        const addressParts = [
          p.housenumber && p.street ? `${p.housenumber} ${p.street}` : p.street,
          p.district || p.locality,
          p.postcode ? `Singapore ${p.postcode}` : 'Singapore',
        ].filter(Boolean);

        results.push({
          id: `sg-place-${p.osm_id ?? `${lat.toFixed(4)}-${lng.toFixed(4)}`}`,
          name,
          address: addressParts.join(', '),
          area: p.district || p.locality || 'Singapore',
          postalCode: p.postcode || '',
          region: inferSgRegion(lat, lng),
          lat,
          lng,
          mrtExit: p.district
            ? `${p.district} · Live Singapore location`
            : 'Live Singapore location',
          isCustom: true,
        });
      }
    }
  } catch {
    if (signal?.aborted) return [];
  }

  // 2) Fallback to OpenStreetMap Nominatim (Singapore-scoped) if Photon returned few/no results
  if (results.length < 2) {
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=sg&limit=6&q=${encodeURIComponent(
        trimmed
      )}`;
      const res = await fetch(nomUrl, { signal });
      if (res.ok) {
        const items = (await res.json()) as NominatimItem[];
        for (const item of items) {
          const lat = Number(item.lat);
          const lng = Number(item.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
          const a = item.address ?? {};
          const rawName =
            item.name ||
            item.display_name?.split(',')[0] ||
            a.road ||
            a.suburb ||
            '';
          const name = rawName.trim();
          if (!name) continue;
          const key = `${name.toLowerCase()}-${a.postcode ?? ''}`;
          if (seen.has(key)) continue;
          seen.add(key);

          const addressParts = [
            a.house_number && a.road ? `${a.house_number} ${a.road}` : a.road,
            a.suburb || a.neighbourhood || a.city_district,
            a.postcode ? `Singapore ${a.postcode}` : 'Singapore',
          ].filter(Boolean);

          results.push({
            id: `sg-nom-${item.osm_id ?? `${lat.toFixed(4)}-${lng.toFixed(4)}`}`,
            name,
            address: addressParts.join(', ') || item.display_name || 'Singapore',
            area: a.suburb || a.neighbourhood || a.city_district || 'Singapore',
            postalCode: a.postcode || '',
            region: inferSgRegion(lat, lng),
            lat,
            lng,
            mrtExit: 'Live Singapore location',
            isCustom: true,
          });
        }
      }
    } catch {
      if (signal?.aborted) return [];
    }
  }

  return results.slice(0, 6);
}

/**
 * Classifies an OpenStreetMap restaurant into Nomsie cuisines, food types, tastes, and AI photo preferences.
 */
function classifyOpenPlace(
  name: string,
  osmCuisine: string,
  amenity: string
): {
  cuisines: CuisineStyle[];
  foodTypes: FoodType[];
  tastes: TastePreference[];
  illustration: IllustrationKind;
  photoCandidates: PhotoKey[];
  hasSpecificMatch: boolean;
  subtitle: string;
} {
  const raw = `${name} ${osmCuisine}`.toLowerCase();
  const cuisines = new Set<CuisineStyle>();
  const foodTypes = new Set<FoodType>();
  const tastes = new Set<TastePreference>();
  const photoCandidates: PhotoKey[] = [];
  let illustration: IllustrationKind = 'rice';
  let subtitle = 'Nearby dining spot';

  if (
    /chinese|cantonese|sichuan|hunan|teochew|hokkien|dim_sum|dim sum|dumpling|xiao long|bak kut|hotpot|malatang|claypot|noodle|la mian|congee|roast|duck|char siew|wonton|wanton|mala|zichar|zi char|ban mian|yong tau foo|fish soup|粥|面|茶|火锅|鱼|鸭|粉|馆|居|记|楼|堂/.test(
      raw
    )
  ) {
    cuisines.add('Chinese');
  }
  if (/japanese|sushi|ramen|udon|soba|tonkatsu|donburi|izakaya|tempura|yakitori|matcha|teppanyaki|sashimi|gyoza/.test(raw)) {
    cuisines.add('Japanese');
  }
  if (/korean|bibimbap|kimchi|kbbq|bulgogi|bingsu|jjajang|samgyetang|seoul|k-chicken|dakgalbi/.test(raw)) {
    cuisines.add('Korean');
  }
  if (/thai|pad thai|tom yum|tomyum|mookata|boat noodle|bangkok|isan|basil/.test(raw)) {
    cuisines.add('Thai');
  }
  if (/vietnamese|pho|banh mi|saigon|hanoi|bun cha/.test(raw)) {
    cuisines.add('Vietnamese');
  }
  if (/indian|prata|briyani|biryani|curry|tandoori|naan|thosai|dosa|masala|murtabak|mamak/.test(raw)) {
    cuisines.add('Indian');
  }
  if (/western|burger|steak|grill|pizza|pasta|italian|french|bistro|cafe|coffee|bakery|sandwich|salad|brunch|fish & chips|tapas|mexican|american/.test(raw)) {
    cuisines.add('Western');
  }
  if (/local|singapore|malay|nasi|laksa|kopitiam|hawker|chicken rice|kaya|toast|satay|bak chor|hokkien mee|rojak|penang|peranakan|nyonya|kway teow/.test(raw)) {
    cuisines.add('Local');
  }

  if (cuisines.size === 0) {
    if (amenity === 'cafe') {
      cuisines.add('Western');
      cuisines.add('Local');
    } else if (amenity === 'food_court') {
      cuisines.add('Local');
      cuisines.add('Chinese');
    } else {
      cuisines.add('Local');
    }
  }

  let hasSpecificMatch = true;

  // Strict dish-accurate photo matching
  if (/wok hey|wok-hey/.test(raw)) {
    photoCandidates.push('wokBox', 'friedRice');
    foodTypes.add('Rice');
    foodTypes.add('Noodles');
    tastes.add('Rich');
    tastes.add('Spicy');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = 'Signature takeaway-box wok-hei fried rice';
  } else if (/fried rice|zi char|zichar|egg fried|stir.?fry|hunan|sichuan|xiang xiang|炒饭|煮炒|小碗菜|蒸菜|mini bowl|cai fan|caifan|mixed veg|economic rice|湘|川/.test(raw)) {
    photoCandidates.push('friedRice', 'rice');
    foodTypes.add('Rice');
    foodTypes.add('Noodles');
    tastes.add('Rich');
    tastes.add('Spicy');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = /小碗菜|蒸菜|mini bowl/.test(raw)
      ? 'Chinese small-bowl rice dishes (小碗菜)'
      : 'Wok-fried rice & stir-fry';
  } else if (/chicken rice|hainanese|海南鸡饭/.test(raw)) {
    photoCandidates.push('chickenRice', 'rice');
    foodTypes.add('Rice');
    foodTypes.add('Soup');
    tastes.add('Mild');
    tastes.add('Light');
    illustration = 'rice';
    subtitle = 'Fragrant Hainanese chicken rice';
  } else if (/claypot|瓦煲|砂锅/.test(raw)) {
    photoCandidates.push('rice', 'friedRice');
    foodTypes.add('Rice');
    foodTypes.add('Soup');
    tastes.add('Mild');
    tastes.add('Rich');
    illustration = 'rice';
    subtitle = 'Charcoal-style claypot rice';
  } else if (/long john|kfc|popeyes|texas chicken|jollibee|wingstop|arnold|fried chicken|4\s*fingers|chicken up|tenderfresh|fish & chips|fish and chips|炸鸡|炸鱼/.test(raw)) {
    photoCandidates.push('friedChicken', 'burger');
    foodTypes.add('Grilled');
    foodTypes.add('Light Meals');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'grilled';
    subtitle = 'Crispy fried chicken, fish & fries';
  } else if (/burger|mcdonald|mos burger|five guys|shake shack|carl's|wendy|burger king|汉堡/.test(raw)) {
    photoCandidates.push('burger', 'friedChicken');
    foodTypes.add('Grilled');
    foodTypes.add('Light Meals');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'grilled';
    subtitle = 'Burgers & quick Western plates';
  } else if (/yoshinoya|sukiya|pepper lunch|tonkatsu|yayoi|katsu|donburi|gyudon|tendon|teriyaki|unagi|matsuya|ootoya|gozen|吉野家|食其家|丼/.test(raw)) {
    photoCandidates.push('donburi', 'sushi');
    foodTypes.add('Rice');
    foodTypes.add('Grilled');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = 'Japanese donburi & rice sets';
  } else if (/sushi|sashimi|omakase|chirashi|izakaya|genki|sushiro|itacho|ichiban|sakae|kuriya|sen-ryo|maki-san|don don/.test(raw)) {
    photoCandidates.push('sushi', 'donburi');
    foodTypes.add('Seafood');
    foodTypes.add('Rice');
    foodTypes.add('Light Meals');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'seafood';
    subtitle = 'Japanese sushi & seafood';
  } else if (/ramen|tonkotsu|ippudo|tsuta|ajisen|sanpoutei|marutama|keisuke|santouka|marugame|tamoya|kanshoku|hakata|takagi|udon|soba/.test(raw)) {
    photoCandidates.push('ramen', 'noodles');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Rich');
    tastes.add('Mild');
    tastes.add('Spicy');
    illustration = 'noodles';
    subtitle = 'Japanese ramen & noodle bowls';
  } else if (/dim sum|dim_sum|dumpling|xiao long|pau|bao|tim ho wan|din tai fung|swee choon|paradise dynasty|chee cheong fun|点心|小笼包|生煎|饺子/.test(raw)) {
    photoCandidates.push('dimsum', 'friedRice', 'noodles');
    foodTypes.add('Light Meals');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Mild');
    tastes.add('Light');
    illustration = 'light';
    subtitle = 'Chinese dim sum & dumplings';
  } else if (/roast|duck|char siew|cantonese|hong kong|hk|dian xiao er|kam's|kam’s|hawker chan|烧腊|烤鸭|烧鸭|叉烧/.test(raw)) {
    photoCandidates.push('roastDuck', 'rice');
    foodTypes.add('Rice');
    foodTypes.add('Grilled');
    foodTypes.add('Noodles');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = 'Cantonese roasts & rice';
  } else if (/bak kut|song fa|herbal|tonic|soup restaurant|yun nan|肉骨茶/.test(raw)) {
    photoCandidates.push('bakKutTeh', 'soup');
    foodTypes.add('Soup');
    foodTypes.add('Rice');
    tastes.add('Spicy');
    tastes.add('Mild');
    tastes.add('Light');
    illustration = 'soup';
    subtitle = 'Traditional herbal & peppery soups';
  } else if (/hotpot|hot pot|steamboat|malatang|mala|shabu|suki|mookata|haidilao|hai di lao|beauty in the pot|zhangliang|yang guo fu|火锅|麻辣烫|美滋锅/.test(raw)) {
    photoCandidates.push('hotpot', 'soup');
    foodTypes.add('Hotpot');
    foodTypes.add('Soup');
    foodTypes.add('Seafood');
    tastes.add('Spicy');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'hotpot';
    subtitle = 'Hotpot & simmering broths';
  } else if (/korean|bibimbap|kimchi|bulgogi|kbbq|seoul|jinjja|seorae|sbcd|kko kko|bonchon|4\s*fingers|o\.bba|paik|韩/.test(raw)) {
    photoCandidates.push('bibimbap', 'grilled');
    foodTypes.add('Rice');
    foodTypes.add('Grilled');
    foodTypes.add('Hotpot');
    tastes.add('Spicy');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = 'Korean comfort plates & BBQ';
  } else if (/indian|prata|briyani|biryani|curry|tandoori|masala|thai|sanook|nakhon|tom yum|pad thai|laksa|peranakan|violet oon|malay|nasi|rendang|ayam penyet|encik tan|crave|stuff'd/.test(raw)) {
    photoCandidates.push('curry', 'rice');
    foodTypes.add('Rice');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Spicy');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'rice';
    subtitle = cuisines.has('Thai')
      ? 'Thai curries, rice & noodles'
      : cuisines.has('Indian')
        ? 'Indian curries, briyani & prata'
        : 'Spiced local favorites';
  } else if (/vietnamese|so pho|nam nam|\bpho\b|banh mi/.test(raw)) {
    photoCandidates.push('light', 'soup');
    foodTypes.add('Light Meals');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'light';
    subtitle = 'Vietnamese pho & fresh rolls';
  } else if (/ya kun|toast box|fun toast|killiney|heavenly wang|wang cafe|kaya|kopi|nanyang old coffee|亚坤|土司工坊|咖椰/.test(raw)) {
    photoCandidates.push('kayaToast', 'bakeryPastry');
    foodTypes.add('Light Meals');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'light';
    subtitle = 'Singapore kaya toast, soft eggs & kopi';
  } else if (/plain vanilla|greendot|vegetarian|vegan|elemen|salad|brunch|grain bowl|poke|acai|素食/.test(raw)) {
    photoCandidates.push('cafeBrunch', 'light');
    foodTypes.add('Light Meals');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'light';
    subtitle = 'Wholesome bowls & light brunch';
  } else if (/subway|sandwich|coffee bean|paris baguette|delifrance|breadtalk|swee heng|cedele|patisserie|croissant|bakery|cafe|coffee|香啡缤|赛百味|面包/.test(raw) || amenity === 'cafe') {
    photoCandidates.push('bakeryPastry', 'cafeBrunch');
    foodTypes.add('Light Meals');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'light';
    subtitle = 'Bakery sandwiches, pastries & coffee';
  } else if (/beef noodle|lenu|牛肉面|乐牛/.test(raw)) {
    photoCandidates.push('beefNoodles', 'noodles');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'noodles';
    subtitle = 'Braised beef noodle bowls';
  } else if (/prawn noodle|hokkien mee|le shrimp|虾面|乐虾/.test(raw)) {
    photoCandidates.push('prawnNoodles', 'noodles');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    foodTypes.add('Seafood');
    tastes.add('Rich');
    tastes.add('Spicy');
    illustration = 'noodles';
    subtitle = 'Rich prawn noodle soup';
  } else if (/fishball|mee pok|bak chor|yong tau foo|yong tow foo|lixin|鱼圆面|肉脞面|酿豆腐/.test(raw)) {
    photoCandidates.push('fishballNoodles', 'noodles');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Mild');
    tastes.add('Spicy');
    illustration = 'noodles';
    subtitle = 'Local fishball & minced meat noodles';
  } else if (/chilli pan|pan mee|ban mian|dry noodle|char kway teow|拌面|板面/.test(raw)) {
    photoCandidates.push('chilliPanMee', 'noodles');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Spicy');
    tastes.add('Rich');
    illustration = 'noodles';
    subtitle = 'Handmade pan mee & dry tossed noodles';
  } else if (/noodle|la mian|wanton|wonton|mee|bee hoon|hor fun|kway teow|面|粉/.test(raw)) {
    photoCandidates.push('noodles', 'ramen');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Rich');
    tastes.add('Mild');
    tastes.add('Spicy');
    illustration = 'noodles';
    subtitle = 'Comforting noodle bowls';
  } else if (/tanyu|grilled fish|fish & co|fish & chips|dancing crab|seafood|crab|探鱼|烤鱼|海鲜/.test(raw)) {
    photoCandidates.push('seafood', 'grilled');
    foodTypes.add('Seafood');
    foodTypes.add('Grilled');
    tastes.add('Rich');
    tastes.add('Spicy');
    illustration = 'seafood';
    subtitle = 'Grilled fish & seafood plates';
  } else if (/fish soup|sliced fish|porridge|congee|soup|鱼汤|鱼片汤|粥/.test(raw)) {
    photoCandidates.push('soup', 'noodles');
    foodTypes.add('Soup');
    foodTypes.add('Seafood');
    foodTypes.add('Light Meals');
    tastes.add('Light');
    tastes.add('Mild');
    illustration = 'soup';
    subtitle = 'Fresh seafood & comforting broths';
  } else if (/steak|grill|bbq|pizza|pasta|italian|western|bistro|french|tapas|mexican|american|astons|collin|swensen|saizeriya|pastamania|nando|poulet|jack's place|marché|marche|domino/.test(raw)) {
    photoCandidates.push('westernGrill', 'burger', 'cafeBrunch');
    foodTypes.add('Grilled');
    foodTypes.add('Light Meals');
    foodTypes.add('Noodles');
    tastes.add('Rich');
    tastes.add('Mild');
    illustration = 'grilled';
    subtitle = 'Western grill & bistro plates';
  } else {
    hasSpecificMatch = false;
    photoCandidates.push('rice', 'friedRice');
    foodTypes.add('Rice');
    foodTypes.add('Noodles');
    foodTypes.add('Soup');
    tastes.add('Mild');
    tastes.add('Rich');
    tastes.add('Light');
    illustration = 'rice';
    const primaryCuisine = Array.from(cuisines)[0];
    subtitle = `${primaryCuisine} dining nearby`;
  }

  return {
    cuisines: Array.from(cuisines),
    foodTypes: Array.from(foodTypes),
    tastes: Array.from(tastes),
    illustration,
    photoCandidates,
    hasSpecificMatch,
    subtitle,
  };
}

/**
 * Turns raw NEA official labels like
 * "Boon Lay Place Blk 221A/B (Boon Lay Place Market and Food Village)"
 * into clean, natural Singapore hawker centre names.
 */
export function formatHawkerDisplayName(rawName: string): string {
  const trimmed = rawName.trim();
  const parenMatch = trimmed.match(/\(([^)]+)\)\s*$/);
  if (parenMatch) {
    let inner = parenMatch[1].trim();
    // Strip redundant leading block numbers like "Blk 4A " or "51 " when followed by a proper name
    inner = inner
      .replace(/^Blk\s+[0-9A-Za-z/]+\s+/i, '')
      .replace(/^\d+[A-Z]?\s+(?=[A-Za-z]{3,})/, '')
      .replace(/\s+and Shopping Mall$/i, '')
      .replace(/\/Market$/i, '')
      .replace(/\s+and\s+/g, ' & ')
      .trim();

    // If the parenthesized label is just a street/estate name without a food-hall suffix, add one
    if (
      !/\b(market|food|hawker|centre|center|village|complex|square|plaza|hub|court)\b/i.test(
        inner
      )
    ) {
      inner = `${inner} Food Centre`;
    }
    return inner;
  }

  // Entries like "Jurong West Street 52 Blk 505" -> "Jurong West St 52 Food Centre"
  const blkMatch = trimmed.match(/^(.+?)\s+Blk\s+([0-9A-Za-z/\s]+?)(?:\s+and\s+\d+)?$/i);
  if (blkMatch) {
    const place = blkMatch[1]
      .replace(/\bStreet\b/g, 'St')
      .replace(/\bAvenue\b/g, 'Ave')
      .replace(/\bRoad\b/g, 'Rd')
      .replace(/\bLorong\b/g, 'Lor')
      .trim();
    const blkNum = blkMatch[2].trim().split(/[\s/]+/)[0];
    return `${place} Blk ${blkNum} Food Centre`;
  }

  return trimmed.replace(/\s+and\s+/g, ' & ');
}

/**
 * Returns real official Singapore NEA Hawker Centres (from Data.gov.sg) near a given location
 * with clean display names.
 */
export function getNearbyOfficialHawkerCentres(
  hub: LocationHub,
  radiusM = 1200
): Restaurant[] {
  const nearby = SG_HAWKER_CENTRES.map((hc) => ({
    hc,
    distanceM: haversineWalkingM(hub.lat, hub.lng, hc.lat, hc.lng),
  }))
    .filter((entry) => entry.distanceM <= radiusM)
    .sort((a, b) => a.distanceM - b.distanceM)
    .slice(0, 4);

  return nearby.map(({ hc, distanceM }) => {
    const cleanName = formatHawkerDisplayName(hc.name);
    const isIndianHub = /tekka|little india|geylang serai|adam|haig/i.test(
      cleanName
    );
    const cuisines: CuisineStyle[] = isIndianHub
      ? ['Local', 'Indian', 'Chinese']
      : ['Local', 'Chinese'];
    const photoUrl = isIndianHub ? FOOD_PHOTOS.curry : FOOD_PHOTOS.chickenRice;
    const stallNote =
      hc.stallCount > 0
        ? `${hc.stallCount} cooked food stalls · Official Data.gov.sg listing`
        : 'Official Singapore NEA Hawker Centre (Data.gov.sg)';
    const cleanAddress = hc.address
      .replace(/,\s*Singapore\s*[\d/]+$/i, '')
      .trim();

    return {
      id: hc.id,
      name: cleanName,
      shortName: cleanName,
      subtitle:
        hc.stallCount > 0
          ? `Hawker centre · ${hc.stallCount} food stalls`
          : 'Singapore hawker centre',
      locationId: hub.id,
      mallName: cleanAddress || hub.area,
      unit: hc.postalCode ? `S(${hc.postalCode})` : 'Hawker Centre',
      baseDistanceM: distanceM,
      cuisines,
      foodTypes: ['Noodles', 'Rice', 'Soup', 'Light Meals'],
      tastes: ['Mild', 'Spicy', 'Light', 'Rich'],
      budgetTiers: ['Under S$10', 'S$10–15'],
      startingPrice: 4.5,
      priceRangeLabel: 'Under S$10',
      summary: `${stallNote}. Wide variety of everyday local noodles, rice, and soups.`,
      illustration: 'rice',
      photoUrl,
      hours: 'Daily · Most stalls 7:00 AM – 8:30 PM',
      openHour: 7,
      closeHour: 20.5,
      dietaryTags: ['Data.gov.sg'],
      rating: 0,
      reviewCount: 0,
      walkNote: hc.address,
      reviews: [],
      menuCategories: ['Hawker Highlights'],
      dishes: [
        {
          id: `${hc.id}-local-set`,
          name: 'Local Hawker Meal (Noodles, Rice or Soup)',
          category: 'Hawker Highlights',
          price: 5.5,
          priceLabel: 'S$4–8',
          description: `Choose from ${hc.stallCount > 0 ? hc.stallCount : 'dozens of'} cooked food stalls at ${cleanName}.`,
          foodTypes: ['Noodles', 'Rice', 'Soup', 'Light Meals'],
          tastes: ['Mild', 'Spicy', 'Light', 'Rich'],
          isPopular: true,
          isRecommended: true,
          illustration: 'rice',
          photoUrl,
        },
      ],
      dataSource: 'datagov',
      coords: { lat: hc.lat, lng: hc.lng },
    };
  });
}

interface OsmElement {
  id: number;
  type: 'node' | 'way';
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

/**
 * Fetches real nearby restaurants from OpenStreetMap (Overpass API) for any Singapore coordinate
 * and automatically pairs each place with matching AI-generated editorial food photography.
 */
export async function fetchLiveOpenStreetMapRestaurants(
  hub: LocationHub,
  radiusM = 650,
  signal?: AbortSignal
): Promise<Restaurant[]> {
  const cacheKey = `${hub.lat.toFixed(3)},${hub.lng.toFixed(3)}:${radiusM}`;
  const cached = osmCache.get(cacheKey);
  if (cached) {
    return cached.map((r) => ({ ...r, locationId: hub.id }));
  }

  // Check sessionStorage cache for instant revisits in browser
  try {
    if (typeof sessionStorage !== 'undefined') {
      const raw = sessionStorage.getItem(`nomsie_osm_v11_${cacheKey}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Restaurant[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const filtered = parsed.filter(
            (r) => !isBlocklistedPlaceName(r.shortName || r.name, hub.id)
          );
          osmCache.set(cacheKey, filtered);
          return filtered.map((r) => ({ ...r, locationId: hub.id }));
        }
      }
    }
  } catch {
    // Ignore storage access errors
  }

  // Convert radius in meters to a fast lat/lng bounding box (~111,320 m per deg)
  const deltaLat = radiusM / 111320;
  const deltaLng = radiusM / (111320 * Math.cos((hub.lat * Math.PI) / 180));
  const bbox = [
    (hub.lat - deltaLat).toFixed(5),
    (hub.lng - deltaLng).toFixed(5),
    (hub.lat + deltaLat).toFixed(5),
    (hub.lng + deltaLng).toFixed(5),
  ].join(',');

  // Fast node-only exact-tag bbox query for individual restaurants, eateries & cafes (excludes whole food courts)
  const query = `[out:json][timeout:12];(node["amenity"="restaurant"]["name"](${bbox});node["amenity"="fast_food"]["name"](${bbox});node["amenity"="cafe"]["name"](${bbox}););out qt 160;`;

  let elements: OsmElement[] = [];

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timeoutId = globalThis.setTimeout(() => controller.abort(), 12000);
      const onExternalAbort = () => controller.abort();
      signal?.addEventListener('abort', onExternalAbort, { once: true });

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });

      globalThis.clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onExternalAbort);

      if (!res.ok) continue;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('json')) continue;

      const json = (await res.json()) as { elements?: OsmElement[] };
      if (Array.isArray(json.elements) && json.elements.length > 0) {
        elements = json.elements;
        break;
      }
    } catch {
      if (signal?.aborted) return [];
      // Try next Overpass mirror
    }
  }

  if (elements.length === 0) return [];

  const seenNames = new Set<string>();

  const mapped: Restaurant[] = [];

  // Sort closest first before deduplicating
  const enriched = elements
    .map((el) => {
      const lat = el.lat ?? el.center?.lat;
      const lng = el.lon ?? el.center?.lon;
      const name = (el.tags?.name || '').trim();
      if (!lat || !lng || !name) return null;
      return {
        el,
        lat,
        lng,
        name,
        distanceM: haversineWalkingM(hub.lat, hub.lng, lat, lng),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => a.distanceM - b.distanceM);

  for (const item of enriched) {
    const tags = item.el.tags ?? {};
    // Skip nodes explicitly marked closed, disused, abandoned, or ended on OSM
    if (
      tags['disused:amenity'] ||
      tags['abandoned:amenity'] ||
      tags['was:amenity'] ||
      tags['closed:amenity'] ||
      tags.end_date ||
      /^(closed|off)$/i.test((tags.opening_hours || '').trim())
    ) {
      continue;
    }
    if (isBlocklistedPlaceName(item.name, hub.id)) continue;

    const normName = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!normName || seenNames.has(normName)) continue;
    // Skip pure drink kiosks / convenience stores and multi-stall food courts or hawker centres
    if (
      /^(starbucks|koi|liho|gong cha|chicha|mixue|boost juice|mr bean|old chang kee|7-eleven|cheers)/i.test(
        item.name
      ) ||
      /(hawker centre|food centre|food village|food court|market & food|market and food|\bkopitiam\b|\bkoufu\b|food republic|food junction|food opera|cantin|\bcanteen\b)/i.test(
        item.name
      )
    ) {
      continue;
    }
    seenNames.add(normName);

    const amenity = tags.amenity || 'restaurant';
    const osmCuisine = tags.cuisine || '';
    const zhName = tags['name:zh'] || tags['name:zh-Hans'] || '';
    const displayName =
      zhName && !item.name.includes(zhName)
        ? `${item.name} ${zhName}`
        : item.name;

    const classified = classifyOpenPlace(displayName, osmCuisine, amenity);

    // Match photo by specific dish/brand classification first, then exact OSM cuisine tag, then fallback category photo
    const exactCuisinePhoto = getExactCuisinePhotoUrl(osmCuisine);
    const photoUrl = classified.hasSpecificMatch
      ? FOOD_PHOTOS[classified.photoCandidates[0]]
      : exactCuisinePhoto || FOOD_PHOTOS[classified.photoCandidates[0]];

    const dietaryTags: string[] = [];
    const osmCuisineLower = osmCuisine.toLowerCase();
    const isKnownMuisHalalChain =
      /\b(mcdonald'?s?|kfc|burger king|subway|pizza hut|domino'?s?|jollibee|popeyes|texas chicken|long john silver'?s?|wingstop|swensen'?s?|nando'?s?|poulet|stuff'?d|4\s*fingers|encik tan|maki-?san|wok hey|so pho|sanook kitchen|jinjja|crave|hajah maimunah|arnold'?s fried chicken)\b/i.test(
        item.name
      );
    const isKnownVegetarianPlace =
      /\b(vegetarian|vegan|greendot|elemen|sufood|real food|veganburg|annalakshmi|komala vilas|saravanaa bhavan|whole earth|lingzhi|lotus vegetarian|herbivore|nature cafe|gokoku)\b/i.test(
        item.name
      ) || /\b(vegetarian|vegan)\b/.test(osmCuisineLower);

    if (
      tags['diet:halal'] === 'yes' ||
      tags['diet:halal'] === 'only' ||
      isKnownMuisHalalChain
    ) {
      dietaryTags.push('Halal-certified');
    }
    if (
      tags['diet:vegetarian'] === 'yes' ||
      tags['diet:vegetarian'] === 'only' ||
      tags['diet:vegan'] === 'yes' ||
      tags['diet:vegan'] === 'only' ||
      isKnownVegetarianPlace
    ) {
      dietaryTags.push('Vegetarian options');
    }
    if (tags.takeaway === 'yes') {
      dietaryTags.push('Takeaway');
    }

    const isBudgetSpot = amenity === 'fast_food' || amenity === 'food_court';
    const budgetTiers: BudgetTier[] = isBudgetSpot
      ? ['Under S$10', 'S$10–15']
      : amenity === 'cafe'
        ? ['S$10–15', 'S$15–20']
        : ['S$10–15', 'S$15–20', 'S$20+'];

    const unitParts = [
      tags['addr:unit'] ? `#${tags['addr:unit'].replace(/^#/, '')}` : '',
      !tags['addr:unit'] && tags.level ? `Level ${tags.level}` : '',
    ].filter(Boolean);

    const streetAddress = [
      tags['addr:housenumber'],
      tags['addr:street'],
      tags['addr:postcode'] ? `Singapore ${tags['addr:postcode']}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const hours = tags.opening_hours
      ? tags.opening_hours.replace(/;/g, ' · ')
      : 'Check Google Maps for today’s hours';

    mapped.push({
      id: `osm-${item.el.type}-${item.el.id}`,
      name: displayName,
      shortName: item.name,
      subtitle: classified.subtitle,
      locationId: hub.id,
      mallName: tags['addr:place'] || hub.name,
      unit: unitParts[0] || (streetAddress ? '' : hub.area),
      baseDistanceM: item.distanceM,
      cuisines: classified.cuisines,
      foodTypes: classified.foodTypes,
      tastes: classified.tastes,
      budgetTiers,
      startingPrice: isBudgetSpot ? 8.5 : 13.0,
      priceRangeLabel: isBudgetSpot ? 'Est. S$8–14' : 'Est. S$12–22',
      summary: streetAddress
        ? `Real nearby place at ${streetAddress}. Tap Google Maps for live menu & reviews.`
        : `Real nearby ${classified.cuisines[0].toLowerCase()} dining spot around ${hub.name}.`,
      illustration: classified.illustration,
      photoUrl,
      hours,
      openHour: 10,
      closeHour: 22,
      dietaryTags: dietaryTags.length > 0 ? dietaryTags : undefined,
      rating: 0,
      reviewCount: 0,
      walkNote: streetAddress || `Near ${hub.name}, ${hub.area}`,
      reviews: [],
      menuCategories: ['Suggested Styles'],
      dishes: [
        {
          id: `osm-dish-${item.el.id}`,
          name: `${item.name} — Signature Meal`,
          category: 'Suggested Styles',
          price: isBudgetSpot ? 9.5 : 14.0,
          priceLabel: 'See live menu',
          description: `Real restaurant listed on OpenStreetMap. Check Google Maps for today’s exact dishes and prices.`,
          foodTypes: classified.foodTypes,
          tastes: classified.tastes,
          isPopular: true,
          isRecommended: true,
          illustration: classified.illustration,
          photoUrl,
        },
      ],
      dataSource: 'osm',
      coords: { lat: item.lat, lng: item.lng },
    });

    if (mapped.length >= 55) break;
  }

  osmCache.set(cacheKey, mapped);
  try {
    if (typeof sessionStorage !== 'undefined' && mapped.length > 0) {
      sessionStorage.setItem(
        `nomsie_osm_v11_${cacheKey}`,
        JSON.stringify(mapped)
      );
    }
  } catch {
    // Ignore storage quota errors
  }
  return mapped;
}
