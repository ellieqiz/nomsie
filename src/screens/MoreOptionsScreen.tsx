import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDistance, getRestaurantDistanceM } from '../data/restaurants';
import type { Restaurant, SearchFilters } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

interface MoreOptionsScreenProps {
  restaurants: Restaurant[];
  filters: SearchFilters;
  onBack: () => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function MoreOptionsScreen({
  restaurants,
  filters,
  onBack,
  onSelectRestaurant,
}: MoreOptionsScreenProps) {
  return (
    <div className="animate-screen-enter max-w-3xl mx-auto">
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
          More Options
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          Explore more places that match your filters.
        </p>
      </div>

      {/* Count Header */}
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3 tabular-nums">
        {restaurants.length} {restaurants.length === 1 ? 'restaurant' : 'restaurants'}
      </h2>

      {/* List */}
      <div className="space-y-3 mb-8">
        {restaurants.map((restaurant) => {
          const distM = getRestaurantDistanceM(restaurant, filters.locationId);
          return (
            <button
              key={restaurant.id}
              type="button"
              onClick={() => onSelectRestaurant(restaurant)}
              className="w-full p-3.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <FoodPhoto
                    src={restaurant.photoUrl}
                    kind={restaurant.illustration}
                    crop={restaurant.photoCrop}
                    alt={restaurant.name}
                    fallbackSize="sm"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#332B2B] truncate">
                    {restaurant.name}
                  </div>
                  <div className="text-xs text-[#766B6B] mt-0.5 truncate">
                    {restaurant.mallName} · {formatDistance(distM)}
                  </div>
                  <div className="text-xs font-semibold text-[#5C5252] tabular-nums mt-1">
                    {restaurant.priceRangeLabel}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
            </button>
          );
        })}
      </div>

      {/* Secondary CTA */}
      <button
        type="button"
        onClick={onBack}
        className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
      >
        Back to Your Picks
      </button>
    </div>
  );
}
