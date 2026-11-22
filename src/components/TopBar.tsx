import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export type AppStage = 'select' | 'inspect' | 'analyzing' | 'recommendations';

interface TopBarProps {
  stage: AppStage;
  selectedCount: number;
  hasRecommendations: boolean;
  onNavigateHome: () => void;
  onReset: () => void;
  onPrimaryAction: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  stage,
  selectedCount,
  hasRecommendations,
  onNavigateHome,
  onReset,
  onPrimaryAction
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const y = window.scrollY;
    lastScrollYRef.current = y;
    const top = y <= 28;
    setIsAtTop(top);
    if (top) {
      setIsVisible(true);
    }
  }, [stage]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const lastY = lastScrollYRef.current;
      const top = currentY <= 28;

      setIsAtTop(top);

      if (top) {
        setIsVisible(true);
      } else if (currentY > lastY + 4 && currentY > 40) {
        setIsVisible(false);
      } else if (currentY < lastY - 4) {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showFramedBar = isVisible && !isAtTop;

  const ctaLabel =
    stage === 'recommendations'
      ? 'Refine Taste Seeds'
      : stage === 'inspect'
        ? 'Back to Recommendations'
        : stage === 'analyzing'
          ? hasRecommendations
            ? 'View Results'
            : 'Analyzing Taste...'
          : selectedCount > 0
            ? `Confirm & Train (${selectedCount})`
            : 'Select Taste Seeds';

  const ctaDisabled =
    (stage === 'select' && selectedCount === 0) ||
    (stage === 'analyzing' && !hasRecommendations);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 px-3 sm:px-6 pt-2.5 sm:pt-3 bg-transparent pointer-events-none transition-all duration-300 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 rounded-2xl border px-3.5 py-2.5 sm:px-5 sm:py-3 transition-all duration-300 ease-out ${
          showFramedBar
            ? 'bg-[#05060A] border-white/90 shadow-[0_14px_40px_rgba(0,0,0,0.85)]'
            : 'bg-[#05060A]/0 border-white/0 shadow-none'
        }`}
      >
        {/* Floating Glowing Film Projector & Cursive Brand Logo */}
        <button
          type="button"
          onClick={onNavigateHome}
          aria-label="YourNextWatch home"
          tabIndex={isVisible ? 0 : -1}
          className={`group relative flex items-center self-start sm:self-auto gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF] rounded-xl px-1 sm:px-1.5 py-0.5 sm:py-1 ${
            isVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Ambient abstract crimson-to-blue radial bloom behind projector & wordmark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-3 -inset-y-1.5 rounded-full bg-gradient-to-r from-[#FF1E2D]/30 via-[#F8FAFC]/10 to-[#00A3FF]/35 blur-xl opacity-80 transition-opacity duration-200 group-hover:opacity-100"
          />

          {/* Glowing Film Projector Mark with Light Beam Cone */}
          <svg
            width="54"
            height="40"
            viewBox="0 0 54 40"
            fill="none"
            aria-hidden="true"
            className="relative w-10 h-7 sm:w-[54px] sm:h-[40px] shrink-0 drop-shadow-[0_0_12px_rgba(0,163,255,0.5)] transition-transform duration-200 group-hover:scale-105"
          >
            <defs>
              <linearGradient id="ynw-proj-reel" x1="4" y1="3" x2="36" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF3B47" />
                <stop offset="52%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="ynw-proj-body" x1="8" y1="16" x2="38" y2="33" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF1E2D" />
                <stop offset="55%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#00A3FF" />
              </linearGradient>
              <linearGradient id="ynw-proj-beam" x1="36" y1="24" x2="53" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.58" />
                <stop offset="55%" stopColor="#F8FAFC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#00A3FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Projector light cone shining toward wordmark */}
            <polygon points="36,21 53,13 53,35 36,27" fill="url(#ynw-proj-beam)" />

            {/* Top-left large film reel */}
            <circle cx="14.5" cy="11.5" r="7.5" stroke="url(#ynw-proj-reel)" strokeWidth="2" fill="#0B0E17" fillOpacity="0.7" />
            <circle cx="14.5" cy="11.5" r="2.1" fill="#FF3B47" />
            <circle cx="14.5" cy="6.8" r="1.15" fill="#F8FAFC" fillOpacity="0.85" />
            <circle cx="14.5" cy="16.2" r="1.15" fill="#F8FAFC" fillOpacity="0.85" />
            <circle cx="9.8" cy="11.5" r="1.15" fill="#F8FAFC" fillOpacity="0.85" />
            <circle cx="19.2" cy="11.5" r="1.15" fill="#F8FAFC" fillOpacity="0.85" />

            {/* Top-right secondary film reel */}
            <circle cx="28.5" cy="12.5" r="6" stroke="url(#ynw-proj-reel)" strokeWidth="1.9" fill="#0B0E17" fillOpacity="0.7" />
            <circle cx="28.5" cy="12.5" r="1.7" fill="#38BDF8" />
            <circle cx="28.5" cy="8.7" r="1" fill="#F8FAFC" fillOpacity="0.8" />
            <circle cx="28.5" cy="16.3" r="1" fill="#F8FAFC" fillOpacity="0.8" />
            <circle cx="24.7" cy="12.5" r="1" fill="#F8FAFC" fillOpacity="0.8" />
            <circle cx="32.3" cy="12.5" r="1" fill="#F8FAFC" fillOpacity="0.8" />

            {/* Film loop connecting reels */}
            <path d="M14.5 4.2C19.5 3.6 24.5 4.5 28.5 6.5" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.75" />

            {/* Projector housing */}
            <rect
              x="8.5"
              y="18.5"
              width="23.5"
              height="13.5"
              rx="3"
              fill="#0B0E17"
              fillOpacity="0.88"
              stroke="url(#ynw-proj-body)"
              strokeWidth="2"
            />
            {/* Film gate & illuminated lens glow inside body */}
            <rect x="12.5" y="22.5" width="7.5" height="5.5" rx="1.2" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.85" />
            <circle cx="24.5" cy="25.25" r="1.6" fill="#FF3B47" />

            {/* Tapered projection lens barrel */}
            <path
              d="M32 21.2L37 19.3V29.1L32 27.2V21.2Z"
              fill="#0B0E17"
              fillOpacity="0.92"
              stroke="url(#ynw-proj-body)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Compact tripod stand base */}
            <path
              d="M15 32L11.5 37.5M20.2 32V37.5M25.5 32L29 37.5"
              stroke="url(#ynw-proj-body)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>

          {/* Expressive Glowing Gradient Cursive Wordmark + Tapered Brush Swoosh */}
          <span className="relative inline-flex flex-col items-start">
            <span className="font-cursive text-[22px] sm:text-[28px] leading-none tracking-wide bg-gradient-to-r from-[#FF3B47] via-[#F8FAFC] to-[#38BDF8] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(0,163,255,0.5)]">
              YourNextWatch
            </span>
            <svg
              width="160"
              height="7"
              viewBox="0 0 160 7"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 w-full max-w-[130px] sm:max-w-[160px] opacity-90 drop-shadow-[0_0_8px_rgba(255,30,45,0.45)] transition-opacity duration-200 group-hover:opacity-100"
            >
              <defs>
                <linearGradient id="ynw-swoosh" x1="0" y1="3" x2="160" y2="3" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF1E2D" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#F8FAFC" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#00A3FF" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path
                d="M2 5.4C48 1.1 106 0.8 158 4.5"
                stroke="url(#ynw-swoosh)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>

        {/* Floating Action buttons: New + Confirm & Train */}
        <div
          className={`flex w-full sm:w-auto items-center gap-2 sm:gap-3 shrink-0 ${
            isVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={onReset}
            aria-label="New session"
            tabIndex={isVisible ? 0 : -1}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0E17]/85 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-[#FF1E2D] hover:bg-[#FF1E2D]/20 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E2D] shadow-[0_6px_20px_rgba(0,0,0,0.55)]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#FF1E2D]" aria-hidden="true" />
            <span>New</span>
          </button>

          <button
            type="button"
            onClick={onPrimaryAction}
            disabled={ctaDisabled}
            tabIndex={isVisible ? 0 : -1}
            className={`flex-1 sm:flex-initial text-center px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] shadow-[0_6px_20px_rgba(0,0,0,0.55)] ${
              ctaDisabled
                ? 'bg-[#0B0E17]/85 border border-white/12 text-slate-400 cursor-not-allowed backdrop-blur-md'
                : 'bg-[#00A3FF] text-[#05060A] hover:bg-[#38BDF8] cursor-pointer shadow-[0_0_20px_rgba(0,163,255,0.4)]'
            }`}
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
