import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  Search,
} from 'lucide-react';
import {
  BUDGET_TIERS,
  findMatchingRestaurants,
  getActiveLocation,
} from '../data/restaurants';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  Restaurant,
  SearchFilters,
  TastePreference,
} from '../types';
import { PreferenceFilterSection } from '../components/PreferenceFilterSection';

interface EditFiltersScreenProps {
  filters: SearchFilters;
  liveRestaurants: Restaurant[];
  isLocating: boolean;
  onBack: () => void;
  onUseCurrentLocation: () => void;
  onOpenLocationPicker: () => void;
  onApplyFilters: (nextFilters: SearchFilters) => void;
}

export function EditFiltersScreen({
  filters,
  liveRestaurants,
  isLocating,
  onBack,
  onUseCurrentLocation,
  onOpenLocationPicker,
  onApplyFilters,
}: EditFiltersScreenProps) {
  const { tr, labelBudget, displayMall } = useLanguage();
  const [draft, setDraft] = useState<SearchFilters>(filters);

  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      locationId: filters.locationId,
      customLocation: filters.customLocation,
      useCurrentLocation: filters.useCurrentLocation,
    }));
  }, [filters.locationId, filters.customLocation, filters.useCurrentLocation]);

  const selectedLocation = getActiveLocation(draft);
  const draftMatchCount = useMemo(
    () => findMatchingRestaurants(draft, liveRestaurants).length,
    [draft, liveRestaurants]
  );

  const toggleFoodType = (ft: FoodType) => {
    setDraft((prev) => {
      const exists = prev.foodTypes.includes(ft);
      if (!exists && prev.foodTypes.length >= 3) return prev;
      return {
        ...prev,
        foodTypes: exists
          ? prev.foodTypes.filter((item) => item !== ft)
          : [...prev.foodTypes, ft],
      };
    });
  };

  const toggleCuisine = (c: CuisineStyle) => {
    setDraft((prev) => ({
      ...prev,
      cuisines: prev.cuisines.includes(c)
        ? prev.cuisines.filter((item) => item !== c)
        : [...prev.cuisines, c],
    }));
  };

  const toggleTaste = (t: TastePreference) => {
    setDraft((prev) => ({
      ...prev,
      tastes: prev.tastes.includes(t)
        ? prev.tastes.filter((item) => item !== t)
        : [...prev.tastes, t],
    }));
  };

  const selectBudget = (b: BudgetTier) => {
    setDraft((prev) => ({
      ...prev,
      budgets: prev.budgets.includes(b)
        ? prev.budgets.filter((item) => item !== b)
        : [...prev.budgets, b],
    }));
  };

  const clearPreferences = () => {
    setDraft((prev) => ({
      ...prev,
      foodTypes: [],
      cuisines: [],
      tastes: [],
    }));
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
          onClick={() =>
            setDraft((prev) => ({
              ...prev,
              foodTypes: [],
              cuisines: [],
              tastes: [],
              budgets: [],
            }))
          }
          className="min-h-[44px] px-2 text-xs font-medium text-[#9F696D] hover:text-[#332B2B] transition-colors"
        >
          {tr('Reset filters', '重置条件')}
        </button>
      </div>

      {/* Heading */}
      <div className="mb-7">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B] leading-tight">
          {tr('Edit Filters', '调整筛选条件')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {tr(
            'Adjust your preferences to get better picks.',
            '微调偏好，找到更合口味的推荐。'
          )}
        </p>
      </div>

      <div className="space-y-7">
        {/* 01 WHERE DO YOU WANT TO EAT? */}
        <section aria-labelledby="edit-section-location">
          <h2
            id="edit-section-location"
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
                    {draft.useCurrentLocation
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
                            draft.useCurrentLocation
                              ? tr('nearby', '附近')
                              : selectedLocation.area
                          }`
                        : tr('Tap to detect nearby area', '点击获取附近位置')}
                  </div>
                </div>
              </div>

              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  draft.locationId
                    ? 'bg-[#DCEAF3] text-[#332B2B]'
                    : 'border border-[#DDD5CA] text-transparent'
                }`}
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
                  {!draft.useCurrentLocation && selectedLocation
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

        {/* 02 Food Preference - Same Pill Segmented Control as Homepage */}
        <PreferenceFilterSection
          headingId="edit-section-preference"
          foodTypes={draft.foodTypes}
          tastes={draft.tastes}
          cuisines={draft.cuisines}
          onToggleFoodType={toggleFoodType}
          onToggleTaste={toggleTaste}
          onToggleCuisine={toggleCuisine}
          onClearPreferences={clearPreferences}
        />

        {/* 03 WHAT'S YOUR BUDGET? */}
        <section aria-labelledby="edit-section-budget">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h2
              id="edit-section-budget"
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
              const selected = draft.budgets.includes(tier);
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => selectBudget(tier)}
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

        {/* Primary CTA */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => onApplyFilters(draft)}
            className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
          >
            {draftMatchCount > 12 ? (
              tr('Show My Top 3', '查看精选 3 家')
            ) : (
              <>
                {tr('Apply Changes', '应用筛选')}{' '}
                <span className="font-normal text-white/85 tabular-nums">
                  ({draftMatchCount})
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
