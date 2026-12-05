import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEED_MOVIES } from './src/ml/seedMovies.ts';
import { SEED_TV_SHOWS } from './src/ml/seedTvShows.ts';
import { MovieRecommenderEngine } from './src/ml/recommender.ts';
import { TmdbClient } from './src/ml/tmdbClient.ts';
import type { MediaType, MovieRecord, RecommendedMovie } from './src/types/movie.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const app = express();
app.use(express.json());

const movieEngine = new MovieRecommenderEngine(SEED_MOVIES);
const tvEngine = new MovieRecommenderEngine(SEED_TV_SHOWS);
const tmdb = new TmdbClient(process.env.TMDB_API_KEY);
const hydratedMovieIds = new Set<number>();
const hydratedTvIds = new Set<number>();
const sessionMediaMap = new Map<string, MediaType>();

function parseMediaType(raw: unknown): MediaType {
  return raw === 'tv' ? 'tv' : 'movie';
}

function getEngine(mediaType: MediaType): MovieRecommenderEngine {
  return mediaType === 'tv' ? tvEngine : movieEngine;
}

function getHydratedSet(mediaType: MediaType): Set<number> {
  return mediaType === 'tv' ? hydratedTvIds : hydratedMovieIds;
}

function mergeCuratedWithLiveTmdb(
  existing: MovieRecord | undefined,
  live: MovieRecord,
  mediaType: MediaType
): MovieRecord {
  if (!existing) return { ...live, mediaType };
  const isLivePosterReal = Boolean(live.posterUrl) && !live.posterUrl.startsWith('/src/assets/');
  const isLiveBackdropReal = Boolean(live.backdropUrl) && !live.backdropUrl.startsWith('/src/assets/');

  return {
    ...existing,
    mediaType,
    title: live.title || existing.title,
    year: live.year || existing.year,
    runtime: live.runtime || existing.runtime,
    seasonsCount: live.seasonsCount ?? existing.seasonsCount,
    rating: live.rating || existing.rating,
    tagline:
      live.tagline &&
      live.tagline !== 'Feature presentation' &&
      live.tagline !== 'Original Series'
        ? live.tagline
        : existing.tagline,
    genres: live.genres.length > 0 ? live.genres : existing.genres,
    director:
      live.director &&
      live.director !== 'Unknown Director' &&
      live.director !== 'Series Creator'
        ? live.director
        : existing.director,
    cast: live.cast.length > 0 ? live.cast : existing.cast,
    originalLanguage: live.originalLanguage ?? existing.originalLanguage,
    originalLanguageName: live.originalLanguageName ?? existing.originalLanguageName,
    trailerKey: live.trailerKey ?? existing.trailerKey,
    posterUrl: isLivePosterReal ? live.posterUrl : existing.posterUrl,
    backdropUrl: isLiveBackdropReal ? live.backdropUrl : existing.backdropUrl,
    watchProviders:
      live.watchProviders.stream.length > 0 ||
      live.watchProviders.rent.length > 0 ||
      live.watchProviders.buy.length > 0
        ? live.watchProviders
        : existing.watchProviders,
    audienceReviews:
      existing.audienceReviews.length > 0 ? existing.audienceReviews : live.audienceReviews,
    semanticDescriptors: Array.from(
      new Set([...existing.semanticDescriptors, ...live.semanticDescriptors])
    ).slice(0, 8)
  };
}

async function hydrateItemsWithTmdb(
  items: MovieRecord[],
  mediaType: MediaType
): Promise<MovieRecord[]> {
  if (!tmdb.isConfigured() || items.length === 0) return items;

  const hydratedSet = getHydratedSet(mediaType);
  const engine = getEngine(mediaType);

  const needsHydration = items.filter(
    (m) => (!m.posterUrl || m.posterUrl.startsWith('/src/assets/')) && !hydratedSet.has(m.id)
  );
  if (needsHydration.length === 0) return items;

  const fetchedList = await Promise.all(
    needsHydration.map(async (existing) => {
      const live = await tmdb.fetchDetail(existing.id, mediaType);
      hydratedSet.add(existing.id);
      return live ? mergeCuratedWithLiveTmdb(existing, live, mediaType) : existing;
    })
  );

  const byId = new Map(fetchedList.map((m) => [m.id, m]));
  engine.upsertMovies(fetchedList);
  return items.map((m) => byId.get(m.id) ?? m);
}

