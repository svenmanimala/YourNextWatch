import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import type { MovieRecord } from '../types/movie.ts';
import { PosterArtwork } from './PosterArtwork.tsx';

interface SelectionTrayProps {
  selectedMovies: MovieRecord[];
  onRemove: (movieId: number) => void;
  onConfirmAndTrain: () => void;
}

export const SelectionTray: React.FC<SelectionTrayProps> = ({
  selectedMovies,
  onRemove,
  onConfirmAndTrain
}) => {
  return (
    <AnimatePresence>
      {selectedMovies.length > 0 && (
        <motion.aside
          aria-label="Selected taste seeds"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-[960px] -translate-x-1/2 rounded-2xl border border-[#00A3FF]/35 bg-[#0B0E17]/95 px-3 py-2 sm:px-4 sm:py-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3 overflow-x-auto">
              <div className="shrink-0 pr-2.5 border-r border-white/10">
                <p className="hidden sm:block text-xs font-medium text-slate-400">Taste Seeds</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#00A3FF] tabular-nums whitespace-nowrap">
                  {selectedMovies.length} selected
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {selectedMovies.map((movie) => (
                  <div
                    key={movie.id}
                    className="group relative flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#05060A]/90 pr-1.5 overflow-hidden shrink-0"
                  >
                    <PosterArtwork
                      src={movie.posterUrl}
                      alt={`${movie.title} poster thumbnail`}
                      title={movie.title}
                      year={movie.year}
                      tone={movie.posterTone}
                      className="h-9 w-6 sm:h-11 sm:w-8 shrink-0"
                    />
                    <span className="max-w-[110px] truncate text-xs font-medium text-[#F8FAFC] hidden md:inline">
                      {movie.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(movie.id)}
                      aria-label={`Remove ${movie.title} from taste seeds`}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-[#FF1E2D]/20 hover:text-[#FF1E2D] transition-colors cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onConfirmAndTrain}
              className="ml-auto flex items-center gap-1.5 sm:gap-2 rounded-xl bg-[#FF1E2D] px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#FF3B47] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF] shadow-[0_0_22px_rgba(255,30,45,0.4)]"
            >
              <span className="sm:hidden">Find Similar</span>
              <span className="hidden sm:inline">Confirm &amp; Train</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
