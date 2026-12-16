import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../i18n/LanguageContext';

interface PWAInstallButtonProps {
  variant?: 'pill' | 'row';
}

export function PWAInstallButton({ variant = 'pill' }: PWAInstallButtonProps) {
  const { tr } = useLanguage();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIOSGuide]);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const iosGuideModal =
    showIOSGuide && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-[#332B2B]/40 backdrop-blur-[2px] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl bg-[#FFFBF2] border border-[#EAE2D7] p-6 shadow-xl text-[#332B2B]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/apple-touch-icon.png"
                    alt="Nomsie app icon"
                    className="w-11 h-11 rounded-2xl border border-[#EAE2D7] shrink-0"
                  />
                  <div>
                    <h2 id="ios-install-title" className="text-base font-semibold text-[#332B2B]">
                      {tr('Add Nomsie to Home Screen', '将 Nomsie 添加到主屏幕')}
                    </h2>
                    <p className="text-xs text-[#766B6B]">
                      {tr(
                        'Launch full-screen anytime, even offline',
                        '像原生 App 一样全屏打开，离线也能浏览收藏'
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={tr('Close install instructions', '关闭安装指引')}
                  className="p-1.5 -mr-1.5 -mt-1.5 rounded-full text-[#766B6B] hover:bg-[#F3E5E6]/60 hover:text-[#332B2B] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ol className="space-y-3 text-sm text-[#332B2B] mb-5">
                <li className="flex items-start gap-3 rounded-2xl bg-white/80 border border-[#EAE2D7] p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3E5E6] text-xs font-semibold text-[#8E575B]">
                    1
                  </span>
                  <span className="leading-snug">
                    {tr('Open this page in ', '在 ')}
                    <span className="font-semibold text-[#8E575B]">Safari</span>
                    {tr(' and tap the ', ' 中打开此页面，点击 ')}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#8E575B]">
                      <Share className="w-3.5 h-3.5 inline" aria-hidden="true" />
                      {tr('Share', '分享')}
                    </span>
                    {tr(
                      ' button (or tap the menu button beside the address bar).',
                      ' 按钮（或地址栏旁的菜单按钮）。'
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-white/80 border border-[#EAE2D7] p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3E5E6] text-xs font-semibold text-[#8E575B]">
                    2
                  </span>
                  <span className="leading-snug">
                    {tr('Scroll down, tap ', '向下滑动，选择 ')}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#8E575B]">
                      <PlusSquare className="w-3.5 h-3.5 inline" aria-hidden="true" />
                      {tr('Add to Home Screen', '添加到主屏幕')}
                    </span>
                    {tr(', then tap ', '，再点右上角 ')}
                    <span className="font-semibold">{tr('Add', '添加')}</span>
                    {tr('.', ' 即可。')}
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-full bg-[#B77F83] text-white text-sm font-semibold hover:bg-[#A66F73] transition-colors cursor-pointer"
              >
                {tr('Got it', '知道了')}
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {variant === 'row' ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label={tr('Install Nomsie app', '安装 Nomsie 到主屏幕')}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border border-[#EAE2D7] hover:border-[#CCA0A3] text-[#332B2B] transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#F3E5E6] text-[#8E575B] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-[#332B2B] truncate">
                {tr('Add Nomsie to Home Screen', '添加 Nomsie 到手机主屏幕')}
              </span>
              <span className="block text-[11px] text-[#766B6B] truncate">
                {tr('Quick one-tap access anytime', '桌面图标一键打开，离线可看收藏')}
              </span>
            </span>
          </span>
          <span className="text-xs font-semibold text-[#9F696D] shrink-0">
            {tr('Install', '安装')}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label={tr('Install Nomsie app', '安装 Nomsie 到主屏幕')}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-full bg-[#F3E5E6] border border-[#CCA0A3] text-[#8E575B] hover:bg-[#EBD5D7] transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{tr('Install', '安装')}</span>
        </button>
      )}

      {iosGuideModal}
    </>
  );
}
