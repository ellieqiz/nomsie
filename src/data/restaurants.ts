import { FOOD_PHOTOS } from '../components/FoodPhoto';
import { getDataSourceSortRank } from '../services/openSingaporeData';
import { MORE_RESTAURANTS } from './moreRestaurants';
import { MALL_TOP_UP_RESTAURANTS } from './mallTopUpRestaurants';
import { FOOD_COURT_STALLS } from './foodCourtStalls';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  LocationHub,
  MenuDish,
  Restaurant,
  SearchFilters,
  TastePreference,
} from '../types';

export const FOOD_TYPES: FoodType[] = [
  'Noodles',
  'Rice',
  'Soup',
  'Hotpot',
  'Grilled',
  'Seafood',
  'Light Meals',
];

export const CUISINE_STYLES: CuisineStyle[] = [
  'Local',
  'Chinese',
  'Japanese',
  'Korean',
  'Thai',
  'Vietnamese',
  'Indian',
  'Western',
];

export const TASTE_PREFERENCES: TastePreference[] = [
  'Spicy',
  'Mild',
  'Light',
  'Rich',
];

export const BUDGET_TIERS: BudgetTier[] = [
  'Under S$10',
  'S$10–15',
  'S$15–20',
  'S$20+',
];

export const LOCATIONS: LocationHub[] = [
  {
    id: 'jurong-point',
    name: 'Jurong Point',
    address: '1 Jurong West Central 2',
    area: 'Jurong West',
    postalCode: '648886',
    region: 'west',
    lat: 1.3397,
    lng: 103.7067,
    mrtExit: 'Boon Lay MRT (EW27), Exit C · 2 min walk',
  },
  {
    id: 'westgate',
    name: 'Westgate',
    address: '3 Gateway Drive',
    area: 'Jurong East',
    postalCode: '608532',
    region: 'west',
    lat: 1.3341,
    lng: 103.7429,
    mrtExit: 'Jurong East MRT (NS1/EW24), Exit D · 3 min walk',
  },
  {
    id: 'jem',
    name: 'JEM',
    address: '50 Jurong Gateway Road',
    area: 'Jurong East',
    postalCode: '608549',
    region: 'west',
    lat: 1.3331,
    lng: 103.7436,
    mrtExit: 'Jurong East MRT (NS1/EW24), Exit B · 2 min walk',
  },
  {
    id: 'bugis-junction',
    name: 'Bugis Junction',
    address: '200 Victoria Street',
    area: 'Bugis',
    postalCode: '188021',
    region: 'central',
    lat: 1.2994,
    lng: 103.8555,
    mrtExit: 'Bugis MRT (EW12/DT14), Exit C · 1 min walk',
  },
  {
    id: 'ion-orchard',
    name: 'ION Orchard',
    address: '2 Orchard Turn',
    area: 'Orchard',
    postalCode: '238801',
    region: 'central',
    lat: 1.304,
    lng: 103.8318,
    mrtExit: 'Orchard MRT (NS22/TE14), Exit E · 1 min walk',
  },
  {
    id: 'plaza-singapura',
    name: 'Plaza Singapura',
    address: '68 Orchard Road',
    area: 'Dhoby Ghaut',
    postalCode: '238839',
    region: 'central',
    lat: 1.3007,
    lng: 103.845,
    mrtExit: 'Dhoby Ghaut MRT (NS24/NE6/CC1), Exit A · 1 min walk',
  },
  {
    id: 'tampines-mall',
    name: 'Tampines Mall',
    address: '4 Tampines Central 5',
    area: 'Tampines',
    postalCode: '529510',
    region: 'east',
    lat: 1.3525,
    lng: 103.9447,
    mrtExit: 'Tampines MRT (EW2/DT32), Exit B · 2 min walk',
  },
  {
    id: 'jewel-changi',
    name: 'Jewel Changi Airport',
    address: '78 Airport Boulevard',
    area: 'Changi',
    postalCode: '819666',
    region: 'east',
    lat: 1.3602,
    lng: 103.9898,
    mrtExit: 'Changi Airport MRT (CG2) · 5 min via link bridge',
  },
  {
    id: 'vivocity',
    name: 'VivoCity',
    address: '1 HarbourFront Walk',
    area: 'HarbourFront',
    postalCode: '098585',
    region: 'south',
    lat: 1.2644,
    lng: 103.8222,
    mrtExit: 'HarbourFront MRT (NE1/CC29), Exit E · 1 min walk',
  },
  {
    id: 'tiong-bahru-plaza',
    name: 'Tiong Bahru Plaza',
    address: '302 Tiong Bahru Road',
    area: 'Tiong Bahru',
    postalCode: '168732',
    region: 'south',
    lat: 1.2865,
    lng: 103.827,
    mrtExit: 'Tiong Bahru MRT (EW17), Exit B · 1 min walk',
  },
];

