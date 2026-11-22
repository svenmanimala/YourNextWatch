import type { MediaType, MovieRecord, PosterTone } from '../types/movie.ts';

const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p';

const TONES: PosterTone[] = ['obsidian', 'amber', 'crimson', 'slate', 'emerald', 'copper'];

const LANGUAGE_FALLBACK_MAP: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  ta: 'Tamil',
  te: 'Telugu',
  ml: 'Malayalam',
  kn: 'Kannada',
  bn: 'Bengali',
  mr: 'Marathi',
  pa: 'Punjabi',
  gu: 'Gujarati',
  ko: 'Korean',
  ja: 'Japanese',
  zh: 'Chinese',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese'
};

export function formatLanguageName(code: string | undefined): string {
  const clean = (code ?? 'en').trim().toLowerCase();
  if (LANGUAGE_FALLBACK_MAP[clean]) return LANGUAGE_FALLBACK_MAP[clean];
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'language' });
    return display.of(clean) ?? clean.toUpperCase();
  } catch {
    return clean.toUpperCase();
  }
}

interface TmdbMediaSummary {
  id: number;
  title?: string;
  name?: string;
  original_name?: string;
  original_language?: string;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
  vote_average?: number;
  poster_path?: string | null;
  backdrop_path?: string | null;
}

interface WatchRegionEntry {
  flatrate?: Array<{ provider_name: string }>;
  rent?: Array<{ provider_name: string }>;
  buy?: Array<{ provider_name: string }>;
}

interface TmdbDetailResponse extends TmdbMediaSummary {
  runtime?: number;
  episode_run_time?: number[];
  last_episode_to_air?: { runtime?: number };
  number_of_seasons?: number;
  created_by?: Array<{ name: string }>;
  tagline?: string;
  genres?: Array<{ id: number; name: string }>;
  credits?: {
    cast?: Array<{ name: string }>;
    crew?: Array<{ name: string; job: string }>;
  };
  keywords?: {
    keywords?: Array<{ name: string }>;
    results?: Array<{ name: string }>;
  };
  videos?: {
    results?: Array<{ site: string; type: string; key: string }>;
  };
  reviews?: {
    results?: Array<{ content?: string }>;
  };
  'watch/providers'?: {
    results?: Record<string, WatchRegionEntry | undefined>;
  };
}

export class TmdbClient {
  private apiKey: string;
  private movieDetailCache = new Map<number, MovieRecord>();
  private tvDetailCache = new Map<number, MovieRecord>();

  constructor(apiKey: string | undefined) {
    const clean = (apiKey ?? '').trim();
    this.apiKey = clean && clean !== 'MY_TMDB_API_KEY' ? clean : '';
  }

  public isConfigured(): boolean {
    return this.apiKey.length > 0;
  }

