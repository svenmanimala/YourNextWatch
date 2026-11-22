import React, { useId } from 'react';
import { motion } from 'motion/react';
import { Eye, Plus, ThumbsDown, ThumbsUp, Tv } from 'lucide-react';
import type { RecommendedMovie } from '../types/movie.ts';
import { PosterArtwork } from './PosterArtwork.tsx';

interface RecommendationCardProps {
  movie: RecommendedMovie;
  isLiked: boolean;
  isUpdating: boolean;
  onLove: (movieId: number) => void;
  onDislike: (movieId: number) => void;
  onOpenDetails: (movie: RecommendedMovie) => void;
  onAddSeed: (movie: RecommendedMovie) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  movie,
  isLiked,
  isUpdating,
  onLove,
  onDislike,
  onOpenDetails,
  onAddSeed
}) => {
  const gradId = useId();
  const clampedMatch = Math.max(0, Math.min(100, movie.matchScore));
  const allProviders = [
    ...movie.watchProviders.stream.map((p) => ({ name: p, mode: 'Stream' })),
    ...movie.watchProviders.rent.slice(0, 2).map((p) => ({ name: p, mode: 'Rent' }))
  ].slice(0, 3);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-[#0B0E17] transition-colors ${
        isLiked
          ? 'border-[#00A3FF] shadow-[0_0_24px_rgba(0,163,255,0.2)]'
          : 'border-white/12 hover:border-[#00A3FF]/45'
      }`}
    >
      {/* Poster & Click-to-Preview Trigger */}
      <button
        type="button"
        onClick={() => onOpenDetails(movie)}
        aria-label={`Preview ${movie.title}`}
        className="group relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF]"
      >
        <PosterArtwork
          src={movie.posterUrl}
          alt={`${movie.title} poster`}
          title={movie.title}
          year={movie.year}
          tone={movie.posterTone}
          className="aspect-[2/3] w-full"
        />

        {/* Match score overlay at bottom-left over scrim */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <span className="rounded-lg bg-[#05060A]/92 border border-[#00A3FF]/50 px-2.5 py-1 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
            {movie.matchScore.toFixed(1)}% Match
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#05060A]/92 px-2 py-1 text-[11px] font-medium text-slate-200 border border-white/15 group-hover:border-[#FF1E2D]/60">
            <Eye className="h-3 w-3 text-[#FF1E2D]" aria-hidden="true" />
            <span>Preview</span>
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="space-y-2.5">
          <div>
            <button
              type="button"
              onClick={() => onOpenDetails(movie)}
              className="text-left font-display text-lg font-bold leading-snug text-[#F8FAFC] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              {movie.title}
            </button>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400 font-mono tabular-nums">
              <span>{movie.year}</span>
              <span aria-hidden="true">·</span>
              <span>
                {movie.mediaType === 'tv' && movie.seasonsCount
                  ? `${movie.seasonsCount}S`
                  : movie.mediaType === 'tv'
                    ? `${movie.runtime}m/ep`
                    : `${movie.runtime}m`}
              </span>
              {movie.originalLanguageName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className={movie.languageMatch ? 'font-sans font-semibold text-[#38BDF8]' : 'font-sans text-slate-300'}>
                    {movie.originalLanguageName}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="text-[#FF1E2D] font-semibold">{movie.rating.toFixed(1)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans text-slate-400">{movie.genres.slice(0, 2).join(' · ')}</span>
            </div>
          </div>

          {/* Model Confidence / Taste Vector Match Progress Bar */}
          <div className="space-y-1 pt-0.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-medium text-slate-400">Taste Match Confidence</span>
              <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                {movie.matchScore.toFixed(1)}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={`Taste match confidence for ${movie.title}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(clampedMatch)}
              className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
            >
              <svg
                viewBox="0 0 100 6"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block h-full w-full"
              >
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF1E2D" />
                    <stop offset="55%" stopColor="#00A3FF" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width={clampedMatch}
                  height="6"
                  rx="3"
                  fill={`url(#${gradId})`}
                />
              </svg>
            </div>
          </div>

          {/* Why This Matched Callout */}
          <p className="rounded-lg border border-white/10 bg-[#05060A]/75 px-3 py-2 text-xs leading-relaxed text-slate-300">
            {movie.whyMatched}
          </p>

          {/* Where to Watch Badges */}
          <div className="pt-1">
            <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <Tv className="h-3 w-3 text-[#00A3FF]" aria-hidden="true" />
              <span>Where to Watch</span>
            </p>
            {allProviders.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {allProviders.map((prov) => (
                  <span
                    key={`${prov.name}-${prov.mode}`}
                    className="rounded-md border border-white/10 bg-[#05060A]/85 px-2 py-1 text-[11px] font-medium text-slate-200 whitespace-nowrap"
                  >
                    {prov.name}{' '}
                    <span className="text-slate-500">({prov.mode})</span>
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-xs text-slate-500">Check digital storefronts</span>
            )}
          </div>
        </div>

        {/* Actions: Add to Seed List & Compare + Rocchio Online Feedback */}
        <div className="space-y-2 border-t border-white/10 pt-3">
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onAddSeed(movie)}
            aria-label={`Add ${movie.title} to seeds and find similar`}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#00A3FF]/50 bg-[#00A3FF]/12 px-3 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Seeds &amp; Compare</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onLove(movie.id)}
              aria-pressed={isLiked}
              aria-label={`Love This: ${movie.title}`}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isLiked
                  ? 'bg-[#00A3FF] text-[#05060A]'
                  : 'border border-white/12 bg-[#05060A]/80 text-slate-200 hover:border-[#00A3FF]/60 hover:text-[#38BDF8]'
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isLiked ? 'Loved' : 'Love This'}</span>
            </button>

            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onDislike(movie.id)}
              aria-label={`Not For Me: ${movie.title}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#05060A]/80 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-[#FF1E2D]/70 hover:bg-[#FF1E2D]/12 hover:text-[#FCA5A5] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Not For Me</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
