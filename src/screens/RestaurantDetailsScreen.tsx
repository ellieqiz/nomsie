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
}: RestaurantDetailsScreenProps) {
  const [activePanel, setActivePanel] = useState<InfoPanel>(null);
  const [copied, setCopied] = useState(false);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteText, setNoteText] = useState('');
  const [noteRating, setNoteRating] = useState(5);

  const locationHub = getLocationById(restaurant.locationId);
  const openStatus = getOpenStatus(restaurant);
  const mapsUrl = getGoogleMapsDirectionsUrl(restaurant);

  const matchedDishes = getMatchingDishes(restaurant, filters);
  const popularDishes: MenuDish[] = (
    matchedDishes.length > 0
      ? matchedDishes
      : restaurant.dishes.filter((d) => d.isPopular)
  ).slice(0, 3);

  const allReviews = [...userReviews, ...restaurant.reviews];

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
      author: noteAuthor.trim() || 'You',
      rating: noteRating,
      note: trimmed,
      date: 'Just now',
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
          Back
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(restaurant.id)}
          aria-label={isFavorite ? 'Remove from saved places' : 'Save place'}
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
          {restaurant.name}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#766B6B]">
          {restaurant.mallName} · {restaurant.unit} ·{' '}
          <span className={openStatus.isOpen ? 'text-[#5A7554] font-medium' : 'text-[#8C8080]'}>
            {openStatus.label}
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
              {restaurant.subtitle}
              {restaurant.dietaryTags && restaurant.dietaryTags.length > 0 && (
                <span className="font-normal text-[#766B6B]">
                  {' '}· {restaurant.dietaryTags.join(' · ')}
                </span>
              )}
            </p>
            <p className="text-xs text-[#766B6B]">
              {restaurant.mallName} · {restaurant.unit} · {restaurant.rating.toFixed(1)} / 5 ({restaurant.reviewCount + userReviews.length} reviews)
            </p>
            <p className="text-sm font-semibold text-[#332B2B] tabular-nums pt-1">
              Online menu prices from S${restaurant.startingPrice.toFixed(2)}
            </p>
            <p className="text-[11px] text-[#8C8080]">
              Dine-in prices and availability may differ.
            </p>
          </div>

          {/* 4 Quick Action Tiles */}
          <div className="grid grid-cols-4 gap-2.5">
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
              <span className="text-[11px] font-medium">Hours</span>
            </button>

            <button
              type="button"
              onClick={onExploreFullMenu}
              className="min-h-[68px] p-2.5 rounded-2xl border border-[#EAE2D7] bg-white hover:border-[#CCA0A3] text-[#332B2B] flex flex-col items-center justify-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-[18px] h-[18px] text-[#766B6B]" strokeWidth={1.7} />
              <span className="text-[11px] font-medium">Menu</span>
            </button>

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
              <span className="text-[11px] font-medium">Reviews</span>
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
              <span className="text-[11px] font-medium">Directions</span>
            </button>
          </div>

          {/* Inline Expanded Details Panel */}
          {activePanel === 'hours' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#332B2B]">Opening Hours</p>
                <span
                  className={`text-xs font-medium ${
                    openStatus.isOpen ? 'text-[#5A7554]' : 'text-[#8C8080]'
                  }`}
                >
                  {openStatus.label}
                </span>
              </div>
              <p className="text-[#5C5252]">{restaurant.hours}</p>
              <p className="text-xs text-[#766B6B]">
                Last order typically 30 minutes before closing.
              </p>
            </div>
          )}

          {activePanel === 'reviews' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-4">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-[#332B2B]">
                  Diner Notes
                </p>
                <p className="text-xs text-[#766B6B] tabular-nums">
                  {restaurant.rating.toFixed(1)} / 5 ·{' '}
                  {restaurant.reviewCount + userReviews.length} reviews
                </p>
              </div>
              <div className="space-y-2.5 divide-y divide-[#F0EAE0]">
                {allReviews.map((rev, idx) => (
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

              {/* Add your own note */}
              <form
                onSubmit={handleSubmitNote}
                className="pt-3 border-t border-[#F0EAE0] space-y-2.5"
              >
                <p className="text-xs font-semibold text-[#332B2B]">
                  Add a personal note
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={noteAuthor}
                    onChange={(e) => setNoteAuthor(e.target.value)}
                    placeholder="Your name (optional)"
                    className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-[#FFFBF2] border border-[#EAE2D7] text-xs text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83]"
                  />
                  <select
                    aria-label="Rating"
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
                  placeholder="What did you like here?"
                  className="w-full px-3 py-2 rounded-xl bg-[#FFFBF2] border border-[#EAE2D7] text-xs text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83] resize-none"
                />
                <button
                  type="submit"
                  disabled={!noteText.trim()}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#B77F83] hover:bg-[#9F696D] disabled:opacity-45 text-white text-xs font-semibold transition-colors"
                >
                  Save Note
                </button>
              </form>
            </div>
          )}

          {activePanel === 'directions' && (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#332B2B]">
                    {restaurant.mallName} · {restaurant.unit}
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
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#766B6B]" />
                      Copy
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
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Popular Dishes + Primary CTAs */}
        <div className="space-y-5">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
              Popular dishes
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
                        {dish.name}
                      </div>
                      <div className="text-[11px] text-[#8C8080] mt-0.5">
                        Online listing price
                      </div>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#332B2B] tabular-nums shrink-0">
                    {dish.priceLabel}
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
              Explore Full Menu
            </button>

            <button
              type="button"
              onClick={() => onOpenDishChoice(popularDishes[0]?.id)}
              className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
            >
              Help Me Decide What to Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
