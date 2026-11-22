export interface WatchProviders {
  stream: string[];
  rent: string[];
  buy: string[];
}

export type PosterTone = 'obsidian' | 'amber' | 'crimson' | 'slate' | 'emerald' | 'copper';
export type MediaType = 'movie' | 'tv';

export interface MovieRecord {
  id: number;
  mediaType?: MediaType;
  title: string;
  year: number;
  runtime: number;
  seasonsCount?: number;
  rating: number;
  tagline: string;
  genres: string[];
  director: string;
  cast: string[];
  originalLanguage?: string;
  originalLanguageName?: string;
  spoilerFreeSummary: string;
  plotDeepDive: string;
  audienceReviews: string[];
  semanticDescriptors: string[];
  trailerKey: string | null;
  posterUrl: string;
  backdropUrl: string;
  posterTone: PosterTone;
  watchProviders: WatchProviders;
}

export interface RecommendedMovie extends MovieRecord {
  matchScore: number;
  semanticSimilarity: number;
  languageMatch?: boolean;
  whyMatched: string;
}

export interface SeedNodeDiagnostic {
  id: number;
  title: string;
  reviewCount: number;
  plotTokens: number;
  reviewTokens: number;
  dominantAxis: string;
  coords: [number, number, number];
}

export interface CandidateNodeDiagnostic {
  id: number;
  title: string;
  matchScore: number;
  semanticSimilarity: number;
  coords: [number, number, number];
}

export interface MlDiagnostics {
  catalog_size: number;
  embedding_dimensions: number;
  concept_axes_count: number;
  plot_weight: number;
  review_weight: number;
  hybrid_semantic_weight: number;
  hybrid_rating_weight: number;
  rocchio_weights: {
    alpha: number;
    beta: number;
    gamma: number;
  };
  centroid_coords: [number, number, number];
  seed_nodes: SeedNodeDiagnostic[];
  candidate_nodes: CandidateNodeDiagnostic[];
}

export interface RecommendResponse {
  session_id: string;
  recommendations: RecommendedMovie[];
  taste_profile_summary: {
    seed_titles: string[];
    seed_languages?: string[];
    top_themes: string[];
    liked_count: number;
    disliked_count: number;
    rocchio_step: number;
  };
  ml_diagnostics?: MlDiagnostics;
}
