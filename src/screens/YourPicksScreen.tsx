import { useMemo } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  formatDistance,
  getActiveLocation,
  getOpenStatus,
  getRestaurantDistanceM,
} from '../data/restaurants';
import { useLanguage } from '../i18n/LanguageContext';
import type { Restaurant, SearchFilters } from '../types';
import { FoodPhoto } from '../components/FoodPhoto';

export type DietaryQuickFilter = 'halal' | 'vegetarian' | null;

interface YourPicksScreenProps {
  restaurants: Restaurant[];
  topPickIndex: number;
  filters: SearchFilters;
  dietaryFilter: DietaryQuickFilter;
  onChangeDietaryFilter: (next: DietaryQuickFilter) => void;
  onBack: () => void;
  onOpenEditFilters: () => void;
  onViewRestaurant: (restaurant: Restaurant) => void;
  onOpenMoreOptions: () => void;
  onRefreshPicks: () => void;
}

export function isHalalRestaurant(r: Restaurant): boolean {
  return (r.dietaryTags ?? []).some((t) => /halal/i.test(t));
}

export function isVegetarianFriendlyRestaurant(r: Restaurant): boolean {
  if ((r.dietaryTags ?? []).some((t) => /veg/i.test(t))) return true;
  return r.dishes.some((d) =>
    /\b(vegetarian|veggie|lei cha|tofu|mushroom soup|plain prata|egg & plain prata|wheatgrass tofu)\b/i.test(
      `${d.name} ${d.description} ${d.dietaryNote ?? ''}`
    )
  );
}

export function applyDietaryQuickFilter(
  list: Restaurant[],
  dietaryFilter: DietaryQuickFilter
): Restaurant[] {
  if (dietaryFilter === 'halal') return list.filter(isHalalRestaurant);
  if (dietaryFilter === 'vegetarian') {
    return list.filter(isVegetarianFriendlyRestaurant);
  }
  return list;
}

