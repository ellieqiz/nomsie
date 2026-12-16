import { useState } from 'react';
import {
  CUISINE_STYLES,
  FOOD_TYPES,
  TASTE_PREFERENCES,
} from '../data/restaurants';
import type {
  CuisineStyle,
  FoodType,
  TastePreference,
} from '../types';

type PreferenceTab = 'food-type' | 'taste' | 'cuisine';

interface PreferenceFilterSectionProps {
  headingId: string;
  foodTypes: FoodType[];
  tastes: TastePreference[];
  cuisines: CuisineStyle[];
  onToggleFoodType: (ft: FoodType) => void;
  onToggleTaste: (t: TastePreference) => void;
  onToggleCuisine: (c: CuisineStyle) => void;
  onClearPreferences: () => void;
}

export function PreferenceFilterSection({
  headingId,
  foodTypes,
  tastes,
  cuisines,
  onToggleFoodType,
  onToggleTaste,
  onToggleCuisine,
  onClearPreferences,
}: PreferenceFilterSectionProps) {
  const [activeTab, setActiveTab] = useState<PreferenceTab>('food-type');
  const [limitNotice, setLimitNotice] = useState(false);

  const handleFoodTypeClick = (ft: FoodType) => {
    const alreadySelected = foodTypes.includes(ft);
    if (!alreadySelected && foodTypes.length >= 3) {
      setLimitNotice(true);
      window.setTimeout(() => setLimitNotice(false), 2200);
      return;
    }
    setLimitNotice(false);
    onToggleFoodType(ft);
  };

  const activeSummaryParts: string[] = [...foodTypes, ...tastes, ...cuisines];

  const tabs: { id: PreferenceTab; label: string; count: number }[] = [
    { id: 'food-type', label: 'Food type', count: foodTypes.length },
    { id: 'taste', label: 'Taste', count: tastes.length },
    { id: 'cuisine', label: 'Cuisine', count: cuisines.length },
  ];

  return (
    <section aria-labelledby={headingId}>
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h2 id={headingId} className="text-[12px] font-medium text-[#766B6B]">
          <span className="font-semibold text-[#5C5252]">
            02 Food Preference
          </span>{' '}
          · Choose how you’d like to filter. All optional.
        </h2>
      </div>

      {/* Unified Pill Segmented Track — clearly distinct parent level */}
      <div
        role="tablist"
        aria-label="Food preference categories"
        className="grid grid-cols-3 p-1 rounded-full bg-white border border-[#EAE2D7] mb-4"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[42px] px-3 py-2 rounded-full text-[13px] sm:text-sm transition-all duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                isActive
                  ? 'bg-[#F3E5E6] text-[#8E575B] font-semibold'
                  : 'bg-transparent text-[#766B6B] font-medium hover:text-[#332B2B]'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span
                  className={`ml-1 text-xs tabular-nums ${
                    isActive ? 'text-[#8E575B]' : 'text-[#B77F83]'
                  }`}
                >
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Child Option Grid — softer rectangular selectable tiles */}
      <div role="tabpanel" className="space-y-2.5">
        {activeTab === 'food-type' && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {FOOD_TYPES.map((ft) => {
                const selected = foodTypes.includes(ft);
                return (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => handleFoodTypeClick(ft)}
                    aria-pressed={selected}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-[13px] transition-colors duration-150 flex items-center justify-center whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                      selected
                        ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                        : 'bg-white border-[#EAE2D7] text-[#332B2B] font-medium hover:border-[#D5C9BC]'
                    }`}
                  >
                    <span className="truncate">{ft}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-xs pt-0.5">
              <span
                className={
                  limitNotice ? 'text-[#9F696D] font-medium' : 'text-[#8C8080]'
                }
              >
                {limitNotice
                  ? 'You can choose up to 3 food types.'
                  : 'Choose up to 3 food types'}
              </span>
              <span className="text-[#8C8080] tabular-nums">
                {foodTypes.length} / 3
              </span>
            </div>
          </>
        )}

        {activeTab === 'taste' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TASTE_PREFERENCES.map((taste) => {
              const selected = tastes.includes(taste);
              return (
                <button
                  key={taste}
                  type="button"
                  onClick={() => onToggleTaste(taste)}
                  aria-pressed={selected}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-[13px] transition-colors duration-150 flex items-center justify-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                    selected
                      ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                      : 'bg-white border-[#EAE2D7] text-[#332B2B] font-medium hover:border-[#D5C9BC]'
                  }`}
                >
                  <span>{taste}</span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'cuisine' && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {CUISINE_STYLES.map((cuisine) => {
              const selected = cuisines.includes(cuisine);
              return (
                <button
                  key={cuisine}
                  type="button"
                  onClick={() => onToggleCuisine(cuisine)}
                  aria-pressed={selected}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-[13px] transition-colors duration-150 flex items-center justify-center whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                    selected
                      ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B] font-semibold'
                      : 'bg-white border-[#EAE2D7] text-[#332B2B] font-medium hover:border-[#D5C9BC]'
                  }`}
                >
                  <span className="truncate">{cuisine}</span>
                </button>
              );
            })}
          </div>
        )}

        {activeSummaryParts.length > 0 && (
          <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[#766B6B]">
            <p className="truncate">
              Selected: {activeSummaryParts.join(' · ')}
            </p>
            <button
              type="button"
              onClick={onClearPreferences}
              className="text-[#9F696D] hover:text-[#332B2B] font-medium whitespace-nowrap shrink-0 underline-offset-2 hover:underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
