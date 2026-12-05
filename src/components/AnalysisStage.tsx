import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Cpu,
  Globe2,
  Layers,
  Loader2,
  Terminal
} from 'lucide-react';
import type { MediaType, MlDiagnostics } from '../types/movie.ts';

interface PipelineStep {
  title: string;
  operation: string;
  detail: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    title: '1. Plot, Language & Audience Review Ingestion',
    operation: 'Tokenizing plots, regional cues & viewer sentiment',
    detail: 'Extracting narrative descriptors and locking original language affinity.'
  },
  {
    title: '2. Dual Semantic Embedding Synthesis',
    operation: 'e_m = Normalize(0.55 · v_plot + 0.45 · v_reviews)',
    detail: 'Projecting films onto 14 curated cinema concept axes + 136 hashed TF-IDF dimensions.'
  },
  {
    title: '3. Taste Centroid Construction (u_0)',
    operation: 'u_0 = Normalize(mean(e_seed_1 ... e_seed_k))',
    detail: 'Balancing multi-seed vectors into an L2-normalized anchor in 192-D space.'
  },
  {
    title: '4. Language-Locked Cosine & Hybrid Scoring',
    operation: 'Score = 0.88 · cos(u_0, e_m) + lang_affinity + prior',
    detail: 'Prioritizing same-language cinema pools while calibrating Bayesian quality priors.'
  },
  {
    title: '5. Streaming Providers & Evidence Synthesis',
    operation: 'Mapping watch providers, trailers & overlap cues',
    detail: 'Verifying real posters, trailers, and shared review motifs across top matches.'
  }
];

interface ConsoleLogEntry {
  id: string;
  elapsed: string;
  stageTag: string;
  message: string;
  detail?: string;
}

interface AnalysisStageProps {
  mediaType?: MediaType;
  seedTitles: string[];
  seedLanguages?: string[];
  diagnostics?: MlDiagnostics | null;
  isApiReady: boolean;
}

interface VectorNode {
  angle: number;
  radiusRatio: number;
  speed: number;
  size: number;
  hue: 'blue' | 'cyan' | 'red';
  phase: number;
}