const BASE_RESTAURANTS: Restaurant[] = [
  // =========================================================================
  // WEST — JURONG POINT
  // =========================================================================
  {
    id: 'xin-yuan-ji',
    name: 'Xin Yuan Ji Fish Soup 新源记',
    shortName: 'Xin Yuan Ji',
    subtitle: 'Local fish soup',
    locationId: 'jurong-point',
    mallName: 'Jurong Point',
    unit: '#03-88/89',
    baseDistanceM: 300,
    cuisines: ['Local', 'Chinese'],
    foodTypes: ['Soup', 'Seafood', 'Light Meals'],
    tastes: ['Mild', 'Light'],
    budgetTiers: ['S$10–15', 'S$15–20'],
    startingPrice: 11.8,
    priceRangeLabel: 'S$11.80+',
    summary: 'A nearby option for a comforting fish soup meal with naturally sweet broth.',
    illustration: 'soup',
    photoUrl: FOOD_PHOTOS.soup,
    hours: 'Daily · 10:30 AM – 9:30 PM',
    openHour: 10.5,
    closeHour: 21.5,
    dietaryTags: ['No pork, no lard'],
    rating: 4.6,
    reviewCount: 418,
    walkNote: 'Level 3, JP2 wing near the central escalator.',
    reviews: [
      {
        author: 'Wei Ling',
        rating: 5,
        note: 'Clean, naturally sweet broth and generous thick slices of batang fish.',
        date: '2 days ago',
      },
      {
        author: 'Marcus T.',
        rating: 4.5,
        note: 'Fast service during weekday lunch. Fried fish soup stays crisp on top.',
        date: '1 week ago',
      },
    ],
    menuCategories: ['Fish Soup', 'Set Meals', 'Add-ons'],
    dishes: [
      {
        id: 'xyj-batang',
        name: 'Batang Sliced Fish Soup',
        category: 'Fish Soup',
        price: 11.8,
        priceLabel: 'S$11.80',
        description:
          'Fresh batang fish slices in a comforting clear broth with tofu, tomatoes, and leafy greens.',
        foodTypes: ['Soup', 'Seafood', 'Light Meals'],
        tastes: ['Mild', 'Light'],
        isPopular: true,
        isRecommended: true,
        illustration: 'soup',
        photoUrl: FOOD_PHOTOS.soup,
        dietaryNote: 'Optional evaporated milk or ginger slices',
      },
      {
        id: 'xyj-fried',
        name: 'Fried Fish Soup',
        category: 'Fish Soup',
        price: 11.8,
        priceLabel: 'S$11.80',
        description:
          'Crispy golden fish fillets served over rich milky broth with cabbage and bittergourd.',
        foodTypes: ['Soup', 'Seafood'],
        tastes: ['Mild', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'soup',
        photoUrl: FOOD_PHOTOS.soup,
        dietaryNote: 'Crisp batter softens gradually in broth',
      },
      {
        id: 'xyj-teochew',
        name: 'Teochew Batang Sliced Fish Soup',
        category: 'Fish Soup',
        price: 14.4,
        priceLabel: 'S$14.40',
        description:
          'Teochew-style clear fish soup finished with sour plum, salted vegetables, and fried shallots.',
        foodTypes: ['Soup', 'Seafood', 'Light Meals'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'seafood',
        photoUrl: FOOD_PHOTOS.soup,
        dietaryNote: 'Clear broth · no milk added',
      },
      {
        id: 'xyj-double',
        name: 'Double Fish Soup',
        category: 'Fish Soup',
        price: 14.8,
        priceLabel: 'S$14.80',
        description:
          'Both fresh sliced batang and crisp fried fish combined in one hearty steaming bowl.',
        foodTypes: ['Soup', 'Seafood'],
        tastes: ['Mild', 'Rich'],
        isRecommended: true,
        illustration: 'soup',
        photoUrl: FOOD_PHOTOS.soup,
      },
      {
        id: 'xyj-set-a',
        name: 'Set A',
        category: 'Set Meals',
        price: 22.8,
        priceLabel: 'S$22.80+',
        description: 'Soup + side + drink + rice for a complete comforting meal.',
        foodTypes: ['Soup', 'Rice', 'Seafood'],
        tastes: ['Mild', 'Light'],
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.soup,
      },
      {
        id: 'xyj-set-b',
        name: 'Set B',
        category: 'Set Meals',
        price: 24.8,
        priceLabel: 'S$24.80+',
        description: 'Double fish soup + side + drink + rice.',
        foodTypes: ['Soup', 'Rice', 'Seafood'],
        tastes: ['Mild', 'Rich'],
        illustration: 'soup',
        photoUrl: FOOD_PHOTOS.soup,
      },
      {
        id: 'xyj-addon-beehoon',
        name: 'Thick Bee Hoon Bowl',
        category: 'Add-ons',
        price: 1.6,
        priceLabel: 'S$1.60',
        description: 'Springy thick rice vermicelli to pair with any fish soup.',
        foodTypes: ['Noodles', 'Light Meals'],
        tastes: ['Light', 'Mild'],
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.light,
      },
      {
        id: 'xyj-addon-rice',
        name: 'Steamed Fragrant Rice',
        category: 'Add-ons',
        price: 1.2,
        priceLabel: 'S$1.20',
        description: 'Fluffy jasmine white rice steamed fresh.',
        foodTypes: ['Rice', 'Light Meals'],
        tastes: ['Light', 'Mild'],
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.rice,
        photoCrop: 'right',
      },
    ],
  },
  {
    id: 'xiang-xiang-hunan',
    name: 'Xiang Xiang Hunan Cuisine 湘香湖南菜',
    shortName: 'Xiang Xiang',
    subtitle: 'Wok-fired Hunan specialities',
    locationId: 'jurong-point',
    mallName: 'Jurong Point',
    unit: '#B1-46',
    baseDistanceM: 650,
    cuisines: ['Chinese'],
    foodTypes: ['Rice', 'Grilled', 'Seafood', 'Soup'],
    tastes: ['Spicy', 'Rich'],
    budgetTiers: ['S$15–20', 'S$20+'],
    startingPrice: 15.8,
    priceRangeLabel: 'S$15–20',
    summary: 'Aromatic stir-fries and smoky grilled seafood made for steamed rice.',
    illustration: 'rice',
    photoUrl: FOOD_PHOTOS.friedRice,
    photoCrop: 'right',
    hours: 'Daily · 11:00 AM – 9:30 PM',
    openHour: 11,
    closeHour: 21.5,
    rating: 4.6,
    reviewCount: 390,
    walkNote: 'Level 3, JP1 dining zone.',
    reviews: [
      {
        author: 'Alan C.',
        rating: 5,
        note: 'Stir-fried pork with green chilli goes effortlessly with Wuchang rice.',
        date: '3 days ago',
      },
    ],
    menuCategories: ['Signature Mains', 'Seafood', 'Rice'],
    dishes: [
      {
        id: 'xx-pork-rice',
        name: 'Hunan Stir-Fried Pork with Wuchang Rice',
        category: 'Signature Mains',
        price: 15.8,
        priceLabel: 'S$15.80',
        description:
          'High-heat seared Iberian pork with fragrant green chillies and garlic over steamed rice.',
        foodTypes: ['Rice', 'Grilled'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.friedRice,
        photoCrop: 'right',
      },
      {
        id: 'xx-golden-fish',
        name: 'Golden Broth Poached Seabass',
        category: 'Seafood',
        price: 21.8,
        priceLabel: 'S$21.80',
        description:
          'Tender seabass fillets simmered in tangy golden pumpkin and pickled chilli broth.',
        foodTypes: ['Seafood', 'Soup'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'seafood',
        photoUrl: FOOD_PHOTOS.soup,
      },
    ],
  },

  // =========================================================================
  // WEST — WESTGATE & JEM
  // =========================================================================
  {
    id: 'genki-sushi-westgate',
    name: 'Genki Sushi',
    shortName: 'Genki Sushi',
    subtitle: 'Fresh sushi & rice bowls',
    locationId: 'westgate',
    mallName: 'Westgate',
    unit: '#03-05',
    baseDistanceM: 250,
    cuisines: ['Japanese'],
    foodTypes: ['Rice', 'Seafood', 'Light Meals'],
    tastes: ['Light', 'Mild', 'Rich'],
    budgetTiers: ['S$10–15', 'S$15–20'],
    startingPrice: 11.2,
    priceRangeLabel: 'S$10–15',
    summary: 'Light, customizable sushi plates and warm aburi salmon donburi.',
    illustration: 'seafood',
    photoUrl: FOOD_PHOTOS.sushi,
    hours: 'Daily · 11:00 AM – 9:45 PM',
    openHour: 11,
    closeHour: 21.75,
    rating: 4.4,
    reviewCount: 510,
    walkNote: 'Level 3, north atrium overlooking the courtyard.',
    reviews: [
      {
        author: 'Grace W.',
        rating: 4.5,
        note: 'Super quick train delivery and great aburi salmon mentai.',
        date: '4 days ago',
      },
    ],
    menuCategories: ['Donburi Bowls', 'Sushi Sets'],
    dishes: [
      {
        id: 'gs-salmon-don',
        name: 'Aburi Salmon Mentai Rice Bowl',
        category: 'Donburi Bowls',
        price: 12.8,
        priceLabel: 'S$12.80',
        description:
          'Flame-torched salmon slices glazed with savoury mentaiko over warm Japanese pearl rice.',
        foodTypes: ['Rice', 'Seafood'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'seafood',
        photoUrl: FOOD_PHOTOS.sushi,
      },
      {
        id: 'gs-sushi-platter',
        name: 'Light Seasonal Nigiri Set (8 pcs)',
        category: 'Sushi Sets',
        price: 13.4,
        priceLabel: 'S$13.40',
        description:
          'Curated selection of fresh salmon, tuna, tamago, and sweet prawn nigiri.',
        foodTypes: ['Seafood', 'Light Meals'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'light',
        photoUrl: FOOD_PHOTOS.light,
      },
    ],
  },
  {
    id: 'toast-box-westgate',
    name: 'Toast Box & Local Kitchen',
    shortName: 'Toast Box',
    subtitle: 'Local noodles & light bites',
    locationId: 'westgate',
    mallName: 'Westgate',
    unit: '#02-02',
    baseDistanceM: 180,
    cuisines: ['Local'],
    foodTypes: ['Light Meals', 'Noodles', 'Rice'],
    tastes: ['Mild', 'Spicy', 'Light'],
    budgetTiers: ['Under S$10'],
    startingPrice: 7.2,
    priceRangeLabel: 'S$7–10',
    summary: 'Easy everyday comfort with mee rebus, laksa, and kaya toast.',
    illustration: 'light',
    photoUrl: FOOD_PHOTOS.kayaToast,
    hours: 'Daily · 7:30 AM – 9:00 PM',
    openHour: 7.5,
    closeHour: 21,
    rating: 4.3,
    reviewCount: 390,
    walkNote: 'Basement 1, adjacent to the main entrance.',
    reviews: [
      {
        author: 'Evelyn Y.',
        rating: 4.5,
        note: 'Mee siam and kopi-c make an effortless light lunch.',
        date: '3 days ago',
      },
    ],
    menuCategories: ['Asian Delights', 'Light Meals'],
    dishes: [
      {
        id: 'tb-meerebus',
        name: 'Traditional Mee Rebus Set',
        category: 'Asian Delights',
        price: 8.4,
        priceLabel: 'S$8.40',
        description:
          'Yellow noodles bathed in spiced sweet-potato gravy with boiled egg and green chilli.',
        foodTypes: ['Noodles'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.noodles,
      },
      {
        id: 'tb-toast-set',
        name: 'Traditional Kaya Toast & Soft Eggs',
        category: 'Light Meals',
        price: 7.2,
        priceLabel: 'S$7.20',
        description:
          'Crisp thick toast spread with pandan kaya and butter, paired with two soft-boiled eggs.',
        foodTypes: ['Light Meals'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'light',
        photoUrl: FOOD_PHOTOS.kayaToast,
      },
    ],
  },
  {
    id: 'din-tai-fung-jem',
    name: 'Din Tai Fung 鼎泰丰',
    shortName: 'Din Tai Fung',
    subtitle: 'Taiwanese noodles & steamed dumplings',
    locationId: 'jem',
    mallName: 'JEM',
    unit: '#02-07',
    baseDistanceM: 200,
    cuisines: ['Chinese'],
    foodTypes: ['Noodles', 'Rice', 'Soup', 'Light Meals'],
    tastes: ['Mild', 'Light', 'Spicy', 'Rich'],
    budgetTiers: ['S$10–15', 'S$15–20'],
    startingPrice: 12.8,
    priceRangeLabel: 'S$13–20',
    summary: 'Delicate broths, silky egg fried rice, and hand-pleated dumplings.',
    illustration: 'noodles',
    photoUrl: FOOD_PHOTOS.dimsum,
    hours: 'Daily · 11:00 AM – 9:30 PM',
    openHour: 11,
    closeHour: 21.5,
    dietaryTags: ['Vegetarian options'],
    rating: 4.7,
    reviewCount: 840,
    walkNote: 'Level 2, right off the Jurong East linkway.',
    reviews: [
      {
        author: 'Sharon L.',
        rating: 5,
        note: 'Steamed chicken soup and pork chop fried rice never miss.',
        date: '2 days ago',
      },
    ],
    menuCategories: ['Noodles & Soup', 'Fried Rice', 'Steamed Dim Sum'],
    dishes: [
      {
        id: 'dtf-noodle',
        name: 'Noodles with Minced Pork & Mushroom',
        category: 'Noodles & Soup',
        price: 15.2,
        priceLabel: 'S$15.20',
        description:
          'Smooth springy wheat noodles tossed with slow-braised savoury mushroom sauce.',
        foodTypes: ['Noodles'],
        tastes: ['Mild', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.dimsum,
      },
      {
        id: 'dtf-rice',
        name: 'Pork Chop Egg Fried Rice',
        category: 'Fried Rice',
        price: 16.8,
        priceLabel: 'S$16.80',
        description:
          'Fluffy golden egg fried rice topped with tender five-spice marinated pork chop.',
        foodTypes: ['Rice'],
        tastes: ['Mild', 'Light'],
        isPopular: true,
        isRecommended: true,
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.rice,
        photoCrop: 'right',
      },
      {
        id: 'dtf-chicken-soup',
        name: 'Steamed Chicken Soup',
        category: 'Noodles & Soup',
        price: 15.6,
        priceLabel: 'S$15.60',
        description:
          'Crystal-clear ginger chicken broth steamed for hours for gentle depth.',
        foodTypes: ['Soup', 'Light Meals'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'soup',
        photoUrl: FOOD_PHOTOS.soup,
      },
    ],
  },
  {
    id: 'beauty-in-the-pot-jem',
    name: 'Beauty in The Pot 美滋锅',
    shortName: 'Beauty in The Pot',
    subtitle: 'Nourishing collagen hotpot',
    locationId: 'westgate',
    mallName: 'Westgate',
    unit: '#03-10',
    baseDistanceM: 280,
    cuisines: ['Chinese'],
    foodTypes: ['Hotpot', 'Soup', 'Seafood'],
    tastes: ['Rich', 'Mild', 'Spicy'],
    budgetTiers: ['S$20+'],
    startingPrice: 28.0,
    priceRangeLabel: 'S$28+',
    summary: 'Signature collagen and herbal spicy hotpot with handmade pastes.',
    illustration: 'hotpot',
    photoUrl: FOOD_PHOTOS.hotpot,
    hours: 'Daily · 11:30 AM – 11:00 PM',
    openHour: 11.5,
    closeHour: 23,
    dietaryTags: ['Vegetarian options'],
    rating: 4.7,
    reviewCount: 612,
    walkNote: 'Level 3, Westgate dining wing.',
    reviews: [
      {
        author: 'Melissa K.',
        rating: 5,
        note: 'Collagen broth and ebiko prawn paste are worth every visit.',
        date: '5 days ago',
      },
    ],
    menuCategories: ['Hotpot Broths', 'Seafood & Pastes'],
    dishes: [
      {
        id: 'bitp-collagen',
        name: 'Beauty Collagen Twin Pot Set',
        category: 'Hotpot Broths',
        price: 28.0,
        priceLabel: 'S$28.00',
        description:
          'Rich collagen broth paired with spicy nourishing mala herbal pot.',
        foodTypes: ['Hotpot', 'Soup'],
        tastes: ['Rich', 'Spicy'],
        isPopular: true,
        isRecommended: true,
        illustration: 'hotpot',
        photoUrl: FOOD_PHOTOS.hotpot,
      },
      {
        id: 'bitp-prawn',
        name: 'Signature Ebiko Prawn Paste Platter',
        category: 'Seafood & Pastes',
        price: 24.5,
        priceLabel: 'S$24.50',
        description:
          'Hand-minced fresh prawn paste folded with crisp flying fish roe for simmering.',
        foodTypes: ['Hotpot', 'Seafood'],
        tastes: ['Mild', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'seafood',
        photoUrl: FOOD_PHOTOS.hotpot,
      },
    ],
  },

  // =========================================================================
  // CENTRAL — BUGIS JUNCTION, ION ORCHARD & PLAZA SINGAPURA
  // =========================================================================
  {
    id: 'so-pho-orchard',
    name: 'So Pho',
    shortName: 'So Pho',
    subtitle: 'Halal Vietnamese noodles & fresh rolls',
    locationId: 'ion-orchard',
    mallName: 'ION Orchard',
    unit: '#B3-19',
    baseDistanceM: 210,
    cuisines: ['Vietnamese'],
    foodTypes: ['Noodles', 'Soup', 'Light Meals', 'Rice'],
    tastes: ['Light', 'Mild', 'Spicy'],
    budgetTiers: ['S$10–15'],
    startingPrice: 12.2,
    priceRangeLabel: 'S$12–15',
    summary: 'Light pho bowls, summer rolls, and grilled lemongrass rice plates.',
    illustration: 'light',
    photoUrl: FOOD_PHOTOS.light,
    hours: 'Daily · 11:00 AM – 9:45 PM',
    openHour: 11,
    closeHour: 21.75,
    dietaryTags: ['Halal-certified', 'Vegetarian options'],
    rating: 4.4,
    reviewCount: 380,
    walkNote: 'Basement 3, direct MRT concourse level.',
    reviews: [
      {
        author: 'Darren F.',
        rating: 4.5,
        note: 'Refreshing summer rolls and crisp light pho after shopping.',
        date: '4 days ago',
      },
    ],
    menuCategories: ['Pho & Soup', 'Light Meals', 'Rice Plates'],
    dishes: [
      {
        id: 'sp-pho',
        name: 'Sliced Beef & Brisket Pho',
        category: 'Pho & Soup',
        price: 13.5,
        priceLabel: 'S$13.50',
        description:
          'Clear aromatic Vietnamese noodle soup with tender brisket and fresh herbs.',
        foodTypes: ['Noodles', 'Soup'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.light,
      },
      {
        id: 'sp-rolls',
        name: 'Prawn & Mango Summer Rolls Set',
        category: 'Light Meals',
        price: 12.2,
        priceLabel: 'S$12.20',
        description:
          'Translucent rice paper rolls filled with poached prawns, vermicelli, and sweet mango.',
        foodTypes: ['Light Meals', 'Seafood'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'light',
        photoUrl: FOOD_PHOTOS.light,
      },
    ],
  },
  {
    id: 'violet-oon-ion',
    name: 'Violet Oon Kitchen',
    shortName: 'Violet Oon',
    subtitle: 'Peranakan & heritage Singaporean',
    locationId: 'ion-orchard',
    mallName: 'ION Orchard',
    unit: '#03-22',
    baseDistanceM: 280,
    cuisines: ['Local'],
    foodTypes: ['Rice', 'Noodles', 'Grilled', 'Seafood'],
    tastes: ['Rich', 'Spicy', 'Mild'],
    budgetTiers: ['S$20+'],
    startingPrice: 24.0,
    priceRangeLabel: 'S$24–38',
    summary: 'Refined Peranakan classics including dry laksa, beef rendang, and satay.',
    illustration: 'rice',
    photoUrl: FOOD_PHOTOS.curry,
    photoCrop: 'left',
    hours: 'Daily · 12:00 PM – 10:00 PM',
    openHour: 12,
    closeHour: 22,
    dietaryTags: ['No pork, no lard', 'Vegetarian options'],
    rating: 4.7,
    reviewCount: 720,
    walkNote: 'Level 3, beside the art gallery atrium.',
    reviews: [
      {
        author: 'Amanda G.',
        rating: 5,
        note: 'Dry laksa with fresh prawns is deeply aromatic and beautifully plated.',
        date: '3 days ago',
      },
    ],
    menuCategories: ['Signatures', 'Noodles & Rice'],
    dishes: [
      {
        id: 'vo-dry-laksa',
        name: 'VO Signature Dry Laksa',
        category: 'Noodles & Rice',
        price: 26.0,
        priceLabel: 'S$26.00',
        description:
          'Thick rice noodles wok-tossed in rich rempah coconut gravy with tiger prawns and bean sprouts.',
        foodTypes: ['Noodles', 'Seafood'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.noodles,
      },
      {
        id: 'vo-rendang',
        name: 'Beef Rendang with Fragrant Rice',
        category: 'Signatures',
        price: 28.0,
        priceLabel: 'S$28.00',
        description:
          'Tender slow-braised beef shin caramelized in toasted coconut, kaffir lime, and lemongrass.',
        foodTypes: ['Rice'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.curry,
        photoCrop: 'left',
      },
    ],
  },
  {
    id: 'haidilao-plaza-sing',
    name: 'Haidilao Hot Pot 海底捞',
    shortName: 'Haidilao',
    subtitle: 'Customizable Sichuan & tomato hotpot',
    locationId: 'plaza-singapura',
    mallName: 'Plaza Singapura',
    unit: '#04-01',
    baseDistanceM: 240,
    cuisines: ['Chinese'],
    foodTypes: ['Hotpot', 'Soup', 'Seafood'],
    tastes: ['Spicy', 'Rich', 'Mild'],
    budgetTiers: ['S$20+'],
    startingPrice: 29.5,
    priceRangeLabel: 'S$29+',
    summary: 'Silky tomato soup, mala butter broth, and hand-pulled kung fu noodles.',
    illustration: 'hotpot',
    photoUrl: FOOD_PHOTOS.hotpot,
    hours: 'Daily · 10:30 AM – 11:30 PM',
    openHour: 10.5,
    closeHour: 23.5,
    dietaryTags: ['Vegetarian options'],
    rating: 4.8,
    reviewCount: 1120,
    walkNote: 'Level 4, main atrium escalator.',
    reviews: [
      {
        author: 'Kelvin O.',
        rating: 5,
        note: 'Tomato soup base and shrimp paste are always top-notch.',
        date: '1 day ago',
      },
    ],
    menuCategories: ['Hotpot Bases', 'Signature Platters'],
    dishes: [
      {
        id: 'hdl-twin',
        name: 'Tomato & Three-Delicacy Twin Hotpot',
        category: 'Hotpot Bases',
        price: 29.5,
        priceLabel: 'S$29.50',
        description:
          'Tangy vine-ripened tomato soup paired with rich savoury bone broth and beef platter.',
        foodTypes: ['Hotpot', 'Soup'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'hotpot',
        photoUrl: FOOD_PHOTOS.hotpot,
      },
      {
        id: 'hdl-mala',
        name: 'Sichuan Mala Seafood Hotpot Set',
        category: 'Signature Platters',
        price: 34.0,
        priceLabel: 'S$34.00',
        description:
          'Fragrant numbing peppercorn broth with tiger prawns, sliced fish, and lotus root.',
        foodTypes: ['Hotpot', 'Seafood'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'hotpot',
        photoUrl: FOOD_PHOTOS.hotpot,
      },
    ],
  },

  // =========================================================================
  // EAST — TAMPINES MALL & JEWEL CHANGI
  // =========================================================================
  {
    id: 'kam-roast-jewel',
    name: 'Kam’s Roast 甘牌烧味',
    shortName: 'Kam’s Roast',
    subtitle: 'Hong Kong roast meats & noodles',
    locationId: 'jewel-changi',
    mallName: 'Jewel Changi Airport',
    unit: '#B2-200',
    baseDistanceM: 220,
    cuisines: ['Chinese'],
    foodTypes: ['Rice', 'Noodles', 'Grilled'],
    tastes: ['Rich', 'Mild'],
    budgetTiers: ['S$15–20', 'S$20+'],
    startingPrice: 16.8,
    priceRangeLabel: 'S$16–24',
    summary: 'Michelin-heritage Hong Kong roast duck, caramelized char siu, and wanton noodles.',
    illustration: 'rice',
    photoUrl: FOOD_PHOTOS.roastDuck,
    photoCrop: 'left',
    hours: 'Daily · 11:00 AM – 10:00 PM',
    openHour: 11,
    closeHour: 22,
    rating: 4.6,
    reviewCount: 685,
    walkNote: 'Level 2, overlooking the Rain Vortex.',
    reviews: [
      {
        author: 'Victor T.',
        rating: 5,
        note: 'Toro char siu melts in the mouth and the springy egg noodles are spot on.',
        date: '2 days ago',
      },
    ],
    menuCategories: ['Roast & Rice', 'Hong Kong Noodles'],
    dishes: [
      {
        id: 'kr-duck-rice',
        name: 'Signature Roast Duck Rice',
        category: 'Roast & Rice',
        price: 16.8,
        priceLabel: 'S$16.80',
        description:
          'Crisp-skinned herb-marinated roast duck over fluffy steamed rice with plum sauce.',
        foodTypes: ['Rice', 'Grilled'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'rice',
        photoUrl: FOOD_PHOTOS.roastDuck,
        photoCrop: 'left',
      },
      {
        id: 'kr-charsiu-noodle',
        name: 'Caramelized Char Siu Wanton Noodles',
        category: 'Hong Kong Noodles',
        price: 17.5,
        priceLabel: 'S$17.50',
        description:
          'Al dente Hong Kong bamboo noodles topped with honey-glazed pork belly and shrimp wantons.',
        foodTypes: ['Noodles'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.noodles,
      },
    ],
  },
  {
    id: 'tsuta-jewel',
    name: 'Tsuta Japanese Soba Noodles 蔦',
    shortName: 'Tsuta',
    subtitle: 'Artisanal truffle shoyu ramen',
    locationId: 'jewel-changi',
    mallName: 'Jewel Changi Airport',
    unit: '#03-218',
    baseDistanceM: 250,
    cuisines: ['Japanese'],
    foodTypes: ['Noodles', 'Soup', 'Light Meals'],
    tastes: ['Light', 'Mild', 'Rich'],
    budgetTiers: ['S$15–20'],
    startingPrice: 16.5,
    priceRangeLabel: 'S$16–20',
    summary: 'Delicate dashi-layered shoyu and shio ramen with black truffle oil.',
    illustration: 'noodles',
    photoUrl: FOOD_PHOTOS.ramen,
    hours: 'Daily · 11:00 AM – 10:00 PM',
    openHour: 11,
    closeHour: 22,
    rating: 4.6,
    reviewCount: 512,
    walkNote: 'Level 2, north-west dining corridor.',
    reviews: [
      {
        author: 'Mei Fen',
        rating: 4.5,
        note: 'Light aromatic broth that feels refined rather than heavy.',
        date: '4 days ago',
      },
    ],
    menuCategories: ['Signature Ramen', 'Donburi'],
    dishes: [
      {
        id: 'ts-shoyu',
        name: 'Truffle Shoyu Soba Ramen',
        category: 'Signature Ramen',
        price: 16.5,
        priceLabel: 'S$16.50',
        description:
          'Aged soy sauce and clam-chicken dashi finished with fragrant black truffle oil.',
        foodTypes: ['Noodles', 'Soup'],
        tastes: ['Light', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.ramen,
      },
      {
        id: 'ts-tonkotsu',
        name: 'Kurobishio Creamy Tonkotsu',
        category: 'Signature Ramen',
        price: 17.8,
        priceLabel: 'S$17.80',
        description:
          'Silky emulsified pork broth with charred garlic oil and ajitama egg.',
        foodTypes: ['Noodles', 'Soup'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.ramen,
      },
    ],
  },

  // =========================================================================
  // SOUTH — VIVOCITY & TIONG BAHRU PLAZA
  // =========================================================================
  {
    id: 'le-shrimp-vivo',
    name: 'Le Shrimp Ramen 乐虾拉面',
    shortName: 'Le Shrimp Ramen',
    subtitle: 'Chinese-Japanese prawn broth ramen',
    locationId: 'vivocity',
    mallName: 'VivoCity',
    unit: '#B2-25',
    baseDistanceM: 240,
    cuisines: ['Chinese', 'Japanese'],
    foodTypes: ['Noodles', 'Soup', 'Seafood'],
    tastes: ['Rich', 'Spicy', 'Mild'],
    budgetTiers: ['S$10–15', 'S$15–20'],
    startingPrice: 13.9,
    priceRangeLabel: 'S$13–19',
    summary: 'Slow-roasted prawn shell broth paired with springy la mian and ebiko prawn paste.',
    illustration: 'noodles',
    photoUrl: FOOD_PHOTOS.prawnNoodles,
    hours: 'Daily · 11:00 AM – 9:45 PM',
    openHour: 11,
    closeHour: 21.75,
    rating: 4.6,
    reviewCount: 495,
    walkNote: 'Basement 2, beside HarbourFront MRT link.',
    reviews: [
      {
        author: 'Bryan L.',
        rating: 5,
        note: 'Deep roasted prawn umami in every spoonful — the prawn dumpling ramen is a standout.',
        date: '2 days ago',
      },
    ],
    menuCategories: ['Prawn Broth Ramen', 'Chilli Vinaigrette Noodles'],
    dishes: [
      {
        id: 'ls-trio',
        name: 'Trio Prawn Broth Ramen',
        category: 'Prawn Broth Ramen',
        price: 16.9,
        priceLabel: 'S$16.90',
        description:
          'Rich roasted sea-prawn soup loaded with poached tiger prawns, ebiko paste, and prawn dumplings.',
        foodTypes: ['Noodles', 'Soup', 'Seafood'],
        tastes: ['Rich', 'Mild'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.prawnNoodles,
      },
      {
        id: 'ls-spicy-dry',
        name: 'Chilli Vinaigrette Prawn Dumpling Noodles',
        category: 'Chilli Vinaigrette Noodles',
        price: 13.9,
        priceLabel: 'S$13.90',
        description:
          'Springy dry noodles tossed in aromatic chilli oil and black vinegar with handmade dumplings.',
        foodTypes: ['Noodles', 'Seafood'],
        tastes: ['Spicy', 'Rich'],
        isPopular: true,
        isRecommended: true,
        illustration: 'noodles',
        photoUrl: FOOD_PHOTOS.ramen,
      },
    ],
  },
];

type PhotoKey = keyof typeof FOOD_PHOTOS;

const RAW_RESTAURANTS: Restaurant[] = [
  ...BASE_RESTAURANTS,
  ...MORE_RESTAURANTS,
  ...MALL_TOP_UP_RESTAURANTS,
  ...FOOD_COURT_STALLS,
];

export const RESTAURANTS: Restaurant[] = RAW_RESTAURANTS;

export function getLocationById(id: string | null): LocationHub | undefined {
  if (!id) return undefined;
  return LOCATIONS.find((l) => l.id === id);
}

export function getActiveLocation(
  filters: Pick<SearchFilters, 'locationId' | 'customLocation'>
): LocationHub | undefined {
  if (filters.customLocation) return filters.customLocation;
  return getLocationById(filters.locationId);
}

/**
 * Computes whether a restaurant is currently open based on local time.
 */
export function getOpenStatus(restaurant: Restaurant): {
  isOpen: boolean;
  label: string;
} {
  if (restaurant.dataSource === 'osm' && restaurant.hours.startsWith('Check Google Maps')) {
    return { isOpen: true, label: 'See hours' };
  }
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  if (hour >= restaurant.openHour && hour < restaurant.closeHour) {
    if (restaurant.closeHour - hour <= 0.75) {
      return { isOpen: true, label: 'Closing soon' };
    }
    return { isOpen: true, label: 'Open now' };
  }
  return { isOpen: false, label: 'Closed now' };
}

/**
 * Returns realistic walking distance from selected location to restaurant.
 */
export function getRestaurantDistanceM(
  restaurant: Restaurant,
  selectedLocationId: string | null
): number {
  if (!selectedLocationId || restaurant.locationId === selectedLocationId) {
    return restaurant.baseDistanceM;
  }
  const selected = getLocationById(selectedLocationId);
  const restLoc = getLocationById(restaurant.locationId);
  if (!selected || !restLoc) return restaurant.baseDistanceM;
  if (selected.region === restLoc.region) {
    return restaurant.baseDistanceM + 420;
  }
  return restaurant.baseDistanceM + 2400;
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

/**
 * Builds a clean Google Maps search URL for real walking directions and live reviews.
 */
export function getGoogleMapsDirectionsUrl(restaurant: Restaurant): string {
  if (restaurant.mapsQuery) {
    const query = encodeURIComponent(restaurant.mapsQuery);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }
  const hostFoodCourtMatch = restaurant.unit.match(
    /(Malaysia Boleh!?|Food Republic|Food Opera|Kopitiam|Food Junction)/i
  );
  if (hostFoodCourtMatch) {
    const foodCourtName = hostFoodCourtMatch[1].replace(/!$/, '');
    const query = encodeURIComponent(
      `${foodCourtName} ${restaurant.mallName} Singapore`
    );
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }
  if (restaurant.coords) {
    const query = encodeURIComponent(
      `${restaurant.shortName} Singapore`
    );
    return `https://www.google.com/maps/search/?api=1&query=${query}&center=${restaurant.coords.lat},${restaurant.coords.lng}`;
  }
  const query = encodeURIComponent(
    `${restaurant.shortName} ${restaurant.mallName} Singapore`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

/**
 * Taxonomy rule: "Never recommend a dish that does not match the selected type."
 */
export function getMatchingDishes(
  restaurant: Restaurant,
  filters: SearchFilters
): MenuDish[] {
  let candidates = restaurant.dishes;

  if (filters.foodTypes.length > 0) {
    candidates = candidates.filter((dish) =>
      dish.foodTypes.some((ft) => filters.foodTypes.includes(ft))
    );
  }

  if (filters.tastes.length > 0) {
    const tasteMatches = candidates.filter((dish) =>
      dish.tastes.some((t) => filters.tastes.includes(t))
    );
    if (tasteMatches.length > 0) {
      candidates = tasteMatches;
    }
  }

  return candidates;
}

function normalizeRestaurantName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Filters & ranks curated + live OpenStreetMap + Data.gov.sg restaurants strictly for the chosen location.
 */
export function findMatchingRestaurants(
  filters: SearchFilters,
  liveRestaurants: Restaurant[] = []
): Restaurant[] {
  const selectedLoc = getActiveLocation(filters);

  // Merge curated restaurants for this hub (or curated hubs within 450m of a chosen MRT/custom pin)
  const nearbyCuratedHubIds = new Set<string>();
  if (selectedLoc) {
    nearbyCuratedHubIds.add(selectedLoc.id);
    if (selectedLoc.isCustom) {
      for (const hub of LOCATIONS) {
        const dLat = (hub.lat - selectedLoc.lat) * 111320;
        const dLng =
          (hub.lng - selectedLoc.lng) *
          111320 *
          Math.cos((selectedLoc.lat * Math.PI) / 180);
        const distM = Math.hypot(dLat, dLng);
        if (distM <= 450) {
          nearbyCuratedHubIds.add(hub.id);
        }
      }
    }
  }

  const pool: Restaurant[] = [];
  const seenNames = new Set<string>();

  for (const r of RESTAURANTS) {
    if (selectedLoc && !nearbyCuratedHubIds.has(r.locationId)) continue;
    pool.push(r);
    seenNames.add(normalizeRestaurantName(r.shortName));
  }

  for (const r of liveRestaurants) {
    if (selectedLoc && r.locationId !== selectedLoc.id) continue;
    const norm = normalizeRestaurantName(r.shortName);
    if (seenNames.has(norm)) continue;
    seenNames.add(norm);
    pool.push(r);
  }

  const filtered = pool.filter((restaurant) => {
    if (filters.foodTypes.length > 0) {
      const hasMatchingDish = restaurant.dishes.some((dish) =>
        dish.foodTypes.some((ft) => filters.foodTypes.includes(ft))
      );
      const hasMatchingFoodType = restaurant.foodTypes.some((ft) =>
        filters.foodTypes.includes(ft)
      );
      if (!hasMatchingDish && !hasMatchingFoodType) return false;
    }

    if (filters.cuisines.length > 0) {
      const cuisineMatch = restaurant.cuisines.some((c) =>
        filters.cuisines.includes(c)
      );
      if (!cuisineMatch) return false;
    }

    if (filters.tastes.length > 0) {
      const tasteMatch = restaurant.tastes.some((t) =>
        filters.tastes.includes(t)
      );
      if (!tasteMatch) return false;
    }

    if (filters.budgets.length > 0) {
      const budgetMatch = restaurant.budgetTiers.some((tier) =>
        filters.budgets.includes(tier)
      );
      if (!budgetMatch) {
        return false;
      }
    }

    return true;
  });

  // Prioritize restaurants whose PRIMARY food type matches what the user explicitly selected
  const getPrimaryFoodTypeRank = (r: Restaurant): number => {
    if (filters.foodTypes.length === 0) return 0;
    const primaryType = r.foodTypes[0];
    const primaryDishTypes = r.dishes[0]?.foodTypes ?? [];
    if (
      (primaryType && filters.foodTypes.includes(primaryType)) ||
      (primaryDishTypes[0] && filters.foodTypes.includes(primaryDishTypes[0]))
    ) {
      return 0;
    }
    return 1;
  };

  const sorted = [...filtered].sort((a, b) => {
    const rankA = getDataSourceSortRank(a);
    const rankB = getDataSourceSortRank(b);
    if (rankA !== rankB) return rankA - rankB;

    const primaryA = getPrimaryFoodTypeRank(a);
    const primaryB = getPrimaryFoodTypeRank(b);
    if (primaryA !== primaryB) return primaryA - primaryB;

    const distA = getRestaurantDistanceM(a, selectedLoc?.id ?? null);
    const distB = getRestaurantDistanceM(b, selectedLoc?.id ?? null);
    if (distA !== distB) return distA - distB;
    return b.rating - a.rating;
  });

  // When a foodType filter is active, prefer a matching dish photo from the same restaurant if available
  const foodTypePhotoKeys: Record<FoodType, PhotoKey[]> = {
    Rice: ['rice', 'chickenRice', 'donburi', 'friedRice', 'wokBox', 'roastDuck', 'bibimbap', 'curry'],
    Noodles: ['noodles', 'beefNoodles', 'prawnNoodles', 'fishballNoodles', 'chilliPanMee', 'ramen'],
    Soup: ['soup', 'bakKutTeh', 'hotpot', 'noodles', 'beefNoodles', 'prawnNoodles', 'ramen'],
    Hotpot: ['hotpot', 'bakKutTeh', 'soup'],
    Grilled: ['grilled', 'westernGrill', 'friedChicken', 'burger', 'roastDuck', 'bibimbap'],
    Seafood: ['sushi', 'grilled', 'seafood', 'prawnNoodles', 'friedChicken', 'soup'],
    'Light Meals': ['light', 'cafeBrunch', 'kayaToast', 'bakeryPastry', 'dimsum', 'sushi'],
  };

  const allowedPhotoUrls: Set<string> | null =
    filters.foodTypes.length > 0
      ? new Set<string>(
          filters.foodTypes.flatMap((ft) =>
            foodTypePhotoKeys[ft].map((k) => FOOD_PHOTOS[k])
          )
        )
      : null;

  const aligned = sorted.map((restaurant) => {
    // Keep OSM and hawker results on their exact matched photo
    if (restaurant.dataSource === 'osm' || restaurant.dataSource === 'datagov') {
      return restaurant;
    }

    if (!allowedPhotoUrls || allowedPhotoUrls.has(restaurant.photoUrl)) {
      return restaurant;
    }

    const matchingDishPhoto = restaurant.dishes.find(
      (d) =>
        d.photoUrl &&
        d.foodTypes.some((ft) => filters.foodTypes.includes(ft)) &&
        allowedPhotoUrls.has(d.photoUrl)
    )?.photoUrl;

    return matchingDishPhoto && matchingDishPhoto !== restaurant.photoUrl
      ? { ...restaurant, photoUrl: matchingDishPhoto }
      : restaurant;
  });

  // Interleave OSM results within the same distance band so identical food photos never stack back-to-back
  const curatedAndHawker = aligned.filter((r) => r.dataSource !== 'osm');
  const osmItems = aligned.filter((r) => r.dataSource === 'osm');
  if (osmItems.length <= 2) return aligned;

  const interleavedOsm: Restaurant[] = [];
  const osmPool = [...osmItems];
  while (osmPool.length > 0) {
    const prevPhoto = interleavedOsm[interleavedOsm.length - 1]?.photoUrl;
    const prev2Photo = interleavedOsm[interleavedOsm.length - 2]?.photoUrl;
    const firstDist = getRestaurantDistanceM(osmPool[0], selectedLoc?.id ?? null);

    // Prefer a restaurant within 150m of the closest remaining one whose photo differs from the last two cards
    let pickIdx = osmPool.findIndex((candidate) => {
      const d = getRestaurantDistanceM(candidate, selectedLoc?.id ?? null);
      return (
        d - firstDist <= 150 &&
        candidate.photoUrl !== prevPhoto &&
        candidate.photoUrl !== prev2Photo
      );
    });
    if (pickIdx === -1) {
      pickIdx = osmPool.findIndex((candidate) => {
        const d = getRestaurantDistanceM(candidate, selectedLoc?.id ?? null);
        return d - firstDist <= 150 && candidate.photoUrl !== prevPhoto;
      });
    }
    if (pickIdx === -1) pickIdx = 0;

    interleavedOsm.push(osmPool.splice(pickIdx, 1)[0]);
  }

  return [...curatedAndHawker, ...interleavedOsm];
}

/**
 * Nearest Singapore hub based on lat/lng coordinates.
 */
export function findNearestHub(lat: number, lng: number): LocationHub {
  let closest = LOCATIONS[0];
  let bestDist = Infinity;
  for (const hub of LOCATIONS) {
    const d = Math.hypot(hub.lat - lat, hub.lng - lng);
    if (d < bestDist) {
      bestDist = d;
      closest = hub;
    }
  }
  return closest;
}
