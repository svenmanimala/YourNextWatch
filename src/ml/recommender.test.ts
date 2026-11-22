import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_MOVIES } from './seedMovies.ts';
import { SEED_TV_SHOWS } from './seedTvShows.ts';
import {
  MovieRecommenderEngine,
  cosineSimilarity,
  l2Normalize
} from './recommender.ts';

test('l2Normalize produces unit norm vectors', () => {
  const normalized = l2Normalize([3, 4, 0]);
  assert.ok(Math.abs(normalized[0] - 0.6) < 1e-6);
  assert.ok(Math.abs(normalized[1] - 0.8) < 1e-6);
  const dot = cosineSimilarity(normalized, normalized);
  assert.ok(Math.abs(dot - 1.0) < 1e-6);
});

test('initSession ranks psychological thrillers highest for Shutter Island & Memento seeds', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  // 11324 = Shutter Island, 77 = Memento
  const response = engine.initSession([11324, 77]);

  assert.ok(response.session_id.length > 8);
  assert.equal(response.recommendations.length, 12);

  // Confirmed seed IDs must never appear in recommendations
  const recIds = new Set(response.recommendations.map((m) => m.id));
  assert.equal(recIds.has(11324), false);
  assert.equal(recIds.has(77), false);

  // Every recommendation must include a valid matchScore and whyMatched explanation
  for (const rec of response.recommendations) {
    assert.ok(rec.matchScore >= 64 && rec.matchScore <= 99);
    assert.ok(rec.whyMatched.length > 12);
  }

  // Top 5 should contain mystery/thriller neighbors (e.g., Prisoners, Se7en, Gone Girl, Inception, The Prestige)
  const top5Titles = response.recommendations.slice(0, 5).map((m) => m.title);
  const thrillerNeighbors = ['Prisoners', 'Se7en', 'Gone Girl', 'Inception', 'The Prestige', 'Mulholland Drive', 'Zodiac'];
  assert.ok(
    top5Titles.some((title) => thrillerNeighbors.includes(title)),
    `Expected psychological thrillers in top 5, got: ${top5Titles.join(', ')}`
  );
});

test('applyFeedback shifts taste vector via Rocchio update and excludes disliked movies', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  // Seed with Inception (27205)
  const init = engine.initSession([27205]);
  const firstCandidate = init.recommendations[0];
  const secondCandidate = init.recommendations[1];

  // Like Interstellar (157336) or Blade Runner 2049 (335984) and dislike a candidate
  const likedId = firstCandidate.id;
  const dislikedId = secondCandidate.id;

  const updated = engine.applyFeedback(init.session_id, [likedId], [dislikedId]);

  assert.equal(updated.taste_profile_summary.liked_count, 1);
  assert.equal(updated.taste_profile_summary.disliked_count, 1);
  assert.equal(updated.taste_profile_summary.rocchio_step, 1);

  const updatedIds = new Set(updated.recommendations.map((m) => m.id));
  assert.equal(updatedIds.has(dislikedId), false, 'Disliked movie must be removed from recommendations');
  assert.equal(updatedIds.has(27205), false, 'Seed movie must remain excluded');

  for (const rec of updated.recommendations) {
    assert.equal(
      rec.whyMatched.includes(rec.title),
      false,
      `whyMatched for ${rec.title} must not cite itself: ${rec.whyMatched}`
    );
  }
});

test('searchLocal finds movies by title, director, and genre', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  const byTitle = engine.searchLocal('Parasite');
  assert.equal(byTitle[0]?.title, 'Parasite');

  const byDirector = engine.searchLocal('Villeneuve');
  assert.ok(byDirector.length >= 3);
});

test('initSession emits real ml_diagnostics and supports appending a recommended film to seeds', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  const initial = engine.initSession([11324]);
  assert.ok(initial.ml_diagnostics);
  assert.equal(initial.ml_diagnostics.seed_nodes.length, 1);
  assert.equal(initial.ml_diagnostics.candidate_nodes.length, 12);
  assert.equal(initial.ml_diagnostics.seed_nodes[0].coords.length, 3);

  const addedMovie = initial.recommendations[0];
  const combined = engine.initSession([11324, addedMovie.id]);
  assert.equal(combined.taste_profile_summary.seed_titles.length, 2);
  assert.equal(combined.ml_diagnostics?.seed_nodes.length, 2);
  const combinedRecIds = new Set(combined.recommendations.map((m) => m.id));
  assert.equal(combinedRecIds.has(11324), false);
  assert.equal(combinedRecIds.has(addedMovie.id), false);
});

