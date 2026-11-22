import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, Eye, Film, Loader2, Search, Share2, Sparkles, Tv, X } from 'lucide-react';
import type { MediaType, MovieRecord, RecommendedMovie, RecommendResponse } from './types/movie.ts';
import { TopBar, type AppStage } from './components/TopBar.tsx';
import { PosterArtwork } from './components/PosterArtwork.tsx';
import { SelectionTray } from './components/SelectionTray.tsx';
import { InspectionDrawer } from './components/InspectionDrawer.tsx';
import { AnalysisStage } from './components/AnalysisStage.tsx';
import { AnalysisSummaryBubble } from './components/AnalysisSummaryBubble.tsx';
import { RecommendationCard } from './components/RecommendationCard.tsx';
import { MovieDetailModal } from './components/MovieDetailModal.tsx';
import { ShareProfileModal } from './components/ShareProfileModal.tsx';
import { classifyMovieVibes, VIBE_OPTIONS, type VibeKey } from './ml/vibes.ts';
import { SEED_MOVIE_ARTWORK, SEED_TV_ARTWORK } from './ml/seedArtwork.ts';

const ANALYSIS_MIN_DURATION_MS = 6200;

const DEFAULT_COLLAGE_BY_TYPE: Record<MediaType, string[]> = {
  movie: Object.values(SEED_MOVIE_ARTWORK)
    .map((a) => (a.poster ? `https://image.tmdb.org/t/p/w500${a.poster}` : ''))
    .filter(Boolean)
    .slice(0, 30),
  tv: Object.values(SEED_TV_ARTWORK)
    .map((a) => (a.poster ? `https://image.tmdb.org/t/p/w500${a.poster}` : ''))
    .filter(Boolean)
    .slice(0, 30)
};

