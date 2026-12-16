import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { useLanguage } from '../i18n/LanguageContext';

export function OfflineIndicator() {
  const { tr } = useLanguage();
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md pointer-events-none"
    >
      <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#F7E9B9] border border-[#E5D395] px-4 py-2.5 text-xs font-medium text-[#332B2B] shadow-md">
        <WifiOff className="w-3.5 h-3.5 shrink-0 text-[#8E575B]" aria-hidden="true" />
        <span>
          {tr(
            "You're offline · Saved places & restaurant picks still work",
            '当前离线 · 已收藏门店与内置推荐仍可正常使用'
          )}
        </span>
      </div>
    </div>
  );
}
