export type FoodType =
  | 'Noodles'
  | 'Rice'
  | 'Soup'
  | 'Hotpot'
  | 'Grilled'
  | 'Seafood'
  | 'Light Meals';

export type CuisineStyle =
  | 'Local'
  | 'Chinese'
  | 'Japanese'
  | 'Korean'
  | 'Thai'
  | 'Vietnamese'
  | 'Indian'
  | 'Western';

export type TastePreference = 'Spicy' | 'Mild' | 'Light' | 'Rich';

export type BudgetTier = 'Under S$10' | 'S$10–15' | 'S$15–20' | 'S$20+';

export type ScreenId =
  | 'home'
  | 'location-picker'
  | 'your-picks'
  | 'edit-filters'
  | 'restaurant-details'
  | 'dish-recommendations'
  | 'more-options'
  | 'surprise-me'
  | 'full-menu'
  | 'no-results'
  | 'decision-confirmed';

export type IllustrationKind =
  | 'soup'
  | 'noodles'
  | 'rice'
  | 'hotpot'
  | 'grilled'
  | 'seafood'
  | 'light';

export type PhotoCrop = 'center' | 'left' | 'right';

export interface LocationHub {
  id: string;
  name: string;
  address: string;
  area: string;
  postalCode: string;
  region: 'west' | 'central' | 'east' | 'south';
  lat: number;
  lng: number;
  mrtExit: string;
  isCustom?: boolean;
}

export interface MenuDish {
  id: string;
  name: string;
  category: string;
  price: number;
  priceLabel: string;
  description: string;
  foodTypes: FoodType[];
  tastes: TastePreference[];
  isPopular?: boolean;
  isRecommended?: boolean;
  illustration: IllustrationKind;
  photoUrl?: string;
  photoCrop?: PhotoCrop;
  dietaryNote?: string;
}

export interface RestaurantReview {
  author: string;
  rating: number;
  note: string;
  date: string;
}

export type RestaurantDataSource = 'curated' | 'osm' | 'datagov';

export interface Restaurant {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  locationId: string;
  mallName: string;
  unit: string;
  baseDistanceM: number;
  cuisines: CuisineStyle[];
  foodTypes: FoodType[];
  tastes: TastePreference[];
  budgetTiers: BudgetTier[];
  startingPrice: number;
  priceRangeLabel: string;
  summary: string;
  illustration: IllustrationKind;
  photoUrl: string;
  photoCrop?: PhotoCrop;
  hours: string;
  openHour: number;
  closeHour: number;
  dietaryTags?: string[];
  rating: number;
  reviewCount: number;
  walkNote: string;
  reviews: RestaurantReview[];
  menuCategories: string[];
  dishes: MenuDish[];
  dataSource?: RestaurantDataSource;
  coords?: { lat: number; lng: number };
  mapsQuery?: string;
}

export interface SearchFilters {
  locationId: string | null;
  customLocation?: LocationHub | null;
  useCurrentLocation: boolean;
  foodTypes: FoodType[];
  cuisines: CuisineStyle[];
  tastes: TastePreference[];
  budgets: BudgetTier[];
}

export interface SavedDecision {
  id: string;
  restaurantId: string;
  restaurantName: string;
  dishId: string;
  dishName: string;
  mallName: string;
  priceLabel: string;
  illustration: IllustrationKind;
  photoUrl?: string;
  photoCrop?: PhotoCrop;
  decidedAt: string;
}
