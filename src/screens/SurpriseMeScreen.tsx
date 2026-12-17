import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { MenuDish, Restaurant } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

interface SurpriseMeScreenProps {
  restaurant: Restaurant;
  featuredDish: MenuDish;
  onBack: () => void;
  onViewRestaurant: (restaurant: Restaurant) => void;
  onSurpriseAgain: () => void;
}

export function SurpriseMeScreen({
  restaurant,
  featuredDish,
  onBack,
  onViewRestaurant,
  onSurpriseAgain,
}: SurpriseMeScreenProps) {
  const {
    tr,
    displayMall,
    displayRestaurantName,
    displayRestaurantSubtitle,
    displayDishName,
    displayPriceLabel,
  } = useLanguage();
  const [rolling, setRolling] = useState(false);

  const handleAgain = () => {
    setRolling(true);
    onSurpriseAgain();
    window.setTimeout(() => setRolling(false), 240);
  };

  return (
    <div className="animate-screen-enter max-w-xl mx-auto">
      {/* Top Bar */}
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 min-h-[44px] -ml-2 px-2 text-sm font-medium text-[#766B6B] hover:text-[#332B2B] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          {tr('Back', '返回')}
        </button>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B]">
          {tr('Surprise Me!', '今日灵感推荐')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {tr(
            'A little inspiration for your next meal.',
            '不想纠结？给你抽一家附近的好选择。'
          )}
        </p>
      </div>

      {/* Decorative Butter Star Badge */}
      <div className="flex justify-center my-5">
        <div
          className={`w-20 h-20 rounded-full bg-[#F7E9B9] flex items-center justify-center transition-transform duration-300 ${
            rolling ? 'scale-90 rotate-45' : 'scale-100 rotate-0'
          }`}
          aria-hidden="true"
        >
          <svg width="30" height="30" viewBox="0 0 34 34" fill="none">
            <path
              d="M17 3L20.4 13.6L31 17L20.4 20.4L17 31L13.6 20.4L3 17L13.6 13.6L17 3Z"
              fill="#B77F83"
            />
          </svg>
        </div>
      </div>

      {/* Today's Pick Card */}
      <div className="rounded-3xl bg-white border border-[#EAE2D7] overflow-hidden mb-6">
        <div
          className={`h-48 overflow-hidden transition-opacity duration-200 ${
            rolling ? 'opacity-60' : 'opacity-100'
          }`}
        >
          <FoodPhoto
            src={featuredDish.photoUrl ?? restaurant.photoUrl}
            kind={featuredDish.illustration}
            crop={featuredDish.photoCrop ?? restaurant.photoCrop}
            alt={`${featuredDish.name} at ${restaurant.name}`}
            fallbackSize="lg"
          />
        </div>
        <div className="p-5 space-y-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8C8080]">
            {tr('Today’s pick', '今日抽签')}
          </p>
          <h2 className="text-lg font-bold text-[#332B2B] leading-snug">
            {displayRestaurantName(restaurant)}
          </h2>
          <p className="text-sm text-[#5C5252]">
            {restaurant.dataSource === 'osm' ||
            restaurant.dataSource === 'datagov'
              ? displayRestaurantSubtitle(restaurant)
              : displayDishName(featuredDish)}
          </p>
          <p className="text-xs text-[#766B6B] tabular-nums pt-0.5">
            {displayMall(restaurant.mallName)} ·{' '}
            {restaurant.dataSource === 'datagov'
              ? tr('Official Data.gov.sg · ≤ $10', '官方小贩中心 · ≤ $10')
              : restaurant.dataSource === 'osm'
                ? tr('Live OpenStreetMap', '实时地图门店')
                : tr(
                    `Typical spend ${displayPriceLabel(restaurant.priceRangeLabel)}`,
                    `人均参考 ${displayPriceLabel(restaurant.priceRangeLabel)}`
                  )}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onViewRestaurant(restaurant)}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
        >
          {tr('View Restaurant', '查看这家餐厅')}
        </button>

        <button
          type="button"
          onClick={handleAgain}
          className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
        >
          {tr('Surprise Me Again', '再抽一家')}
        </button>
      </div>
    </div>
  );
}
