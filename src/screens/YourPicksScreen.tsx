import {
  ChevronDown,
  ChevronLeft,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  formatDistance,
  getLocationById,
  getOpenStatus,
  getRestaurantDistanceM,
} from '../data/restaurants';
import type { Restaurant, SearchFilters } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

interface YourPicksScreenProps {
  restaurants: Restaurant[];
  topPickIndex: number;
  filters: SearchFilters;
  onBack: () => void;
  onOpenEditFilters: () => void;
  onViewRestaurant: (restaurant: Restaurant) => void;
  onOpenMoreOptions: () => void;
  onRefreshPicks: () => void;
}

export function YourPicksScreen({
  restaurants,
  topPickIndex,
  filters,
  onBack,
  onOpenEditFilters,
  onViewRestaurant,
  onOpenMoreOptions,
  onRefreshPicks,
}: YourPicksScreenProps) {
  const primaryIndex = topPickIndex % restaurants.length;
  const topPick = restaurants[primaryIndex];
  const distanceM = getRestaurantDistanceM(topPick, filters.locationId);
  const openStatus = getOpenStatus(topPick);

  const secondaryPicks: Restaurant[] = [];
  for (let offset = 1; offset <= 2 && offset < restaurants.length; offset += 1) {
    secondaryPicks.push(
      restaurants[(primaryIndex + offset) % restaurants.length]
    );
  }

  const remainingCount = Math.max(
    0,
    restaurants.length - 1 - secondaryPicks.length
  );
  const activeLocation = getLocationById(filters.locationId);

  return (
    <div className="animate-screen-enter">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 min-h-[44px] -ml-2 px-2 text-sm font-medium text-[#766B6B] hover:text-[#332B2B] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <button
          type="button"
          onClick={onOpenEditFilters}
          aria-label="Edit filters"
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#332B2B] hover:bg-[#F3ECE0] transition-colors"
        >
          <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.8} />
          <span className="hidden sm:inline">Edit Filters</span>
        </button>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[#332B2B]">
          Your Picks
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          Based on your location and preferences
          {activeLocation ? ` · ${activeLocation.name}` : ''}.
        </p>
      </div>

      <div className="space-y-4">
        {/* Primary Recommendation Featured Restaurant Card */}
        <article className="rounded-3xl bg-white border border-[#EAE2D7] p-4 sm:p-5 space-y-4">
          {/* Editorial Food Photo Banner */}
          <div className="relative rounded-2xl bg-[#F7E9B9] h-52 sm:h-56 overflow-hidden">
            <FoodPhoto
              src={topPick.photoUrl}
              kind={topPick.illustration}
              crop={topPick.photoCrop}
              alt={`${topPick.name} signature dish`}
              fallbackSize="lg"
            />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#332B2B]/45 to-transparent pointer-events-none" />
            <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#FFFBF2]/95 text-[10px] font-semibold tracking-[0.06em] uppercase text-[#332B2B] shadow-xs">
              Top Pick #{primaryIndex + 1}
            </span>
          </div>

          {/* Restaurant Details */}
          <div className="space-y-1.5 px-0.5">
            <h2 className="text-xl font-bold text-[#332B2B] leading-snug">
              {topPick.name}
            </h2>
            <p className="text-xs sm:text-[13px] text-[#766B6B]">
              {topPick.subtitle} · {topPick.mallName} · {formatDistance(distanceM)} ·{' '}
              <span className={openStatus.isOpen ? 'text-[#5A7554] font-medium' : 'text-[#8C8080]'}>
                {openStatus.label}
              </span>
            </p>
            <p className="text-xs sm:text-[13px] font-semibold text-[#332B2B] tabular-nums pt-0.5">
              Online menu from S${topPick.startingPrice.toFixed(2)}
              {topPick.dietaryTags && topPick.dietaryTags.length > 0 && (
                <span className="font-normal text-[#766B6B]">
                  {' '}· {topPick.dietaryTags.join(' · ')}
                </span>
              )}
            </p>
            <p className="text-xs sm:text-[13px] text-[#766B6B] pt-0.5 leading-relaxed">
              {topPick.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onViewRestaurant(topPick)}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
          >
            View Restaurant
          </button>
        </article>

        {/* Secondary Restaurant Recommendations + More Options + Refresh */}
        <div className="space-y-4">
          {secondaryPicks.length > 0 && (
            <div className="space-y-2.5">
              <div className="px-0.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B]">
                  Also great nearby
                </span>
              </div>

              <div
                className={`grid gap-3 ${
                  secondaryPicks.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                }`}
              >
                {secondaryPicks.map((restaurant) => {
                  const secDistance = getRestaurantDistanceM(
                    restaurant,
                    filters.locationId
                  );
                  const secStatus = getOpenStatus(restaurant);
                  return (
                    <button
                      key={restaurant.id}
                      type="button"
                      onClick={() => onViewRestaurant(restaurant)}
                      className="rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] p-3 text-left transition-colors duration-150 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
                    >
                      <div className="rounded-xl overflow-hidden h-28 w-full mb-2.5">
                        <FoodPhoto
                          src={restaurant.photoUrl}
                          kind={restaurant.illustration}
                          crop={restaurant.photoCrop}
                          alt={restaurant.name}
                          fallbackSize="sm"
                        />
                      </div>
                      <span className="text-[13px] font-semibold text-[#332B2B] leading-snug line-clamp-2">
                        {restaurant.name}
                      </span>
                      <span className="text-[11px] text-[#766B6B] mt-1 line-clamp-1">
                        {restaurant.subtitle}
                      </span>
                      <span className="text-[11px] text-[#8C8080] mt-0.5 truncate">
                        {restaurant.mallName} · {formatDistance(secDistance)}
                      </span>
                      <div className="mt-auto pt-2 flex items-center justify-between gap-1 text-xs">
                        <span className="font-semibold text-[#332B2B] tabular-nums">
                          {restaurant.priceRangeLabel}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            secStatus.isOpen ? 'text-[#5A7554]' : 'text-[#8C8080]'
                          }`}
                        >
                          {secStatus.isOpen ? 'Open' : 'Closed'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Need more options? Card */}
          <button
            type="button"
            onClick={onOpenMoreOptions}
            className="w-full min-h-[60px] px-4 py-3.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
          >
            <div>
              <div className="text-sm font-semibold text-[#332B2B]">
                Need more options?
              </div>
              <div className="text-xs text-[#766B6B] mt-0.5 tabular-nums">
                {remainingCount > 0
                  ? `See ${remainingCount} more ${
                      remainingCount === 1 ? 'restaurant' : 'restaurants'
                    }`
                  : 'Browse all nearby restaurants'}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#766B6B] shrink-0" />
          </button>

          {/* Refresh Picks + Edit Filters */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={onRefreshPicks}
              disabled={restaurants.length <= 1}
              className={`w-full min-h-[48px] px-5 py-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                restaurants.length > 1
                  ? 'bg-white border-[#EAE2D7] hover:border-[#CCA0A3] text-[#332B2B]'
                  : 'bg-[#F9F3E6] border-[#EAE2D7] text-[#9E9393] cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.9} />
              Refresh Picks
            </button>

            <button
              type="button"
              onClick={onOpenEditFilters}
              className="w-full min-h-[44px] text-sm font-medium text-[#766B6B] hover:text-[#332B2B] transition-colors"
            >
              Edit Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