export function YourPicksScreen({
  restaurants,
  topPickIndex,
  filters,
  dietaryFilter,
  onChangeDietaryFilter,
  onBack,
  onOpenEditFilters,
  onViewRestaurant,
  onOpenMoreOptions,
  onRefreshPicks,
}: YourPicksScreenProps) {
  const {
    tr,
    labelOpenStatus,
    labelDietaryTag,
    displayMall,
    displayRestaurantName,
    displayRestaurantSubtitle,
    displayRestaurantSummary,
    displayPriceLabel,
  } = useLanguage();

  const halalCount = useMemo(
    () => restaurants.filter(isHalalRestaurant).length,
    [restaurants]
  );
  const vegCount = useMemo(
    () => restaurants.filter(isVegetarianFriendlyRestaurant).length,
    [restaurants]
  );

  const activePool = useMemo(() => {
    const filtered = applyDietaryQuickFilter(restaurants, dietaryFilter);
    return filtered.length > 0 ? filtered : restaurants;
  }, [restaurants, dietaryFilter]);

  const isFilteredActive =
    (dietaryFilter === 'halal' && halalCount > 0) ||
    (dietaryFilter === 'vegetarian' && vegCount > 0);

  const primaryIndex = topPickIndex % activePool.length;
  const topPick = activePool[primaryIndex];
  const distanceM = getRestaurantDistanceM(topPick, filters.locationId);
  const openStatus = getOpenStatus(topPick);

  const secondaryPicks: Restaurant[] = [];
  for (let offset = 1; offset <= 2 && offset < activePool.length; offset += 1) {
    secondaryPicks.push(
      activePool[(primaryIndex + offset) % activePool.length]
    );
  }

  const remainingCount = Math.max(
    0,
    activePool.length - 1 - secondaryPicks.length
  );
  const activeLocation = getActiveLocation(filters);
  const isTopPickOpenData =
    topPick.dataSource === 'osm' || topPick.dataSource === 'datagov';

  const handleToggleDietary = (target: 'halal' | 'vegetarian') => {
    onChangeDietaryFilter(dietaryFilter === target ? null : target);
  };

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
          {tr('Back', '返回')}
        </button>

        <button
          type="button"
          onClick={onOpenEditFilters}
          aria-label={tr('Edit filters', '调整筛选')}
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#332B2B] hover:bg-[#F3ECE0] transition-colors"
        >
          <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.8} />
          <span className="hidden sm:inline">{tr('Edit Filters', '调整筛选')}</span>
        </button>
      </div>

      {/* Heading */}
      <div className="mb-4">
        <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[#332B2B]">
          {tr('Your Picks', '为你精选')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {isFilteredActive
            ? dietaryFilter === 'halal'
              ? tr(
                  `${activePool.length} Halal ${activePool.length === 1 ? 'pick' : 'picks'}`,
                  `已筛选 ${activePool.length} 家清真 Halal 餐厅`
                )
              : tr(
                  `${activePool.length} vegetarian-friendly ${activePool.length === 1 ? 'pick' : 'picks'}`,
                  `已筛选 ${activePool.length} 家素食友好餐厅`
                )
            : tr('Top 3 picks for you', '精选最合适的 3 家')}
          {activeLocation ? ` · ${displayMall(activeLocation.name)}` : ''}
        </p>
      </div>

      {/* Optional Minimal Dietary Toggles (Halal / Vegetarian only) */}
      {(halalCount > 0 || vegCount > 0) && (
        <div
          className="mb-5 flex flex-wrap items-center gap-2"
          role="group"
          aria-label={tr('Dietary preferences', '饮食偏好筛选')}
        >
          {halalCount > 0 && (
            <button
              type="button"
              onClick={() => handleToggleDietary('halal')}
              aria-pressed={dietaryFilter === 'halal'}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                dietaryFilter === 'halal'
                  ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                  : 'bg-white border-[#EAE2D7] text-[#5C5252] font-medium hover:border-[#D5C9BC]'
              }`}
            >
              {dietaryFilter === 'halal' && (
                <Check className="w-3.5 h-3.5 text-[#8E575B]" strokeWidth={2.4} />
              )}
              <span>{tr('Halal only', '仅看清真 Halal')}</span>
              <span className="text-[#8C8080] tabular-nums">({halalCount})</span>
            </button>
          )}

          {vegCount > 0 && (
            <button
              type="button"
              onClick={() => handleToggleDietary('vegetarian')}
              aria-pressed={dietaryFilter === 'vegetarian'}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                dietaryFilter === 'vegetarian'
                  ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                  : 'bg-white border-[#EAE2D7] text-[#5C5252] font-medium hover:border-[#D5C9BC]'
              }`}
            >
              {dietaryFilter === 'vegetarian' && (
                <Check className="w-3.5 h-3.5 text-[#8E575B]" strokeWidth={2.4} />
              )}
              <span>{tr('Vegetarian-friendly', '素食友好')}</span>
              <span className="text-[#8C8080] tabular-nums">({vegCount})</span>
            </button>
          )}
        </div>
      )}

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
              {tr(`Top Pick #${primaryIndex + 1}`, `首选推荐 #${primaryIndex + 1}`)}
            </span>
          </div>

          {/* Restaurant Details */}
          <div className="space-y-1.5 px-0.5">
            <h2 className="text-xl font-bold text-[#332B2B] leading-snug">
              {displayRestaurantName(topPick)}
            </h2>
            <p className="text-xs sm:text-[13px] text-[#766B6B]">
              {displayRestaurantSubtitle(topPick)} · {displayMall(topPick.mallName)} · {formatDistance(distanceM)} ·{' '}
              <span className={openStatus.isOpen ? 'text-[#5A7554] font-medium' : 'text-[#8C8080]'}>
                {labelOpenStatus(openStatus.label)}
              </span>
            </p>
            <p className="text-xs sm:text-[13px] font-semibold text-[#332B2B] tabular-nums pt-0.5">
              {isTopPickOpenData
                ? topPick.dataSource === 'datagov'
                  ? tr('Official Data.gov.sg · Under S$10', '新加坡官方小贩中心 · S$10 以下')
                  : tr(
                      `Live OpenStreetMap · ${topPick.priceRangeLabel}`,
                      `实时地图门店 · ${displayPriceLabel(topPick.priceRangeLabel)}`
                    )
                : tr(
                    `Online menu from S$${topPick.startingPrice.toFixed(2)}`,
                    `参考起价 S$${topPick.startingPrice.toFixed(2)}`
                  )}
              {topPick.dietaryTags && topPick.dietaryTags.length > 0 && (
                <span className="font-normal text-[#766B6B]">
                  {' '}· {topPick.dietaryTags.map(labelDietaryTag).join(' · ')}
                </span>
              )}
            </p>
            <p className="text-xs sm:text-[13px] text-[#766B6B] pt-0.5 leading-relaxed">
              {displayRestaurantSummary(topPick)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onViewRestaurant(topPick)}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
          >
            {tr('View Restaurant', '查看详情')}
          </button>
        </article>

        {/* Secondary Restaurant Recommendations + More Options + Refresh */}
        <div className="space-y-4">
          {secondaryPicks.length > 0 && (
            <div className="space-y-2.5">
              <div className="px-0.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B]">
                  {tr('Also great nearby', '附近也不错')}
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
                        {displayRestaurantName(restaurant)}
                      </span>
                      <span className="text-[11px] text-[#766B6B] mt-1 line-clamp-1">
                        {displayRestaurantSubtitle(restaurant)}
                      </span>
                      <span className="text-[11px] text-[#8C8080] mt-0.5 truncate">
                        {displayMall(restaurant.mallName)} · {formatDistance(secDistance)}
                      </span>
                      <div className="mt-auto pt-2 flex items-center justify-between gap-1 text-xs">
                        <span className="font-semibold text-[#332B2B] tabular-nums">
                          {displayPriceLabel(restaurant.priceRangeLabel)}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            secStatus.isOpen ? 'text-[#5A7554]' : 'text-[#8C8080]'
                          }`}
                        >
                          {labelOpenStatus(secStatus.isOpen ? 'Open' : 'Closed')}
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
                {tr('Need more options?', '想看更多选择？')}
              </div>
              <div className="text-xs text-[#766B6B] mt-0.5 tabular-nums">
                {remainingCount > 8
                  ? tr('Browse more curated spots nearby', '继续浏览附近更多推荐')
                  : remainingCount > 0
                    ? tr(
                        `See ${remainingCount} more ${
                          remainingCount === 1 ? 'spot' : 'spots'
                        }`,
                        `还有 ${remainingCount} 家附近推荐`
                      )
                    : tr('Browse all nearby spots', '浏览全部附近餐厅')}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#766B6B] shrink-0" />
          </button>

          {/* Refresh Picks + Edit Filters */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={onRefreshPicks}
              disabled={activePool.length <= 1}
              className={`w-full min-h-[48px] px-5 py-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                activePool.length > 1
                  ? 'bg-white border-[#EAE2D7] hover:border-[#CCA0A3] text-[#332B2B]'
                  : 'bg-[#F9F3E6] border-[#EAE2D7] text-[#9E9393] cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.9} />
              {tr('Show Next 3 Picks', '换一批 3 家推荐')}
            </button>

            <button
              type="button"
              onClick={onOpenEditFilters}
              className="w-full min-h-[44px] text-sm font-medium text-[#766B6B] hover:text-[#332B2B] transition-colors"
            >
              {tr('Edit Filters', '调整筛选条件')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
