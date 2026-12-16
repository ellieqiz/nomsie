import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  MapPin,
  Search,
  Check,
  Globe,
  TrainFront,
} from 'lucide-react';
import { LOCATIONS } from '../data/restaurants';
import { searchSingaporeMrtStations } from '../data/mrtStationsSg';
import { searchSingaporeLocations } from '../services/openSingaporeData';
import { useLanguage } from '../i18n/LanguageContext';
import { getDisplayMallName } from '../i18n/catalogTranslations';
import type { LocationHub } from '../types';

interface LocationPickerScreenProps {
  currentLocationId: string | null;
  customLocation?: LocationHub | null;
  useCurrentLocation: boolean;
  isLocating: boolean;
  onBack: () => void;
  onDetectCurrentLocation: () => void;
  onConfirmLocation: (
    locationId: string,
    isCurrent: boolean,
    customLocation?: LocationHub | null
  ) => void;
}

export function LocationPickerScreen({
  currentLocationId,
  customLocation,
  useCurrentLocation,
  isLocating,
  onBack,
  onDetectCurrentLocation,
  onConfirmLocation,
}: LocationPickerScreenProps) {
  const { lang, tr, displayMall } = useLanguage();
  const [query, setQuery] = useState('');
  const [draftLocation, setDraftLocation] = useState<LocationHub>(
    customLocation ??
      LOCATIONS.find((loc) => loc.id === currentLocationId) ??
      LOCATIONS[0]
  );
  const [draftUseCurrent, setDraftUseCurrent] = useState<boolean>(
    useCurrentLocation
  );
  const [liveResults, setLiveResults] = useState<LocationHub[]>([]);
  const [isSearchingLive, setIsSearchingLive] = useState(false);

  useEffect(() => {
    if (draftUseCurrent && (customLocation || currentLocationId)) {
      const next =
        customLocation ??
        LOCATIONS.find((loc) => loc.id === currentLocationId) ??
        LOCATIONS[0];
      setDraftLocation(next);
    }
  }, [draftUseCurrent, currentLocationId, customLocation]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setLiveResults([]);
      setIsSearchingLive(false);
      return;
    }

    const controller = new AbortController();
    setIsSearchingLive(true);

    const timer = window.setTimeout(() => {
      searchSingaporeLocations(trimmed, controller.signal)
        .then((places) => {
          if (!controller.signal.aborted) {
            setLiveResults(places);
            setIsSearchingLive(false);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setLiveResults([]);
            setIsSearchingLive(false);
          }
        });
    }, 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const normalized = query.trim().toLowerCase();
  const matchedMrtStations: LocationHub[] = normalized
    ? searchSingaporeMrtStations(query, lang)
    : [];

  const filteredLocations: LocationHub[] = normalized
    ? LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(normalized) ||
          getDisplayMallName(loc.name, 'zh').toLowerCase().includes(normalized) ||
          loc.address.toLowerCase().includes(normalized) ||
          loc.area.toLowerCase().includes(normalized) ||
          loc.postalCode.includes(normalized)
      )
    : LOCATIONS;

  const dedupedLiveResults = liveResults.filter(
    (live) =>
      !filteredLocations.some(
        (curated) =>
          curated.name.toLowerCase() === live.name.toLowerCase() ||
          (curated.postalCode && curated.postalCode === live.postalCode)
      ) &&
      !matchedMrtStations.some(
        (mrt) =>
          mrt.name.toLowerCase().includes(live.name.toLowerCase()) ||
          live.name.toLowerCase().includes(mrt.name.replace(/\s*mrt$/i, '').toLowerCase())
      )
  );

  const handleUseGps = () => {
    setDraftUseCurrent(true);
    onDetectCurrentLocation();
  };

  const renderLocationRow = (
    loc: LocationHub,
    variant: 'mall' | 'mrt' | 'live' = 'mall'
  ) => {
    const isSelected = !draftUseCurrent && draftLocation.id === loc.id;
    return (
      <button
        key={loc.id}
        type="button"
        onClick={() => {
          setDraftLocation(loc);
          setDraftUseCurrent(false);
        }}
        className={`w-full min-h-[64px] px-4 py-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77F83] ${
          isSelected
            ? 'bg-[#FBF6EC] border-[#CCA0A3]'
            : 'bg-white border-[#EAE2D7] hover:border-[#D6C9BB]'
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              variant === 'mrt'
                ? 'bg-[#E3EFE6] text-[#3F6349]'
                : variant === 'live'
                  ? 'bg-[#DCEAF3] text-[#465E70]'
                  : 'bg-[#F7E9B9] text-[#6E5C3B]'
            }`}
          >
            {variant === 'mrt' ? (
              <TrainFront className="w-[18px] h-[18px]" strokeWidth={1.8} />
            ) : variant === 'live' ? (
              <Globe className="w-[18px] h-[18px]" strokeWidth={1.8} />
            ) : (
              <MapPin className="w-[18px] h-[18px]" strokeWidth={1.8} />
            )}
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#332B2B] truncate">
              {displayMall(loc.name)}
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
          {tr('Back', '返回')}
        </button>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-[#332B2B]">
          {tr('Choose a location', '选择用餐地点')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {tr(
            'Pick a popular mall or search anywhere in Singapore.',
            '选择热门商场，或搜索全岛任意区域 / 地铁站 / 邮编。'
          )}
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
              {tr('Use my current location', '使用当前位置')}
            </div>
            <div className="text-xs text-[#596975] mt-0.5">
              {isLocating
                ? tr('Finding your nearest dining area…', '正在定位附近的商圈…')
                : tr('Allow location access when prompted', '点击并允许浏览器定位权限')}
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
          {tr(
            'Search any Singapore area, MRT, mall or postal code',
            '搜索新加坡任意区域、地铁站、商场或 6 位邮编'
          )}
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
            placeholder={tr(
              'e.g. Orchard, Bishan, Clementi, Chinatown, 238801',
              '例如：乌节、碧山、金文泰、牛车水、238801'
            )}
            className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-white border border-[#EAE2D7] text-sm text-[#332B2B] placeholder:text-[#9E9393] focus:outline-none focus:border-[#B77F83] transition-colors"
          />
        </div>
      </div>

      {/* Instant Built-in Singapore MRT Stations */}
      {matchedMrtStations.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
            {tr('Singapore MRT stations', '新加坡地铁站 MRT')}
          </h2>
          <div className="space-y-2.5">
            {matchedMrtStations.map((mrt) => renderLocationRow(mrt, 'mrt'))}
          </div>
        </div>
      )}

      {/* Live Singapore Search Results */}
      {normalized.length >= 2 && (isSearchingLive || dedupedLiveResults.length > 0) && (
        <div className="mb-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
            {tr('More Singapore places', '更多新加坡地点')}
          </h2>
          {isSearchingLive && dedupedLiveResults.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#EAE2D7] px-4 py-4 text-xs text-[#766B6B]">
              {tr('Searching Singapore locations…', '正在搜索更多地点…')}
            </div>
          ) : (
            <div className="space-y-2.5">
              {dedupedLiveResults.map((loc) => renderLocationRow(loc, 'live'))}
            </div>
          )}
        </div>
      )}

      {/* Suggested Malls */}
      <div className="mb-8">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#766B6B] mb-3">
          {tr('Popular dining malls', '热门商圈与商场')}
        </h2>

        {filteredLocations.length === 0 &&
        matchedMrtStations.length === 0 &&
        dedupedLiveResults.length === 0 &&
        !isSearchingLive ? (
          <div className="rounded-2xl bg-white border border-[#EAE2D7] p-6 text-center">
            <p className="text-sm font-medium text-[#332B2B]">
              {tr('No matching Singapore locations found', '未找到匹配的新加坡地点')}
            </p>
            <p className="text-xs text-[#766B6B] mt-1">
              {tr(
                'Try an MRT station (e.g. Bishan, Clementi), mall name, or 6-digit Singapore postal code.',
                '试试输入地铁站（如碧山、金文泰、牛车水）、商场名或 6 位邮编。'
              )}
            </p>
          </div>
        ) : filteredLocations.length > 0 ? (
          <div className="space-y-2.5">
            {filteredLocations.map((loc) => renderLocationRow(loc, 'mall'))}
          </div>
        ) : (
          <p className="text-xs text-[#8C8080]">
            {tr(
              'Select an MRT station or place above to find nearby food.',
              '选择上方的地铁站或地点即可查找附近美食。'
            )}
          </p>
        )}
      </div>

      {/* Sticky Mobile-Friendly Primary CTA */}
      <div className="sticky bottom-0 -mx-6 px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#FFFBF2]/95 backdrop-blur-md border-t border-[#EAE2D7]/80">
        <button
          type="button"
          onClick={() =>
            onConfirmLocation(
              draftLocation.id,
              draftUseCurrent,
              draftLocation.isCustom ? draftLocation : null
            )
          }
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332B2B]"
        >
          {draftUseCurrent
            ? tr(
                `Use current location (${draftLocation.name})`,
                `使用当前位置（${displayMall(draftLocation.name)}）`
              )
            : tr(
                `Use ${draftLocation.name}`,
                `选择 ${displayMall(draftLocation.name)}`
              )}
        </button>
      </div>
    </div>
  );
}