function useGridColumns(gridRef: React.RefObject<HTMLDivElement | null>, depsKey: string): number {
  const [cols, setCols] = useState(4);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const measure = () => {
      const style = window.getComputedStyle(el);
      const template = style.gridTemplateColumns;
      if (!template || template === 'none') return;
      const count = template.trim().split(/\s+/).length;
      if (count >= 1) {
        setCols(count);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [gridRef, depsKey]);

  return cols;
}

function getRowMultipleCount(totalAvailable: number, colCount: number, targetRows: number): number {
  if (totalAvailable <= 0) return 0;
  if (totalAvailable < colCount) return totalAvailable;
  const maxFullRowsCount = Math.floor(totalAvailable / colCount) * colCount;
  const desired = targetRows * colCount;
  return Math.min(desired, maxFullRowsCount);
}

export default function App() {
  const [stage, setStage] = useState<AppStage>('select');
  const [mediaType, setMediaType] = useState<MediaType>('movie');
  const [movies, setMovies] = useState<MovieRecord[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [loadingMoreTrending, setLoadingMoreTrending] = useState(false);
  const [trendingPage, setTrendingPage] = useState(1);
  const [hasMoreTrendingPages, setHasMoreTrendingPages] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [collagePoolByType, setCollagePoolByType] = useState<Record<MediaType, string[]>>({
    movie: [],
    tv: []
  });

  const [discoverRows, setDiscoverRows] = useState(3);
  const [recRows, setRecRows] = useState(3);

  const [searchQuery, setSearchQuery] = useState('');

  const [selectedByType, setSelectedByType] = useState<Record<MediaType, MovieRecord[]>>({
    movie: [],
    tv: []
  });
  const selectedMovies = selectedByType[mediaType];
  const [activeInspectId, setActiveInspectId] = useState<number | null>(null);
  const [modalMovie, setModalMovie] = useState<MovieRecord | RecommendedMovie | null>(null);

  const [sessionData, setSessionData] = useState<RecommendResponse | null>(null);
  const [isAnalysisApiReady, setIsAnalysisApiReady] = useState(false);
  const [isAnalysisTimerReady, setIsAnalysisTimerReady] = useState(false);

  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [dislikedIds, setDislikedIds] = useState<number[]>([]);
  const [isUpdatingFeedback, setIsUpdatingFeedback] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const [activeVibe, setActiveVibe] = useState<VibeKey>('all');
  const [shareModalState, setShareModalState] = useState<{
    isOpen: boolean;
    url: string;
    initialCopied: boolean;
  }>({ isOpen: false, url: '', initialCopied: false });

  const discoverGridRef = useRef<HTMLDivElement | null>(null);
  const recGridRef = useRef<HTMLDivElement | null>(null);
  const searchTimeoutRef = useRef<number | null>(null);
  const analysisTimerRef = useRef<number | null>(null);
  const trainingRunIdRef = useRef(0);
  const catalogReqIdRef = useRef(0);
  const shareRestoredRef = useRef(false);

  const discoverCols = useGridColumns(discoverGridRef, `${stage}-${mediaType}-${movies.length}-${loadingCatalog}`);
  const recCols = useGridColumns(recGridRef, `${stage}-${mediaType}-${activeVibe}-${sessionData?.recommendations.length ?? 0}`);

  const fetchTrending = useCallback(
    async (page = 1, append = false, targetType: MediaType = mediaType) => {
      const reqId = ++catalogReqIdRef.current;
      if (append) {
        setLoadingMoreTrending(true);
      } else {
        setLoadingCatalog(true);
        setCatalogError(null);
      }
      try {
        const res = await fetch(`/api/movies/trending?page=${page}&type=${targetType}`);
        if (!res.ok) throw new Error('Unable to load catalog.');
        const data = (await res.json()) as { results: MovieRecord[] };
        if (catalogReqIdRef.current !== reqId) return;
        const incoming = data.results ?? [];
        if (incoming.length === 0) {
          setHasMoreTrendingPages(false);
        } else {
          setHasMoreTrendingPages(page < 5);
          setTrendingPage(page);
          const validPosters = incoming
            .map((m) => m.posterUrl)
            .filter((url): url is string => Boolean(url && (url.startsWith('http') || url.startsWith('/'))));
          if (validPosters.length > 0) {
            setCollagePoolByType((prev) => {
              const existing = prev[targetType];
              const merged = append ? Array.from(new Set([...existing, ...validPosters])) : validPosters;
              return { ...prev, [targetType]: merged.slice(0, 30) };
            });
          }
          if (append) {
            setMovies((prev) => {
              const seen = new Set(prev.map((m) => m.id));
              const unique = incoming.filter((m) => !seen.has(m.id));
              return [...prev, ...unique];
            });
          } else {
            setMovies(incoming);
          }
        }
      } catch (err) {
        if (!append && catalogReqIdRef.current === reqId) {
          setCatalogError(err instanceof Error ? err.message : 'Catalog load failed.');
        }
      } finally {
        if (catalogReqIdRef.current === reqId) {
          setLoadingCatalog(false);
          setLoadingMoreTrending(false);
        }
      }
    },
    [mediaType]
  );

  const handleSwitchMediaType = useCallback(
    (nextType: MediaType) => {
      if (nextType === mediaType) return;
      setMediaType(nextType);
      setSearchQuery('');
      setDiscoverRows(3);
      setTrendingPage(1);
      setHasMoreTrendingPages(true);
      setCatalogError(null);
      void fetchTrending(1, false, nextType);
    },
    [mediaType, fetchTrending]
  );

  useEffect(() => {
    const q = searchQuery.trim();
    if (q) return;
    fetchTrending(1, false, mediaType);
  }, [mediaType, fetchTrending]);

  // Restore shared taste profile links (?share=1&type=...&seeds=...)
  useEffect(() => {
    if (shareRestoredRef.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('share') !== '1') return;

    const rawSeeds = (params.get('seeds') ?? '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((id) => Number.isFinite(id) && id > 0);

    if (rawSeeds.length === 0) return;

    shareRestoredRef.current = true;
    const sharedType: MediaType = params.get('type') === 'tv' ? 'tv' : 'movie';
    const sharedLiked = (params.get('liked') ?? '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((id) => Number.isFinite(id) && id > 0);
    const sharedDisliked = (params.get('disliked') ?? '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((id) => Number.isFinite(id) && id > 0);
    const sharedVibeParam = params.get('vibe') as VibeKey | null;
    const validVibe = VIBE_OPTIONS.some((v) => v.key === sharedVibeParam)
      ? (sharedVibeParam as VibeKey)
      : 'all';

    setMediaType(sharedType);
    setActiveVibe(validVibe);
    setLikedIds(sharedLiked);
    setDislikedIds(sharedDisliked);

    void (async () => {
      try {
        const previewResponses = await Promise.all(
          rawSeeds.map(async (id) => {
            const res = await fetch(`/api/movies/${id}/preview?type=${sharedType}`);
            return res.ok ? ((await res.json()) as MovieRecord) : null;
          })
        );
        const restoredSeeds = previewResponses.filter((m): m is MovieRecord => Boolean(m));
        if (restoredSeeds.length > 0) {
          setSelectedByType((prev) => ({ ...prev, [sharedType]: restoredSeeds }));
        }

        const initRes = await fetch('/api/recommend/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            confirmed_movie_ids: rawSeeds,
            media_type: sharedType
          })
        });
        if (!initRes.ok) return;
        let payload = (await initRes.json()) as RecommendResponse;

        if (sharedLiked.length > 0 || sharedDisliked.length > 0) {
          const fbRes = await fetch('/api/recommend/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              session_id: payload.session_id,
              liked_ids: sharedLiked,
              disliked_ids: sharedDisliked,
              media_type: sharedType
            })
          });
          if (fbRes.ok) {
            payload = (await fbRes.json()) as RecommendResponse;
          }
        }

        setSessionData(payload);
        setIsAnalysisApiReady(true);
        setStage('recommendations');
      } catch {
        // Keep user on discover view if restoration fails
      }
    })();
  }, []);

  // Support ?autostart=1 for direct verification of the recommendations dashboard
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('share') === '1') return;
    if (params.get('autostart') === '1' && movies.length >= 2 && !sessionData && stage === 'select') {
      const seeds = movies.slice(0, 2);
      setSelectedByType((prev) => ({ ...prev, [mediaType]: seeds }));
      void (async () => {
        const res = await fetch('/api/recommend/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            confirmed_movie_ids: seeds.map((s) => s.id),
            media_type: mediaType
          })
        });
        if (res.ok) {
          const payload = (await res.json()) as RecommendResponse;
          setSessionData(payload);
          setIsAnalysisApiReady(true);
          setStage('recommendations');
        }
      })();
    }
  }, [movies, sessionData, stage, mediaType]);

  // Auto-advance from full-screen discovery animation once both API and pipeline complete
  useEffect(() => {
    if (stage === 'analyzing' && isAnalysisApiReady && isAnalysisTimerReady) {
      setStage('recommendations');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [stage, isAnalysisApiReady, isAnalysisTimerReady]);

  // Debounced live search
  useEffect(() => {
    if (searchTimeoutRef.current) {
      window.clearTimeout(searchTimeoutRef.current);
    }
    const q = searchQuery.trim();
    if (!q) {
      setDiscoverRows(3);
      fetchTrending(1, false, mediaType);
      return;
    }

    searchTimeoutRef.current = window.setTimeout(async () => {
      const reqId = ++catalogReqIdRef.current;
      setLoadingCatalog(true);
      setCatalogError(null);
      setDiscoverRows(3);
      try {
        const res = await fetch(
          `/api/movies/search?q=${encodeURIComponent(q)}&type=${mediaType}`
        );
        if (!res.ok) throw new Error('Search request failed.');
        const data = (await res.json()) as { results: MovieRecord[] };
        if (catalogReqIdRef.current === reqId) {
          setMovies(data.results ?? []);
        }
      } catch (err) {
        if (catalogReqIdRef.current === reqId) {
          setCatalogError(err instanceof Error ? err.message : 'Search failed.');
        }
      } finally {
        if (catalogReqIdRef.current === reqId) {
          setLoadingCatalog(false);
        }
      }
    }, 220);

    return () => {
      if (searchTimeoutRef.current) {
        window.clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery, mediaType, fetchTrending]);

  useEffect(() => {
    return () => {
      if (analysisTimerRef.current) {
        window.clearTimeout(analysisTimerRef.current);
      }
    };
  }, []);

  const visibleDiscoverCount = useMemo(
    () => getRowMultipleCount(movies.length, discoverCols, discoverRows),
    [movies.length, discoverCols, discoverRows]
  );

  const visibleDiscoverMovies = useMemo(
    () => movies.slice(0, visibleDiscoverCount),
    [movies, visibleDiscoverCount]
  );

  const canShowMoreDiscover =
    visibleDiscoverCount < Math.floor(movies.length / discoverCols) * discoverCols ||
    (!searchQuery.trim() && hasMoreTrendingPages);

  const handleShowMoreDiscover = useCallback(async () => {
    const nextRows = discoverRows + 2;
    setDiscoverRows(nextRows);
    const needed = nextRows * discoverCols;
    if (!searchQuery.trim() && needed >= movies.length && hasMoreTrendingPages && !loadingMoreTrending) {
      await fetchTrending(trendingPage + 1, true, mediaType);
    }
  }, [
    discoverRows,
    discoverCols,
    searchQuery,
    movies.length,
    hasMoreTrendingPages,
    loadingMoreTrending,
    fetchTrending,
    trendingPage,
    mediaType
  ]);

  const allRecommendations = sessionData?.recommendations ?? [];

  const recommendationVibesMap = useMemo(() => {
    const map = new Map<number, Exclude<VibeKey, 'all'>[]>();
    for (const rec of allRecommendations) {
      map.set(rec.id, classifyMovieVibes(rec));
    }
    return map;
  }, [allRecommendations]);

  const vibeCounts = useMemo(() => {
    const counts: Record<VibeKey, number> = {
      all: allRecommendations.length,
      'slow-burn': 0,
      'high-energy': 0,
      'dark-moody': 0,
      'feel-good': 0,
      'mind-bending': 0
    };
    for (const rec of allRecommendations) {
      const vibes = recommendationVibesMap.get(rec.id) ?? [];
      for (const vibe of vibes) {
        counts[vibe] += 1;
      }
    }
    return counts;
  }, [allRecommendations, recommendationVibesMap]);

  const filteredRecommendations = useMemo(() => {
    if (activeVibe === 'all') return allRecommendations;
    return allRecommendations.filter((rec) =>
      (recommendationVibesMap.get(rec.id) ?? []).includes(activeVibe)
    );
  }, [allRecommendations, activeVibe, recommendationVibesMap]);

  const visibleRecCount = useMemo(
    () => getRowMultipleCount(filteredRecommendations.length, recCols, recRows),
    [filteredRecommendations.length, recCols, recRows]
  );
  const visibleRecommendations = useMemo(
    () => filteredRecommendations.slice(0, visibleRecCount),
    [filteredRecommendations, visibleRecCount]
  );
  const canShowMoreRecs =
    visibleRecCount < Math.floor(filteredRecommendations.length / recCols) * recCols;

  const selectedIds = useMemo(
    () => new Set(selectedMovies.map((m) => m.id)),
    [selectedMovies]
  );

  const heroCollagePosters = useMemo(() => {
    const pool = collagePoolByType[mediaType];
    const source = pool.length > 0 ? pool : DEFAULT_COLLAGE_BY_TYPE[mediaType];
    if (source.length === 0) return [];
    return Array.from({ length: 30 }, (_, idx) => source[idx % source.length]);
  }, [collagePoolByType, mediaType]);

  const selectedLanguages = useMemo(() => {
    if (sessionData?.taste_profile_summary.seed_languages?.length) {
      return sessionData.taste_profile_summary.seed_languages;
    }
    return Array.from(
      new Set(
        selectedMovies
          .map((m) => m.originalLanguageName || m.originalLanguage?.toUpperCase())
          .filter((lang): lang is string => Boolean(lang))
      )
    );
  }, [sessionData, selectedMovies]);

  const toggleSelectMovie = useCallback(
    (movie: MovieRecord) => {
      const itemType: MediaType = movie.mediaType ?? mediaType;
      setSelectedByType((prev) => {
        const list = prev[itemType];
        const exists = list.some((m) => m.id === movie.id);
        return {
          ...prev,
          [itemType]: exists ? list.filter((m) => m.id !== movie.id) : [...list, movie]
        };
      });
    },
    [mediaType]
  );

  const removeSelectedMovie = useCallback(
    (movieId: number) => {
      setSelectedByType((prev) => {
        const nextList = prev[mediaType].filter((m) => m.id !== movieId);
        setActiveInspectId((curr) => (curr === movieId ? nextList[0]?.id ?? null : curr));
        return {
          ...prev,
          [mediaType]: nextList
        };
      });
    },
    [mediaType]
  );

  const openInspection = useCallback(
    (movieId?: number) => {
      if (selectedMovies.length === 0 || !sessionData) return;
      setActiveInspectId(movieId ?? selectedMovies[0].id);
      setStage('inspect');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedMovies, sessionData]
  );

  const openMovieModal = useCallback(
    async (movie: MovieRecord | RecommendedMovie) => {
      const targetType: MediaType = movie.mediaType ?? mediaType;
      setModalMovie(movie);
      try {
        const res = await fetch(`/api/movies/${movie.id}/preview?type=${targetType}`);
        if (res.ok) {
          const fresh = (await res.json()) as MovieRecord;
          setModalMovie((prev) => (prev && prev.id === fresh.id ? { ...prev, ...fresh } : prev));
        }
      } catch {
        // Keep already-loaded details
      }
    },
    [mediaType]
  );

  const confirmAndTrain = useCallback(
    async (seedsOverride?: MovieRecord[]) => {
      const targetSeeds = seedsOverride ?? selectedMovies;
      if (targetSeeds.length === 0) return;

      const runId = ++trainingRunIdRef.current;
      if (analysisTimerRef.current) {
        window.clearTimeout(analysisTimerRef.current);
      }

      setStage('analyzing');
      setRecRows(3);
      setActiveVibe('all');
      setIsAnalysisApiReady(false);
      setIsAnalysisTimerReady(false);
      setLikedIds([]);
      setDislikedIds([]);
      setFeedbackNotice(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      analysisTimerRef.current = window.setTimeout(() => {
        if (trainingRunIdRef.current === runId) {
          setIsAnalysisTimerReady(true);
        }
      }, ANALYSIS_MIN_DURATION_MS);

      try {
        const res = await fetch('/api/recommend/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            confirmed_movie_ids: targetSeeds.map((m) => m.id),
            media_type: mediaType
          })
        });
        if (!res.ok) throw new Error('Failed to train recommendation profile.');
        const payload = (await res.json()) as RecommendResponse;

        if (trainingRunIdRef.current === runId) {
          setSessionData(payload);
          setIsAnalysisApiReady(true);
        }
      } catch (err) {
        if (trainingRunIdRef.current === runId) {
          if (analysisTimerRef.current) {
            window.clearTimeout(analysisTimerRef.current);
          }
          setCatalogError(err instanceof Error ? err.message : 'Unable to train taste vector.');
          setStage(sessionData ? 'recommendations' : 'select');
        }
      }
    },
    [selectedMovies, sessionData, mediaType]
  );

  const handleAddSeedAndRecommend = useCallback(
    (movie: MovieRecord | RecommendedMovie) => {
      const currentList = selectedByType[mediaType];
      const nextSeeds = currentList.some((m) => m.id === movie.id)
        ? currentList
        : [...currentList, movie];

      setSelectedByType((prev) => ({ ...prev, [mediaType]: nextSeeds }));
      void confirmAndTrain(nextSeeds);
    },
    [selectedByType, mediaType, confirmAndTrain]
  );

  const sendFeedback = useCallback(
    async (nextLiked: number[], nextDisliked: number[], noticeText: string) => {
      if (!sessionData) return;
      setIsUpdatingFeedback(true);
      setLikedIds(nextLiked);
      setDislikedIds(nextDisliked);

      try {
        const res = await fetch('/api/recommend/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_id: sessionData.session_id,
            liked_ids: nextLiked,
            disliked_ids: nextDisliked,
            media_type: mediaType
          })
        });
        if (!res.ok) throw new Error('Failed to update taste vector.');
        const updated = (await res.json()) as RecommendResponse;
        setSessionData(updated);
        setFeedbackNotice(noticeText);
      } catch {
        setFeedbackNotice('Could not update vector right now. Try again.');
      } finally {
        setIsUpdatingFeedback(false);
      }
    },
    [sessionData, mediaType]
  );

  const handleLoveMovie = useCallback(
    (movieId: number) => {
      const isAlreadyLiked = likedIds.includes(movieId);
      const nextLiked = isAlreadyLiked
        ? likedIds.filter((id) => id !== movieId)
        : [...likedIds, movieId];
      const nextDisliked = dislikedIds.filter((id) => id !== movieId);
      const title =
        sessionData?.recommendations.find((m) => m.id === movieId)?.title ?? 'title';
      void sendFeedback(
        nextLiked,
        nextDisliked,
        isAlreadyLiked
          ? `Removed positive weight for ${title} and re-ranked.`
          : `Shifted taste vector toward ${title} and re-ranked recommendations.`
      );
    },
    [likedIds, dislikedIds, sessionData, sendFeedback]
  );

  const handleDislikeMovie = useCallback(
    (movieId: number) => {
      const nextDisliked = Array.from(new Set([...dislikedIds, movieId]));
      const nextLiked = likedIds.filter((id) => id !== movieId);
      const title =
        sessionData?.recommendations.find((m) => m.id === movieId)?.title ?? 'title';
      void sendFeedback(
        nextLiked,
        nextDisliked,
        `Filtered out ${title} and steered vector away from its themes.`
      );
    },
    [likedIds, dislikedIds, sessionData, sendFeedback]
  );

  const resetSession = useCallback(() => {
    trainingRunIdRef.current += 1;
    if (analysisTimerRef.current) {
      window.clearTimeout(analysisTimerRef.current);
    }
    setSelectedByType({ movie: [], tv: [] });
    setActiveInspectId(null);
    setSessionData(null);
    setIsAnalysisApiReady(false);
    setIsAnalysisTimerReady(false);
    setLikedIds([]);
    setDislikedIds([]);
    setFeedbackNotice(null);
    setActiveVibe('all');
    setShareModalState({ isOpen: false, url: '', initialCopied: false });
    setSearchQuery('');
    setDiscoverRows(3);
    setRecRows(3);
    setStage('select');
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectVibe = useCallback((vibe: VibeKey) => {
    setActiveVibe(vibe);
    setRecRows(3);
  }, []);

  const handleShareProfile = useCallback(async () => {
    if (!sessionData) return;
    const params = new URLSearchParams();
    params.set('share', '1');
    params.set('type', mediaType);
    if (selectedMovies.length > 0) {
      params.set('seeds', selectedMovies.map((m) => m.id).join(','));
    }
    if (likedIds.length > 0) {
      params.set('liked', likedIds.join(','));
    }
    if (dislikedIds.length > 0) {
      params.set('disliked', dislikedIds.join(','));
    }
    if (activeVibe !== 'all') {
      params.set('vibe', activeVibe);
    }
    const topMatchesPool =
      filteredRecommendations.length > 0 ? filteredRecommendations : allRecommendations;
    const top3 = topMatchesPool.slice(0, 3);
    if (top3.length > 0) {
      params.set('top', top3.map((m) => `${m.id}:${m.matchScore.toFixed(1)}`).join(','));
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    let initialCopied = false;
    try {
      await navigator.clipboard.writeText(shareUrl);
      initialCopied = true;
    } catch {
      initialCopied = false;
    }
    setShareModalState({ isOpen: true, url: shareUrl, initialCopied });
  }, [
    sessionData,
    mediaType,
    selectedMovies,
    likedIds,
    dislikedIds,
    activeVibe,
    filteredRecommendations,
    allRecommendations
  ]);

  return (
    <div className="min-h-screen bg-[#05060A] text-[#F8FAFC]">
      <TopBar
        stage={stage}
        selectedCount={selectedMovies.length}
        hasRecommendations={Boolean(sessionData)}
        onNavigateHome={() => setStage('select')}
        onReset={resetSession}
        onPrimaryAction={() => {
          if (stage === 'recommendations') {
            setStage('select');
          } else if (stage === 'inspect') {
            setStage('recommendations');
          } else if (stage === 'analyzing') {
            if (sessionData) setStage('recommendations');
          } else {
            void confirmAndTrain();
          }
        }}
      />

      <main className={selectedMovies.length > 0 && stage === 'select' ? 'pb-28' : stage === 'recommendations' ? 'pb-24' : 'pb-16'}>
        {stage === 'select' && (
          <>
            {/* Sleek Black / Red / Electric Blue Hero Banner with Faded Poster Collage */}
            <section className="relative overflow-hidden border-b border-white/10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden select-none"
              >
                <div className="absolute -inset-x-10 -inset-y-10 grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-10 gap-2 -rotate-3 scale-110 opacity-[0.24] grayscale-[25%]">
                  {heroCollagePosters.map((src, idx) => (
                    <div
                      key={`${mediaType}-${idx}`}
                      className="aspect-[2/3] overflow-hidden rounded-md bg-[#0B0E17]"
                    >
                      <img
                        src={src}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.classList.add('opacity-0');
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#05060A]/55 via-[#05060A]/48 to-[#05060A]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#05060A]/88 via-[#05060A]/55 to-[#05060A]/45" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF1E2D]/14 via-transparent to-[#00A3FF]/14" />
              </div>

              <div className="relative mx-auto max-w-[1440px] px-6 pt-32 sm:pt-28 pb-12 sm:pb-16">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-wide text-[#00A3FF]">
                    Language-Aware Narrative &amp; Review Embeddings
                  </p>
                  <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-[#F8FAFC]">
                    Find Your Next Watch Across{' '}
                    <span className="text-[#FF1E2D]">Global</span> &amp;{' '}
                    <span className="text-[#00A3FF]">Regional</span>{' '}
                    {mediaType === 'tv' ? 'TV Series' : 'Cinema'}
                  </h1>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {mediaType === 'tv'
                      ? 'Pick any TV shows, anime, or series you love as taste seeds from what’s trending now or search any title. YourNextWatch locks onto your language and narrative feel, then updates live as you react.'
                      : 'Pick any movies you love as taste seeds from what’s trending now or search any regional or international title. YourNextWatch locks onto your language and narrative feel, then updates live as you react.'}
                  </p>
                </div>

                {/* Format Switcher (Movies vs TV Shows) + Single Search Bar */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center max-w-3xl">
                  <div
                    role="tablist"
                    aria-label="Choose media format"
                    className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#0B0E17]/95 p-1 shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaType === 'movie'}
                      onClick={() => handleSwitchMediaType('movie')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mediaType === 'movie'
                          ? 'bg-[#FF1E2D] text-white shadow-[0_0_16px_rgba(255,30,45,0.35)]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Movies</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaType === 'tv'}
                      onClick={() => handleSwitchMediaType('tv')}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mediaType === 'tv'
                          ? 'bg-[#00A3FF] text-[#05060A] shadow-[0_0_16px_rgba(0,163,255,0.35)]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Tv className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>TV Shows</span>
                    </button>
                  </div>

                  <div className="relative flex-1">
                    <label htmlFor="movie-search" className="sr-only">
                      {mediaType === 'tv'
                        ? 'Search TV shows by title, language, or creator'
                        : 'Search movies by title, language, or director'}
                    </label>
                    <Search
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00A3FF]"
                      aria-hidden="true"
                    />
                    <input
                      id="movie-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        mediaType === 'tv'
                          ? 'Search any TV show, anime, or creator (e.g. Severance, Dark, Panchayat, Squid Game)...'
                          : 'Search any movie, regional title, or director (e.g. Vikram, RRR, Maharaja, Inception)...'
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0B0E17]/95 py-3.5 pl-11 pr-10 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#00A3FF] focus:outline-none focus:ring-2 focus:ring-[#00A3FF]/35 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search query"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-[#FF1E2D]/20 hover:text-[#FF1E2D] cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Trending Right Now & Latest Releases Grid */}
            <section
              aria-label={mediaType === 'tv' ? 'Trending and on-air TV shows' : 'Trending and latest releases'}
              className="mx-auto max-w-[1440px] px-6 pt-10"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                    {searchQuery.trim()
                      ? `Search Results for “${searchQuery.trim()}”`
                      : mediaType === 'tv'
                        ? 'Trending TV Shows & On-Air Series'
                        : 'Trending Right Now & Latest Releases'}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Select as many taste seeds as you like to launch your personalized recommendation search.
                  </p>
                </div>
                <p className="font-mono text-xs text-[#38BDF8] tabular-nums">
                  Showing {visibleDiscoverMovies.length} of {movies.length}{' '}
                  {mediaType === 'tv'
                    ? movies.length === 1
                      ? 'show'
                      : 'shows'
                    : movies.length === 1
                      ? 'film'
                      : 'films'}{' '}
                  · {discoverCols} per row
                </p>
              </div>

              {catalogError && (
                <div
                  role="alert"
                  className="mb-6 flex items-center justify-between rounded-xl border border-[#FF1E2D]/50 bg-[#FF1E2D]/12 px-4 py-3 text-sm text-[#FCA5A5]"
                >
                  <span>{catalogError}</span>
                  <button
                    type="button"
                    onClick={() => void fetchTrending(1, false, mediaType)}
                    className="rounded-lg border border-[#FF1E2D]/60 px-3 py-1 text-xs font-semibold text-white hover:bg-[#FF1E2D]/30 cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              )}

              {loadingCatalog ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E17] p-3 animate-pulse"
                    >
                      <div className="aspect-[2/3] w-full rounded-xl bg-white/5" />
                      <div className="mt-3 h-5 w-3/4 rounded bg-white/10" />
                      <div className="mt-2 h-3.5 w-1/2 rounded bg-white/5" />
                    </div>
                  ))}
                </div>
              ) : movies.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0B0E17] px-6 py-16 text-center">
                  <p className="font-display text-xl font-bold text-[#F8FAFC]">
                    No Matching Films Found
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    Try searching another movie title, regional language hit, or director.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-5 rounded-xl bg-[#00A3FF] px-4 py-2 text-xs font-semibold text-[#05060A] hover:bg-[#38BDF8] cursor-pointer"
                  >
                    Back to Trending &amp; Latest
                  </button>
                </div>
              ) : (
                <>
                  <div
                    ref={discoverGridRef}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                  >
                    {visibleDiscoverMovies.map((movie) => {
                      const isSelected = selectedIds.has(movie.id);
                      return (
                        <motion.article
                          key={movie.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className={`flex flex-col overflow-hidden rounded-2xl border bg-[#0B0E17] transition-all duration-150 ${
                            isSelected
                              ? 'border-[#FF1E2D] ring-2 ring-[#FF1E2D]/45 shadow-[0_0_26px_rgba(255,30,45,0.28)]'
                              : 'border-white/12 hover:border-[#00A3FF]/50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleSelectMovie(movie)}
                            aria-pressed={isSelected}
                            aria-label={`${isSelected ? 'Deselect' : 'Select'} ${movie.title}`}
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
                            {isSelected && (
                              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-[#FF1E2D] px-2.5 py-1 text-xs font-semibold text-white shadow-md">
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Selected</span>
                              </span>
                            )}
                          </button>

                          <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                            <div>
                              <h3 className="font-display text-lg font-bold leading-snug text-[#F8FAFC]">
                                {movie.title}
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-400 font-mono tabular-nums">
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
                                    <span className="font-sans font-semibold text-[#38BDF8]">
                                      {movie.originalLanguageName}
                                    </span>
                                  </>
                                )}
                                <span aria-hidden="true">·</span>
                                <span className="text-[#FF1E2D] font-semibold">
                                  {movie.rating.toFixed(1)}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs text-slate-400">
                                {movie.director} · {movie.genres.slice(0, 2).join(', ')}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                              <button
                                type="button"
                                onClick={() => toggleSelectMovie(movie)}
                                aria-pressed={isSelected}
                                aria-label={`${isSelected ? 'Deselect' : 'Select'} ${movie.title} as taste seed`}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#FF1E2D] text-white hover:bg-[#FF3B47]'
                                    : 'bg-[#00A3FF]/15 border border-[#00A3FF]/40 text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A]'
                                }`}
                              >
                                {isSelected ? 'Selected' : 'Select Seed'}
                              </button>
                              <button
                                type="button"
                                onClick={() => openMovieModal(movie)}
                                aria-label={`Preview ${movie.title}`}
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#05060A]/80 px-3 py-2 text-xs font-medium text-slate-300 hover:border-[#00A3FF]/60 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
                                <span>Preview</span>
                              </button>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>

                  {canShowMoreDiscover && (
                    <div className="mt-10 flex justify-center">
                      <button
                        type="button"
                        disabled={loadingMoreTrending}
                        onClick={() => void handleShowMoreDiscover()}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#00A3FF]/50 bg-[#0B0E17] px-6 py-3 text-sm font-semibold text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                      >
                        {loadingMoreTrending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>
                              {mediaType === 'tv'
                                ? 'Loading More TV Shows...'
                                : 'Loading More Movies...'}
                            </span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {mediaType === 'tv' ? 'Show More TV Shows' : 'Show More Movies'}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </>
        )}

        {stage === 'inspect' && (
          <InspectionDrawer
            selectedMovies={selectedMovies}
            activeMovieId={activeInspectId}
            onSelectActiveId={setActiveInspectId}
            onRemoveMovie={removeSelectedMovie}
            onBackToDiscover={() => setStage(sessionData ? 'recommendations' : 'select')}
            onConfirmAndTrain={() => void confirmAndTrain()}
          />
        )}

        {stage === 'analyzing' && (
          <AnalysisStage
            mediaType={mediaType}
            seedTitles={selectedMovies.map((m) => m.title)}
            seedLanguages={selectedLanguages}
            diagnostics={sessionData?.ml_diagnostics ?? null}
            isApiReady={isAnalysisApiReady}
          />
        )}

        {stage === 'recommendations' && sessionData && (
          <section
            aria-label={
              mediaType === 'tv'
                ? 'Personalized TV Show Recommendations Dashboard'
                : 'Personalized Movie Recommendations Dashboard'
            }
            className="mx-auto max-w-[1440px] px-6 pt-32 sm:pt-24"
          >
            {/* Prominent Editorial "Similar To" Header */}
            <header className="relative mb-8 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0E17] px-6 py-7 sm:px-8 sm:py-9">
              {selectedMovies[0]?.backdropUrl && (
                <img
                  src={selectedMovies[0].backdropUrl}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05060A] via-[#05060A]/90 to-[#0B0E17]/75"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FF1E2D]/16 via-transparent to-[#00A3FF]/18"
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-4xl space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide">
                    <span className="text-[#FF1E2D]">
                      {mediaType === 'tv' ? 'Personalized TV Show Matches' : 'Personalized Matches'}
                    </span>
                    {selectedLanguages.length > 0 && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="text-[#38BDF8]">
                          {selectedLanguages.join(' / ')}{' '}
                          {mediaType === 'tv' ? 'Series Priority' : 'Cinema Priority'}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="font-mono text-slate-300 tabular-nums">
                      {sessionData.taste_profile_summary.seed_titles.length}{' '}
                      {sessionData.taste_profile_summary.seed_titles.length === 1
                        ? 'Taste Seed'
                        : 'Taste Seeds'}
                    </span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-tight text-[#F8FAFC] text-balance">
                    Similar to{' '}
                    <span className="text-[#00A3FF]">
                      {(() => {
                        const titles = sessionData.taste_profile_summary.seed_titles;
                        if (titles.length <= 2) return titles.join(' & ');
                        if (titles.length === 3) return `${titles[0]}, ${titles[1]} & ${titles[2]}`;
                        return `${titles.slice(0, 2).join(', ')} + ${titles.length - 2} more`;
                      })()}
                    </span>
                  </h1>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-300">
                    {sessionData.taste_profile_summary.seed_titles.length > 3 && (
                      <>
                        <span className="text-slate-300">
                          All seeds:{' '}
                          <span className="font-medium text-[#F8FAFC]">
                            {sessionData.taste_profile_summary.seed_titles.join(' · ')}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      </>
                    )}
                    <span className="font-mono text-slate-400 tabular-nums">
                      Showing {visibleRecommendations.length} of {filteredRecommendations.length}{' '}
                      {activeVibe === 'all'
                        ? 'ranked matches'
                        : `${VIBE_OPTIONS.find((v) => v.key === activeVibe)?.label ?? ''} matches`}{' '}
                      · {recCols} per row
                    </span>
                  </div>

                  {feedbackNotice && (
                    <p role="status" className="pt-1 text-xs font-medium text-[#38BDF8]">
                      {feedbackNotice}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleShareProfile()}
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#FF1E2D]/55 bg-[#FF1E2D]/14 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#FF1E2D] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E2D]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#FF3B47] group-hover:text-white transition-colors" aria-hidden="true" />
                    <span>Share</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openInspection()}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#00A3FF]/50 bg-[#05060A]/90 px-4 py-2.5 text-xs font-semibold text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Review Seed Choices</span>
                  </button>
                </div>
              </div>
            </header>

            {/* Semantic Vibe Filter Strip */}
            <div
              role="group"
              aria-label="Filter recommendations by semantic vibe"
              className="mb-7 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B0E17]/80 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-[#00A3FF]" aria-hidden="true" />
                <span>Refine by Vibe</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {VIBE_OPTIONS.map((vibe) => {
                  const isActive = activeVibe === vibe.key;
                  const count = vibeCounts[vibe.key];
                  return (
                    <button
                      key={vibe.key}
                      type="button"
                      onClick={() => handleSelectVibe(vibe.key)}
                      aria-pressed={isActive}
                      title={vibe.description}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A3FF] ${
                        isActive
                          ? vibe.key === 'all'
                            ? 'border-[#00A3FF] bg-[#00A3FF] text-[#05060A] shadow-[0_0_16px_rgba(0,163,255,0.35)]'
                            : 'border-[#FF1E2D] bg-[#FF1E2D] text-white shadow-[0_0_16px_rgba(255,30,45,0.35)]'
                          : 'border-white/12 bg-[#05060A]/90 text-slate-300 hover:border-[#00A3FF]/60 hover:text-white'
                      }`}
                    >
                      <span>{vibe.label}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive
                            ? vibe.key === 'all'
                              ? 'text-[#05060A]/80'
                              : 'text-white/90'
                            : 'text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row-Complete Responsive Recommendation Grid */}
            {visibleRecommendations.length === 0 ? (
              <div className="rounded-2xl border border-white/12 bg-[#0B0E17] px-6 py-14 text-center">
                <p className="font-display text-xl font-bold text-[#F8FAFC]">
                  No Matches in This Vibe Filter Yet
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Your current taste vector leaned toward other themes. Reset to view all{' '}
                  {allRecommendations.length} ranked matches or pick another vibe.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectVibe('all')}
                  className="mt-5 rounded-xl bg-[#00A3FF] px-4 py-2 text-xs font-semibold text-[#05060A] hover:bg-[#38BDF8] cursor-pointer"
                >
                  Show All Vibes
                </button>
              </div>
            ) : (
              <div
                ref={recGridRef}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
              >
                {visibleRecommendations.map((movie) => (
                  <RecommendationCard
                    key={movie.id}
                    movie={movie}
                    isLiked={likedIds.includes(movie.id)}
                    isUpdating={isUpdatingFeedback}
                    onLove={handleLoveMovie}
                    onDislike={handleDislikeMovie}
                    onOpenDetails={openMovieModal}
                    onAddSeed={handleAddSeedAndRecommend}
                  />
                ))}
              </div>
            )}

            {canShowMoreRecs && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setRecRows((prev) => prev + 2)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00A3FF]/50 bg-[#0B0E17] px-6 py-3 text-sm font-semibold text-[#38BDF8] hover:bg-[#00A3FF] hover:text-[#05060A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span>{mediaType === 'tv' ? 'Show More TV Shows' : 'Show More Movies'}</span>
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {stage === 'select' && (
        <SelectionTray
          selectedMovies={selectedMovies}
          onRemove={removeSelectedMovie}
          onConfirmAndTrain={() => void confirmAndTrain()}
        />
      )}

      {stage === 'recommendations' && sessionData && (
        <AnalysisSummaryBubble sessionData={sessionData} mediaType={mediaType} />
      )}

      <MovieDetailModal
        movie={modalMovie}
        isAlreadySeed={modalMovie ? selectedIds.has(modalMovie.id) : false}
        onAddSeed={handleAddSeedAndRecommend}
        onClose={() => setModalMovie(null)}
      />

      <ShareProfileModal
        isOpen={shareModalState.isOpen}
        shareUrl={shareModalState.url}
        mediaType={mediaType}
        seedTitles={sessionData?.taste_profile_summary.seed_titles ?? selectedMovies.map((m) => m.title)}
        topMatches={(filteredRecommendations.length > 0 ? filteredRecommendations : allRecommendations).slice(0, 3)}
        activeVibeLabel={
          activeVibe === 'all'
            ? undefined
            : VIBE_OPTIONS.find((v) => v.key === activeVibe)?.label
        }
        initialCopied={shareModalState.initialCopied}
        onClose={() => setShareModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
