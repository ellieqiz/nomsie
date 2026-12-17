import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  MenuDish,
  Restaurant,
  TastePreference,
} from '../types';
import {
  getDisplayCategoryName,
  getDisplayDishDescription,
  getDisplayDishName,
  getDisplayHours,
  getDisplayMallName,
  getDisplayPriceLabel,
  getDisplayRestaurantName,
  getDisplayRestaurantSubtitle,
  getDisplayRestaurantSummary,
} from './catalogTranslations';

export type AppLanguage = 'en' | 'zh';

const LANG_STORAGE_KEY = 'nomsie_lang_v1';

function detectInitialLanguage(): AppLanguage {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
    if (typeof navigator !== 'undefined' && /^zh/i.test(navigator.language)) {
      return 'zh';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

const FOOD_TYPE_ZH: Record<FoodType, string> = {
  Noodles: '面食',
  Rice: '米饭',
  Soup: '汤类',
  Hotpot: '火锅',
  Grilled: '烧烤 / 扒类',
  Seafood: '海鲜',
  'Light Meals': '轻食',
};

const TASTE_ZH: Record<TastePreference, string> = {
  Spicy: '辣味',
  Mild: '温和不辣',
  Light: '清淡',
  Rich: '浓郁',
};

const CUISINE_ZH: Record<CuisineStyle, string> = {
  Local: '本地风味',
  Chinese: '中餐',
  Japanese: '日料',
  Korean: '韩餐',
  Thai: '泰餐',
  Vietnamese: '越南菜',
  Indian: '印度菜',
  Western: '西餐',
};

const BUDGET_EN: Record<BudgetTier, string> = {
  'Under S$10': '≤ $10',
  'S$10–15': '≤ $15',
  'S$15–20': '≤ $20',
  'S$20+': '> $20',
};

const BUDGET_ZH: Record<BudgetTier, string> = {
  'Under S$10': '≤ $10',
  'S$10–15': '≤ $15',
  'S$15–20': '≤ $20',
  'S$20+': '> $20',
};

const DIETARY_TAG_ZH: Record<string, string> = {
  'Halal-certified': '清真认证',
  Halal: '清真',
  'No pork, no lard': '无猪肉无猪油',
  'Food court stall': '食阁档口',
  'Hawker centre': '小贩中心',
  Vegetarian: '素食餐厅',
  'Vegetarian options': '有素食可选',
  'Vegetarian-friendly': '素食友好',
  'Inside Scarlett 思家客': '思家客超市内',
  'Mini bowls · 小碗菜': '小碗菜',
  'Data.gov.sg': '新加坡官方收录',
  Takeaway: '支持外带',
};

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
  tr: (en: string, zh: string) => string;
  labelFoodType: (ft: FoodType) => string;
  labelTaste: (t: TastePreference) => string;
  labelCuisine: (c: CuisineStyle) => string;
  labelBudget: (b: BudgetTier) => string;
  labelOpenStatus: (label: string) => string;
  labelDietaryTag: (tag: string) => string;
  displayMall: (mallName: string) => string;
  displayRestaurantName: (restaurantOrName: Restaurant | string) => string;
  displayRestaurantSubtitle: (restaurant: Restaurant) => string;
  displayRestaurantSummary: (restaurant: Restaurant) => string;
  displayDishName: (dishOrName: Pick<MenuDish, 'name'> | string) => string;
  displayDishDescription: (dish: MenuDish) => string;
  displayCategory: (category: string) => string;
  displayPriceLabel: (priceLabel: string) => string;
  displayHours: (hours: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(detectInitialLanguage);

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    setLang,
    toggleLang: () => setLang(lang === 'en' ? 'zh' : 'en'),
    tr: (en, zh) => (lang === 'zh' ? zh : en),
    labelFoodType: (ft) => (lang === 'zh' ? FOOD_TYPE_ZH[ft] ?? ft : ft),
    labelTaste: (t) => (lang === 'zh' ? TASTE_ZH[t] ?? t : t),
    labelCuisine: (c) => (lang === 'zh' ? CUISINE_ZH[c] ?? c : c),
    labelBudget: (b) =>
      lang === 'zh' ? BUDGET_ZH[b] ?? b : BUDGET_EN[b] ?? b,
    labelOpenStatus: (label) => {
      if (lang !== 'zh') return label;
      if (label === 'Open now') return '营业中';
      if (label === 'Closing soon') return '即将打烊';
      if (label === 'Closed now') return '已打烊';
      if (label === 'Check live hours') return '查看实时营业时间';
      if (label === 'Open') return '营业中';
      if (label === 'Closed') return '已打烊';
      return label;
    },
    labelDietaryTag: (tag) =>
      lang === 'zh' ? DIETARY_TAG_ZH[tag] ?? tag : tag,
    displayMall: (mallName) => getDisplayMallName(mallName, lang),
    displayRestaurantName: (target) => getDisplayRestaurantName(target, lang),
    displayRestaurantSubtitle: (restaurant) =>
      getDisplayRestaurantSubtitle(restaurant, lang),
    displayRestaurantSummary: (restaurant) =>
      getDisplayRestaurantSummary(restaurant, lang),
    displayDishName: (target) => getDisplayDishName(target, lang),
    displayDishDescription: (dish) => getDisplayDishDescription(dish, lang),
    displayCategory: (category) => getDisplayCategoryName(category, lang),
    displayPriceLabel: (priceLabel) => getDisplayPriceLabel(priceLabel, lang),
    displayHours: (hours) => getDisplayHours(hours, lang),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
