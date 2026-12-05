import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Play,
  ShieldCheck,
  Trash2,
  X
} from 'lucide-react';
import type { MovieRecord } from '../types/movie.ts';
import { PosterArtwork } from './PosterArtwork.tsx';

interface InspectionDrawerProps {
  selectedMovies: MovieRecord[];
  activeMovieId: number | null;
  onSelectActiveId: (id: number) => void;
  onRemoveMovie: (id: number) => void;
  onBackToDiscover: () => void;
  onConfirmAndTrain: () => void;
}

export const InspectionDrawer: React.FC<InspectionDrawerProps> = ({
  selectedMovies,
  activeMovieId,
  onSelectActiveId,
  onRemoveMovie,
  onBackToDiscover,
  onConfirmAndTrain
}) => {
  const [revealDeepDive, setRevealDeepDive] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const currentMovie =
    selectedMovies.find((m) => m.id === activeMovieId) ?? selectedMovies[0] ?? null;

  useEffect(() => {
    setRevealDeepDive(false);
    setShowTrailer(false);
    setBackdropFailed(false);
  }, [currentMovie?.id, currentMovie?.backdropUrl]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showTrailer) {
          setShowTrailer(false);
        } else {
          onBackToDiscover();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showTrailer, onBackToDiscover]);

  if (!currentMovie) {
    return (
      <section className="mx-auto max-w-3xl px-6 pt-32 sm:pt-28 pb-20 text-center">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          No Taste Seeds Selected Yet
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Select movies or TV shows from the discovery grid to inspect your taste profile.
        </p>
        <button
          type="button"
          onClick={onBackToDiscover}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#00A3FF] px-5 py-2.5 text-sm font-semibold text-[#05060A] hover:bg-[#38BDF8] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Discovery</span>
        </button>
      </section>
    );
  }

  return (
    <motion.section
      aria-label="Movie Inspection and Taste Profile Confirmation"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1160px] px-6 pt-32 sm:pt-24 pb-20"
    >
      {/* Top navigation & selected movie switcher */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToDiscover}
          className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0B0E17] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-[#00A3FF]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
          <span>Back to Recommendations</span>
        </button>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Selected seeds">
          {selectedMovies.map((movie, idx) => {
            const isActive = movie.id === currentMovie.id;
            return (
              <button
                key={movie.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectActiveId(movie.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'border-[#00A3FF] bg-[#00A3FF]/15 text-[#38BDF8]'
                    : 'border-white/10 bg-[#0B0E17] text-slate-400 hover:text-white'
                }`}
              >
                <span className="font-mono mr-1.5 tabular-nums">{idx + 1}.</span>
                {movie.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Seed Review Card */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B0E17] shadow-2xl">
        {/* Backdrop banner */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-white/10 bg-[#05060A]">
          {currentMovie.backdropUrl && !backdropFailed && (
            <img
              src={currentMovie.backdropUrl}
              alt={`${currentMovie.title} atmospheric backdrop`}
              referrerPolicy="no-referrer"
              onError={() => setBackdropFailed(true)}
              className="h-full w-full object-cover opacity-55"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/65 to-black/30"
          />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#00A3FF]">
                Confirmed Seed Review
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                {currentMovie.title}
              </h1>
              <p className="mt-1.5 text-sm italic text-slate-300">
                {currentMovie.tagline}
              </p>
            </div>

            {selectedMovies.length > 1 && (
              <button
                type="button"
                onClick={() => onRemoveMovie(currentMovie.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#05060A]/85 px-3 py-2 text-xs font-medium text-slate-300 hover:border-[#FF1E2D] hover:text-[#FCA5A5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5 text-[#FF1E2D]" aria-hidden="true" />
                <span>Remove Seed</span>
              </button>
            )}
          </div>
        </div>

        {/* Body grid */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* Left poster + trailer trigger */}
          <div className="lg:col-span-4 space-y-4">
            <PosterArtwork
              src={currentMovie.posterUrl}
              alt={`${currentMovie.title} official poster`}
              title={currentMovie.title}
              year={currentMovie.year}
              tone={currentMovie.posterTone}
              className="aspect-[2/3] w-full rounded-xl border border-white/10"
            />

            <button
              type="button"
              onClick={() => setShowTrailer((prev) => !prev)}
              disabled={!currentMovie.trailerKey}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                currentMovie.trailerKey
                  ? 'bg-[#FF1E2D] text-white hover:bg-[#FF3B47] shadow-[0_0_20px_rgba(255,30,45,0.3)]'
                  : 'bg-white/5 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{showTrailer ? 'Close Trailer Player' : 'Watch Official Trailer'}</span>
            </button>
          </div>

          {/* Right metadata, spoiler-free overview, deep-dive, reviews */}
          <div className="lg:col-span-8 space-y-6">
            {/* Unboxed Metadata Row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300 border-b border-white/10 pb-4">
              <span className="font-mono font-semibold text-[#FF1E2D] tabular-nums">
                TMDB {currentMovie.rating.toFixed(1)}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono tabular-nums">{currentMovie.year}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-mono tabular-nums">
                {currentMovie.mediaType === 'tv'
                  ? currentMovie.seasonsCount
                    ? `${currentMovie.seasonsCount} ${currentMovie.seasonsCount === 1 ? 'Season' : 'Seasons'}`
                    : `${currentMovie.runtime}m/ep`
                  : `${currentMovie.runtime}m`}
              </span>
              {currentMovie.originalLanguageName && (
                <>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-semibold text-[#38BDF8]">{currentMovie.originalLanguageName}</span>
                </>
              )}
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{currentMovie.genres.join(' · ')}</span>
            </div>

            {/* Embedded Trailer Inline Player */}
            {showTrailer && currentMovie.trailerKey && (
              <div className="overflow-hidden rounded-xl border border-white/15 bg-black">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-300">
                  <span>Official Trailer — {currentMovie.title}</span>
                  <button
                    type="button"
                    onClick={() => setShowTrailer(false)}
                    aria-label="Close trailer"
                    className="rounded p-1 hover:bg-white/10 text-slate-300 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="aspect-video w-full">
                  <iframe
                    title={`${currentMovie.title} Official Trailer`}
                    src={`https://www.youtube.com/embed/${currentMovie.trailerKey}?autoplay=1&rel=0`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Cast & Director */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  {currentMovie.mediaType === 'tv' ? 'Creator' : 'Director'}
                </p>
                <p className="mt-1 font-medium text-[#F8FAFC]">{currentMovie.director}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Principal Cast</p>
                <p className="mt-1 text-slate-200">{currentMovie.cast.join(', ')}</p>
              </div>
            </div>

            {/* Spoiler-Free Summary */}
            <div className="space-y-2 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                  <span>Spoiler-Free Summary</span>
                </h2>
                <span className="font-mono text-[11px] text-[#38BDF8]">
                  Verified Safe Premise
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-slate-200">
                {currentMovie.spoilerFreeSummary}
              </p>
            </div>

            {/* Blurred Plot Deep-Dive Toggle */}
            <div className="rounded-xl border border-white/10 bg-[#05060A]/75 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    Plot Deep-Dive &amp; Narrative Beats
                  </h3>
                  <p className="text-xs text-slate-400">
                    Contains structural plot details used for semantic vector matching.
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={revealDeepDive}
                  onClick={() => setRevealDeepDive((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00A3FF]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {revealDeepDive ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hide Deep-Dive</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reveal Plot Deep-Dive</span>
                    </>
                  )}
                </button>
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed text-slate-300 transition-[filter,opacity] duration-200 ${
                  revealDeepDive ? 'blur-none opacity-100' : 'blur-sm opacity-45 select-none'
                }`}
              >
                {currentMovie.plotDeepDive}
              </p>
            </div>

            {/* Audience Review Signal */}
            <div className="space-y-3 border-t border-white/10 pt-5">
              <h3 className="text-xs font-semibold text-slate-400">
                Audience Review Signals Read by the Model
              </h3>
              <div className="space-y-2">
                {currentMovie.audienceReviews.slice(0, 2).map((review, i) => (
                  <blockquote
                    key={i}
                    className="rounded-lg bg-[#05060A]/70 border border-white/10 px-4 py-2.5 text-xs leading-relaxed text-slate-300"
                  >
                    &ldquo;{review}&rdquo;
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Primary Confirmation CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="text-xs text-slate-400">
                Active taste profile trained on{' '}
                <span className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                  {selectedMovies.length}
                </span>{' '}
                {currentMovie.mediaType === 'tv'
                  ? selectedMovies.length === 1
                    ? 'show'
                    : 'shows'
                  : selectedMovies.length === 1
                    ? 'film'
                    : 'films'}{' '}
                (plot + language + review vectors)
              </p>
              <button
                type="button"
                onClick={onConfirmAndTrain}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00A3FF] px-6 py-3 text-sm font-semibold text-[#05060A] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_20px_rgba(0,163,255,0.35)]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Re-Train With These Seeds</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
