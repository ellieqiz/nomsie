import {
  Check,
  LocateFixed,
  Search,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { BUDGET_TIERS, getActiveLocation } from '../data/restaurants';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  SearchFilters,
  TastePreference,
} from '../types';
import { PreferenceFilterSection } from '../components/PreferenceFilterSection';

interface HomeScreenProps {
  filters: SearchFilters;
  matchCount: number;
  isLocating: boolean;
  isLoadingLive?: boolean;
  onUseCurrentLocation: () => void;
  onOpenLocationPicker: () => void;
  onToggleFoodType: (ft: FoodType) => void;
  onToggleCuisine: (c: CuisineStyle) => void;
  onToggleTaste: (t: TastePreference) => void;
  onSelectBudget: (b: BudgetTier) => void;
  onClearPreferences: () => void;
  onFindFood: () => void;
  onSurpriseMe: () => void;
}

export function HomeScreen({
  filters,
  matchCount,
  isLocating,
  isLoadingLive = false,
  onUseCurrentLocation,
  onOpenLocationPicker,
  onToggleFoodType,
  onToggleCuisine,
  onToggleTaste,
  onSelectBudget,
  onClearPreferences,
  onFindFood,
  onSurpriseMe,
}: HomeScreenProps) {
  const { tr, labelBudget, displayMall } = useLanguage();
  const selectedLocation = getActiveLocation(filters);
  const canSurprise = Boolean(selectedLocation);

  return (
    <div className="animate-screen-enter">
      {/* Header Title Block */}
      <div className="mb-7">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B] leading-tight">
          {tr('What are you craving?', '今天想吃点什么？')}
        </h1>
        <p className="mt-1.5 text-sm text-[#766B6B]">
          {tr(
            'Tell us what you feel like eating today.',
            '选个大概方向，我们帮你挑出最合适的 3 家。'
          )}
        </p>
      </div>

      <div className="space-y-7">
        {/* 01 WHERE DO YOU WANT TO EAT? */}
        <section aria-labelledby="section-location">
          <h2
            id="section-location"
            className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#766B6B] mb-3"
          >
            {tr('01 Where do you want to eat?', '01 想在哪里吃？')}
          </h2>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onUseCurrentLocation}
              className="w-full min-h-[58px] px-4 py-3 rounded-2xl border bg-white border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-[#DCEAF3] text-[#332B2B] flex items-center justify-center shrink-0">
                  <LocateFixed className="w-[18px] h-[18px]" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#332B2B] truncate">
                    {filters.useCurrentLocation
                      ? tr('Use my current location', '使用当前位置')
                      : selectedLocation
                        ? displayMall(selectedLocation.name)
                        : tr('Use my current location', '使用当前位置')}
                  </div>
                  <div className="text-xs text-[#766B6B] truncate">
                    {isLocating
                      ? tr('Checking nearby area…', '正在定位附近商圈…')
                      : selectedLocation
                        ? `${displayMall(selectedLocation.name)} · ${
                            filters.useCurrentLocation
                              ? tr('nearby', '附近')
                              : selectedLocation.area
                          }`
                        : tr('Tap to detect nearby area', '点击获取附近位置')}
                  </div>
                </div>
              </div>

              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  filters.locationId
                    ? 'bg-[#DCEAF3] text-[#332B2B]'
                    : 'border border-[#DDD5CA] text-transparent'
                }`}
                aria-label={
                  filters.locationId
                    ? tr('Location selected', '已选位置')
                    : tr('Location not selected', '未选位置')
                }
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
              </span>
            </button>

            <div className="flex items-center gap-3 px-2 py-0.5">
              <div className="h-px flex-1 bg-[#EAE2D7]" />
              <span className="text-[11px] text-[#9E9393]">{tr('or', '或')}</span>
              <div className="h-px flex-1 bg-[#EAE2D7]" />
            </div>

            <button
              type="button"
              onClick={onOpenLocationPicker}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Search
                  className="w-4 h-4 text-[#9E9393] shrink-0"
                  strokeWidth={1.8}
                />
                <span className="text-sm text-[#766B6B] truncate">
                  {!filters.useCurrentLocation && selectedLocation
                    ? `${displayMall(selectedLocation.name)} · ${selectedLocation.address}`
                    : tr(
                        'Enter an area, postal code or mall',
                        '搜索新加坡区域、地铁站、商场或邮编'
                      )}
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
            </button>
          </div>
        </section>

        {/* 02 Food Preference - Pill Segmented Control + Option Tiles */}
        <PreferenceFilterSection
          headingId="section-preference"
          foodTypes={filters.foodTypes}
          tastes={filters.tastes}
          cuisines={filters.cuisines}
          onToggleFoodType={onToggleFoodType}
          onToggleTaste={onToggleTaste}
          onToggleCuisine={onToggleCuisine}
          onClearPreferences={onClearPreferences}
        />

        {/* 03 WHAT'S YOUR BUDGET? */}
        <section aria-labelledby="section-budget">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h2
              id="section-budget"
              className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#766B6B]"
            >
              {tr('03 What’s your budget?', '03 预算大概多少？')}
            </h2>
            <span className="text-[11px] text-[#9E9393]">
              {tr('Pick one or more', '可多选')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {BUDGET_TIERS.map((tier) => {
              const selected = filters.budgets.includes(tier);
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => onSelectBudget(tier)}
                  aria-pressed={selected}
                  className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-[13px] sm:text-sm tabular-nums transition-colors duration-150 flex items-center justify-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                    selected
                      ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                      : 'bg-white border-[#EAE2D7] text-[#332B2B] font-medium hover:border-[#D5C9BC]'
                  }`}
                >
                  <span>{labelBudget(tier)}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Primary & Secondary Action Buttons */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onFindFood}
            className="w-full min-h-[58px] px-5 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white transition-all duration-150 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(183,127,131,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
          >
            <span className="flex items-center gap-2 text-[15px] font-semibold leading-snug">
              <Search className="w-4 h-4" strokeWidth={2.2} />
              {matchCount > 12 ? (
                tr('Find My Top 3', '帮我挑最好的 3 家')
              ) : (
                <>
                  {tr('Find Food', '开始推荐')}
                  {matchCount > 0 && (
                    <span className="text-white/85 font-normal tabular-nums">
                      ({matchCount})
                    </span>
                  )}
                </>
              )}
            </span>
            <span className="text-[11px] text-white/85 mt-0.5">
              {isLoadingLive
                ? tr('Loading live nearby places…', '正在加载附近实时餐厅…')
                : matchCount > 12
                  ? tr(
                      'Plenty of great spots nearby · we’ll narrow it to 3',
                      '附近选择很丰富 · 我们帮你精选 3 家'
                    )
                  : matchCount > 0
                    ? tr(
                        `${matchCount} ${
                          matchCount === 1 ? 'place matches' : 'places match'
                        } · we’ll pick your best 3`,
                        `匹配到 ${matchCount} 家 · 优先展示最合适的 3 家`
                      )
                    : tr(
                        'No exact matches — tap to see quick adjustments',
                        '暂无完全匹配 — 点击查看放宽建议'
                      )}
            </span>
          </button>

          <button
            type="button"
            onClick={onSurpriseMe}
            disabled={!canSurprise}
            className={`w-full min-h-[58px] px-5 py-3.5 rounded-2xl border transition-all duration-150 flex flex-col items-center justify-center text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
              canSurprise
                ? 'bg-white border-[#EAE2D7] hover:border-[#CCA0A3] hover:bg-[#FDF9F0] active:scale-[0.99] text-[#332B2B]'
                : 'bg-[#F9F3E6] border-[#EAE2D7] text-[#9E9393] cursor-not-allowed'
            }`}
          >
            <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-snug">
              <Sparkles className="w-4 h-4 text-[#B77F83]" strokeWidth={2} />
              {tr('Surprise Me', '随便帮我选一家')}
            </span>
            <span className="text-[11px] text-[#766B6B] mt-0.5">
              {canSurprise
                ? tr('Pick a nearby place for me', '不想纠结，直接抽一家附近的')
                : tr('Select a location first to unlock', '请先选择位置')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
