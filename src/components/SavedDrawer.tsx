import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Heart,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { useLanguage } from '../i18n/LanguageContext';
import type { Restaurant, SavedDecision } from '../types';
import { FoodPhoto } from './FoodPhoto';
import { PWAInstallButton } from './PWAInstallButton';

interface UndoAction {
  label: string;
  restore: () => void;
}

interface SavedDrawerProps {
  open: boolean;
  favoriteIds: string[];
  extraRestaurants?: Restaurant[];
  recentDecisions: SavedDecision[];
  onClose: () => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onToggleFavorite: (restaurantId: string) => void;
  onMoveFavorite: (restaurantId: string, direction: 'up' | 'down') => void;
  onClearFavorites: () => void;
  onRestoreFavorites: (ids: string[]) => void;
  onRemoveDecision: (decisionId: string) => void;
  onClearDecisions: () => void;
  onRestoreDecisions: (decisions: SavedDecision[]) => void;
}

export function SavedDrawer({
  open,
  favoriteIds,
  extraRestaurants = [],
  recentDecisions,
  onClose,
  onSelectRestaurant,
  onToggleFavorite,
  onMoveFavorite,
  onClearFavorites,
  onRestoreFavorites,
  onRemoveDecision,
  onClearDecisions,
  onRestoreDecisions,
}: SavedDrawerProps) {
  const {
    tr,
    displayMall,
    displayRestaurantName,
    displayDishName,
    displayPriceLabel,
  } = useLanguage();
  const [undoAction, setUndoAction] = useState<UndoAction | null>(null);

  if (!open) return null;

  const catalog = [...RESTAURANTS, ...extraRestaurants];
  // Preserve the user's custom saved order
  const savedRestaurants = favoriteIds
    .map((id) => catalog.find((r) => r.id === id))
    .filter((r): r is Restaurant => Boolean(r));

  const handleUnsaveRestaurant = (restaurant: Restaurant) => {
    const previous = [...favoriteIds];
    onToggleFavorite(restaurant.id);
    setUndoAction({
      label: tr(
        `Removed ${displayRestaurantName(restaurant)}`,
        `已移除 ${displayRestaurantName(restaurant)}`
      ),
      restore: () => onRestoreFavorites(previous),
    });
  };

  const handleClearAllFavorites = () => {
    const previous = [...favoriteIds];
    onClearFavorites();
    setUndoAction({
      label: tr('Cleared saved places', '已清空收藏列表'),
      restore: () => onRestoreFavorites(previous),
    });
  };

  const handleDeleteDecision = (item: SavedDecision) => {
    const previous = [...recentDecisions];
    onRemoveDecision(item.id);
    setUndoAction({
      label: tr(
        `Removed ${item.dishName}`,
        `已删除 ${displayDishName(item.dishName)}`
      ),
      restore: () => onRestoreDecisions(previous),
    });
  };

  const handleClearAllDecisions = () => {
    const previous = [...recentDecisions];
    onClearDecisions();
    setUndoAction({
      label: tr('Cleared recent decisions', '已清空历史记录'),
      restore: () => onRestoreDecisions(previous),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#332B2B]/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved places and recent meals"
      onClick={() => {
        setUndoAction(null);
        onClose();
      }}
    >
      <div
        className="w-full max-w-md bg-[#FFFBF2] h-full overflow-y-auto p-6 shadow-xl border-l border-[#EAE2D7] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#332B2B]">
            {tr('Saved & Recent', '收藏与最近记录')}
          </h2>
          <button
            type="button"
            onClick={() => {
              setUndoAction(null);
              onClose();
            }}
            aria-label={tr('Close drawer', '关闭')}
            className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl inline-flex items-center justify-center text-[#766B6B] hover:bg-[#F3ECE0] hover:text-[#332B2B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inline Undo Banner */}
        {undoAction && (
          <div className="mb-5 px-3.5 py-2.5 rounded-xl bg-[#F3E5E6] border border-[#CCA0A3] flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#332B2B] truncate">
              {undoAction.label}
            </span>
            <button
              type="button"
              onClick={() => {
                undoAction.restore();
                setUndoAction(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9F696D] hover:text-[#332B2B] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {tr('Undo', '撤销')}
            </button>
          </div>
        )}

        {/* Saved Places */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B]">
              {tr(
                `Saved places (${savedRestaurants.length})`,
                `已收藏餐厅（${savedRestaurants.length}）`
              )}
            </h3>
            {savedRestaurants.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllFavorites}
                className="text-xs font-medium text-[#9F696D] hover:text-[#332B2B] transition-colors"
              >
                {tr('Clear all', '清空')}
              </button>
            )}
          </div>

          {savedRestaurants.length === 0 ? (
            <p className="text-sm text-[#766B6B] bg-white rounded-2xl border border-[#EAE2D7] p-4">
              {tr(
                'Tap the heart icon on any restaurant to save it here for later.',
                '点击餐厅详情页右上角的爱心，就能把喜欢的店收藏在这里。'
              )}
            </p>
          ) : (
            <div className="space-y-2.5">
              {savedRestaurants.map((restaurant, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === savedRestaurants.length - 1;
                return (
                  <div
                    key={restaurant.id}
                    className="p-3 rounded-2xl bg-white border border-[#EAE2D7] space-y-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setUndoAction(null);
                        onSelectRestaurant(restaurant);
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 min-w-0 text-left"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <FoodPhoto
                          src={restaurant.photoUrl}
                          kind={restaurant.illustration}
                          crop={restaurant.photoCrop}
                          alt={restaurant.name}
                          fallbackSize="sm"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#332B2B] truncate">
                          {displayRestaurantName(restaurant)}
                        </div>
                        <div className="text-xs text-[#766B6B] truncate">
                          {displayMall(restaurant.mallName)} · {displayPriceLabel(restaurant.priceRangeLabel)}
                        </div>
                      </div>
                    </button>

                    {/* Clear Mobile-Friendly Action Row: Move Up / Move Down / Unsave */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#F2ECE2]">
                      <div className="flex items-center gap-1">
                        {savedRestaurants.length > 1 && (
                          <>
                            <button
                              type="button"
                              disabled={isFirst}
                              onClick={() => onMoveFavorite(restaurant.id, 'up')}
                              aria-label={`Move ${restaurant.name} up`}
                              className="min-h-[36px] px-2.5 rounded-lg border border-[#EAE2D7] bg-[#FFFBF2] hover:border-[#CCA0A3] disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center gap-1 text-xs font-medium text-[#5C5252] transition-colors"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                              {tr('Up', '上移')}
                            </button>
                            <button
                              type="button"
                              disabled={isLast}
                              onClick={() =>
                                onMoveFavorite(restaurant.id, 'down')
                              }
                              aria-label={`Move ${restaurant.name} down`}
                              className="min-h-[36px] px-2.5 rounded-lg border border-[#EAE2D7] bg-[#FFFBF2] hover:border-[#CCA0A3] disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center gap-1 text-xs font-medium text-[#5C5252] transition-colors"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                              {tr('Down', '下移')}
                            </button>
                          </>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleUnsaveRestaurant(restaurant)}
                        aria-label={`Unsave ${restaurant.name}`}
                        className="min-h-[36px] px-3 rounded-lg bg-[#F3E5E6]/70 hover:bg-[#F3E5E6] inline-flex items-center gap-1.5 text-xs font-semibold text-[#9F696D] hover:text-[#332B2B] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {tr('Remove', '移除')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Decisions */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B]">
              {tr(
                `Recent decisions (${recentDecisions.length})`,
                `最近吃过（${recentDecisions.length}）`
              )}
            </h3>
            {recentDecisions.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllDecisions}
                className="text-xs font-medium text-[#9F696D] hover:text-[#332B2B] transition-colors"
              >
                {tr('Clear history', '清空记录')}
              </button>
            )}
          </div>

          {recentDecisions.length === 0 ? (
            <p className="text-sm text-[#766B6B] bg-white rounded-2xl border border-[#EAE2D7] p-4">
              {tr(
                'Meals you decide on will appear here so you can revisit favourites.',
                '你决定去吃的餐食会记录在这里，方便以后回味。'
              )}
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentDecisions.map((item) => {
                const rest = RESTAURANTS.find(
                  (r) => r.id === item.restaurantId
                );
                const isSaved = favoriteIds.includes(item.restaurantId);
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-white border border-[#EAE2D7] flex items-center gap-3"
                  >
                    <button
                      type="button"
                      disabled={!rest}
                      onClick={() => {
                        if (rest) {
                          setUndoAction(null);
                          onSelectRestaurant(rest);
                          onClose();
                        }
                      }}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <FoodPhoto
                          src={item.photoUrl ?? rest?.photoUrl}
                          kind={item.illustration}
                          crop={item.photoCrop ?? rest?.photoCrop}
                          alt={item.dishName}
                          fallbackSize="sm"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#332B2B] truncate">
                          {displayDishName(item.dishName)}
                        </div>
                        <div className="text-xs text-[#766B6B] truncate">
                          {displayRestaurantName(item.restaurantName)} · {displayMall(item.mallName)}
                        </div>
                        <div className="text-[11px] text-[#9E9393] tabular-nums mt-0.5">
                          {displayPriceLabel(item.priceLabel)} · {item.decidedAt}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      {rest && (
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(rest.id)}
                          aria-label={
                            isSaved
                              ? `Unsave ${rest.name}`
                              : `Save ${rest.name}`
                          }
                          aria-pressed={isSaved}
                          className="min-h-[40px] min-w-[40px] rounded-xl inline-flex items-center justify-center text-[#766B6B] hover:bg-[#F3E5E6] transition-colors"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isSaved
                                ? 'fill-[#B77F83] text-[#B77F83]'
                                : 'text-[#8C8080]'
                            }`}
                          />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteDecision(item)}
                        aria-label={`Remove ${item.dishName} from history`}
                        className="min-h-[40px] min-w-[40px] rounded-xl inline-flex items-center justify-center text-[#8C8080] hover:bg-[#F3E5E6] hover:text-[#9F696D] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <div className="mt-auto pt-6">
          <PWAInstallButton variant="row" />
        </div>
      </div>
    </div>
  );
}
