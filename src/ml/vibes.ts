import type { RecommendedMovie } from '../types/movie.ts';

export type VibeKey =
  | 'all'
  | 'slow-burn'
  | 'high-energy'
  | 'dark-moody'
  | 'feel-good'
  | 'mind-bending';

export interface VibeDefinition {
  key: Exclude<VibeKey, 'all'>;
  label: string;
  description: string;
  descriptorKeywords: string[];
  textKeywords: string[];
  preferredGenres: string[];
}

export const VIBE_OPTIONS: Array<{ key: VibeKey; label: string; description: string }> = [
  {
    key: 'all',
    label: 'All Vibes',
    description: 'Full ranked set from your taste vector'
  },
  {
    key: 'slow-burn',
    label: 'Slow Burn',
    description: 'Patient pacing, quiet tension, meditative character arcs'
  },
  {
    key: 'high-energy',
    label: 'High Energy',
    description: 'Kinetic momentum, propulsive action, high-stakes thrills'
  },
  {
    key: 'dark-moody',
    label: 'Dark / Moody',
    description: 'Nocturnal neo-noir, brooding atmosphere, moral tension'
  },
  {
    key: 'feel-good',
    label: 'Feel-Good',
    description: 'Warmhearted humor, uplifting bonds, vibrant charm'
  },
  {
    key: 'mind-bending',
    label: 'Mind-Bending',
    description: 'Labyrinthine twists, fractured memory, speculative worlds'
  }
];

const VIBE_DEFINITIONS: VibeDefinition[] = [
  {
    key: 'slow-burn',
    label: 'Slow Burn',
    description: 'Patient pacing, quiet tension, meditative character arcs',
    descriptorKeywords: [
      'slow-burn',
      'slow burn',
      'patient',
      'meditative',
      'contemplative',
      'minimalist',
      'restraint',
      'quiet',
      'atmospheric',
      'character study',
      'deliberate',
      'lingering'
    ],
    textKeywords: [
      'slow-burn',
      'patient',
      'quiet',
      'silence',
      'subtle',
      'lingering',
      'intimate',
      'gradual',
      'character study',
      'investigation',
      'observational',
      'longing',
      'melancholy',
      'restraint'
    ],
    preferredGenres: ['drama', 'mystery', 'history']
  },
  {
    key: 'high-energy',
    label: 'High Energy',
    description: 'Kinetic momentum, propulsive action, high-stakes thrills',
    descriptorKeywords: [
      'kinetic',
      'propulsive',
      'adrenaline',
      'high-stakes',
      'relentless',
      'heist',
      'chase',
      'explosive',
      'dynamic',
      'fast-paced',
      'intense',
      'spectacle'
    ],
    textKeywords: [
      'action',
      'chase',
      'heist',
      'battle',
      'mission',
      'fight',
      'escape',
      'race',
      'explosion',
      'kinetic',
      'propulsive',
      'adrenaline',
      'furious',
      'rhythm',
      'tempo',
      'relentless'
    ],
    preferredGenres: ['action', 'adventure', 'thriller', 'music']
  },
  {
    key: 'dark-moody',
    label: 'Dark / Moody',
    description: 'Nocturnal neo-noir, brooding atmosphere, moral tension',
    descriptorKeywords: [
      'neo-noir',
      'nocturnal',
      'dark',
      'moody',
      'bleak',
      'paranoia',
      'dread',
      'brooding',
      'claustrophobic',
      'sinister',
      'shadow',
      'haunting',
      'gritty',
      'moral dilemma'
    ],
    textKeywords: [
      'noir',
      'dark',
      'night',
      'rain',
      'shadow',
      'murder',
      'crime',
      'corruption',
      'paranoia',
      'dread',
      'bleak',
      'revenge',
      'vengeance',
      'suspect',
      'haunting',
      'sinister',
      'despair',
      'gritty'
    ],
    preferredGenres: ['crime', 'horror', 'thriller', 'mystery']
  },
  {
    key: 'feel-good',
    label: 'Feel-Good',
    description: 'Warmhearted humor, uplifting bonds, vibrant charm',
    descriptorKeywords: [
      'heartwarming',
      'uplifting',
      'warm',
      'charming',
      'joyful',
      'tender',
      'wholesome',
      'earnest',
      'playful',
      'bittersweet',
      'vibrant',
      'witty'
    ],
    textKeywords: [
      'comedy',
      'warm',
      'friendship',
      'heart',
      'love',
      'joy',
      'laugh',
      'hope',
      'family',
      'charm',
      'whimsical',
      'celebration',
      'romance',
      'community',
      'uplifting',
      'kindness',
      'village',
      'smile'
    ],
    preferredGenres: ['comedy', 'romance', 'family', 'animation', 'musical']
  },
  {
    key: 'mind-bending',
    label: 'Mind-Bending',
    description: 'Labyrinthine twists, fractured memory, speculative worlds',
    descriptorKeywords: [
      'labyrinth',
      'surreal',
      'twist',
      'mind-bending',
      'puzzle',
      'subconscious',
      'dreamlike',
      'multiverse',
      'nonlinear',
      'unreliable',
      'cerebral',
      'cryptic',
      'existential'
    ],
    textKeywords: [
      'dream',
      'memory',
      'amnesia',
      'time',
      'reality',
      'illusion',
      'twist',
      'reveal',
      'labyrinth',
      'parallel',
      'simulation',
      'consciousness',
      'alien',
      'future',
      'identity',
      'cipher',
      'paradox',
      'surreal'
    ],
    preferredGenres: ['science fiction', 'sci-fi', 'fantasy', 'mystery']
  }
];

function countKeywordHits(haystack: string, keywords: string[]): number {
  let hits = 0;
  for (const kw of keywords) {
    if (haystack.includes(kw)) {
      hits += 1;
    }
  }
  return hits;
}

export function classifyMovieVibes(movie: RecommendedMovie): Exclude<VibeKey, 'all'>[] {
  const descriptorText = `${movie.semanticDescriptors.join(' ')} ${movie.whyMatched}`.toLowerCase();
  const fullText = [
    movie.title,
    movie.tagline,
    movie.spoilerFreeSummary,
    movie.plotDeepDive,
    movie.audienceReviews.join(' ')
  ]
    .join(' ')
    .toLowerCase();
  const genreList = movie.genres.map((g) => g.toLowerCase());

  const scored: Array<{ key: Exclude<VibeKey, 'all'>; score: number }> = [];

  for (const vibe of VIBE_DEFINITIONS) {
    const descHits = countKeywordHits(descriptorText, vibe.descriptorKeywords);
    const textHits = countKeywordHits(fullText, vibe.textKeywords);
    const genreHits = genreList.filter((g) =>
      vibe.preferredGenres.some((pg) => g.includes(pg))
    ).length;

    const totalScore = descHits * 2.5 + genreHits * 1.4 + textHits * 0.9;
    scored.push({ key: vibe.key, score: totalScore });
  }

  const matched = scored
    .filter((entry) => entry.score >= 2.2)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.key);

  if (matched.length > 0) {
    return matched;
  }

  // Fallback to strongest semantic axis when descriptions are sparse
  scored.sort((a, b) => b.score - a.score);
  if (scored[0] && scored[0].score > 0.8) {
    return [scored[0].key];
  }

  return ['slow-burn'];
}