async function hydrateRecommendedItems(
  recs: RecommendedMovie[],
  mediaType: MediaType
): Promise<RecommendedMovie[]> {
  if (!tmdb.isConfigured() || recs.length === 0) return recs;
  const hydrated = await hydrateItemsWithTmdb(recs, mediaType);
  const byId = new Map(hydrated.map((m) => [m.id, m]));
  return recs.map((r) => {
    const fresh = byId.get(r.id);
    return fresh ? { ...r, ...fresh } : r;
  });
}

async function warmSeedCatalogPosters(): Promise<void> {
  if (!tmdb.isConfigured()) return;
  try {
    const allMovies = movieEngine.getAllMovies();
    for (let i = 0; i < allMovies.length; i += 10) {
      await hydrateItemsWithTmdb(allMovies.slice(i, i + 10), 'movie');
    }
    const allShows = tvEngine.getAllMovies();
    for (let i = 0; i < allShows.length; i += 10) {
      await hydrateItemsWithTmdb(allShows.slice(i, i + 10), 'tv');
    }
  } catch {
    // Non-blocking background hydration
  }
}

app.get('/api/movies/trending', async (req, res) => {
  const page = Math.max(1, Number(req.query.page ?? 1) || 1);
  const mediaType = parseMediaType(req.query.type);
  const engine = getEngine(mediaType);

  try {
    if (tmdb.isConfigured()) {
      const liveTrending = await tmdb.fetchTrending(page, mediaType);
      if (liveTrending.length > 0) {
        engine.upsertMovies(liveTrending);
        res.json({ results: liveTrending, source: 'tmdb', page, mediaType });
        return;
      }
    }
  } catch {
    // Graceful fallback to curated catalog
  }

  const allLocal = engine.getAllMovies();
  const pageSize = 24;
  const start = (page - 1) * pageSize;
  const fallback = await hydrateItemsWithTmdb(allLocal.slice(start, start + pageSize), mediaType);
  res.json({ results: fallback, source: 'catalog', page, mediaType });
});

app.get('/api/movies/search', async (req, res) => {
  const query = String(req.query.q ?? '').trim();
  const mediaType = parseMediaType(req.query.type);
  const engine = getEngine(mediaType);

  if (!query) {
    const base = await hydrateItemsWithTmdb(engine.getAllMovies().slice(0, 24), mediaType);
    res.json({ results: base, mediaType });
    return;
  }

  const localResults = await hydrateItemsWithTmdb(engine.searchLocal(query), mediaType);

  if (tmdb.isConfigured()) {
    try {
      const remoteResults = await tmdb.searchMovies(query, mediaType);
      if (remoteResults.length > 0) {
        const mergedRemote = remoteResults.map((live) =>
          mergeCuratedWithLiveTmdb(engine.getMovie(live.id), live, mediaType)
        );
        engine.upsertMovies(mergedRemote);
        const seen = new Set(mergedRemote.map((m) => m.id));
        const merged = [...mergedRemote, ...localResults.filter((m) => !seen.has(m.id))];
        res.json({ results: merged.slice(0, 20), mediaType });
        return;
      }
    } catch {
      // Fall back to local search
    }
  }

  res.json({ results: localResults, mediaType });
});

app.get('/api/movies/:movieId/preview', async (req, res) => {
  const movieId = Number(req.params.movieId);
  if (!Number.isFinite(movieId)) {
    res.status(400).json({ error: 'Invalid ID' });
    return;
  }

  const mediaType = parseMediaType(req.query.type);
  const engine = getEngine(mediaType);
  const hydratedSet = getHydratedSet(mediaType);

  let item = engine.getMovie(movieId);
  if (tmdb.isConfigured() && (!item || !item.posterUrl || item.posterUrl.startsWith('/src/assets/'))) {
    const fetched = await tmdb.fetchDetail(movieId, mediaType);
    if (fetched) {
      item = mergeCuratedWithLiveTmdb(item, fetched, mediaType);
      hydratedSet.add(movieId);
      engine.upsertMovies([item]);
    }
  }

  if (!item) {
    res.status(404).json({ error: 'Title not found' });
    return;
  }

  res.json(item);
});

