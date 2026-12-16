import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronUp } from 'lucide-react';
import type { MenuDish, Restaurant } from '../types';

interface FullMenuScreenProps {
  restaurant: Restaurant;
  onBack: () => void;
  onChooseDish: (dish: MenuDish) => void;
  onOpenDishChoice: () => void;
}

export function FullMenuScreen({
  restaurant,
  onBack,
  onChooseDish,
  onOpenDishChoice,
}: FullMenuScreenProps) {
  const categories = restaurant.menuCategories;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [expandedDishId, setExpandedDishId] = useState<string | null>(null);

  const visibleCategories =
    selectedCategory === 'ALL' ? categories : [selectedCategory];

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
      <div className="mb-5">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B]">
          Full Menu
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {restaurant.name} · {restaurant.mallName}
        </p>
      </div>

      {/* Category Filter Segmented Control */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-[#EAE2D7] mb-6 max-w-full"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'ALL'}
          onClick={() => setSelectedCategory('ALL')}
          className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-[13px] transition-colors whitespace-nowrap ${
            selectedCategory === 'ALL'
              ? 'bg-[#F3E5E6] text-[#8E575B] font-semibold'
              : 'bg-transparent text-[#766B6B] font-medium hover:text-[#332B2B]'
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-[13px] transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#F3E5E6] text-[#8E575B] font-semibold'
                  : 'bg-transparent text-[#766B6B] font-medium hover:text-[#332B2B]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Menu Sections */}
      <div className="space-y-7 mb-8">
        {visibleCategories.map((cat) => {
          const items = restaurant.dishes.filter((d) => d.category === cat);
          if (items.length === 0) return null;

          return (
            <section key={cat}>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
                {cat}
              </h2>
              <div className="space-y-2.5">
                {items.map((dish) => {
                  const isExpanded = expandedDishId === dish.id;
                  return (
                    <div
                      key={dish.id}
                      className="rounded-2xl bg-white border border-[#EAE2D7] overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDishId(isExpanded ? null : dish.id)
                        }
                        aria-expanded={isExpanded}
                        className="w-full min-h-[64px] px-4 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-[#FDF9F1] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#332B2B]">
                            {dish.name}
                          </div>
                          <div className="inline-flex items-center gap-1 text-xs text-[#8C8080] mt-0.5">
                            <span>
                              {isExpanded ? 'Hide dish details' : 'View dish details'}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </div>
                        </div>

                        <span className="text-sm font-semibold text-[#332B2B] tabular-nums shrink-0">
                          {dish.priceLabel}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-1 border-t border-[#F2ECE2] space-y-3 bg-[#FFFDFA]">
                          <p className="text-xs sm:text-[13px] text-[#5C5252] leading-relaxed">
                            {dish.description}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-[11px] text-[#8C8080]">
                              {dish.foodTypes.join(' · ')}
                              {dish.tastes.length > 0
                                ? ` · ${dish.tastes.join(' / ')}`
                                : ''}
                              {dish.dietaryNote ? ` · ${dish.dietaryNote}` : ''}
                            </p>
                            <button
                              type="button"
                              onClick={() => onChooseDish(dish)}
                              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#B77F83] hover:bg-[#9F696D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              Choose this dish
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer note & CTA */}
      <div className="space-y-4">
        <p className="text-[11px] text-[#8C8080]">
          Online listing prices; dine-in prices may differ.
        </p>

        <button
          type="button"
          onClick={onOpenDishChoice}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)]"
        >
          Choose What to Order
        </button>
      </div>
    </div>
  );
}
