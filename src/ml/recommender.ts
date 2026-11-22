import crypto from 'node:crypto';
import type {
  CandidateNodeDiagnostic,
  MlDiagnostics,
  MovieRecord,
  RecommendedMovie,
  RecommendResponse,
  SeedNodeDiagnostic
} from '../types/movie.ts';

export interface SessionState {
  sessionId: string;
  confirmedIds: number[];
  tasteVector: number[];
  likedIds: number[];
  dislikedIds: number[];
  rocchioStep: number;
}

const EMBEDDING_DIM = 192;

const CONCEPT_AXIS_LABELS: string[] = [
  'Subconscious & Memory',
  'Paranoia & Tension',
  'Investigative Mystery',
  'Structural Deception',
  'Speculative Sci-Fi',
  'Nocturnal Neo-Noir',
  'Social & Class Satire',
  'Intimate Grief & Love',
  'Obsession & Ambition',
  'Kinetic Momentum',
  'Slow-Burn Atmosphere',
  'Moral Reckoning',
  'Surreal Worldbuilding',
  'Sonic & Musical Drive'
];

// Curated semantic cinema axes to ensure dense conceptual similarity even when vocabulary differs
const SEMANTIC_CONCEPT_AXES: string[][] = [
  ['dream', 'subconscious', 'labyrinth', 'memory', 'amnesia', 'identity', 'illusion', 'unreliable'],
  ['paranoia', 'dread', 'claustrophobic', 'asylum', 'storm', 'lighthouse', 'isolation', 'delusion'],
  ['detective', 'investigation', 'mystery', 'cipher', 'clue', 'procedural', 'unsolved', 'forensic'],
  ['twist', 'reveal', 'deception', 'puzzle', 'double', 'secret', 'manipulation', 'betrayal'],
  ['sci-fi', 'space', 'wormhole', 'time', 'future', 'alien', 'linguistic', 'replicant', 'synthetic', 'ai'],
  ['neo-noir', 'rain', 'nocturnal', 'neon', 'shadow', 'urban', 'night', 'synth', 'dark'],
  ['class', 'satire', 'family', 'wealth', 'suburban', 'society', 'ironic', 'comedy'],
  ['grief', 'heartbreak', 'father', 'daughter', 'love', 'longing', 'bittersweet', 'intimate', 'tenderness'],
  ['obsession', 'rivalry', 'perfection', 'ambition', 'vengeance', 'revenge', 'destructive', 'cost'],
  ['kinetic', 'heist', 'action', 'chase', 'momentum', 'adrenaline', 'propulsive', 'single-take'],
  ['quiet', 'slow-burn', 'patient', 'minimalist', 'meditative', 'atmospheric', 'contemplative', 'restraint'],
  ['moral', 'dilemma', 'corruption', 'fate', 'justice', 'vigilante', 'bleak', 'despair'],
  ['surreal', 'multiverse', 'fantasy', 'spirit', 'worldbuilding', 'dreamlike', 'wonder', 'absurd'],
  ['music', 'orchestral', 'score', 'piano', 'jazz', 'brass', 'silence', 'sound']
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'when', 'where',
  'while', 'their', 'they', 'them', 'what', 'which', 'whose', 'about', 'through',
  'under', 'over', 'after', 'before', 'until', 'between', 'within', 'without',
  'only', 'more', 'most', 'even', 'just', 'like', 'every', 'each', 'some', 'such',
  'very', 'much', 'many', 'film', 'movie', 'story', 'scene', 'scenes', 'one', 'two'
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 3 && !STOP_WORDS.has(token));
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function l2Normalize(vec: number[]): number[] {
  let sumSq = 0;
  for (let i = 0; i < vec.length; i++) {
    sumSq += vec[i] * vec[i];
  }
  const norm = Math.sqrt(sumSq);
  if (norm <= 1e-12) {
    return vec.map(() => 0);
  }
  return vec.map((v) => v / norm);
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  if (denom <= 1e-12) return 0;
  return Math.max(-1, Math.min(1, dot / denom));
}

