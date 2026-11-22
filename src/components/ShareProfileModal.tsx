import React, { useEffect, useState } from 'react';
import { Check, Copy, Link2, Share2, Sparkles, X } from 'lucide-react';
import type { MediaType, RecommendedMovie } from '../types/movie.ts';

interface ShareProfileModalProps {
  isOpen: boolean;
  shareUrl: string;
  mediaType: MediaType;
  seedTitles: string[];
  topMatches: RecommendedMovie[];
  activeVibeLabel?: string;
  initialCopied: boolean;
  onClose: () => void;
}

export const ShareProfileModal: React.FC<ShareProfileModalProps> = ({
  isOpen,
  shareUrl,
  mediaType,
  seedTitles,
  topMatches,
  activeVibeLabel,
  initialCopied,
  onClose
}) => {
  const [copied, setCopied] = useState(initialCopied);

  useEffect(() => {
    setCopied(initialCopied);
  }, [initialCopied, shareUrl, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      const input = document.getElementById('share-profile-url-input') as HTMLInputElement | null;
      if (input) {
        input.select();
        document.execCommand('copy');
        setCopied(true);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0E17] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#00A3FF]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#FF1E2D]/15 blur-3xl"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00A3FF]/40 bg-[#00A3FF]/12 text-[#38BDF8]">
              <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="share-profile-title"
                className="font-display text-xl font-bold text-[#F8FAFC]"
              >
                Share Personalized Taste Profile
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Includes your {seedTitles.length}{' '}
                {seedTitles.length === 1 ? 'taste seed' : 'taste seeds'} and top 3{' '}
                {mediaType === 'tv' ? 'TV show' : 'movie'} matches
                {activeVibeLabel ? ` (${activeVibeLabel})` : ''}.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Shareable Link Bar */}
        <div className="relative mt-5">
          <label
            htmlFor="share-profile-url-input"
            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
          >
            Shareable Profile Link
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="relative flex-1">
              <Link2
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#38BDF8]"
                aria-hidden="true"
              />
              <input
                id="share-profile-url-input"
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full rounded-xl border border-white/15 bg-[#05060A] py-2.5 pl-9 pr-3 font-mono text-xs text-slate-200 focus:border-[#00A3FF] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                copied
                  ? 'bg-emerald-500 text-[#05060A]'
                  : 'bg-[#00A3FF] text-[#05060A] hover:bg-[#38BDF8]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Taste Seeds Preview */}
        <div className="relative mt-5 rounded-xl border border-white/10 bg-[#05060A]/80 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF3B47]">
            Taste Profile Seeds
          </p>
          <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
            {seedTitles.join(' · ')}
          </p>
        </div>

        {/* Top 3 Matches Preview */}
        <div className="relative mt-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top 3 Matches Included</span>
          </div>

          <ol className="mt-2 space-y-2">
            {topMatches.slice(0, 3).map((match, idx) => (
              <li
                key={match.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#05060A]/80 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#FF3B47] tabular-nums">
                    #{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">
                      {match.title}
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      {match.year} · {match.originalLanguageName || 'Original'} ·{' '}
                      {match.genres.slice(0, 2).join(', ')}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#38BDF8] tabular-nums shrink-0">
                  {match.matchScore.toFixed(1)}% match
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};
