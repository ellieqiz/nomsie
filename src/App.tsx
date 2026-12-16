/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Heart } from 'lucide-react';
import {
  BUDGET_TIERS,
  RESTAURANTS,
  findMatchingRestaurants,
  findNearestHub,
  getMatchingDishes,
} from './data/restaurants';
import type {
  BudgetTier,
  CuisineStyle,
  FoodType,
  MenuDish,
  Restaurant,
  RestaurantReview,
  SavedDecision,
  ScreenId,
  SearchFilters,
  TastePreference,
} from './types';
import { HomeScreen } from './screens/HomeScreen';
import { LocationPickerScreen } from './screens/LocationPickerScreen';
import { YourPicksScreen } from './screens/YourPicksScreen';
import { EditFiltersScreen } from './screens/EditFiltersScreen';
import { RestaurantDetailsScreen } from './screens/RestaurantDetailsScreen';
import { DishRecommendationsScreen } from './screens/DishRecommendationsScreen';
import { MoreOptionsScreen } from './screens/MoreOptionsScreen';
import { SurpriseMeScreen } from './screens/SurpriseMeScreen';
import { FullMenuScreen } from './screens/FullMenuScreen';
import { NoResultsScreen } from './screens/NoResultsScreen';
import { DecisionConfirmedScreen } from './screens/DecisionConfirmedScreen';
import { SavedDrawer } from './components/SavedDrawer';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

const FAVORITES_KEY = 'what_to_eat_favorites_v1';
const DECISIONS_KEY = 'what_to_eat_decisions_v1';
const REVIEWS_KEY = 'nomsie_reviews_v1';