function encodeSemanticText(text: string, idfMap: Map<string, number>): number[] {
  const vec = new Array<number>(EMBEDDING_DIM).fill(0);
  const tokens = tokenize(text);
  if (tokens.length === 0) {
    vec[0] = 1;
    return vec;
  }

  // Reserve first 14*4 = 56 dimensions for curated cinema concept axes (high signal)
  const conceptSliceSize = SEMANTIC_CONCEPT_AXES.length * 4;
  const lowerText = text.toLowerCase();

  for (let axisIdx = 0; axisIdx < SEMANTIC_CONCEPT_AXES.length; axisIdx++) {
    const keywords = SEMANTIC_CONCEPT_AXES[axisIdx];
    let hits = 0;
    for (const kw of keywords) {
      if (lowerText.includes(kw)) {
        hits += 1;
      }
    }
    if (hits > 0) {
      const weight = Math.log1p(hits) * 1.45;
      const base = axisIdx * 4;
      vec[base] += weight;
      vec[base + 1] += weight * 0.7;
    }
  }

  // Remaining dimensions capture hashed unigram + bigram TF-IDF features
  const lexicalDim = EMBEDDING_DIM - conceptSliceSize;
  const tf = new Map<string, number>();
  for (let i = 0; i < tokens.length; i++) {
    const unigram = tokens[i];
    tf.set(unigram, (tf.get(unigram) ?? 0) + 1);
    if (i + 1 < tokens.length) {
      const bigram = `${tokens[i]}_${tokens[i + 1]}`;
      tf.set(bigram, (tf.get(bigram) ?? 0) + 0.85);
    }
  }

  for (const [term, count] of tf.entries()) {
    const idf = idfMap.get(term) ?? 1.4;
    const weight = (1 + Math.log(count)) * idf;
    const h = stableHash(term);
    const bucket = conceptSliceSize + (h % lexicalDim);
    const sign = (h & 1) === 0 ? 1 : -1;
    vec[bucket] += sign * weight;
  }

  return l2Normalize(vec);
}