export const AnalysisStage: React.FC<AnalysisStageProps> = ({
  mediaType = 'movie',
  seedTitles,
  seedLanguages = [],
  diagnostics,
  isApiReady
}) => {
  const itemPlural = mediaType === 'tv' ? 'shows' : 'films';
  const [activeStep, setActiveStep] = useState(0);
  const [streamedCount, setStreamedCount] = useState(1);
  const consoleScrollRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStepRef = useRef(0);

  const seedKey = seedTitles.join('|');
  const languageLabel = seedLanguages.length > 0 ? seedLanguages.join(' + ') : 'Detecting...';

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  const consoleTimeline = useMemo<ConsoleLogEntry[]>(() => {
    const seedList = seedTitles.join(', ');
    const plotTokenTotal = diagnostics?.seed_nodes?.reduce((sum, n) => sum + n.plotTokens, 0);
    const reviewTokenTotal = diagnostics?.seed_nodes?.reduce((sum, n) => sum + n.reviewTokens, 0);
    const catalogCount = diagnostics?.catalog_size;
    const dims = diagnostics?.embedding_dimensions ?? 192;
    const axesCount = diagnostics?.concept_axes_count ?? 14;
    const topMatch = diagnostics?.candidate_nodes?.[0];

    return [
      {
        id: 'init',
        elapsed: '00.12s',
        stageTag: 'Ingest',
        message: `Initializing semantic pipeline for ${seedList}...`
      },
      {
        id: 'lang-lock',
        elapsed: '00.65s',
        stageTag: 'Language',
        message: `Locking language affinity (${languageLabel}) and expanding TMDB pools...`
      },
      {
        id: 'encode-plots',
        elapsed: '01.25s',
        stageTag: 'NLP',
        message: 'Encoding narrative plots...',
        detail: plotTokenTotal
          ? `${plotTokenTotal} narrative tokens vectorized`
          : 'Tokenizing premises & structural plot arcs'
      },
      {
        id: 'encode-reviews',
        elapsed: '01.95s',
        stageTag: 'Sentiment',
        message: 'Vectorizing audience review signals & emotional tone...',
        detail: reviewTokenTotal
          ? `${reviewTokenTotal} review tokens weighted at 45%`
          : 'Weighting audience mood motifs (v_reviews = 0.45)'
      },
      {
        id: 'dual-embed',
        elapsed: '02.65s',
        stageTag: 'Embedding',
        message: `Projecting into ${dims}-D semantic space (${axesCount} concept axes + TF-IDF)...`
      },
      {
        id: 'centroid',
        elapsed: '03.35s',
        stageTag: 'Centroid',
        message: `Computing L2-normalized taste anchor u_0 across ${seedTitles.length} seed(s)...`
      },
      {
        id: 'vibe-align',
        elapsed: '04.10s',
        stageTag: 'Scoring',
        message: 'Calculating vibe-alignment...',
        detail: catalogCount
          ? `Cosine similarity cos(u_0, e_m) over ${catalogCount} ${itemPlural}`
          : 'Evaluating angular proximity & rating priors'
      },
      {
        id: 'providers',
        elapsed: '04.85s',
        stageTag: 'Streaming',
        message: 'Querying global streaming databases...',
        detail: 'Hydrating posters, watch providers & regional storefronts'
      },
      {
        id: 'evidence',
        elapsed: '05.55s',
        stageTag: 'Explain',
        message: topMatch
          ? `Finalizing top matches — lead candidate ${topMatch.title} (${topMatch.matchScore.toFixed(1)}%)...`
          : 'Synthesizing match reasoning & Rocchio feedback weights...'
      }
    ];
  }, [seedTitles, languageLabel, diagnostics, itemPlural]);

  useEffect(() => {
    setActiveStep(0);
    setStreamedCount(1);

    const stepTimers = [
      window.setTimeout(() => setActiveStep(1), 1150),
      window.setTimeout(() => setActiveStep(2), 2350),
      window.setTimeout(() => setActiveStep(3), 3600),
      window.setTimeout(() => setActiveStep(4), 4850)
    ];

    const logDelays = [550, 1150, 1850, 2550, 3250, 4000, 4750, 5450];
    const logTimers = logDelays.map((delay, idx) =>
      window.setTimeout(() => setStreamedCount(idx + 2), delay)
    );

    return () => {
      stepTimers.forEach(window.clearTimeout);
      logTimers.forEach(window.clearTimeout);
    };
  }, [seedKey]);

  const visibleEntries = useMemo(() => {
    const base = consoleTimeline.slice(0, Math.min(streamedCount, consoleTimeline.length));
    if (isApiReady && streamedCount >= consoleTimeline.length) {
      return [
        ...base,
        {
          id: 'ready',
          elapsed: '05.90s',
          stageTag: 'Complete',
          message: `Ranked ${diagnostics?.candidate_nodes?.length ?? 12} personalized matches ready.`
        }
      ];
    }
    return base;
  }, [consoleTimeline, streamedCount, isApiReady, diagnostics]);

  useEffect(() => {
    const el = consoleScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [visibleEntries.length]);

  // Full-screen intuitive 2D semantic constellation & radar sweep animation (zero controls)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const nodes: VectorNode[] = Array.from({ length: 68 }, (_, i) => ({
      angle: (i / 68) * Math.PI * 2 + (i % 5) * 0.23,
      radiusRatio: 0.19 + ((i * 37) % 100) / 145,
      speed: (i % 2 === 0 ? 1 : -1) * (0.04 + ((i * 13) % 19) * 0.004),
      size: i % 6 === 0 ? 4.2 : 2.4,
      hue: i % 9 === 0 ? 'red' : i % 3 === 0 ? 'cyan' : 'blue',
      phase: i * 0.65
    }));

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = prefersReducedMotion ? 1.5 : (now - startTime) * 0.001;
      const stepFactor = (activeStepRef.current + 1) / 5;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Deep cinema obsidian backdrop with atmospheric red/blue ambient halos
      const cx = width * 0.5;
      const cy = height * 0.48;
      const maxR = Math.min(width, height) * 0.62;

      const bgGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, maxR * 1.25);
      bgGrad.addColorStop(0, 'rgba(0, 163, 255, 0.16)');
      bgGrad.addColorStop(0.38, 'rgba(255, 30, 45, 0.09)');
      bgGrad.addColorStop(0.78, 'rgba(11, 14, 23, 0.55)');
      bgGrad.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Expanding semantic sonar rings
      for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ringPhase = (t * 0.24 + rIdx * 0.25) % 1;
        const radius = 44 + ringPhase * maxR;
        const alpha = (1 - ringPhase) * 0.28;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          rIdx % 2 === 0
            ? `rgba(0, 163, 255, ${alpha.toFixed(3)})`
            : `rgba(255, 30, 45, ${(alpha * 0.8).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Static concentric semantic shells
      [0.24, 0.44, 0.66, 0.88].forEach((ratio, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * ratio, 0, Math.PI * 2);
        ctx.setLineDash(idx % 2 === 1 ? [4, 9] : []);
        ctx.strokeStyle =
          idx === 1 ? 'rgba(0, 163, 255, 0.18)' : 'rgba(148, 163, 184, 0.09)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Rotating radar beam sweep
      const sweepAngle = t * 0.72;
      const beamSpan = 0.46;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      const sweepGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, maxR);
      sweepGrad.addColorStop(0, 'rgba(0, 163, 255, 0.26)');
      sweepGrad.addColorStop(0.6, 'rgba(0, 163, 255, 0.08)');
      sweepGrad.addColorStop(1, 'rgba(0, 163, 255, 0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -beamSpan, 0);
      ctx.closePath();
      ctx.fillStyle = sweepGrad;
      ctx.fill();
      ctx.restore();

      // Candidate vector nodes & similarity tether filaments
      const seedCount = Math.max(1, seedTitles.length);
      const seedAnchors: Array<{ x: number; y: number }> = [];
      for (let s = 0; s < seedCount; s++) {
        const a = t * 0.35 + (s / seedCount) * Math.PI * 2;
        const dist = 56 + (seedCount > 1 ? 18 : 0);
        seedAnchors.push({
          x: cx + Math.cos(a) * dist,
          y: cy + Math.sin(a) * dist * 0.82
        });
      }

      nodes.forEach((node, idx) => {
        const curAngle = node.angle + t * node.speed;
        const r = maxR * node.radiusRatio;
        const x = cx + Math.cos(curAngle) * r;
        const y = cy + Math.sin(curAngle) * r * 0.84;

        // Check angular proximity to radar sweep
        let diff = ((curAngle - sweepAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        const litBySweep = Math.max(0, 1 - diff / 0.9);
        const isAlignedMatch = idx % 5 === 0 && stepFactor >= 0.4;

        if (isAlignedMatch || litBySweep > 0.35) {
          const lineAlpha = isAlignedMatch ? 0.34 : litBySweep * 0.22;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(x, y);
          ctx.strokeStyle =
            node.hue === 'red'
              ? `rgba(255, 30, 45, ${lineAlpha.toFixed(3)})`
              : `rgba(0, 163, 255, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = isAlignedMatch ? 1.2 : 0.8;
          ctx.stroke();
        }

        const pulse = 0.72 + Math.sin(t * 2.4 + node.phase) * 0.28;
        const dotAlpha = Math.min(1, (isAlignedMatch ? 0.92 : 0.42 + litBySweep * 0.5) * pulse);
        ctx.beginPath();
        ctx.arc(x, y, node.size * (isAlignedMatch ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fillStyle =
          node.hue === 'red'
            ? `rgba(255, 30, 45, ${dotAlpha.toFixed(3)})`
            : node.hue === 'cyan'
              ? `rgba(56, 189, 248, ${dotAlpha.toFixed(3)})`
              : `rgba(0, 163, 255, ${dotAlpha.toFixed(3)})`;
        ctx.fill();
      });

      // Seed anchor red nodes & vectors converging to taste core
      seedAnchors.forEach((anchor, idx) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(anchor.x, anchor.y);
        ctx.strokeStyle = 'rgba(255, 30, 45, 0.78)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Traveling signal pulse from seed to centroid
        const p = (t * 0.85 + idx * 0.3) % 1;
        const px = anchor.x + (cx - anchor.x) * p;
        const py = anchor.y + (cy - anchor.y) * p;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.fill();

        // Red beacon halo
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 30, 45, 0.22)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FF1E2D';
        ctx.fill();
      });

      // Central taste centroid core
      const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 38);
      coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      coreGlow.addColorStop(0.25, 'rgba(0, 163, 255, 0.85)');
      coreGlow.addColorStop(0.65, 'rgba(255, 30, 45, 0.25)');
      coreGlow.addColorStop(1, 'rgba(0, 163, 255, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx.fillStyle = coreGlow;
      ctx.fill();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [seedTitles.length]);

  const progress = ((activeStep + 1) / PIPELINE_STEPS.length) * 100;

  return (
    <section
      aria-label="Full-Screen Cinema Discovery Animation and ML Pipeline"
      className="relative min-h-screen pt-32 sm:pt-20 w-full overflow-hidden bg-[#05060A] flex items-center"
    >
      {/* Full-screen ambient vector constellation animation (zero controls) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Subtle radial vignette for crystal-clear typography over the full-screen animation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,6,10,0.32)_0%,rgba(5,6,10,0.82)_78%,#05060A_100%)]"
      />

      {/* Overlaid ML Information & Live Streaming Diagnostic Console */}
      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6 py-8 space-y-6">
        {/* Top Hero Status Over Canvas */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#00A3FF]">
              <Cpu className="h-4 w-4 text-[#FF1E2D]" aria-hidden="true" />
              <span>Discovering Similar Cinema</span>
            </div>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] leading-tight">
              Finding Matches for{' '}
              <span className="text-[#00A3FF]">{seedTitles.join(' + ')}</span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              Mapping narrative plots, audience sentiment, and{' '}
              <span className="text-[#38BDF8] font-medium">{languageLabel}</span> affinity across semantic vector space.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums shrink-0 rounded-xl border border-[#00A3FF]/30 bg-[#05060A]/85 px-4 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Globe2 className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
              <span>{languageLabel}</span>
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-[#38BDF8] font-semibold">
              {diagnostics ? `${diagnostics.catalog_size} ${itemPlural}` : 'Scanning catalog'}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-[#FF1E2D] font-semibold">
              Stage {activeStep + 1}/{PIPELINE_STEPS.length}
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[#FF1E2D] via-[#00A3FF] to-[#38BDF8]"
            initial={{ width: '12%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Overlaid 2-Column Information Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Left: Streaming ML Execution Diagnostic Console */}
          <div
            aria-label="Backend ML diagnostic console"
            className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#00A3FF]/35 bg-[#05060A]/88 shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0E17]/95 px-5 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                <h2 className="text-xs font-semibold tracking-wide text-[#F8FAFC]">
                  ML Execution Diagnostic Console
                </h2>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                <span className="text-slate-400">
                  Tasks:{' '}
                  <span className="text-[#38BDF8] font-semibold">
                    {visibleEntries.length}/{consoleTimeline.length + (isApiReady ? 1 : 0)}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                  {isApiReady && streamedCount >= consoleTimeline.length ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
                      <span>Complete</span>
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-3.5 w-3.5 text-[#FF1E2D] animate-spin" aria-hidden="true" />
                      <span>Streaming</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            <div
              ref={consoleScrollRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex-1 max-h-[340px] overflow-y-auto px-5 py-4 font-mono text-xs space-y-2"
            >
              {visibleEntries.map((entry, idx) => {
                const isLast = idx === visibleEntries.length - 1;
                const isRunning = isLast && !(isApiReady && entry.id === 'ready');
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex items-start gap-3 rounded-lg px-2.5 py-1.5 ${
                      isRunning ? 'bg-[#00A3FF]/12 text-[#F8FAFC]' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-slate-500 tabular-nums shrink-0">[{entry.elapsed}]</span>
                    <span
                      className={`w-20 shrink-0 font-semibold ${
                        entry.id === 'ready'
                          ? 'text-[#00A3FF]'
                          : isRunning
                            ? 'text-[#FF1E2D]'
                            : 'text-[#38BDF8]'
                      }`}
                    >
                      {entry.stageTag}
                    </span>
                    <div className="min-w-0 flex-1 leading-relaxed">
                      <span className={isRunning ? 'text-[#F8FAFC] font-medium' : 'text-slate-200'}>
                        {entry.message}
                      </span>
                      {entry.detail && (
                        <span className="text-slate-400 text-[11px] ml-1.5">— {entry.detail}</span>
                      )}
                    </div>
                    <span className="shrink-0 text-[11px] tabular-nums pl-2">
                      {isRunning ? (
                        <span className="text-[#FF1E2D]">Running</span>
                      ) : (
                        <span className="text-[#38BDF8]">Done</span>
                      )}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Pipeline Stages */}
          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#0B0E17]/88 p-5 flex flex-col justify-between gap-4 shadow-[0_16px_48px_rgba(0,0,0,0.75)]">
            <div>
              <h2 className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2 mb-3.5">
                <Layers className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                <span>Semantic Vector Pipeline</span>
              </h2>
              <ul className="space-y-2">
                {PIPELINE_STEPS.map((step, index) => {
                  const done = index < activeStep;
                  const current = index === activeStep;
                  return (
                    <li
                      key={step.title}
                      className={`rounded-xl border px-3.5 py-2.5 transition-colors ${
                        current
                          ? 'border-[#00A3FF]/60 bg-[#00A3FF]/12'
                          : done
                            ? 'border-white/10 bg-[#05060A]/75'
                            : 'border-white/5 bg-[#05060A]/40 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            current ? 'text-[#00A3FF]' : done ? 'text-[#FF1E2D]' : 'text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#F8FAFC]">{step.title}</p>
                          <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-xl border border-[#FF1E2D]/30 bg-[#FF1E2D]/8 px-3.5 py-2.5 text-[11px] text-slate-300">
              <span className="font-semibold text-[#FF1E2D]">Dual-Signal Engine: </span>
              192-D plot + audience review vectors with live Rocchio updates (
              <code className="font-mono text-slate-100">α=1.0, β=0.85, γ=0.35</code>).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
