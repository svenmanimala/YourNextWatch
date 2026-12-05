import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Play, Plus, ShieldCheck, Tv, X } from 'lucide-react';
import type { MovieRecord, RecommendedMovie } from '../types/movie.ts';
import { PosterArtwork } from './PosterArtwork.tsx';

interface MovieDetailModalProps {
  movie: MovieRecord | RecommendedMovie | null;
  isAlreadySeed?: boolean;
  onAddSeed?: (movie: MovieRecord | RecommendedMovie) => void;
  onClose: () => void;
}

export const MovieDetailModal: React.FC<MovieDetailModalProps> = ({
  movie,
  isAlreadySeed = false,
  onAddSeed,
  onClose
}) => {
  const [revealDeepDive, setRevealDeepDive] = useState(false);
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  useEffect(() => {
    setRevealDeepDive(false);
    setPlayingTrailer(false);
    setBackdropFailed(false);
  }, [movie?.id, movie?.backdropUrl]);

  useEffect(() => {
    if (!movie) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movie, onClose]);

  const matchScore = movie && 'matchScore' in movie ? movie.matchScore : null;
  const whyMatched = movie && 'whyMatched' in movie ? movie.whyMatched : null;

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${movie.title} full details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#00A3FF]/30 bg-[#0B0E17] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${movie.title} details`}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#05060A]/90 text-slate-200 hover:border-[#FF1E2D] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Backdrop header */}
            <div className="relative h-48 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[#05060A]">
              {movie.backdropUrl && !backdropFailed && (
                <img
                  src={movie.backdropUrl}
                  alt={`${movie.title} scene backdrop`}
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropFailed(true)}
                  className="h-full w-full object-cover opacity-50"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-[#0B0E17]/65 to-transparent"
              />
              <div className="absolute bottom-4 left-6 right-16">
                {matchScore !== null && (
                  <span className="inline-block mb-1.5 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {matchScore.toFixed(1)}% Vibe Match
                  </span>
                )}
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {movie.title}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-300 font-mono tabular-nums">
                  <span>{movie.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {movie.mediaType === 'tv'
                      ? movie.seasonsCount
                        ? `${movie.seasonsCount} ${movie.seasonsCount === 1 ? 'Season' : 'Seasons'} · ${movie.runtime}m/ep`
                        : `${movie.runtime}m/ep`
                      : `${movie.runtime}m`}
                  </span>
                  {movie.originalLanguageName && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans font-semibold text-[#38BDF8]">
                        {movie.originalLanguageName}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FF1E2D] font-semibold">TMDB {movie.rating.toFixed(1)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans">{movie.genres.join(' · ')}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              <div className="sm:col-span-4 space-y-3">
                <PosterArtwork
                  src={movie.posterUrl}
                  alt={`${movie.title} poster`}
                  title={movie.title}
                  year={movie.year}
                  tone={movie.posterTone}
                  className="aspect-[2/3] w-full rounded-xl border border-white/10"
                />

                <button
                  type="button"
                  disabled={!movie.trailerKey}
                  onClick={() => setPlayingTrailer((prev) => !prev)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    movie.trailerKey
                      ? 'bg-[#FF1E2D] text-white hover:bg-[#FF3B47] shadow-[0_0_20px_rgba(255,30,45,0.3)]'
                      : 'bg-white/5 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>{playingTrailer ? 'Hide Trailer' : 'Watch Official Trailer'}</span>
                </button>

                {onAddSeed && !isAlreadySeed && (
                  <button
                    type="button"
                    onClick={() => {
                      onAddSeed(movie);
                      onClose();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#00A3FF]/50 bg-[#00A3FF]/15 px-4 py-2.5 text-sm font-semibold text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Seeds &amp; Compare</span>
                  </button>
                )}
              </div>

              <div className="sm:col-span-8 space-y-5">
                {whyMatched && (
                  <div className="rounded-xl border border-[#00A3FF]/35 bg-[#00A3FF]/10 px-4 py-3 text-xs leading-relaxed text-[#E0F2FE]">
                    <span className="font-semibold text-[#38BDF8]">Why This Matched: </span>
                    {whyMatched}
                  </div>
                )}

                {playingTrailer && movie.trailerKey && (
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-black">
                    <iframe
                      title={`${movie.title} Official Trailer`}
                      src={`https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1&rel=0`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">
                      {movie.mediaType === 'tv' ? 'Creator' : 'Director'}
                    </p>
                    <p className="font-medium text-[#F8FAFC]">{movie.director}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Cast</p>
                    <p className="text-slate-200">{movie.cast.join(', ')}</p>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-white/10 pt-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC]">
                    <ShieldCheck className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                    <span>Spoiler-Free Summary</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {movie.spoilerFreeSummary}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#05060A]/75 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-200">
                      Plot Deep-Dive
                    </span>
                    <button
                      type="button"
                      aria-expanded={revealDeepDive}
                      onClick={() => setRevealDeepDive((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:border-[#00A3FF]/50 hover:text-white cursor-pointer"
                    >
                      {revealDeepDive ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reveal</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed text-slate-300 transition-[filter,opacity] duration-200 ${
                      revealDeepDive ? 'blur-none opacity-100' : 'blur-sm opacity-45 select-none'
                    }`}
                  >
                    {movie.plotDeepDive}
                  </p>
                </div>

                {/* Where to Watch Breakdown */}
                <div className="space-y-2.5 border-t border-white/10 pt-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <Tv className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
                    <span>Where to Watch</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg border border-white/10 bg-[#05060A]/75 p-2.5">
                      <p className="text-slate-400 mb-1">Stream</p>
                      <p className="text-slate-100 font-medium">
                        {movie.watchProviders.stream.length > 0
                          ? movie.watchProviders.stream.join(', ')
                          : 'Not on subscription'}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#05060A]/75 p-2.5">
                      <p className="text-slate-400 mb-1">Rent</p>
                      <p className="text-slate-100 font-medium">
                        {movie.watchProviders.rent.length > 0
                          ? movie.watchProviders.rent.join(', ')
                          : 'Unavailable'}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#05060A]/75 p-2.5">
                      <p className="text-slate-400 mb-1">Buy</p>
                      <p className="text-slate-100 font-medium">
                        {movie.watchProviders.buy.length > 0
                          ? movie.watchProviders.buy.join(', ')
                          : 'Unavailable'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