app.post('/api/recommend/init', async (req, res) => {
  const rawIds = req.body?.confirmed_movie_ids;
  if (!Array.isArray(rawIds) || rawIds.length === 0) {
    res.status(400).json({ error: 'confirmed_movie_ids must be a non-empty array of IDs.' });
    return;
  }

  const mediaType = parseMediaType(req.body?.media_type);
  const engine = getEngine(mediaType);
  const hydratedSet = getHydratedSet(mediaType);
  const movieIds = rawIds.map(Number).filter((id) => Number.isFinite(id));
  if (movieIds.length === 0) {
    res.status(400).json({ error: 'confirmed_movie_ids must contain at least one valid numeric ID.' });
    return;
  }

  if (tmdb.isConfigured()) {
    try {
      const toHydrate = movieIds.filter((id) => {
        const existing = engine.getMovie(id);
        return !existing || !existing.posterUrl || existing.posterUrl.startsWith('/src/assets/');
      });
      if (toHydrate.length > 0) {
        const fetchedDetails = await Promise.all(
          toHydrate.map(async (id) => {
            const live = await tmdb.fetchDetail(id, mediaType);
            hydratedSet.add(id);
            return live ? mergeCuratedWithLiveTmdb(engine.getMovie(id), live, mediaType) : null;
          })
        );
        const valid = fetchedDetails.filter((m): m is MovieRecord => Boolean(m));
        if (valid.length > 0) {
          engine.upsertMovies(valid);
        }
      }

      const pools = await Promise.all(
        movieIds.slice(0, 6).map((id) => {
          const seedLang = engine.getMovie(id)?.originalLanguage;
          return tmdb.fetchSimilarPool(id, seedLang, mediaType);
        })
      );
      const poolItems = pools
        .flat()
        .map((live) => mergeCuratedWithLiveTmdb(engine.getMovie(live.id), live, mediaType));
      if (poolItems.length > 0) {
        engine.upsertMovies(poolItems);
      }
    } catch {
      // Continue with cached + seed catalog
    }
  }

  try {
    const payload = engine.initSession(movieIds, 30);
    sessionMediaMap.set(payload.session_id, mediaType);
    payload.recommendations = await hydrateRecommendedItems(payload.recommendations, mediaType);
    res.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to compute recommendations.';
    res.status(400).json({ error: message });
  }
});

app.post('/api/recommend/feedback', async (req, res) => {
  const sessionId = String(req.body?.session_id ?? '').trim();
  const likedIds = Array.isArray(req.body?.liked_ids)
    ? req.body.liked_ids.map(Number).filter((n: number) => Number.isFinite(n))
    : [];
  const dislikedIds = Array.isArray(req.body?.disliked_ids)
    ? req.body.disliked_ids.map(Number).filter((n: number) => Number.isFinite(n))
    : [];

  if (!sessionId) {
    res.status(400).json({ error: 'session_id is required.' });
    return;
  }

  const mediaType = sessionMediaMap.get(sessionId) ?? parseMediaType(req.body?.media_type);
  const engine = getEngine(mediaType);

  try {
    const payload = engine.applyFeedback(sessionId, likedIds, dislikedIds, 30);
    payload.recommendations = await hydrateRecommendedItems(payload.recommendations, mediaType);
    res.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Session update failed.';
    res.status(404).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.join(__dirname, 'dist'));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false
      },
      appType: 'spa'
    });

    // In middlewareMode with HMR disabled, Vite 8's built-in /@vite/client still
    // attempts to connect to ws://<host>:24678, causing console errors and unhandled
    // promise rejections behind HTTPS reverse proxies. Serve a lightweight ESM client
    // that provides style injection and no-op HMR contexts with zero WebSockets.
    const NOOP_VITE_CLIENT = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();

if (typeof document !== 'undefined') {
  document.querySelectorAll('style[data-vite-dev-id]').forEach((el) => {
    sheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
}

let lastInsertedStyle;

export function updateStyle(id, content) {
  if (typeof document === 'undefined' || linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => {
        lastInsertedStyle = undefined;
      }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}

export function removeStyle(id) {
  if (typeof document === 'undefined') return;
  if (linkSheetsMap.has(id)) {
    document
      .querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]')
      .forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    if (style.parentNode) style.parentNode.removeChild(style);
    sheetsMap.delete(id);
  }
}

export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {}
  };
}

export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}

export class ErrorOverlay {}
`;

    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript');
      res.setHeader('Cache-Control', 'no-cache');
      res.send(NOOP_VITE_CLIENT);
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`YourNextWatch server listening on http://localhost:${PORT}`);
    if (tmdb.isConfigured()) {
      console.log('TMDB API connected: live trending, global search, and watch providers enabled.');
      void warmSeedCatalogPosters();
    } else {
      console.log(
        'Running on built-in curated catalog (64 movies & TV shows with verified artwork). Add TMDB_API_KEY to .env for live TMDB search & trending.'
      );
    }
  });
}

startServer();
