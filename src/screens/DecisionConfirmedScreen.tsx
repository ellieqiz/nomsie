import { Check, ChevronLeft } from 'lucide-react';
import type { MenuDish, Restaurant } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

interface DecisionConfirmedScreenProps {
  restaurant: Restaurant;
  dish: MenuDish;
  onBack: () => void;
  onBackToHome: () => void;
  onExploreMoreFood: () => void;
}

export function DecisionConfirmedScreen({
  restaurant,
  dish,
  onBack,
  onBackToHome,
  onExploreMoreFood,
}: DecisionConfirmedScreenProps) {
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
          Back
        </button>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B]">
          Decision made!
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          You’ve found something for your next meal.
        </p>
      </div>

      {/* Centered Butter Check Circle */}
      <div className="flex justify-center my-8">
        <div
          className="w-24 h-24 rounded-full bg-[#F7E9B9] flex items-center justify-center text-[#785C54]"
          aria-hidden="true"
        >
          <Check className="w-10 h-10" strokeWidth={2.4} />
        </div>
      </div>

      {/* Your Meal Choice Card */}
      <div className="mb-7">
        <h2 className="text-sm font-semibold text-[#332B2B] mb-3">
          Your meal choice
        </h2>
        <div className="p-4 rounded-2xl bg-white border border-[#EAE2D7] flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
            <FoodPhoto
              src={dish.photoUrl ?? restaurant.photoUrl}
              kind={dish.illustration}
              crop={dish.photoCrop ?? restaurant.photoCrop}
              alt={dish.name}
              fallbackSize="sm"
            />
          </div>
          <div className="min-w-0 space-y-0.5">
            <div className="text-sm sm:text-[15px] font-semibold text-[#332B2B] truncate">
              {restaurant.name}
            </div>
            <div className="text-xs sm:text-sm font-medium text-[#5C5252] truncate">
              {dish.name}
            </div>
            <div className="text-xs text-[#766B6B] truncate">
              {restaurant.mallName} · {restaurant.unit}
            </div>
            <div className="text-xs text-[#8C8080] tabular-nums pt-0.5">
              Online price {dish.priceLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Warm Closing Message */}
      <div className="mb-7">
        <h3 className="text-lg font-bold text-[#9F696D]">Enjoy your meal!</h3>
        <p className="text-xs sm:text-sm text-[#766B6B] mt-1">
          You can return to explore more options anytime.
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)]"
        >
          Back to Home
        </button>

        <button
          type="button"
          onClick={onExploreMoreFood}
          className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
        >
          Explore More Food
        </button>
      </div>
    </div>
  );
}
