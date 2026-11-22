import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, CheckCircle2, Compass, Cpu, Sparkles, X } from 'lucide-react';
import type { MediaType, RecommendResponse } from '../types/movie.ts';

interface AnalysisSummaryBubbleProps {
  sessionData: RecommendResponse;
  mediaType?: MediaType;
}

export const AnalysisSummaryBubble: React.FC<AnalysisSummaryBubbleProps> = ({
  sessionData,
  mediaType = 'movie'
}) => {
  const nounLower = mediaType === 'tv' ? 'shows' : 'films';
  const nounCapitalized = mediaType === 'tv' ? 'TV Shows' : 'Movies';
  const nounSingular = mediaType === 'tv' ? 'show' : 'movie';
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const diag = sessionData.ml_diagnostics;
  const summary = sessionData.taste_profile_summary;
  const seedNodes = diag?.seed_nodes ?? [];
  const totalPlotTokens = seedNodes.reduce((acc, n) => acc + n.plotTokens, 0);
  const totalReviewTokens = seedNodes.reduce((acc, n) => acc + n.reviewTokens, 0);
  const totalReviews = seedNodes.reduce((acc, n) => acc + n.reviewCount, 0);
  const topDecisions = sessionData.recommendations.slice(0, 4);
  const languageSummary = summary.seed_languages?.join(' and ') || 'English';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="Model analysis summary"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-2.5rem)] sm:w-[480px] max-h-[78vh] overflow-y-auto rounded-2xl border border-[#00A3FF]/45 bg-[#0B0E17] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00A3FF]">
                  <Cpu className="h-3.5 w-3.5 text-[#FF1E2D]" aria-hidden="true" />
                  <span>Plain-English ML Walkthrough</span>
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                  How I Found These Recommendations
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close analysis summary"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#05060A] text-slate-300 hover:border-[#FF1E2D] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              {/* Step 1: What I Read */}
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-semibold text-[#38BDF8]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>1. What I Read From Your Taste Seeds</span>
                </h3>
                <div className="rounded-xl border border-white/10 bg-[#05060A]/85 p-3.5 space-y-2.5 text-slate-300 leading-relaxed">
                  <p>
                    Instead of looking only at broad genre labels, I read the full story summaries,
                    narrative clues, and real audience reviews for{' '}
                    <span className="font-semibold text-[#F8FAFC]">
                      {summary.seed_titles.join(', ')}
                    </span>
                    . In total, I analyzed{' '}
                    <span className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                      {totalPlotTokens || '—'}
                    </span>{' '}
                    story plot terms and{' '}
                    <span className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                      {totalReviewTokens || '—'}
                    </span>{' '}
                    audience review phrases across{' '}
                    <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                      {totalReviews}
                    </span>{' '}
                    viewer reviews.
                  </p>

                  {seedNodes.length > 0 && (
                    <div className="space-y-1.5 border-t border-white/10 pt-2.5">
                      <p className="text-[11px] font-medium text-slate-400">
                        Strongest vibe noticed in each seed {nounSingular}:
                      </p>
                      {seedNodes.map((node) => (
                        <div
                          key={node.id}
                          className="flex items-center justify-between gap-2 text-[11px]"
                        >
                          <span className="text-slate-200 font-medium truncate">
                            {node.title} ({node.plotTokens} plot · {node.reviewTokens} review terms)
                          </span>
                          <span className="font-mono text-[#FF1E2D] shrink-0">
                            {node.dominantAxis}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Step 2: How I Mapped Your Taste */}
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-semibold text-[#FF1E2D]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>2. How I Built Your Taste Fingerprint</span>
                </h3>
                <div className="rounded-xl border border-white/10 bg-[#05060A]/85 p-3.5 space-y-2 text-slate-300 leading-relaxed">
                  <p>
                    I placed every film onto a{' '}
                    <span className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                      {diag?.embedding_dimensions ?? 192}-point
                    </span>{' '}
                    cinema map—giving{' '}
                    <span className="font-semibold text-[#38BDF8]">55% weight</span> to what happens
                    in the plot and{' '}
                    <span className="font-semibold text-[#38BDF8]">45% weight</span> to how viewers
                    describe the tone, tension, and pacing. Then I blended all of your chosen seeds
                    into one central taste anchor so the recommendations reflect their shared DNA.
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Language lock: I spotted{' '}
                    <span className="text-[#38BDF8] font-medium">{languageSummary}</span> cinema in
                    your picks and expanded the search pool with movies in the same language first.
                  </p>
                </div>
              </div>

              {/* Step 3: How I Scored & Filtered */}
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-semibold text-[#00A3FF]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    3. How I Narrowed Down {diag?.catalog_size ?? 40} {nounCapitalized}
                  </span>
                </h3>
                <div className="rounded-xl border border-white/10 bg-[#05060A]/85 p-3.5 space-y-1.5 text-slate-300 leading-relaxed">
                  <p>
                    I measured how closely each candidate’s plot and audience feel aligns with your
                    taste anchor (88% narrative vibe similarity + 12% viewer rating quality),
                    removed your already-selected seeds so there are no repeats, and fetched live
                    posters and streaming availability.
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Live adjustments made so far:{' '}
                    <span className="font-mono text-slate-200 tabular-nums">
                      {summary.rocchio_step}
                    </span>{' '}
                    ({summary.liked_count} loved · {summary.disliked_count} filtered out). Every
                    reaction nudges your taste anchor toward {nounLower} you love and away from misses.
                  </p>
                </div>
              </div>

              {/* Step 4: What I Decided & Why */}
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-semibold text-[#38BDF8]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>4. Why These Top Matches Won</span>
                </h3>
                <div className="rounded-xl border border-white/10 bg-[#05060A]/85 p-3.5 space-y-2.5">
                  {summary.top_themes.length > 0 && (
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Shared story motifs prioritized:{' '}
                      <span className="text-slate-100 font-medium">
                        {summary.top_themes.join(' · ')}
                      </span>
                    </p>
                  )}
                  <ul className="space-y-2 border-t border-white/10 pt-2.5">
                    {topDecisions.map((rec, i) => (
                      <li key={rec.id} className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-100 font-semibold truncate">
                            <span className="font-mono text-slate-500 mr-1.5 tabular-nums">
                              {i + 1}.
                            </span>
                            {rec.title}
                            {rec.originalLanguageName ? ` (${rec.originalLanguageName})` : ''}
                          </span>
                          <span className="font-mono font-semibold text-[#38BDF8] tabular-nums shrink-0">
                            {rec.matchScore.toFixed(1)}% match
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug pl-4">
                          {rec.whyMatched}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Bottom-right floating summary bubble trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Hide model analysis summary' : 'Show model analysis summary'}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shadow-[0_10px_32px_rgba(0,0,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF] ${
          isOpen
            ? 'border-[#FF1E2D] bg-[#FF1E2D] text-white'
            : 'border-[#00A3FF]/60 bg-[#0B0E17] text-[#F8FAFC] hover:border-[#00A3FF] hover:bg-[#05060A]'
        }`}
      >
        <Sparkles
          className={`h-3.5 w-3.5 ${isOpen ? 'text-white' : 'text-[#00A3FF]'}`}
          aria-hidden="true"
        />
        <span>Model Analysis</span>
        <span
          className={`font-mono text-[11px] tabular-nums ${
            isOpen ? 'text-white/90' : 'text-[#38BDF8]'
          }`}
        >
          · {diag?.catalog_size ?? 40} {nounLower}
        </span>
      </button>
    </div>
  );
};
