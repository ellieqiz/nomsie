import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  MapPin,
  Search,
  Check,
} from 'lucide-react';
import { LOCATIONS } from '../data/restaurants';
import type { LocationHub } from '../types';

interface LocationPickerScreenProps {
  currentLocationId: string | null;
  useCurrentLocation: boolean;
  isLocating: boolean;
  onBack: () => void;
  onDetectCurrentLocation: () => void;
  onConfirmLocation: (locationId: string, isCurrent: boolean) => void;
}

export function LocationPickerScreen({
  currentLocationId,
  useCurrentLocation,
  isLocating,
  onBack,
  onDetectCurrentLocation,
  onConfirmLocation,
}: LocationPickerScreenProps) {
  const [query, setQuery] = useState('');
  const [draftLocationId, setDraftLocationId] = useState<string>(
    currentLocationId ?? LOCATIONS[0].id
  );
  const [draftUseCurrent, setDraftUseCurrent] = useState<boolean>(
    useCurrentLocation
  );

  useEffect(() => {
    if (draftUseCurrent && currentLocationId) {
      setDraftLocationId(currentLocationId);
    }
  }, [draftUseCurrent, currentLocationId]);

  const selectedLocation =
    LOCATIONS.find(
      (loc) =>
        loc.id ===
        (draftUseCurrent ? currentLocationId ?? LOCATIONS[0].id : draftLocationId)
    ) ?? LOCATIONS[0];

  const normalized = query.trim().toLowerCase();
  const filteredLocations: LocationHub[] = normalized
    ? LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(normalized) ||
          loc.address.toLowerCase().includes(normalized) ||
          loc.area.toLowerCase().includes(normalized) ||
          loc.postalCode.includes(normalized)
      )
    : LOCATIONS;

  const handleUseGps = () => {
    setDraftUseCurrent(true);
    onDetectCurrentLocation();
  };

  return (
    <div className="animate-screen-enter max-w-2xl mx-auto">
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
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B]">
          Choose a location
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          Use your current location or search manually.
        </p>
      </div>

      {/* Highlighted Powder Blue Current Location Card */}
      <button
        type="button"
        onClick={handleUseGps}
        className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between gap-3.5 mb-6 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
          draftUseCurrent
            ? 'bg-[#DCEAF3] border-[#BCD4E4]'
            : 'bg-[#DCEAF3]/75 border-transparent hover:bg-[#DCEAF3]'
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="w-10 h-10 rounded-full bg-white text-[#332B2B] flex items-center justify-center shrink-0">
            <LocateFixed className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#332B2B]">
              Use my current location
            </div>
            <div className="text-xs text-[#596975] mt-0.5">
              {isLocating
                ? 'Finding your nearest dining area…'
                : 'Allow location access when prompted'}
            </div>
          </div>
        </div>
        {draftUseCurrent && (
          <span className="w-6 h-6 rounded-full bg-white text-[#332B2B] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
          </span>
        )}
      </button>

      {/* Search Area / Mall / Postal Code */}
      <div className="mb-6">
        <label
          htmlFor="location-search"
          className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-2.5"
        >
          Search area, mall or postal code
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#9E9393] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.8}
          />
          <input
            id="location-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Jurong Point, Bugis, Orchard"
            className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-white border border-[#EAE2D7] text-sm text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83] transition-colors"
          />
        </div>
      </div>

      {/* Suggested Locations */}
      <div className="mb-8">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
          Suggested locations
        </h2>

        {filteredLocations.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#EAE2D7] p-6 text-center">
            <p className="text-sm font-medium text-[#332B2B]">
              No matching malls or areas found
            </p>
            <p className="text-xs text-[#766B6B] mt-1">
              Try searching Jurong Point, Westgate, JEM, Bugis, Orchard, Plaza Singapura, Tampines, Jewel, VivoCity, or Tiong Bahru.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredLocations.map((loc) => {
              const isSelected = !draftUseCurrent && draftLocationId === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    setDraftLocationId(loc.id);
                    setDraftUseCurrent(false);
                  }}
                  className={`w-full min-h-[64px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
                    isSelected
                      ? 'bg-[#FBF6EC] border-[#CCA0A3]'
                      : 'bg-white border-[#EAE2D7] hover:border-[#D6C9BB]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-[#F7E9B9] text-[#6E5C3B] flex items-center justify-center shrink-0">
                      <MapPin className="w-[18px] h-[18px]" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#332B2B] truncate">
                        {loc.name}
                      </div>
                      <div className="text-xs text-[#766B6B] truncate">
                        {loc.address}
                      </div>
                    </div>
                  </div>
                  {isSelected ? (
                    <span className="w-6 h-6 rounded-full bg-[#B77F83] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                    </span>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky Mobile-Friendly Primary CTA */}
      <div className="sticky bottom-0 -mx-6 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#FFFBF2]/95 backdrop-blur-md border-t border-[#EAE2D7]/80">
        <button
          type="button"
          onClick={() =>
            onConfirmLocation(
              draftUseCurrent ? currentLocationId ?? LOCATIONS[0].id : draftLocationId,
              draftUseCurrent
            )
          }
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
        >
          {draftUseCurrent
            ? `Use current location (${selectedLocation.name})`
            : `Use ${selectedLocation.name}`}
        </button>
      </div>
    </div>
  );
}
