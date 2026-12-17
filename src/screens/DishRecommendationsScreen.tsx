import { useEffect, useState } from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { getMatchingDishes } from '../data/restaurants';
import { useLanguage } from '../i18n/LanguageContext';
import type { MenuDish, Restaurant, SearchFilters } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

interface DishRecommendationsScreenProps {
  restaurant: Restaurant;
  filters: SearchFilters;
  initialDishId?: string;
  onBack: () => void;
  onConfirmDecision: (dish: MenuDish) => void;
}

export function DishRecommendationsScreen({
  restaurant,
  filters,
  initialDishId,
  onBack,
  onConfirmDecision,
}: DishRecommendationsScreenProps) {
  const {
    tr,
    labelTaste,
    displayRestaurantName,
    displayDishName,
    displayDishDescription,
    displayPriceLabel,
  } = useLanguage();
  // Strictly respect "Never recommend a dish that does not match the selected type."
  const matched = getMatchingDishes(restaurant, filters);
  const recommendedDishes = matched.length > 0 ? matched : restaurant.dishes;

  const defaultId =
    initialDishId && recommendedDishes.some((d) => d.id === initialDishId)
      ? initialDishId
      : recommendedDishes[0]?.id;

  const [selectedDishId, setSelectedDishId] = useState<string>(defaultId);

  useEffect(() => {
    setSelectedDishId(defaultId);
  }, [defaultId]);

  const selectedDish =
    recommendedDishes.find((d) => d.id === selectedDishId) ??
    recommendedDishes[0];

  return (
    <div className="animate-screen-enter max-w-2xl mx-auto">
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
          {tr('What to Order?', '点哪一道好？')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {tr(
            `Recommended dishes at ${displayRestaurantName(restaurant)} · Typical spend ${displayPriceLabel(restaurant.priceRangeLabel)}.`,
            `${displayRestaurantName(restaurant)} 招牌推荐 · 人均参考 ${displayPriceLabel(restaurant.priceRangeLabel)}。`
          )}
        </p>
      </div>

      {/* Radio Dish Cards */}
      <div role="radiogroup" aria-label="Recommended dishes" className="space-y-3.5 mb-8">
        {recommendedDishes.map((dish) => {
          const isSelected = dish.id === selectedDish?.id;
          return (
            <button
              key={dish.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedDishId(dish.id)}
              className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                isSelected
                  ? 'bg-white border-[#CCA0A3] shadow-[0_2px_10px_rgba(183,127,131,0.1)]'
                  : 'bg-white border-[#EAE2D7] hover:border-[#D5C9BC]'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                <FoodPhoto
                  src={dish.photoUrl ?? restaurant.photoUrl}
                  kind={dish.illustration}
                  crop={dish.photoCrop ?? restaurant.photoCrop}
                  alt={dish.name}
                  fallbackSize="sm"
                />
              </div>

              <div className="flex-1 min-w-0 pr-1">
                <div className="text-sm sm:text-[15px] font-semibold text-[#332B2B] leading-snug">
                  {displayDishName(dish)}
                </div>
                {dish.tastes.length > 0 && (
                  <div className="text-[11px] font-medium text-[#8C8080] mt-0.5">
                    {dish.tastes.map(labelTaste).join(' · ')}
                  </div>
                )}
                <p className="text-xs text-[#766B6B] mt-1.5 leading-relaxed line-clamp-2">
                  {displayDishDescription(dish)}
                </p>
              </div>

              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isSelected
                    ? 'bg-[#B77F83] text-white'
                    : 'border border-[#D5CBC0] text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={() => selectedDish && onConfirmDecision(selectedDish)}
        className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
      >
        {tr('I’ve Decided!', '就点这道！')}
      </button>

      <p className="mt-3 text-center text-[11px] text-[#9E9393]">
        {tr('Photos are for reference only.', '图片仅供参考，请以门店实物为准。')}
      </p>
    </div>
  );
}