const DEFAULT_FILTERS: SearchFilters = {
  locationId: 'jurong-point',
  useCurrentLocation: true,
  foodTypes: [],
  cuisines: [],
  tastes: [],
  budget: 'S$10–15',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screenStack, setScreenStack] = useState<ScreenId[]>(['home']);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [isLocating, setIsLocating] = useState(false);

  const [topPickIndex, setTopPickIndex] = useState(0);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>(
    RESTAURANTS[0].id
  );
  const [preselectedDishId, setPreselectedDishId] = useState<
    string | undefined
  >(undefined);
  const [decidedDish, setDecidedDish] = useState<MenuDish>(
    RESTAURANTS[0].dishes[0]
  );

  // Surprise Me state
  const [surpriseRestaurantId, setSurpriseRestaurantId] = useState<string>(
    RESTAURANTS[0].id
  );

  // Local persistence for saved places and meal history
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadJson<string[]>(FAVORITES_KEY, [])
  );
  const [recentDecisions, setRecentDecisions] = useState<SavedDecision[]>(() =>
    loadJson<SavedDecision[]>(DECISIONS_KEY, [])
  );
  const [userReviewsMap, setUserReviewsMap] = useState<
    Record<string, RestaurantReview[]>
  >(() => loadJson<Record<string, RestaurantReview[]>>(REVIEWS_KEY, {}));
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const currentScreen = screenStack[screenStack.length - 1];

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DECISIONS_KEY,
        JSON.stringify(recentDecisions)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [recentDecisions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(userReviewsMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [userReviewsMap]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  const matchingRestaurants = useMemo(
    () => findMatchingRestaurants(filters),
    [filters]
  );

  const selectedRestaurant =
    RESTAURANTS.find((r) => r.id === selectedRestaurantId) ?? RESTAURANTS[0];

  const surpriseRestaurant =
    RESTAURANTS.find((r) => r.id === surpriseRestaurantId) ?? RESTAURANTS[0];

  const surpriseFeaturedDish = useMemo(() => {
    const matched = getMatchingDishes(surpriseRestaurant, filters);
    return matched[0] ?? surpriseRestaurant.dishes[0];
  }, [surpriseRestaurant, filters]);

  const navigate = (next: ScreenId) => {
    setScreenStack((prev) =>
      prev[prev.length - 1] === next ? prev : [...prev, next]
    );
  };

  const goBack = () => {
    setScreenStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
  };

  const goHome = () => {
    setScreenStack(['home']);
  };

  const runSearchWithFilters = (
    nextFilters: SearchFilters,
    replaceCurrent = false
  ) => {
    setFilters(nextFilters);
    setTopPickIndex(0);
    const results = findMatchingRestaurants(nextFilters);
    const target: ScreenId = results.length > 0 ? 'your-picks' : 'no-results';
    if (replaceCurrent) {
      setScreenStack(['home', target]);
    } else {
      navigate(target);
    }
  };

  const handleDetectCurrentLocation = () => {
    setIsLocating(true);
    if (!('geolocation' in navigator)) {
      setFilters((prev) => ({
        ...prev,
        locationId: 'jurong-point',
        useCurrentLocation: true,
      }));
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestHub(
          pos.coords.latitude,
          pos.coords.longitude
        );
        setFilters((prev) => ({
          ...prev,
          locationId: nearest.id,
          useCurrentLocation: true,
        }));
        setIsLocating(false);
      },
      () => {
        setFilters((prev) => ({
          ...prev,
          locationId: 'jurong-point',
          useCurrentLocation: true,
        }));
        setIsLocating(false);
      },
      { timeout: 3500 }
    );
  };

  const handleToggleFoodType = (ft: FoodType) => {
    setFilters((prev) => {
      const exists = prev.foodTypes.includes(ft);
      if (exists) {
        return {
          ...prev,
          foodTypes: prev.foodTypes.filter((item) => item !== ft),
        };
      }
      if (prev.foodTypes.length >= 3) return prev;
      return { ...prev, foodTypes: [...prev.foodTypes, ft] };
    });
  };

  const handleToggleCuisine = (c: CuisineStyle) => {
    setFilters((prev) => ({
      ...prev,
      cuisines: prev.cuisines.includes(c)
        ? prev.cuisines.filter((item) => item !== c)
        : [...prev.cuisines, c],
    }));
  };

  const handleToggleTaste = (t: TastePreference) => {
    setFilters((prev) => ({
      ...prev,
      tastes: prev.tastes.includes(t)
        ? prev.tastes.filter((item) => item !== t)
        : [...prev.tastes, t],
    }));
  };

  const handleSelectBudget = (b: BudgetTier) => {
    setFilters((prev) => ({
      ...prev,
      budget: prev.budget === b ? null : b,
    }));
  };

  const handleClearPreferences = () => {
    setFilters((prev) => ({
      ...prev,
      foodTypes: [],
      cuisines: [],
      tastes: [],
    }));
  };

  const pickSurprisePool = (activeFilters: SearchFilters): Restaurant[] => {
    // First try matching exact filters; if none, broaden to location-only nearby spots
    const exact = findMatchingRestaurants(activeFilters);
    if (exact.length > 0) return exact;
    const nearbyOnly = findMatchingRestaurants({
      ...activeFilters,
      foodTypes: [],
      cuisines: [],
      tastes: [],
      budget: null,
    });
    return nearbyOnly.length > 0 ? nearbyOnly : RESTAURANTS;
  };

  const handleOpenSurpriseMe = () => {
    if (!filters.locationId) {
      navigate('location-picker');
      return;
    }
    const pool = pickSurprisePool(filters);
    setSurpriseRestaurantId(pool[0].id);
    navigate('surprise-me');
  };

  const handleSurpriseAgain = () => {
    const pool = pickSurprisePool(filters);
    if (pool.length <= 1) return;
    const candidates = pool.filter((r) => r.id !== surpriseRestaurantId);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    if (next) setSurpriseRestaurantId(next.id);
  };

  const handleToggleFavorite = (restaurantId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(restaurantId)
        ? prev.filter((id) => id !== restaurantId)
        : [restaurantId, ...prev]
    );
  };

  const handleMoveFavorite = (
    restaurantId: string,
    direction: 'up' | 'down'
  ) => {
    setFavoriteIds((prev) => {
      const idx = prev.indexOf(restaurantId);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  };

  const handleClearFavorites = () => {
    setFavoriteIds([]);
  };

  const handleRemoveDecision = (decisionId: string) => {
    setRecentDecisions((prev) => prev.filter((item) => item.id !== decisionId));
  };

  const handleClearDecisions = () => {
    setRecentDecisions([]);
  };

  const handleViewRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurantId(restaurant.id);
    navigate('restaurant-details');
  };

  const handleAddReview = (restaurantId: string, review: RestaurantReview) => {
    setUserReviewsMap((prev) => ({
      ...prev,
      [restaurantId]: [review, ...(prev[restaurantId] ?? [])],
    }));
  };

  const handleConfirmDecision = (restaurant: Restaurant, dish: MenuDish) => {
    setSelectedRestaurantId(restaurant.id);
    setDecidedDish(dish);
    const entry: SavedDecision = {
      id: `${Date.now()}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      dishId: dish.id,
      dishName: dish.name,
      mallName: restaurant.mallName,
      priceLabel: dish.priceLabel,
      illustration: dish.illustration,
      photoUrl: dish.photoUrl ?? restaurant.photoUrl,
      photoCrop: dish.photoCrop ?? restaurant.photoCrop,
      decidedAt: new Intl.DateTimeFormat('en-SG', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date()),
    };
    setRecentDecisions((prev) => [entry, ...prev].slice(0, 12));
    navigate('decision-confirmed');
  };

  // Smart recovery handlers for No Results screen
  const handleIncreaseBudget = () => {
    const idx = filters.budget ? BUDGET_TIERS.indexOf(filters.budget) : -1;
    const nextBudget =
      idx >= 0 && idx < BUDGET_TIERS.length - 1
        ? BUDGET_TIERS[idx + 1]
        : null;
    runSearchWithFilters({ ...filters, budget: nextBudget }, true);
  };

  const handleRemoveOnePreference = () => {
    if (filters.tastes.length > 0) {
      runSearchWithFilters(
        { ...filters, tastes: filters.tastes.slice(0, -1) },
        true
      );
      return;
    }
    if (filters.cuisines.length > 0) {
      runSearchWithFilters(
        { ...filters, cuisines: filters.cuisines.slice(0, -1) },
        true
      );
      return;
    }
    if (filters.foodTypes.length > 0) {
      runSearchWithFilters(
        { ...filters, foodTypes: filters.foodTypes.slice(0, -1) },
        true
      );
      return;
    }
    runSearchWithFilters({ ...filters, budget: null }, true);
  };

  const savedCount = favoriteIds.length + recentDecisions.length;

  return (
    <div className="min-h-screen bg-[#FFFBF2] text-[#332B2B] flex flex-col">
      {/* Minimal Mobile-Friendly Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFBF2]/94 backdrop-blur-md border-b border-[#EAE2D7]/70 pt-[env(safe-area-inset-top)]">
        <div className="max-w-xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goHome}
            className="text-lg font-bold tracking-tight text-[#332B2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] rounded-md"
          >
            Nomsie
          </button>

          <div className="flex items-center gap-1.5">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setSavedDrawerOpen(true)}
              aria-label="Open saved places and recent meals"
              className="min-h-[44px] min-w-[44px] -mr-2 px-2 rounded-xl inline-flex items-center justify-center text-[#766B6B] hover:text-[#332B2B] transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${
                  favoriteIds.length > 0 ? 'fill-[#B77F83] text-[#B77F83]' : ''
                }`}
                strokeWidth={1.8}
              />
              {savedCount > 0 && (
                <span className="ml-1 text-xs font-semibold text-[#9F696D] tabular-nums">
                  {savedCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Mobile-First Content Canvas (24px gutter matching iOS 24pt layout rules) */}
      <main className="flex-1 w-full max-w-xl mx-auto px-6 pt-5 pb-[calc(3rem+env(safe-area-inset-bottom))]">
        {currentScreen === 'home' && (
          <HomeScreen
            filters={filters}
            matchCount={matchingRestaurants.length}
            isLocating={isLocating}
            onUseCurrentLocation={handleDetectCurrentLocation}
            onOpenLocationPicker={() => navigate('location-picker')}
            onToggleFoodType={handleToggleFoodType}
            onToggleCuisine={handleToggleCuisine}
            onToggleTaste={handleToggleTaste}
            onSelectBudget={handleSelectBudget}
            onClearPreferences={handleClearPreferences}
            onFindFood={() => runSearchWithFilters(filters)}
            onSurpriseMe={handleOpenSurpriseMe}
          />
        )}

        {currentScreen === 'location-picker' && (
          <LocationPickerScreen
            currentLocationId={filters.locationId}
            useCurrentLocation={filters.useCurrentLocation}
            isLocating={isLocating}
            onBack={goBack}
            onDetectCurrentLocation={handleDetectCurrentLocation}
            onConfirmLocation={(locationId, isCurrent) => {
              const updated: SearchFilters = {
                ...filters,
                locationId,
                useCurrentLocation: isCurrent,
              };
              setFilters(updated);
              // If coming from No Results or Your Picks, re-run search; otherwise return smoothly
              const prevScreen = screenStack[screenStack.length - 2];
              if (prevScreen === 'no-results' || prevScreen === 'your-picks') {
                runSearchWithFilters(updated, true);
              } else {
                goBack();
              }
            }}
          />
        )}

        {currentScreen === 'your-picks' &&
          (matchingRestaurants.length > 0 ? (
            <YourPicksScreen
              restaurants={matchingRestaurants}
              topPickIndex={topPickIndex}
              filters={filters}
              onBack={goBack}
              onOpenEditFilters={() => navigate('edit-filters')}
              onViewRestaurant={handleViewRestaurant}
              onOpenMoreOptions={() => navigate('more-options')}
              onRefreshPicks={() =>
                setTopPickIndex((prev) => {
                  const step = matchingRestaurants.length > 3 ? 3 : 1;
                  return (prev + step) % matchingRestaurants.length;
                })
              }
            />
          ) : (
            <NoResultsScreen
              onBack={goBack}
              onIncreaseBudget={handleIncreaseBudget}
              onRemovePreference={handleRemoveOnePreference}
              onChooseAnotherLocation={() => navigate('location-picker')}
              onEditFilters={() => navigate('edit-filters')}
              onChangeLocation={() => navigate('location-picker')}
            />
          ))}

        {currentScreen === 'edit-filters' && (
          <EditFiltersScreen
            filters={filters}
            isLocating={isLocating}
            onBack={goBack}
            onUseCurrentLocation={handleDetectCurrentLocation}
            onOpenLocationPicker={() => navigate('location-picker')}
            onApplyFilters={(nextFilters) =>
              runSearchWithFilters(nextFilters, true)
            }
          />
        )}

        {currentScreen === 'restaurant-details' && (
          <RestaurantDetailsScreen
            restaurant={selectedRestaurant}
            filters={filters}
            isFavorite={favoriteIds.includes(selectedRestaurant.id)}
            userReviews={userReviewsMap[selectedRestaurant.id] ?? []}
            onAddReview={handleAddReview}
            onToggleFavorite={handleToggleFavorite}
            onBack={goBack}
            onExploreFullMenu={() => navigate('full-menu')}
            onOpenDishChoice={(dishId) => {
              setPreselectedDishId(dishId);
              navigate('dish-recommendations');
            }}
          />
        )}

        {currentScreen === 'dish-recommendations' && (
          <DishRecommendationsScreen
            restaurant={selectedRestaurant}
            filters={filters}
            initialDishId={preselectedDishId}
            onBack={goBack}
            onConfirmDecision={(dish) =>
              handleConfirmDecision(selectedRestaurant, dish)
            }
          />
        )}

        {currentScreen === 'more-options' && (
          <MoreOptionsScreen
            restaurants={
              matchingRestaurants.length > 0
                ? matchingRestaurants
                : filters.locationId
                  ? RESTAURANTS.filter((r) => r.locationId === filters.locationId)
                  : RESTAURANTS
            }
            filters={filters}
            onBack={goBack}
            onSelectRestaurant={handleViewRestaurant}
          />
        )}

        {currentScreen === 'surprise-me' && (
          <SurpriseMeScreen
            restaurant={surpriseRestaurant}
            featuredDish={surpriseFeaturedDish}
            onBack={goBack}
            onViewRestaurant={handleViewRestaurant}
            onSurpriseAgain={handleSurpriseAgain}
          />
        )}

        {currentScreen === 'full-menu' && (
          <FullMenuScreen
            restaurant={selectedRestaurant}
            onBack={goBack}
            onChooseDish={(dish) =>
              handleConfirmDecision(selectedRestaurant, dish)
            }
            onOpenDishChoice={() => {
              setPreselectedDishId(undefined);
              navigate('dish-recommendations');
            }}
          />
        )}

        {currentScreen === 'no-results' && (
          <NoResultsScreen
            onBack={goBack}
            onIncreaseBudget={handleIncreaseBudget}
            onRemovePreference={handleRemoveOnePreference}
            onChooseAnotherLocation={() => navigate('location-picker')}
            onEditFilters={() => navigate('edit-filters')}
            onChangeLocation={() => navigate('location-picker')}
          />
        )}

        {currentScreen === 'decision-confirmed' && (
          <DecisionConfirmedScreen
            restaurant={selectedRestaurant}
            dish={decidedDish}
            onBack={goBack}
            onBackToHome={goHome}
            onExploreMoreFood={() => {
              const results = findMatchingRestaurants(filters);
              if (results.length > 0) {
                setScreenStack(['home', 'your-picks']);
              } else {
                setScreenStack(['home', 'more-options']);
              }
            }}
          />
        )}
      </main>

      {/* Slide-over Drawer for Saved Places & Past Decisions */}
      <SavedDrawer
        open={savedDrawerOpen}
        favoriteIds={favoriteIds}
        recentDecisions={recentDecisions}
        onClose={() => setSavedDrawerOpen(false)}
        onSelectRestaurant={handleViewRestaurant}
        onToggleFavorite={handleToggleFavorite}
        onMoveFavorite={handleMoveFavorite}
        onClearFavorites={handleClearFavorites}
        onRestoreFavorites={setFavoriteIds}
        onRemoveDecision={handleRemoveDecision}
        onClearDecisions={handleClearDecisions}
        onRestoreDecisions={setRecentDecisions}
      />

      <OfflineIndicator />
    </div>
  );
}
