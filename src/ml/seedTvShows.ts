import type { MovieRecord } from '../types/movie.ts';
import { resolveSeedArtwork } from './seedArtwork.ts';

const HERO_BACKDROP = '/src/assets/images/cinema_hero_backdrop_1795003892430.jpg';
const POSTER_SCIFI = '/src/assets/images/poster_scifi_odyssey_1795003893541.jpg';
const POSTER_NOIR = '/src/assets/images/poster_noir_thriller_1795003894668.jpg';
const POSTER_DRAMA = '/src/assets/images/poster_prestige_drama_1795003894152.jpg';
const POSTER_CYBER = '/src/assets/images/poster_cyber_mystery_1795003895007.jpg';

const BASE_SEED_TV_SHOWS: MovieRecord[] = [
  {
    id: 95396,
    mediaType: 'tv',
    title: 'Severance',
    year: 2022,
    runtime: 50,
    seasonsCount: 2,
    rating: 8.4,
    tagline: 'Work-life balance taken to a chilling extreme.',
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    director: 'Dan Erickson',
    cast: ['Adam Scott', 'Zach Cherry', 'Britt Lower', 'Tramell Tillman'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives, unraveling a dark corporate conspiracy inside Lumon Industries.',
    plotDeepDive:
      'After grieving the loss of his wife, Mark undergoes the severance procedure so his work-floor self has zero memory of the outside world. As Helly joins the Macrodata Refinement team and rebels against the sterile subterranean labyrinth, the innies piece together hidden clues about what Lumon is truly manufacturing.',
    audienceReviews: [
      'Claustrophobic fluorescent minimalism and razor-sharp corporate satire build unbearable slow-burn paranoia.',
      'One of the tightest puzzle-box mysteries on television where every hallway symmetry hides structural deception.'
    ],
    semanticDescriptors: [
      'corporate mystery conspiracy',
      'memory partition identity',
      'sterile retro-futurist tension',
      'slow-burn puzzle box',
      'claustrophobic office paranoia'
    ],
    trailerKey: 'xEQP4VVuyrY',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: { stream: ['Apple TV+'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 70523,
    mediaType: 'tv',
    title: 'Dark',
    year: 2017,
    runtime: 56,
    seasonsCount: 3,
    rating: 8.4,
    tagline: 'The question is not where, but when.',
    genres: ['Mystery', 'Sci-Fi', 'Crime'],
    director: 'Baran bo Odar',
    cast: ['Louis Hofmann', 'Lisa Vicari', 'Andreas Pietschmann', 'Maja Schöne'],
    originalLanguage: 'de',
    originalLanguageName: 'German',
    spoilerFreeSummary:
      'A missing child sets four estranged families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations in a rain-drenched German town.',
    plotDeepDive:
      'Beneath the Winden nuclear power plant lies a wormhole connecting 33-year cycles across 1953, 1986, 2019, and beyond. Jonas Kahnwald uncovers a tangled genealogical paradox where every attempt to save a loved one tightens the deterministic knot.',
    audienceReviews: [
      'An astonishingly intricate time-loop labyrinth with haunting rain-soaked atmosphere and melancholic grief.',
      'Every reveal across timelines reframes earlier scenes into an airtight tragic puzzle.'
    ],
    semanticDescriptors: [
      'time-loop family labyrinth',
      'rain-soaked small town dread',
      'multi-generational mystery puzzle',
      'deterministic grief and fate',
      'atmospheric nocturnal synth score'
    ],
    trailerKey: 'rrwycJ08PSA',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 1396,
    mediaType: 'tv',
    title: 'Breaking Bad',
    year: 2008,
    runtime: 47,
    seasonsCount: 5,
    rating: 8.9,
    tagline: 'Change the equation.',
    genres: ['Drama', 'Crime'],
    director: 'Vince Gilligan',
    cast: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn', 'Giancarlo Esposito'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'A struggling chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing methamphetamine with a former student to secure his family’s financial future.',
    plotDeepDive:
      'Walter White transforms from meek suburban educator into feared drug kingpin Heisenberg, dragging Jesse Pinkman and his DEA brother-in-law Hank into an escalating spiral of pride, deception, desert showdowns, and moral reckoning.',
    audienceReviews: [
      'Unrivaled slow-burn moral decay where every prideful choice tightens the noose with surgical tension.',
      'Desert neo-western cinematography meets explosive psychological character study.'
    ],
    semanticDescriptors: [
      'moral decay and ambition',
      'escalating crime thriller',
      'desert neo-noir tension',
      'secret double identity',
      'cat-and-mouse DEA suspense'
    ],
    trailerKey: 'HhesaQXLuRY',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: { stream: ['Netflix'], rent: ['Prime Video'], buy: ['Apple TV+'] }
  },
  {
    id: 60059,
    mediaType: 'tv',
    title: 'Better Call Saul',
    year: 2015,
    runtime: 48,
    seasonsCount: 6,
    rating: 8.7,
    tagline: 'Putting the criminal in criminal lawyer.',
    genres: ['Crime', 'Drama'],
    director: 'Vince Gilligan',
    cast: ['Bob Odenkirk', 'Rhea Seehorn', 'Jonathan Banks', 'Patrick Fabian'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'The six-year transformation of small-time hustler Jimmy McGill into morally compromised criminal defense attorney Saul Goodman alongside fixer Mike Ehrmantraut.',
    plotDeepDive:
      'Caught between his bitter brother Chuck’s legal elitism and Kim Wexler’s hidden appetite for cons, Jimmy slowly abandons legitimate practice as cartel power struggles under Gus Fring close in.',
    audienceReviews: [
      'Patient, meditative character precision that turns legal schemes into breathless thriller set pieces.',
      'Devastating study of love, self-sabotage, and moral compromise framed like cinema.'
    ],
    semanticDescriptors: [
      'patient legal crime drama',
      'moral reckoning and hustle',
      'meticulous cartel tension',
      'intimate tragic partnership',
      'slow-burn character metamorphosis'
    ],
    trailerKey: 'HN4oydykJFc',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: { stream: ['Netflix'], rent: [], buy: ['Prime Video'] }
  },
  {
    id: 46648,
    mediaType: 'tv',
    title: 'True Detective',
    year: 2014,
    runtime: 58,
    seasonsCount: 4,
    rating: 8.3,
    tagline: 'Man is the cruelest animal.',
    genres: ['Drama', 'Mystery', 'Crime'],
    director: 'Nic Pizzolatto',
    cast: ['Matthew McConaughey', 'Woody Harrelson', 'Mahershala Ali', 'Jodie Foster'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Anthology investigative noir following troubled homicide detectives whose obsessions with ritualistic unsolved crimes consume decades of their lives.',
    plotDeepDive:
      'Across dual timelines in humid Louisiana bayous and frozen Alaskan nights, mismatched partners Rust Cohle and Marty Hart hunt hidden occult networks while facing interrogation years later.',
    audienceReviews: [
      'Hypnotic Southern Gothic dread and philosophical monologues anchored by relentless detective obsession.',
      'Bleak investigative neo-noir atmosphere that lingers long after each episode fades.'
    ],
    semanticDescriptors: [
      'dark investigative noir',
      'duality and detective obsession',
      'dual-timeline cold case',
      'brooding gothic dread',
      'moral corruption mystery'
    ],
    trailerKey: 'fVQUHsO5Q6w',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: { stream: ['Max'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 67744,
    mediaType: 'tv',
    title: 'Mindhunter',
    year: 2017,
    runtime: 54,
    seasonsCount: 2,
    rating: 8.1,
    tagline: 'How do we get ahead of crazy if we don’t know how crazy thinks?',
    genres: ['Drama', 'Crime'],
    director: 'Joe Penhall',
    cast: ['Jonathan Groff', 'Holt McCallany', 'Anna Torv', 'Cameron Britton'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'In the late 1970s, two FBI agents expand criminal science by interviewing imprisoned serial killers inside concrete interrogation rooms to understand how murderers think.',
    plotDeepDive:
      'Holden Ford and Bill Tench partner with psychologist Wendy Carr to codify behavioral profiling while tracking active killers across America, watching their own empathy and marriages erode.',
    audienceReviews: [
      'Razor-sharp dialogue and Fincher’s cold procedural precision create tension purely inside interrogation rooms.',
      'Chilling psychological realism without cheap shock tactics.'
    ],
    semanticDescriptors: [
      'forensic behavioral profiling',
      'cold procedural suspense',
      'psychological interrogation study',
      'obsessive investigation',
      'period neo-noir realism'
    ],
    trailerKey: '7gZCfRD_zWE',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 62560,
    mediaType: 'tv',
    title: 'Mr. Robot',
    year: 2015,
    runtime: 49,
    seasonsCount: 4,
    rating: 8.2,
    tagline: 'Our democracy has been hacked.',
    genres: ['Crime', 'Drama'],
    director: 'Sam Esmail',
    cast: ['Rami Malek', 'Christian Slater', 'Carly Chaikin', 'Portia Doubleday'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Elliot, a brilliant but deeply alienated cybersecurity engineer, is recruited by an underground hacktivist group to erase global corporate debt while battling fractured reality.',
    plotDeepDive:
      'Narrated directly to an imaginary listener, Elliot’s mission with fsociety against E Corp collides with the shadowy Dark Army, forcing devastating reveals about identity, trauma, and unreliable memory.',
    audienceReviews: [
      'Paranoid neo-noir framing and unreliable narration build toward mind-shattering psychological reveals.',
      'Feels like Fight Club meets Fincher-era thriller intensity over four meticulously plotted seasons.'
    ],
    semanticDescriptors: [
      'unreliable narrator paranoia',
      'cyber thriller deception',
      'anti-capitalist neo-noir',
      'fragmented identity twist',
      'synth-driven urban isolation'
    ],
    trailerKey: 'xIBiJ_SzJTA',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: { stream: ['Prime Video'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 76331,
    mediaType: 'tv',
    title: 'Succession',
    year: 2018,
    runtime: 60,
    seasonsCount: 4,
    rating: 8.3,
    tagline: 'Make your own reality.',
    genres: ['Drama'],
    director: 'Jesse Armstrong',
    cast: ['Brian Cox', 'Jeremy Strong', 'Sarah Snook', 'Kieran Culkin'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'The dysfunctional Roy family fights tooth and nail for control of Waystar Royco, a global media empire, as aging patriarch Logan Roy weighs his succession plan.',
    plotDeepDive:
      'Across boardrooms, private jets, and gilded retreats, Kendall, Roman, and Shiv betray one another in razor-tongued power plays that blend Shakespearean tragedy with biting wealth satire.',
    audienceReviews: [
      'Electric verbal warfare and razor-edged class satire driven by an unforgettable orchestral score.',
      'Funny, cruel, and deeply heartbreaking tragedy disguised as corporate thriller.'
    ],
    semanticDescriptors: [
      'dynastic family power struggle',
      'biting wealth satire',
      'shakespearean ambition and betrayal',
      'propulsive orchestral drama',
      'poisoned family dynamics'
    ],
    trailerKey: 'OzYxJV_rmE8',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: { stream: ['Max'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 87108,
    mediaType: 'tv',
    title: 'Chernobyl',
    year: 2019,
    runtime: 65,
    seasonsCount: 1,
    rating: 8.7,
    tagline: 'What is the cost of lies?',
    genres: ['Drama'],
    director: 'Craig Mazin',
    cast: ['Jared Harris', 'Stellan Skarsgård', 'Emily Watson', 'Paul Ritter'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Dramatization of the 1986 Soviet nuclear disaster and the scientists, firefighters, and whistleblowers who risked their lives to contain an invisible catastrophe.',
    plotDeepDive:
      'Valery Legasov and Boris Shcherbina battle bureaucratic denial and lethal radiation inside the exclusion zone while Ulana Khomyuk uncovers the state secret behind the reactor design flaw.',
    audienceReviews: [
      'Suffocating dread from opening explosion to courtroom reckoning—plays like a real-life horror thriller.',
      'Masterclass in moral reckoning, institutional cover-up, and haunting sound design.'
    ],
    semanticDescriptors: [
      'catastrophe cover-up tension',
      'suffocating survival dread',
      'whistleblower moral reckoning',
      'scientific forensic mystery',
      'bleak atmospheric realism'
    ],
    trailerKey: 's9APLXM9Ei8',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: { stream: ['Max'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 100088,
    mediaType: 'tv',
    title: 'The Last of Us',
    year: 2023,
    runtime: 58,
    seasonsCount: 2,
    rating: 8.6,
    tagline: 'When you’re lost in the darkness, look for the light.',
    genres: ['Drama', 'Action', 'Sci-Fi'],
    director: 'Craig Mazin',
    cast: ['Pedro Pascal', 'Bella Ramsey', 'Gabriel Luna', 'Anna Torv'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Twenty years after modern civilization is devastated by a fungal pandemic, hardened survivor Joel is hired to smuggle fourteen-year-old Ellie across a quarantined America.',
    plotDeepDive:
      'What begins as a brutal survival escort across ruined cities and desperate factions deepens into an aching surrogate father-daughter bond shadowed by grief and devastating moral choices.',
    audienceReviews: [
      'Balances visceral survival tension with tender emotional weight and heartbreaking bottle episodes.',
      'Post-apocalyptic dread anchored by unforgettable grief and surrogate love.'
    ],
    semanticDescriptors: [
      'post-apocalyptic survival journey',
      'grief and surrogate family',
      'visceral suspense and heart',
      'moral dilemma finale',
      'haunting ruined worldbuilding'
    ],
    trailerKey: 'uLtkt8BonwM',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: { stream: ['Max'], rent: [], buy: ['Apple TV+'] }
  },
  {
    id: 83867,
    mediaType: 'tv',
    title: 'Andor',
    year: 2022,
    runtime: 48,
    seasonsCount: 2,
    rating: 8.3,
    tagline: 'Rebellion begins.',
    genres: ['Sci-Fi', 'Action', 'Drama'],
    director: 'Tony Gilroy',
    cast: ['Diego Luna', 'Stellan Skarsgård', 'Genevieve O’Reilly', 'Adria Arjona'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'In a dangerous era of authoritarian surveillance, cynical thief Cassian Andor is pulled from heist survival into the perilous underground spark of organized rebellion.',
    plotDeepDive:
      'Interweaving tense corporate security manhunts, an Alpine imperial payroll heist, a terrifying minimalist prison break, and political espionage on Coruscant, ordinary people pay steep prices to resist tyranny.',
    audienceReviews: [
      'Grounded espionage thriller with gritty political weight, breathless heist stakes, and zero fluff.',
      'Elevated prestige sci-fi drama driven by quiet tension and moral sacrifice.'
    ],
    semanticDescriptors: [
      'espionage rebellion thriller',
      'tense heist architecture',
      'surveillance state paranoia',
      'grounded sci-fi worldbuilding',
      'propulsive prison escape'
    ],
    trailerKey: 'cKOegEuCek8',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Disney+'], rent: [], buy: [] }
  },
  {
    id: 126308,
    mediaType: 'tv',
    title: 'Shōgun',
    year: 2024,
    runtime: 60,
    seasonsCount: 1,
    rating: 8.5,
    tagline: 'An empire at war. A destiny forged.',
    genres: ['Drama', 'Action'],
    director: 'Rachel Kondo',
    cast: ['Hiroyuki Sanada', 'Cosmo Jarvis', 'Anna Sawai', 'Tadanobu Asano'],
    originalLanguage: 'ja',
    originalLanguageName: 'Japanese',
    spoilerFreeSummary:
      'In 1600 Japan at the dawn of a century-defining civil war, Lord Yoshii Toranaga fights for survival as a shipwrecked European pilot and a conflicted noblewoman alter the balance of power.',
    plotDeepDive:
      'Inside shifting alliances among the Council of Regents, Toda Mariko translates between clashing honor codes while Toranaga conceals an audacious multi-move political strategy.',
    audienceReviews: [
      'Sumptuous historical intrigue where quiet tea ceremonies carry the tension of battlefield ambushes.',
      'Deeply moving study of honor, grief, and strategic deception.'
    ],
    semanticDescriptors: [
      'feudal political strategy',
      'cultural clash and honor',
      'intimate tragedy and loyalty',
      'meticulous historical worldbuilding',
      'slow-burn palace intrigue'
    ],
    trailerKey: 'yAN5FXskyDU',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: { stream: ['Hulu', 'Disney+'], rent: [], buy: [] }
  },
  {
    id: 106379,
    mediaType: 'tv',
    title: 'Fallout',
    year: 2024,
    runtime: 59,
    seasonsCount: 1,
    rating: 8.3,
    tagline: 'The end of the world was just the beginning.',
    genres: ['Action', 'Sci-Fi', 'Drama'],
    director: 'Geneva Robertson-Dworet',
    cast: ['Ella Purnell', 'Aaron Moten', 'Walton Goggins', 'Kyle MacLachlan'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Two hundred years after the apocalypse, a sheltered denizen of a luxury fallout vault ventures into an irradiated wasteland packed with dark humor, retro-futuristic relics, and deadly factions.',
    plotDeepDive:
      'Lucy MacLean’s rescue mission intersects with an ambitious Brotherhood squire and a centuries-old gunslinger known as The Ghoul, exposing pre-war corporate conspiracies beneath the ruins.',
    audienceReviews: [
      'Wicked satirical bite wrapped inside wild retro-futurist sci-fi adventure and surprising mystery.',
      'Balances kinetic wasteland action with sharp anti-corporate satire.'
    ],
    semanticDescriptors: [
      'retro-futurist wasteland mystery',
      'dark satirical adventure',
      'pre-war corporate conspiracy',
      'kinetic ensemble sci-fi',
      'stylized worldbuilding'
    ],
    trailerKey: 'V-mugKDQDlg',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: { stream: ['Prime Video'], rent: [], buy: [] }
  },
  {
    id: 42009,
    mediaType: 'tv',
    title: 'Black Mirror',
    year: 2011,
    runtime: 60,
    seasonsCount: 7,
    rating: 8.3,
    tagline: 'The future is bright.',
    genres: ['Sci-Fi', 'Drama', 'Mystery'],
    director: 'Charlie Brooker',
    cast: ['Jesse Plemons', 'Cristin Milioti', 'Daniel Kaluuya', 'Bryce Dallas Howard'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'Standalone speculative anthology tales exploring humanity’s darkest instincts colliding with near-future technologies, memory implants, social ratings, and simulated worlds.',
    plotDeepDive:
      'Each self-contained chapter twists modern anxieties about surveillance, grief, digital consciousness, and media spectacle into unsettling dystopian parables with gut-punch final reveals.',
    audienceReviews: [
      'Chilling near-future social satire and twisted psychological reveals that stick in your head for days.',
      'From aching tenderness to nightmare paranoia, every episode dissects digital obsession.'
    ],
    semanticDescriptors: [
      'near-future tech dystopia',
      'twisted psychological reveal',
      'social satire and surveillance',
      'simulated memory paranoia',
      'bleak anthology suspense'
    ],
    trailerKey: '5jY1ecibLYo',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 66732,
    mediaType: 'tv',
    title: 'Stranger Things',
    year: 2016,
    runtime: 55,
    seasonsCount: 5,
    rating: 8.6,
    tagline: 'One summer can change everything.',
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    director: 'The Duffer Brothers',
    cast: ['Millie Bobby Brown', 'Finn Wolfhard', 'Winona Ryder', 'David Harbour'],
    originalLanguage: 'en',
    originalLanguageName: 'English',
    spoilerFreeSummary:
      'When a young boy vanishes in 1983 Indiana, his friends, mother, and local sheriff uncover top-secret government experiments and a terrifying alternate dimension called the Upside Down.',
    plotDeepDive:
      'Guided by a telekinetic escapee named Eleven, Hawkins kids and outcast teens unite across synth-scored seasons to seal dimensional rifts while confronting secret lab trauma.',
    audienceReviews: [
      'Pulse-pounding retro supernatural mystery powered by genuine friendship and analog synth atmosphere.',
      'Blends Spielbergian wonder with genuinely unsettling body-horror suspense.'
    ],
    semanticDescriptors: [
      'retro supernatural mystery',
      'analog synth paranoia',
      'parallel dimension threat',
      'ensemble small-town suspense',
      'secret lab conspiracy'
    ],
    trailerKey: 'b9EkMc79ZSU',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 93405,
    mediaType: 'tv',
    title: 'Squid Game',
    year: 2021,
    runtime: 55,
    seasonsCount: 3,
    rating: 7.9,
    tagline: 'Let the games begin.',
    genres: ['Action', 'Mystery', 'Drama'],
    director: 'Hwang Dong-hyuk',
    cast: ['Lee Jung-jae', 'Park Hae-soo', 'Wi Ha-jun', 'HoYeon Jung'],
    originalLanguage: 'ko',
    originalLanguageName: 'Korean',
    spoilerFreeSummary:
      'Hundreds of cash-strapped players accept a cryptic invitation to compete in childhood games for a colossal prize, unaware the stakes are lethal.',
    plotDeepDive:
      'Inside candy-colored geometric staircases, desperate contestants form fragile alliances under constant surveillance while an undercover detective infiltrates the masked island hierarchy.',
    audienceReviews: [
      'Savagely effective Korean class satire where colorful playground games turn into unbearable survival tension.',
      'Heartbreaking betrayals and propulsive game-by-game suspense.'
    ],
    semanticDescriptors: [
      'lethal survival games',
      'savage class inequality satire',
      'stylized geometric suspense',
      'fragile alliance betrayal',
      'undercover island mystery'
    ],
    trailerKey: 'oqxAJKy0ii4',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 99966,
    mediaType: 'tv',
    title: 'All of Us Are Dead',
    year: 2022,
    runtime: 60,
    seasonsCount: 2,
    rating: 8.3,
    tagline: 'A high school becomes ground zero for a zombie virus outbreak.',
    genres: ['Action', 'Drama', 'Sci-Fi'],
    director: 'Chun Sung-il',
    cast: ['Park Ji-hu', 'Yoon Chan-young', 'Cho Yi-hyun', 'Lomon'],
    originalLanguage: 'ko',
    originalLanguageName: 'Korean',
    spoilerFreeSummary:
      'Trapped students at Hyosan High must improvise weapons, barricades, and impossible escapes when a mutated virus turns their classmates into relentless infected.',
    plotDeepDive:
      'With cell networks severed and quarantine protocols closing in from outside, teenagers confront bullying trauma, sacrifice, and mutated half-infected threats floor by floor.',
    audienceReviews: [
      'Breathless Korean hallway choreography and genuine emotional stakes turn a school siege into nonstop momentum.',
      'Relentless survival intensity mixed with raw teenage grief.'
    ],
    semanticDescriptors: [
      'claustrophobic siege survival',
      'kinetic single-building escape',
      'fragile friendship sacrifice',
      'relentless outbreak momentum',
      'korean social tension'
    ],
    trailerKey: 'IN5TD4VRcSM',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 110316,
    mediaType: 'tv',
    title: 'Alice in Borderland',
    year: 2020,
    runtime: 50,
    seasonsCount: 3,
    rating: 8.2,
    tagline: 'The real game starts now.',
    genres: ['Mystery', 'Action', 'Sci-Fi'],
    director: 'Shinsuke Sato',
    cast: ['Kento Yamazaki', 'Tao Tsuchiya', 'Nijiro Murakami', 'Ayaka Miyoshi'],
    originalLanguage: 'ja',
    originalLanguageName: 'Japanese',
    spoilerFreeSummary:
      'Aimless gamer Arisu and his friends are suddenly stranded in a deserted Tokyo where they must outwit brutal playing-card survival trials to extend their visas.',
    plotDeepDive:
      'Categorized by suit—mental logic, physical endurance, teamwork, or psychological betrayal—each deadly night arena pushes Arisu and climber Usagi closer to uncovering who designed Borderland.',
    audienceReviews: [
      'Razor-clever puzzle traps and kinetic empty-Tokyo action sequences keep tension red-hot.',
      'Mind-games meet high-stakes grief and psychological deception.'
    ],
    semanticDescriptors: [
      'deadly puzzle game trials',
      'deserted tokyo mystery',
      'psychological betrayal twist',
      'kinetic survival momentum',
      'high-stakes game theory'
    ],
    trailerKey: '49_44FFKZ1M',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 1429,
    mediaType: 'tv',
    title: 'Attack on Titan',
    year: 2013,
    runtime: 25,
    seasonsCount: 4,
    rating: 8.7,
    tagline: 'If you win, you live. If you lose, you die.',
    genres: ['Animation', 'Action', 'Sci-Fi'],
    director: 'Tetsuro Araki',
    cast: ['Yuki Kaji', 'Yui Ishikawa', 'Marina Inoue', 'Hiroshi Kamiya'],
    originalLanguage: 'ja',
    originalLanguageName: 'Japanese',
    spoilerFreeSummary:
      'Humanity shelters behind colossal walls against giant man-eating Titans until a breach sets Eren Yeager on a brutal crusade that unravels shocking truths about history and war.',
    plotDeepDive:
      'What starts as visceral siege survival morphs into a staggering geopolitical mystery spanning erased memories, cycles of vengeance, and agonizing moral dilemmas.',
    audienceReviews: [
      'Rewrites its entire mystery every season with jaw-dropping twists and thunderous orchestral momentum.',
      'Unflinching study of freedom, propaganda, and destructive obsession.'
    ],
    semanticDescriptors: [
      'erased memory conspiracy',
      'visceral kinetic battle momentum',
      'cycle of vengeance tragedy',
      'moral dilemma war epic',
      'orchestral mystery reveals'
    ],
    trailerKey: 'MGRm4IzK1SQ',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Crunchyroll', 'Hulu'], rent: [], buy: [] }
  },
  {
    id: 71446,
    mediaType: 'tv',
    title: 'Money Heist',
    year: 2017,
    runtime: 50,
    seasonsCount: 5,
    rating: 8.2,
    tagline: 'Join the resistance.',
    genres: ['Crime', 'Drama', 'Action'],
    director: 'Álex Pina',
    cast: ['Álvaro Morte', 'Úrsula Corberó', 'Itziar Ituño', 'Pedro Alonso'],
    originalLanguage: 'es',
    originalLanguageName: 'Spanish',
    spoilerFreeSummary:
      'An enigmatic mastermind called The Professor recruits eight specialists with nothing to lose to execute an audacious multi-day occupation of the Royal Mint of Spain.',
    plotDeepDive:
      'Locked inside with hostages while printing billions of untraceable euros, the red-jumpsuited crew battles police negotiators, double bluffs, and internal romance under ticking clocks.',
    audienceReviews: [
      'Pure heist adrenaline packed with clever contingency twists and operatic Spanish passion.',
      'Relentless cat-and-mouse chess match between The Professor and intelligence inspectors.'
    ],
    semanticDescriptors: [
      'mastermind heist chess match',
      'ticking-clock hostage suspense',
      'clever contingency twists',
      'passionate ensemble rebellion',
      'high-stakes standoff'
    ],
    trailerKey: '_InqQJRqGW4',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 79352,
    mediaType: 'tv',
    title: 'Sacred Games',
    year: 2018,
    runtime: 50,
    seasonsCount: 2,
    rating: 8.1,
    tagline: '25 days to save Mumbai.',
    genres: ['Crime', 'Drama', 'Mystery'],
    director: 'Vikramaditya Motwane',
    cast: ['Saif Ali Khan', 'Nawazuddin Siddiqui', 'Pankaj Tripathi', 'Radhika Apte'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'A troubled Mumbai police inspector receives a cryptic phone call from a long-missing crime lord who warns him he has 25 days to save the city from cataclysm.',
    plotDeepDive:
      'Sartaj Singh races through corrupt political backchannels and cult conspiracies while flashback confessions trace gangster Ganesh Gaitonde’s rise from Mumbai’s slums into deadly manipulation.',
    audienceReviews: [
      'Gritty neo-noir Mumbai thriller driven by mythic underworld storytelling and ticking-clock dread.',
      'Razor-sharp Hindi crime saga blending detective mystery with corrupt power networks.'
    ],
    semanticDescriptors: [
      'gritty mumbai crime noir',
      'ticking-clock city conspiracy',
      'parallel underworld flashbacks',
      'police corruption investigation',
      'hindi neo-noir suspense'
    ],
    trailerKey: 'AkUgf2jIPyI',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: { stream: ['Netflix'], rent: [], buy: [] }
  },
  {
    id: 84105,
    mediaType: 'tv',
    title: 'Mirzapur',
    year: 2018,
    runtime: 48,
    seasonsCount: 3,
    rating: 8.2,
    tagline: 'Power doesn’t belong to everyone.',
    genres: ['Crime', 'Action', 'Drama'],
    director: 'Karan Anshuman',
    cast: ['Pankaj Tripathi', 'Ali Fazal', 'Divyenndu', 'Rasika Dugal'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'A shocking wedding shooting entangles two bright small-town brothers with ruthless mafia don Kaleen Bhaiya and his volatile heir Munna in northern India’s lawless heartland.',
    plotDeepDive:
      'Fueled by betrayal, political ambition, and blood feuds over illegal arms and smuggling routes, Guddu Pandit wages a brutal war for the throne of Mirzapur.',
    audienceReviews: [
      'Explosive revenge saga packed with ruthless underworld rivalries and volcanic performances.',
      'Visceral Hindi crime drama of ambition, betrayal, and dynastic power.'
    ],
    semanticDescriptors: [
      'heartland gangster power war',
      'brutal revenge obsession',
      'dynastic crime rivalry',
      'high-stakes underworld betrayal',
      'visceral hindi crime drama'
    ],
    trailerKey: 'ZNeGF-PvRHY',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: { stream: ['Prime Video'], rent: [], buy: [] }
  },
  {
    id: 101352,
    mediaType: 'tv',
    title: 'Panchayat',
    year: 2020,
    runtime: 36,
    seasonsCount: 3,
    rating: 8.6,
    tagline: 'Welcome to Phulera.',
    genres: ['Comedy', 'Drama'],
    director: 'Deepak Kumar Mishra',
    cast: ['Jitendra Kumar', 'Raghubir Yadav', 'Neena Gupta', 'Faisal Malik'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'An engineering graduate reluctantly takes a low-paying clerk job at a remote village council in Uttar Pradesh while studying for an MBA—and slowly finds family in rural life.',
    plotDeepDive:
      'Navigating quirky village rivalries, solar-lamp politics, stubborn ghosts, and heartfelt friendships with Pradhan Ji and Prahlad, Abhishek learns empathy amid dusty charm.',
    audienceReviews: [
      'Warm, bittersweet social comedy-drama whose quiet tenderness and dry humor sneak straight to the heart.',
      'Grounded Hindi slice-of-life storytelling with effortless ensemble chemistry.'
    ],
    semanticDescriptors: [
      'warm rural slice-of-life',
      'gentle small-town social satire',
      'heartfelt found-family bond',
      'bittersweet humor and empathy',
      'quiet understated realism'
    ],
    trailerKey: 'mojZDDcDGv0',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: { stream: ['Prime Video'], rent: [], buy: [] }
  },
  {
    id: 93352,
    mediaType: 'tv',
    title: 'The Family Man',
    year: 2019,
    runtime: 45,
    seasonsCount: 2,
    rating: 8.4,
    tagline: 'Don’t underestimate a common man.',
    genres: ['Action', 'Drama', 'Comedy'],
    director: 'Raj Nidimoru',
    cast: ['Manoj Bajpayee', 'Samantha Ruth Prabhu', 'Priyamani', 'Sharib Hashmi'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'Srikant Tiwari secretly works as an elite counter-terrorism analyst while desperately hiding his high-stakes missions from his middle-class family and nagging domestic chores.',
    plotDeepDive:
      'Juggling grocery lists, teenage parenting crises, and ruthless cross-border covert threats across Mumbai, Kashmir, and Chennai, Srikant’s double life threatens to detonate at home.',
    audienceReviews: [
      'Masterfully balances razor-sharp espionage suspense with relatable domestic comedy and emotional stakes.',
      'Propulsive single-take action meets grounded Indian thriller realism.'
    ],
    semanticDescriptors: [
      'covert spy double life',
      'espionage action meets family',
      'witty thriller tension',
      'multi-city counter-terror plot',
      'kinetic tactical suspense'
    ],
    trailerKey: 'XatRGut65VI',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: { stream: ['Prime Video'], rent: [], buy: [] }
  }
];

export const SEED_TV_SHOWS: MovieRecord[] = BASE_SEED_TV_SHOWS.map((show) => {
  const artwork = resolveSeedArtwork(show.id, 'tv');
  return {
    ...show,
    mediaType: 'tv',
    originalLanguage: show.originalLanguage ?? 'en',
    originalLanguageName: show.originalLanguageName ?? 'English',
    posterUrl: artwork.posterUrl || '',
    backdropUrl: artwork.backdropUrl || ''
  };
});