  private async fetchJson<T>(path: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${TMDB_BASE}${path}`);
    url.searchParams.set('api_key', this.apiKey);
    for (const [k, v] of Object.entries(params)) {
      url.searchParams.set(k, v);
    }

    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      throw new Error(`TMDB request failed (${res.status}) for ${path}`);
    }
    return (await res.json()) as T;
  }

  public async fetchTrending(page = 1, mediaType: MediaType = 'movie'): Promise<MovieRecord[]> {
    if (!this.isConfigured()) return [];
    const safePage = Math.max(1, Math.min(10, Math.floor(page)));
    const pageStr = String(safePage);

    const endpoints =
      mediaType === 'tv'
        ? ['/trending/tv/day', '/tv/on_the_air', '/trending/tv/week', '/tv/popular']
        : ['/trending/movie/day', '/movie/now_playing', '/trending/movie/week', '/movie/popular'];

    const [dayRes, nowRes, weekRes, popRes] = await Promise.allSettled(
      endpoints.map((ep) => this.fetchJson<{ results: TmdbMediaSummary[] }>(ep, { page: pageStr }))
    );

    const orderedIds: number[] = [];
    const seen = new Set<number>();

    const collect = (res: PromiseSettledResult<{ results: TmdbMediaSummary[] }>, limit: number) => {
      if (res.status !== 'fulfilled') return;
      const items = (res.value.results ?? []).filter((item) => Boolean(item.poster_path));
      for (const item of items.slice(0, limit)) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          orderedIds.push(item.id);
        }
      }
    };

    collect(dayRes, 12);
    collect(nowRes, 12);
    collect(weekRes, 10);
    collect(popRes, 10);

    const details = await Promise.all(
      orderedIds.slice(0, 32).map((id) => this.fetchDetail(id, mediaType))
    );
    return details.filter((m): m is MovieRecord => Boolean(m));
  }

  public async searchMovies(query: string, mediaType: MediaType = 'movie'): Promise<MovieRecord[]> {
    if (!this.isConfigured()) return [];
    const path = mediaType === 'tv' ? '/search/tv' : '/search/movie';
    const data = await this.fetchJson<{ results: TmdbMediaSummary[] }>(path, {
      query,
      include_adult: 'false'
    });
    const sorted = [...(data.results ?? [])].sort((a, b) => {
      const aHasPoster = a.poster_path ? 1 : 0;
      const bHasPoster = b.poster_path ? 1 : 0;
      return bHasPoster - aHasPoster;
    });
    const details = await Promise.all(
      sorted.slice(0, 16).map((item) => this.fetchDetail(item.id, mediaType))
    );
    return details.filter((m): m is MovieRecord => Boolean(m));
  }

  public async fetchSimilarPool(
    mediaId: number,
    originalLanguage?: string,
    mediaType: MediaType = 'movie'
  ): Promise<MovieRecord[]> {
    if (!this.isConfigured()) return [];

    const lang = (originalLanguage ?? '').trim().toLowerCase();
    const baseSegment = mediaType === 'tv' ? 'tv' : 'movie';
    const discoverEndpoint = mediaType === 'tv' ? '/discover/tv' : '/discover/movie';

    const calls: Array<Promise<{ results: TmdbMediaSummary[] }>> = [
      this.fetchJson<{ results: TmdbMediaSummary[] }>(`/${baseSegment}/${mediaId}/recommendations`),
      this.fetchJson<{ results: TmdbMediaSummary[] }>(`/${baseSegment}/${mediaId}/similar`)
    ];

    if (lang) {
      calls.push(
        this.fetchJson<{ results: TmdbMediaSummary[] }>(discoverEndpoint, {
          with_original_language: lang,
          sort_by: 'popularity.desc',
          'vote_count.gte': lang === 'en' ? '150' : '15',
          page: '1'
        })
      );
      if (lang !== 'en') {
        calls.push(
          this.fetchJson<{ results: TmdbMediaSummary[] }>(discoverEndpoint, {
            with_original_language: lang,
            sort_by: 'vote_average.desc',
            'vote_count.gte': '25',
            page: '1'
          })
        );
      }
    }

    const settled = await Promise.allSettled(calls);
    const ids = new Set<number>();

    for (let idx = settled.length - 1; idx >= 0; idx--) {
      const res = settled[idx];
      if (res.status === 'fulfilled') {
        const withPosters = (res.value.results ?? []).filter((m) => Boolean(m.poster_path));
        for (const m of withPosters.slice(0, 16)) {
          if (m.id !== mediaId) ids.add(m.id);
        }
      }
    }

    const fetched = await Promise.all(
      Array.from(ids)
        .slice(0, 30)
        .map((id) => this.fetchDetail(id, mediaType))
    );
    return fetched.filter((m): m is MovieRecord => Boolean(m));
  }

  public async fetchMovieDetail(movieId: number): Promise<MovieRecord | null> {
    return this.fetchDetail(movieId, 'movie');
  }

  public async fetchDetail(
    mediaId: number,
    mediaType: MediaType = 'movie'
  ): Promise<MovieRecord | null> {
    if (!this.isConfigured()) return null;
    const cache = mediaType === 'tv' ? this.tvDetailCache : this.movieDetailCache;
    const cached = cache.get(mediaId);
    if (cached) return cached;

    const endpoint = mediaType === 'tv' ? `/tv/${mediaId}` : `/movie/${mediaId}`;

    try {
      const data = await this.fetchJson<TmdbDetailResponse>(endpoint, {
        append_to_response: 'credits,keywords,videos,reviews,watch/providers'
      });
      const langCode = (data.original_language ?? 'en').trim().toLowerCase();
      const langName = formatLanguageName(langCode);

      const director =
        mediaType === 'tv'
          ? (data.created_by?.[0]?.name ??
            data.credits?.crew?.find(
              (c) => c.job === 'Executive Producer' || c.job === 'Director'
            )?.name ??
            'Series Creator')
          : (data.credits?.crew?.find((c) => c.job === 'Director')?.name ?? 'Unknown Director');

      const cast = (data.credits?.cast ?? []).slice(0, 4).map((c) => c.name);
      const trailer = (data.videos?.results ?? []).find(
        (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
      );
      const reviews = (data.reviews?.results ?? [])
        .map((r) => (r.content ?? '').replace(/\s+/g, ' ').trim())
        .filter((text) => text.length > 40)
        .slice(0, 4)
        .map((text) => (text.length > 260 ? `${text.slice(0, 257)}...` : text));

      const rawKeywords = data.keywords?.keywords ?? data.keywords?.results ?? [];
      const keywords = rawKeywords.slice(0, 6).map((k) => k.name);
      const providersMap = data['watch/providers']?.results ?? {};

      const indianLangs = new Set(['hi', 'ta', 'te', 'ml', 'kn', 'bn', 'mr', 'pa', 'gu']);
      const preferredRegions = indianLangs.has(langCode)
        ? ['IN', 'US', 'GB']
        : langCode === 'ko'
          ? ['KR', 'US', 'GB']
          : langCode === 'ja'
            ? ['JP', 'US', 'GB']
            : ['US', 'GB', 'IN'];

      let chosenProviders: WatchRegionEntry | undefined;
      for (const region of preferredRegions) {
        const entry = providersMap[region];
        if (entry && ((entry.flatrate?.length ?? 0) > 0 || (entry.rent?.length ?? 0) > 0)) {
          chosenProviders = entry;
          break;
        }
      }
      if (!chosenProviders) {
        chosenProviders = providersMap.US ?? Object.values(providersMap)[0];
      }

      const rawDate = mediaType === 'tv' ? data.first_air_date : data.release_date;
      const resolvedTitle =
        mediaType === 'tv'
          ? (data.name ?? data.original_name ?? data.title ?? 'Untitled Series')
          : (data.title ?? data.name ?? 'Untitled');
      const resolvedRuntime =
        mediaType === 'tv'
          ? (data.episode_run_time?.[0] ?? data.last_episode_to_air?.runtime ?? 48)
          : (data.runtime || 115);

      const record: MovieRecord = {
        id: data.id,
        mediaType,
        title: resolvedTitle,
        year: Number((rawDate ?? '2020').slice(0, 4)) || 2020,
        runtime: resolvedRuntime,
        seasonsCount: mediaType === 'tv' ? data.number_of_seasons : undefined,
        rating: Number((data.vote_average ?? 7.2).toFixed(1)),
        tagline:
          data.tagline ||
          (mediaType === 'tv'
            ? data.number_of_seasons
              ? `${data.number_of_seasons} ${data.number_of_seasons === 1 ? 'Season' : 'Seasons'}`
              : 'Original Series'
            : 'Feature presentation'),
        genres: (data.genres ?? []).map((g) => g.name).slice(0, 3),
        director,
        cast,
        originalLanguage: langCode,
        originalLanguageName: langName,
        spoilerFreeSummary: data.overview || 'Plot overview unavailable.',
        plotDeepDive: data.overview || 'Detailed plot notes unavailable.',
        audienceReviews: reviews,
        semanticDescriptors: keywords.length > 0 ? keywords : ['atmospheric storytelling'],
        trailerKey: trailer?.key ?? null,
        posterUrl: data.poster_path ? `${TMDB_IMG}/w500${data.poster_path}` : '',
        backdropUrl: data.backdrop_path ? `${TMDB_IMG}/w1280${data.backdrop_path}` : '',
        posterTone: TONES[data.id % TONES.length],
        watchProviders: {
          stream: (chosenProviders?.flatrate ?? []).slice(0, 4).map((p) => p.provider_name),
          rent: (chosenProviders?.rent ?? []).slice(0, 3).map((p) => p.provider_name),
          buy: (chosenProviders?.buy ?? []).slice(0, 3).map((p) => p.provider_name)
        }
      };

      cache.set(mediaId, record);
      return record;
    } catch {
      return null;
    }
  }
}