export function buildIdfMap(movies: MovieRecord[]): Map<string, number> {
  const df = new Map<string, number>();
  const totalDocs = Math.max(1, movies.length);

  for (const movie of movies) {
    const docText = [
      movie.title,
      movie.tagline,
      movie.spoilerFreeSummary,
      movie.plotDeepDive,
      movie.genres.join(' '),
      movie.semanticDescriptors.join(' '),
      movie.audienceReviews.join(' ')
    ].join(' ');
    const uniqueTerms = new Set(tokenize(docText));
    for (const term of uniqueTerms) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  for (const [term, freq] of df.entries()) {
    idf.set(term, Math.log((totalDocs + 1) / (freq + 1)) + 1.0);
  }
  return idf;
}

export function computeMovieEmbedding(
  movie: MovieRecord,
  idfMap: Map<string, number>
): { vPlot: number[]; vReviews: number[]; combined: number[]; plotTokens: number; reviewTokens: number } {
  const plotText = [
    movie.title,
    movie.tagline,
    movie.genres.join(' '),
    movie.director,
    movie.spoilerFreeSummary,
    movie.plotDeepDive,
    movie.semanticDescriptors.join(' ')
  ].join(' ');

  const reviewsText =
    movie.audienceReviews.length > 0
      ? `${movie.audienceReviews.join(' ')} ${movie.semanticDescriptors.join(' ')}`
      : plotText;

  const vPlot = encodeSemanticText(plotText, idfMap);
  const vReviews = encodeSemanticText(reviewsText, idfMap);

  const blended = new Array<number>(EMBEDDING_DIM);
  for (let i = 0; i < EMBEDDING_DIM; i++) {
    blended[i] = 0.55 * vPlot[i] + 0.45 * vReviews[i];
  }

  return {
    vPlot,
    vReviews,
    combined: l2Normalize(blended),
    plotTokens: tokenize(plotText).length,
    reviewTokens: tokenize(reviewsText).length
  };
}

export function projectVectorTo3D(vec: number[]): [number, number, number] {
  // Project 192-D embedding onto 3 interpretable orthogonal cinema semantic axes for 3D inspection
  let x = 0;
  let y = 0;
  let z = 0;

  for (let i = 0; i < EMBEDDING_DIM; i++) {
    const val = vec[i] ?? 0;
    const angle = (i * 2.3999632) % (Math.PI * 2); // golden-angle spread across dimensions
    x += val * Math.cos(angle) * (i < 56 ? 2.4 : 1.0);
    y += val * Math.sin(angle * 1.37) * (i < 56 ? 2.2 : 0.9);
    z += val * Math.sin(angle) * (i < 56 ? 2.4 : 1.0);
  }

  const mag = Math.hypot(x, y, z) || 1;
  const radius = Math.min(4.1, Math.max(1.5, mag * 2.8));
  return [
    Number(((x / mag) * radius).toFixed(3)),
    Number((Math.max(-1.6, Math.min(2.2, (y / mag) * 1.9)) + 0.35).toFixed(3)),
    Number(((z / mag) * radius).toFixed(3))
  ];
}

function getDominantConceptAxis(vec: number[]): string {
  let bestIdx = 0;
  let bestScore = -1;
  for (let i = 0; i < SEMANTIC_CONCEPT_AXES.length; i++) {
    const score = vec[i * 4] ?? 0;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return CONCEPT_AXIS_LABELS[bestIdx] ?? 'Narrative Resonance';
}

export function meanVectors(vectors: number[][]): number[] {
  if (vectors.length === 0) return new Array<number>(EMBEDDING_DIM).fill(0);
  const sum = new Array<number>(EMBEDDING_DIM).fill(0);
  for (const vec of vectors) {
    for (let i = 0; i < EMBEDDING_DIM; i++) {
      sum[i] += vec[i];
    }
  }
  return sum.map((v) => v / vectors.length);
}

export function computeInitialTasteVector(
  confirmedIds: number[],
  embeddings: Map<number, number[]>
): number[] {
  const vecs = confirmedIds
    .map((id) => embeddings.get(id))
    .filter((v): v is number[] => Boolean(v));
  if (vecs.length === 0) {
    throw new Error('No valid confirmed movies found to build taste vector.');
  }
  return l2Normalize(meanVectors(vecs));
}

export function applyRocchioUpdate(
  currentTasteVector: number[],
  likedIds: number[],
  dislikedIds: number[],
  embeddings: Map<number, number[]>,
  alpha = 1.0,
  beta = 0.85,
  gamma = 0.35
): number[] {
  const updated = currentTasteVector.map((v) => alpha * v);

  const likedVecs = likedIds
    .map((id) => embeddings.get(id))
    .filter((v): v is number[] => Boolean(v));
  const dislikedVecs = dislikedIds
    .map((id) => embeddings.get(id))
    .filter((v): v is number[] => Boolean(v));

  if (likedVecs.length > 0) {
    const likedMean = meanVectors(likedVecs);
    for (let i = 0; i < EMBEDDING_DIM; i++) {
      updated[i] += beta * likedMean[i];
    }
  }

  if (dislikedVecs.length > 0) {
    const dislikedMean = meanVectors(dislikedVecs);
    for (let i = 0; i < EMBEDDING_DIM; i++) {
      updated[i] -= gamma * dislikedMean[i];
    }
  }

  return l2Normalize(updated);
}

function buildWhyMatchedExplanation(
  candidate: MovieRecord,
  referenceMovies: MovieRecord[],
  embeddings: Map<number, number[]>
): string {
  const otherRefs = referenceMovies.filter((r) => r.id !== candidate.id);
  const pool = otherRefs.length > 0 ? otherRefs : referenceMovies;
  const candEmb = embeddings.get(candidate.id);
  let bestRef = pool[0] ?? candidate;
  let bestScore = -1;

  for (const ref of pool) {
    const refEmb = embeddings.get(ref.id);
    const sim = candEmb && refEmb ? cosineSimilarity(candEmb, refEmb) : 0;
    if (sim > bestScore) {
      bestScore = sim;
      bestRef = ref;
    }
  }

  const refText = `${bestRef.semanticDescriptors.join(' ')} ${bestRef.audienceReviews.join(' ')} ${bestRef.plotDeepDive}`.toLowerCase();
  const overlappingDescriptors: Array<{ descriptor: string; hits: number }> = [];

  for (const descriptor of candidate.semanticDescriptors) {
    const dTokens = tokenize(descriptor);
    const hits = dTokens.filter((t) => refText.includes(t)).length;
    if (hits > 0) {
      overlappingDescriptors.push({ descriptor, hits });
    }
  }

  overlappingDescriptors.sort((a, b) => b.hits - a.hits);

  if (overlappingDescriptors.length >= 2) {
    return `Matches the ${overlappingDescriptors[0].descriptor} and ${overlappingDescriptors[1].descriptor} praised in reviews for ${bestRef.title}`;
  }

  if (overlappingDescriptors.length === 1) {
    return `Echoes the ${overlappingDescriptors[0].descriptor} praised in audience reviews for ${bestRef.title}`;
  }

  const sharedGenre =
    candidate.genres.find((g) => bestRef.genres.includes(g)) ?? candidate.genres[0] ?? 'cinema';
  const topDescriptor = candidate.semanticDescriptors[0] ?? 'atmospheric pacing';
  return `Bridges ${sharedGenre.toLowerCase()} storytelling (${topDescriptor}) with the tone of ${bestRef.title}`;
}

export class MovieRecommenderEngine {
  private catalog = new Map<number, MovieRecord>();
  private embeddings = new Map<number, number[]>();
  private tokenStats = new Map<number, { plotTokens: number; reviewTokens: number }>();
  private idfMap = new Map<string, number>();
  private sessions = new Map<string, SessionState>();

  constructor(initialMovies: MovieRecord[]) {
    this.upsertMovies(initialMovies);
  }

  public upsertMovies(movies: MovieRecord[]): void {
    for (const movie of movies) {
      this.catalog.set(movie.id, movie);
    }
    const allMovies = Array.from(this.catalog.values());
    this.idfMap = buildIdfMap(allMovies);
    for (const movie of allMovies) {
      const { combined, plotTokens, reviewTokens } = computeMovieEmbedding(movie, this.idfMap);
      this.embeddings.set(movie.id, combined);
      this.tokenStats.set(movie.id, { plotTokens, reviewTokens });
    }
  }

  public getAllMovies(): MovieRecord[] {
    return Array.from(this.catalog.values());
  }

  public getMovie(id: number): MovieRecord | undefined {
    return this.catalog.get(id);
  }

  public searchLocal(query: string): MovieRecord[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.getAllMovies().slice(0, 24);
    return this.getAllMovies()
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          (m.originalLanguageName ?? '').toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q)) ||
          m.cast.some((c) => c.toLowerCase().includes(q)) ||
          m.semanticDescriptors.some((d) => d.toLowerCase().includes(q))
      )
      .slice(0, 20);
  }

  public rankCandidates(
    tasteVector: number[],
    excludedIds: Set<number>,
    referenceMovies: MovieRecord[],
    limit = 12,
    anchorSeedMovies?: MovieRecord[],
    likedIds: number[] = []
  ): RecommendedMovie[] {
    const scored: Array<{ rankScore: number; movie: RecommendedMovie }> = [];
    const langSource = anchorSeedMovies && anchorSeedMovies.length > 0 ? anchorSeedMovies : referenceMovies;
    const seedLanguages = new Set(
      langSource.map((m) => (m.originalLanguage ?? 'en').trim().toLowerCase())
    );
    const hasRegionalSeed = Array.from(seedLanguages).some((lang) => lang !== 'en');

    const likedOrderMap = new Map<number, number>();
    likedIds.forEach((id, idx) => {
      likedOrderMap.set(id, idx);
    });

    const excludedTitleKeys = new Set<string>();
    for (const exId of excludedIds) {
      const m = this.catalog.get(exId);
      if (m) {
        excludedTitleKeys.add(`${m.title.trim().toLowerCase()}::${m.year}`);
      }
    }

    for (const movie of this.catalog.values()) {
      if (excludedIds.has(movie.id)) continue;
      const titleYearKey = `${movie.title.trim().toLowerCase()}::${movie.year}`;
      if (excludedTitleKeys.has(titleYearKey)) continue;
      const emb = this.embeddings.get(movie.id);
      if (!emb) continue;

      const rawSim = cosineSimilarity(tasteVector, emb);
      const normalizedRating = Math.max(0, Math.min(1, (movie.rating - 5.0) / 4.5));
      const hybridScore = 0.88 * rawSim + 0.12 * normalizedRating;

      const candLang = (movie.originalLanguage ?? 'en').trim().toLowerCase();
      const isSameLanguage = seedLanguages.has(candLang);
      const languageBoost = isSameLanguage ? (hasRegionalSeed ? 0.65 : 0.30) : 0;

      const likedIdx = likedOrderMap.get(movie.id);
      const likedBoost = likedIdx !== undefined ? 2.5 + likedIdx * 0.05 : 0;
      const rankScore = hybridScore + languageBoost + likedBoost;

      // Map cosine similarity + prior into an intuitive match percentage [64.0, 98.9]
      const baseMatchScore = Math.max(
        64.0,
        Math.min(98.9, (0.58 + hybridScore * 0.42 + (isSameLanguage ? 0.04 : -0.04)) * 100)
      );
      const matchScore = Number(
        (likedIdx !== undefined
          ? Math.max(baseMatchScore, Math.min(98.9, 95.5 + Math.max(0, rawSim) * 3.4))
          : baseMatchScore
        ).toFixed(1)
      );

      let whyMatched = buildWhyMatchedExplanation(movie, referenceMovies, this.embeddings);
      if (isSameLanguage && candLang !== 'en' && movie.originalLanguageName) {
        const mediumLabel = movie.mediaType === 'tv' ? 'series' : 'cinema';
        whyMatched = `${movie.originalLanguageName} ${mediumLabel} match · ${whyMatched}`;
      }

      scored.push({
        rankScore,
        movie: {
          ...movie,
          matchScore,
          semanticSimilarity: Number(rawSim.toFixed(4)),
          languageMatch: isSameLanguage,
          whyMatched
        }
      });
    }

    scored.sort((a, b) => b.rankScore - a.rankScore);
    const seenTitleYear = new Set<string>();
    const deduped: RecommendedMovie[] = [];
    for (const item of scored) {
      const key = `${item.movie.title.trim().toLowerCase()}::${item.movie.year}`;
      if (seenTitleYear.has(key)) continue;
      seenTitleYear.add(key);
      deduped.push(item.movie);
      if (deduped.length >= limit) break;
    }
    return deduped;
  }

  private buildDiagnostics(
    tasteVector: number[],
    seedMovies: MovieRecord[],
    recommendations: RecommendedMovie[]
  ): MlDiagnostics {
    const seedNodes: SeedNodeDiagnostic[] = seedMovies.map((movie) => {
      const emb = this.embeddings.get(movie.id) ?? tasteVector;
      const stats = this.tokenStats.get(movie.id) ?? { plotTokens: 48, reviewTokens: 32 };
      return {
        id: movie.id,
        title: movie.title,
        reviewCount: movie.audienceReviews.length,
        plotTokens: stats.plotTokens,
        reviewTokens: stats.reviewTokens,
        dominantAxis: getDominantConceptAxis(emb),
        coords: projectVectorTo3D(emb)
      };
    });

    const candidateNodes: CandidateNodeDiagnostic[] = recommendations.map((rec) => {
      const emb = this.embeddings.get(rec.id) ?? tasteVector;
      return {
        id: rec.id,
        title: rec.title,
        matchScore: rec.matchScore,
        semanticSimilarity: rec.semanticSimilarity,
        coords: projectVectorTo3D(emb)
      };
    });

    return {
      catalog_size: this.catalog.size,
      embedding_dimensions: EMBEDDING_DIM,
      concept_axes_count: SEMANTIC_CONCEPT_AXES.length,
      plot_weight: 0.55,
      review_weight: 0.45,
      hybrid_semantic_weight: 0.88,
      hybrid_rating_weight: 0.12,
      rocchio_weights: {
        alpha: 1.0,
        beta: 0.85,
        gamma: 0.35
      },
      centroid_coords: projectVectorTo3D(tasteVector),
      seed_nodes: seedNodes,
      candidate_nodes: candidateNodes
    };
  }

  public initSession(confirmedMovieIds: number[], limit = 12): RecommendResponse {
    const uniqueConfirmed = Array.from(new Set(confirmedMovieIds));
    const seedMovies = uniqueConfirmed
      .map((id) => this.catalog.get(id))
      .filter((m): m is MovieRecord => Boolean(m));

    if (seedMovies.length === 0) {
      throw new Error('At least one valid movie must be confirmed.');
    }

    const u0 = computeInitialTasteVector(
      seedMovies.map((m) => m.id),
      this.embeddings
    );

    const sessionId = crypto.randomUUID();
    const session: SessionState = {
      sessionId,
      confirmedIds: seedMovies.map((m) => m.id),
      tasteVector: u0,
      likedIds: [],
      dislikedIds: [],
      rocchioStep: 0
    };
    this.sessions.set(sessionId, session);

    const recommendations = this.rankCandidates(
      u0,
      new Set(session.confirmedIds),
      seedMovies,
      limit,
      seedMovies
    );

    const seedLanguages = Array.from(
      new Set(seedMovies.map((m) => m.originalLanguageName ?? 'English'))
    );

    return {
      session_id: sessionId,
      recommendations,
      taste_profile_summary: {
        seed_titles: seedMovies.map((m) => m.title),
        seed_languages: seedLanguages,
        top_themes: extractTopThemes(seedMovies),
        liked_count: 0,
        disliked_count: 0,
        rocchio_step: 0
      },
      ml_diagnostics: this.buildDiagnostics(u0, seedMovies, recommendations)
    };
  }

  public applyFeedback(
    sessionId: string,
    likedIds: number[],
    dislikedIds: number[],
    limit = 12
  ): RecommendResponse {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error('Recommendation session not found.');
    }

    const cleanDisliked = Array.from(new Set(dislikedIds));
    const cleanLiked = Array.from(new Set(likedIds)).filter(
      (id) => !cleanDisliked.includes(id)
    );

    // Recompute from u0 + current feedback sets so toggling or changing mind remains mathematically consistent
    const seedVec = computeInitialTasteVector(session.confirmedIds, this.embeddings);
    const updatedVector = applyRocchioUpdate(
      seedVec,
      cleanLiked,
      cleanDisliked,
      this.embeddings,
      1.0,
      0.85,
      0.35
    );

    session.likedIds = cleanLiked;
    session.dislikedIds = cleanDisliked;
    session.tasteVector = updatedVector;
    session.rocchioStep += 1;

    const seedMovies = session.confirmedIds
      .map((id) => this.catalog.get(id))
      .filter((m): m is MovieRecord => Boolean(m));

    const positiveMovies = [...cleanLiked, ...session.confirmedIds]
      .map((id) => this.catalog.get(id))
      .filter((m): m is MovieRecord => Boolean(m));

    const excludedIds = new Set<number>([...session.confirmedIds, ...cleanDisliked]);
    const recommendations = this.rankCandidates(
      updatedVector,
      excludedIds,
      positiveMovies,
      limit,
      positiveMovies,
      cleanLiked
    );

    const seedLanguages = Array.from(
      new Set(seedMovies.map((m) => m.originalLanguageName ?? 'English'))
    );

    return {
      session_id: sessionId,
      recommendations,
      taste_profile_summary: {
        seed_titles: seedMovies.map((m) => m.title),
        seed_languages: seedLanguages,
        top_themes: extractTopThemes(positiveMovies),
        liked_count: cleanLiked.length,
        disliked_count: cleanDisliked.length,
        rocchio_step: session.rocchioStep
      },
      ml_diagnostics: this.buildDiagnostics(updatedVector, seedMovies, recommendations)
    };
  }
}

function extractTopThemes(movies: MovieRecord[]): string[] {
  const counts = new Map<string, number>();
  for (const movie of movies) {
    for (const desc of movie.semanticDescriptors) {
      counts.set(desc, (counts.get(desc) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([theme]) => theme);
}