test('initSession prioritizes same-language regional movies when seeded with a Tamil film', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  // 743563 = Vikram (Tamil)
  const response = engine.initSession([743563]);

  assert.equal(response.recommendations.length, 12);
  assert.ok(
    response.taste_profile_summary.seed_languages?.includes('Tamil'),
    'Expected Tamil in seed_languages summary'
  );

  // Top 3 recommendations should strongly prioritize Tamil regional cinema
  const top3 = response.recommendations.slice(0, 3);
  assert.ok(
    top3.some((m) => m.originalLanguage === 'ta' && m.languageMatch === true),
    `Expected Tamil regional films in top 3, got: ${top3.map((m) => `${m.title} (${m.originalLanguage})`).join(', ')}`
  );
});

test('initSession supports unlimited seeds (>8) and custom recommendation limits', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  const tenSeedIds = SEED_MOVIES.slice(0, 10).map((m) => m.id);
  const response = engine.initSession(tenSeedIds, 30);

  assert.equal(response.taste_profile_summary.seed_titles.length, 10);
  assert.equal(response.ml_diagnostics?.seed_nodes.length, 10);
  assert.equal(response.recommendations.length, 30);
});

test('tvEngine ranks TV series and prioritizes same-language regional TV shows', () => {
  const tvEngine = new MovieRecommenderEngine(SEED_TV_SHOWS);
  // 79352 = Sacred Games (Hindi TV series)
  const response = tvEngine.initSession([79352], 12);

  assert.equal(response.recommendations.length, 12);
  assert.ok(
    response.taste_profile_summary.seed_languages?.includes('Hindi'),
    'Expected Hindi in TV seed_languages summary'
  );
  const top3 = response.recommendations.slice(0, 3);
  assert.ok(
    top3.some((s) => s.originalLanguage === 'hi' && s.mediaType === 'tv'),
    `Expected Hindi TV series in top 3, got: ${top3.map((s) => `${s.title} (${s.originalLanguage})`).join(', ')}`
  );
  assert.ok(
    top3.some((s) => s.whyMatched.includes('Hindi series match')),
    'Expected Hindi series match phrasing for TV series'
  );
});

test('liking a lower-ranked movie reliably promotes it to the top (#1) ordered by recency', () => {
  const engine = new MovieRecommenderEngine(SEED_MOVIES);
  const init = engine.initSession([27205], 20);
  const lowerRankedA = init.recommendations[9];
  const lowerRankedB = init.recommendations[14];

  const afterFirstLike = engine.applyFeedback(init.session_id, [lowerRankedA.id], [], 20);
  assert.equal(
    afterFirstLike.recommendations[0]?.id,
    lowerRankedA.id,
    `Expected liked movie ${lowerRankedA.title} at #1, got ${afterFirstLike.recommendations[0]?.title}`
  );
  assert.ok(afterFirstLike.recommendations[0].matchScore >= 95.0);

  const afterSecondLike = engine.applyFeedback(
    init.session_id,
    [lowerRankedA.id, lowerRankedB.id],
    [],
    20
  );
  assert.equal(afterSecondLike.recommendations[0]?.id, lowerRankedB.id);
  assert.equal(afterSecondLike.recommendations[1]?.id, lowerRankedA.id);
});

test('all curated seed movies and TV shows ship with unique verified poster URLs (no boilerplate repeats)', () => {
  const moviePosters = SEED_MOVIES.map((m) => m.posterUrl);
  const tvPosters = SEED_TV_SHOWS.map((s) => s.posterUrl);

  assert.equal(moviePosters.every((url) => url.startsWith('https://image.tmdb.org/t/p/w500/')), true);
  assert.equal(tvPosters.every((url) => url.startsWith('https://image.tmdb.org/t/p/w500/')), true);
  assert.equal(new Set(moviePosters).size, SEED_MOVIES.length);
  assert.equal(new Set(tvPosters).size, SEED_TV_SHOWS.length);
});

