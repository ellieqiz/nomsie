import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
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
                      Add Nomsie to Home Screen
                    </h2>
                    <p className="text-xs text-[#766B6B]">
                      Launch full-screen anytime, even offline
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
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
                    Open this page in{' '}
                    <span className="font-semibold text-[#8E575B]">Safari</span> and tap the{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#8E575B]">
                      <Share className="w-3.5 h-3.5 inline" aria-hidden="true" />
                      Share
                    </span>{' '}
                    button (or tap the menu button beside the address bar).
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-white/80 border border-[#EAE2D7] p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3E5E6] text-xs font-semibold text-[#8E575B]">
                    2
                  </span>
                  <span className="leading-snug">
                    Scroll down, tap{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#8E575B]">
                      <PlusSquare className="w-3.5 h-3.5 inline" aria-hidden="true" />
                      Add to Home Screen
                    </span>
                    , then tap <span className="font-semibold">Add</span>.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-full bg-[#B77F83] text-white text-sm font-semibold hover:bg-[#A66F73] transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install Nomsie app"
        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-[#F3E5E6] border border-[#CCA0A3] text-[#8E575B] hover:bg-[#EBD5D7] transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Install</span>
      </button>

      {iosGuideModal}
    </>
  );
}
