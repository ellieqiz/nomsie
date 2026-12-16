import { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  Clock,
  Copy,
  ExternalLink,
  Heart,
  Navigation,
  Star,
} from 'lucide-react';
import {
  getGoogleMapsDirectionsUrl,
  getLocationById,
  getMatchingDishes,
  getOpenStatus,
} from '../data/restaurants';
import type {
  MenuDish,
  Restaurant,
  RestaurantReview,
  SearchFilters,
} from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { FoodPhoto } from '../components/FoodPhoto';

type InfoPanel = 'hours' | 'reviews' | 'directions' | null;

interface RestaurantDetailsScreenProps {
  restaurant: Restaurant;
  filters: SearchFilters;
  isFavorite: boolean;
  userReviews: RestaurantReview[];
  onAddReview: (restaurantId: string, review: RestaurantReview) => void;
  onToggleFavorite: (restaurantId: string) => void;
  onBack: () => void;
  onExploreFullMenu: () => void;
  onOpenDishChoice: (preselectedDishId?: string) => void;
  onConfirmOpenPlace?: (restaurant: Restaurant) => void;
}

export function RestaurantDetailsScreen({
  restaurant,
  filters,
  isFavorite,
  userReviews,
  onAddReview,
  onToggleFavorite,
  onBack,
  onExploreFullMenu,
  onOpenDishChoice,
  onConfirmOpenPlace,
}: RestaurantDetailsScreenProps) {
  const {
    tr,
    labelOpenStatus,
    labelDietaryTag,
    displayMall,
    displayRestaurantName,
    displayRestaurantSubtitle,
    displayRestaurantSummary,
    displayDishName,
    displayPriceLabel,
    displayHours,
  } = useLanguage();
  const [activePanel, setActivePanel] = useState<InfoPanel>(null);
  const [copied, setCopied] = useState(false);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteText, setNoteText] = useState('');
  const [noteRating, setNoteRating] = useState(5);

  const isOpenData =
    restaurant.dataSource === 'osm' || restaurant.dataSource === 'datagov';
  const locationHub = getLocationById(restaurant.locationId);
  const openStatus = getOpenStatus(restaurant);
  const mapsUrl = getGoogleMapsDirectionsUrl(restaurant);

  const matchedDishes = getMatchingDishes(restaurant, filters);
  const popularDishes: MenuDish[] = (
    matchedDishes.length > 0
      ? matchedDishes
      : restaurant.dishes.filter((d) => d.isPopular)
  ).slice(0, 3);

  // Only display genuine notes saved by the user (never static pre-seeded reviews)
  const personalNotes = userReviews;

  const togglePanel = (panel: InfoPanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  const handleCopyAddress = () => {
    const text = `${restaurant.name}, ${restaurant.mallName} ${restaurant.unit}${
      locationHub ? `, ${locationHub.address} S(${locationHub.postalCode})` : ''
    }`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed) return;
    onAddReview(restaurant.id, {
      author: noteAuthor.trim() || tr('You', '我'),
      rating: noteRating,
      note: trimmed,
      date: tr('Just now', '刚刚'),
    });
    setNoteText('');
    setNoteAuthor('');
  };

  return (
    <div className="animate-screen-enter">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-3">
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
          onClick={() => onToggleFavorite(restaurant.id)}
          aria-label={
            isFavorite
              ? tr('Remove from saved places', '取消收藏')
              : tr('Save place', '收藏这家店')
          }
          aria-pressed={isFavorite}
          className="min-h-[44px] min-w-[44px] rounded-xl inline-flex items-center justify-center text-[#766B6B] hover:bg-[#F3ECE0] transition-colors"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-[#B77F83] text-[#B77F83]' : 'text-[#766B6B]'
            }`}
            strokeWidth={1.8}
          />
        </button>
      </div>

      {/* Title & Location */}
      <div className="mb-5">
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#332B2B] leading-snug">
          {displayRestaurantName(restaurant)}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#766B6B]">
          {displayMall(restaurant.mallName)} · {restaurant.unit} ·{' '}
          <span className={openStatus.isOpen ? 'text-[#5A7554] font-medium' : 'text-[#8C8080]'}>
            {labelOpenStatus(openStatus.label)}
          </span>
        </p>
      </div>

      <div className="space-y-6">
        {/* Hero Photo + Summary + 4 Quick Tiles */}
        <div className="space-y-5">
          {/* Food Photography Hero Banner */}
          <div className="rounded-3xl overflow-hidden h-52 sm:h-64 border border-[#EAE2D7]">
            <FoodPhoto
              src={restaurant.photoUrl}
              kind={restaurant.illustration}
              crop={restaurant.photoCrop}
              alt={`${restaurant.name} dining dish`}
              fallbackSize="lg"
            />
          </div>

          {/* Info Lines */}
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#332B2B]">
              {displayRestaurantSubtitle(restaurant)}
              {restaurant.dietaryTags && restaurant.dietaryTags.length > 0 && (
                <span className="font-normal text-[#766B6B]">
                  {' '}· {restaurant.dietaryTags.map(labelDietaryTag).join(' · ')}
                </span>
              )}
            </p>
            <p className="text-xs text-[#766B6B]">
              {isOpenData
                ? `${displayMall(restaurant.mallName)}${restaurant.unit ? ` · ${restaurant.unit}` : ''} · ${
                    restaurant.dataSource === 'datagov'
                      ? tr('Official Data.gov.sg listing', '新加坡官方 Data.gov.sg 收录')
                      : tr('Live OpenStreetMap listing', 'OpenStreetMap 实时收录')
                  }`
                : `${displayMall(restaurant.mallName)} · ${restaurant.unit}`}
            </p>
            <p className="text-sm font-semibold text-[#332B2B] tabular-nums pt-1">
              {isOpenData
                ? restaurant.dataSource === 'datagov'
                  ? tr('Typical hawker meals Under S$10', '小贩中心人均 S$10 以下')
                  : tr(
                      `Typical meal ${restaurant.priceRangeLabel}`,
                      `人均参考 ${displayPriceLabel(restaurant.priceRangeLabel)}`
                    )
                : tr(
                    `Online menu prices from S$${restaurant.startingPrice.toFixed(2)}`,
                    `线上参考起价 S$${restaurant.startingPrice.toFixed(2)}`
                  )}
            </p>
            <p className="text-[11px] text-[#8C8080]">
              {isOpenData
                ? tr(
                    'Illustration photo matched by cuisine · Open Google Maps for live menu & reviews.',
                    '配图按菜系匹配 · 实时菜单与评分请点击下方 Google Maps 查看。'
                  )
                : tr(
                    'Dine-in prices and availability may differ.',
                    '堂食价格及供应情况请以门店实际为准。'
                  )}
            </p>
          </div>

          {/* Quick Action Tiles */}
          <div
            className={`grid gap-2.5 ${
              isOpenData ? 'grid-cols-3' : 'grid-cols-4'
            }`}
          >
            <button
              type="button"
              onClick={() => togglePanel('hours')}
              aria-expanded={activePanel === 'hours'}
              className={`min-h-[68px] p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-colors ${
                activePanel === 'hours'
                  ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B]'
                  : 'bg-white border-[#EAE2D7] text-[#332B2B] hover:border-[#CCA0A3]'
              }`}
            >
              <Clock className="w-[18px] h-[18px] text-[#766B6B]" strokeWidth={1.7} />
              <span className="text-[11px] font-medium">{tr('Hours', '营业时间')}</span>
            </button>

            {!isOpenData && (
              <button
                type="button"
                onClick={onExploreFullMenu}
                className="min-h-[68px] p-2.5 rounded-2xl border border-[#EAE2D7] bg-white hover:border-[#CCA0A3] text-[#332B2B] flex flex-col items-center justify-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-[18px] h-[18px] text-[#766B6B]" strokeWidth={1.7} />
                <span className="text-[11px] font-medium">{tr('Dishes', '招牌菜')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => togglePanel('reviews')}
              aria-expanded={activePanel === 'reviews'}
              className={`min-h-[68px] p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-colors ${
                activePanel === 'reviews'
                  ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B]'
                  : 'bg-white border-[#EAE2D7] text-[#332B2B] hover:border-[#CCA0A3]'
              }`}
            >
              <Star className="w-[18px] h-[18px] text-[#766B6B]" strokeWidth={1.7} />
              <span className="text-[11px] font-medium">{tr('Notes', '个人笔记')}</span>
            </button>

            <button
              type="button"
              onClick={() => togglePanel('directions')}
              aria-expanded={activePanel === 'directions'}
              className={`min-h-[68px] p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-colors ${
                activePanel === 'directions'
                  ? 'bg-[#F3E5E6] border-[#CCA0A3] text-[#332B2B]'
                  : 'bg-white border-[#EAE2D7] text-[#332B2B] hover:border-[#CCA0A3]'
              }`}
            >
              <Navigation
                className="w-[18px] h-[18px] text-[#766B6B]"
                strokeWidth={1.7}
              />
              <span className="text-[11px] font-medium">{tr('Directions', '路线')}</span>
            </button>
          </div>

          {/* Inline Expanded Details Panel */}
          {activePanel === 'hours' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#332B2B]">
                  {tr('Opening Hours', '营业时间')}
                </p>
                <span
                  className={`text-xs font-medium ${
                    openStatus.isOpen ? 'text-[#5A7554]' : 'text-[#8C8080]'
                  }`}
                >
                  {labelOpenStatus(openStatus.label)}
                </span>
              </div>
              <p className="text-[#5C5252]">{displayHours(restaurant.hours)}</p>
              <p className="text-xs text-[#766B6B]">
                {tr(
                  'Last order typically 30 minutes before closing.',
                  '通常在打烊前 30 分钟截单。'
                )}
              </p>
            </div>
          )}

          {activePanel === 'reviews' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-4">
              <p className="text-sm font-semibold text-[#332B2B]">
                {tr('Your Dining Notes', '我的用餐笔记')}
              </p>
              {personalNotes.length === 0 ? (
                <p className="text-xs text-[#766B6B]">
                  {tr(
                    'No personal notes yet. Save your own thoughts below for next time.',
                    '还没有笔记，可以在下面记录你喜欢的菜品，方便下次参考。'
                  )}
                </p>
              ) : (
                <div className="space-y-2.5 divide-y divide-[#F0EAE0]">
                  {personalNotes.map((rev, idx) => (
                    <div key={`${rev.author}-${idx}`} className="pt-2.5 first:pt-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#332B2B]">
                          {rev.author} · {rev.rating.toFixed(1)}★
                        </span>
                        <span className="text-[#8C8080]">{rev.date}</span>
                      </div>
                      <p className="text-xs text-[#5C5252] mt-1 leading-relaxed">
                        {rev.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add your own note */}
              <form
                onSubmit={handleSubmitNote}
                className="pt-3 border-t border-[#F0EAE0] space-y-2.5"
              >
                <p className="text-xs font-semibold text-[#332B2B]">
                  {tr('Add a personal note', '记一笔个人感受')}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={noteAuthor}
                    onChange={(e) => setNoteAuthor(e.target.value)}
                    placeholder={tr('Your name (optional)', '昵称（选填）')}
                    className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-[#FFFBF2] border border-[#EAE2D7] text-xs text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83]"
                  />
                  <select
                    aria-label={tr('Rating', '评分')}
                    value={noteRating}
                    onChange={(e) => setNoteRating(Number(e.target.value))}
                    className="min-h-[40px] px-2.5 py-2 rounded-xl bg-[#FFFBF2] border border-[#EAE2D7] text-xs text-[#332B2B] focus:outline-none focus:border-[#B77F83]"
                  >
                    <option value={5}>5 ★</option>
                    <option value={4.5}>4.5 ★</option>
                    <option value={4}>4 ★</option>
                    <option value={3.5}>3.5 ★</option>
                    <option value={3}>3 ★</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder={tr('What did you like here?', '哪道菜好吃？下次还想点什么？')}
                  className="w-full px-3 py-2 rounded-xl bg-[#FFFBF2] border border-[#EAE2D7] text-xs text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83] resize-none"
                />
                <button
                  type="submit"
                  disabled={!noteText.trim()}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#B77F83] hover:bg-[#9F696D] disabled:opacity-45 text-white text-xs font-semibold transition-colors"
                >
                  {tr('Save Note', '保存笔记')}
                </button>
              </form>
            </div>
          )}

          {activePanel === 'directions' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#332B2B]">
                    {displayMall(restaurant.mallName)} · {restaurant.unit}
                  </p>
                  {locationHub && (
                    <p className="text-xs text-[#766B6B] mt-0.5">
                      {locationHub.address}, Singapore {locationHub.postalCode}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EAE2D7] bg-[#FFFBF2] hover:border-[#CCA0A3] text-xs font-medium text-[#332B2B] shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9F696D]" />
                      {tr('Copied', '已复制')}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#766B6B]" />
                      {tr('Copy', '复制地址')}
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#5C5252]">{restaurant.walkNote}</p>
              {locationHub && (
                <p className="text-xs text-[#766B6B]">{locationHub.mrtExit}</p>
              )}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9F696D] hover:text-[#332B2B] transition-colors pt-0.5"
              >
                {tr('Open in Google Maps', '在 Google Maps 中打开')}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Popular Dishes + Primary CTAs */}
        {isOpenData ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#766B6B]">
                {tr('About this place', '门店简介')}
              </p>
              <p className="text-sm text-[#332B2B] leading-relaxed">
                {displayRestaurantSummary(restaurant)}
              </p>
              <p className="text-xs text-[#766B6B]">
                {restaurant.walkNote}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => onConfirmOpenPlace?.(restaurant)}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
              >
                {tr('I’ll Eat Here', '就吃这家！')}
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors inline-flex items-center justify-center gap-2"
              >
                {tr(
                  'View Live Menu & Reviews on Google Maps',
                  '在 Google Maps 查看实时菜单与评价'
                )}
                <ExternalLink className="w-4 h-4 text-[#766B6B]" />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
                {tr('Popular dishes', '人气招牌菜')}
              </h2>

              <div className="space-y-2.5">
                {popularDishes.map((dish) => (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onOpenDishChoice(dish.id)}
                    className="w-full p-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                        <FoodPhoto
                          src={dish.photoUrl ?? restaurant.photoUrl}
                          kind={dish.illustration}
                          crop={dish.photoCrop ?? restaurant.photoCrop}
                          alt={dish.name}
                          fallbackSize="sm"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#332B2B] truncate">
                          {displayDishName(dish)}
                        </div>
                        <div className="text-[11px] text-[#8C8080] mt-0.5">
                          {tr('Online listing price', '线上参考价')}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#332B2B] tabular-nums shrink-0">
                      {displayPriceLabel(dish.priceLabel)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={onExploreFullMenu}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
              >
                {tr('View Signature Dishes', '查看招牌菜列表')}
              </button>

              <button
                type="button"
                onClick={() => onOpenDishChoice(popularDishes[0]?.id)}
                className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
              >
                {tr('Help Me Decide What to Order', '帮我选一道菜')}
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-semibold text-[#9F696D] hover:text-[#332B2B] transition-colors inline-flex items-center justify-center gap-1.5"
              >
                {tr(
                  'View Live Menu & Reviews on Google Maps',
                  '在 Google Maps 查看实时菜单与评价'
                )}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
