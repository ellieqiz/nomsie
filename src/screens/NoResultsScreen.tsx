import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface NoResultsScreenProps {
  onBack: () => void;
  onIncreaseBudget: () => void;
  onRemovePreference: () => void;
  onChooseAnotherLocation: () => void;
  onEditFilters: () => void;
  onChangeLocation: () => void;
}

export function NoResultsScreen({
  onBack,
  onIncreaseBudget,
  onRemovePreference,
  onChooseAnotherLocation,
  onEditFilters,
  onChangeLocation,
}: NoResultsScreenProps) {
  const { tr } = useLanguage();

  return (
    <div className="animate-screen-enter max-w-xl mx-auto">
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
          {tr('No exact matches', '暂时没有完全匹配的餐厅')}
        </h1>
        <p className="mt-1 text-sm text-[#766B6B]">
          {tr(
            'A small change may help us find something suitable.',
            '稍微放宽一点条件，马上就能找到合适的选择。'
          )}
        </p>
      </div>

      {/* Powder Blue Search Circle */}
      <div className="flex justify-center my-8">
        <div
          className="w-24 h-24 rounded-full bg-[#DCEAF3] flex items-center justify-center text-[#5B6D7A]"
          aria-hidden="true"
        >
          <Search className="w-9 h-9" strokeWidth={1.7} />
        </div>
      </div>

      {/* Try Widening Your Search */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-[#332B2B] mb-3">
          {tr('Try widening your search', '试试快捷放宽条件')}
        </h2>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onIncreaseBudget}
            className="w-full min-h-[64px] px-4 py-3.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <div className="text-sm font-semibold text-[#332B2B]">
                {tr('Increase your budget', '放宽一档预算')}
              </div>
              <div className="text-xs text-[#766B6B] mt-0.5">
                {tr(
                  'Include a slightly higher price range.',
                  '同时包含更高一档价位的餐厅。'
                )}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onRemovePreference}
            className="w-full min-h-[64px] px-4 py-3.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <div className="text-sm font-semibold text-[#332B2B]">
                {tr('Remove one food preference', '减少一个饮食偏好')}
              </div>
              <div className="text-xs text-[#766B6B] mt-0.5">
                {tr('See more nearby options.', '查看更多附近的匹配餐厅。')}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onChooseAnotherLocation}
            className="w-full min-h-[64px] px-4 py-3.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-left flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <div className="text-sm font-semibold text-[#332B2B]">
                {tr('Choose another location', '换一个商圈或区域')}
              </div>
              <div className="text-xs text-[#766B6B] mt-0.5">
                {tr('Expand your search area.', '切换到附近其他商场或地铁站。')}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9E9393] shrink-0" />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onEditFilters}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#B77F83] hover:bg-[#9F696D] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_2px_10px_rgba(183,127,131,0.2)]"
        >
          {tr('Edit Filters', '调整筛选条件')}
        </button>

        <button
          type="button"
          onClick={onChangeLocation}
          className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-sm font-semibold text-[#332B2B] transition-colors"
        >
          {tr('Change Location', '更换地点')}
        </button>
      </div>
    </div>
  );
}
