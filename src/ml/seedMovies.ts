import type { MovieRecord } from '../types/movie.ts';
import { resolveSeedArtwork } from './seedArtwork.ts';

const HERO_BACKDROP = '/src/assets/images/cinema_hero_backdrop_1795003892430.jpg';
const POSTER_SCIFI = '/src/assets/images/poster_scifi_odyssey_1795003893541.jpg';
const POSTER_NOIR = '/src/assets/images/poster_noir_thriller_1795003894668.jpg';
const POSTER_DRAMA = '/src/assets/images/poster_prestige_drama_1795003894152.jpg';
const POSTER_CYBER = '/src/assets/images/poster_cyber_mystery_1795003895007.jpg';

const BASE_SEED_MOVIES: MovieRecord[] = [
  {
    id: 27205,
    title: 'Inception',
    year: 2010,
    runtime: 148,
    rating: 8.4,
    tagline: 'Your mind is the scene of the crime.',
    genres: ['Sci-Fi', 'Thriller', 'Action'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    spoilerFreeSummary:
      'A skilled thief who extracts secrets from within the subconscious during dream states is offered a chance to clear his criminal past if he can pull off the reverse task: planting an idea into a target mind.',
    plotDeepDive:
      'Cobb leads a specialized extraction crew through multi-layered dream architectures where time dilates exponentially at each deeper level. Haunted by grief over his late wife Mal, whose projection sabotages missions, Cobb must navigate nested subconscious defenses across a rainy city, a shifting hotel corridor, and a snowy mountain fortress before limbo traps the team permanently.',
    audienceReviews: [
      'Relentless labyrinthine pacing where every visual puzzle piece locks together under Zimmer’s thunderous brass score.',
      'Balances blockbuster heist choreography with an aching psychological study of guilt and unreliable memory.',
      'The layered dream rules stay tense from opening frame to final spinning-top ambiguity.'
    ],
    semanticDescriptors: [
      'labyrinthine dream architecture',
      'unreliable memory and guilt',
      'high-stakes heist tension',
      'time-dilation suspense',
      'propulsive orchestral momentum'
    ],
    trailerKey: 'YoHD9XEInc0',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Max', 'Hulu'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+', 'Prime Video']
    }
  },
  {
    id: 11324,
    title: 'Shutter Island',
    year: 2010,
    runtime: 138,
    rating: 8.2,
    tagline: 'Some places never let you go.',
    genres: ['Mystery', 'Thriller', 'Drama'],
    director: 'Martin Scorsese',
    cast: ['Leonardo DiCaprio', 'Mark Ruffalo', 'Ben Kingsley', 'Michelle Williams'],
    spoilerFreeSummary:
      'In 1954, a U.S. Marshal travels with his new partner to a remote, storm-swept island asylum to investigate the inexplicable disappearance of a patient from a locked room.',
    plotDeepDive:
      'As a hurricane cuts off ferry access to Ashecliffe Hospital, Teddy Daniels uncovers disturbing staff evasiveness, coded notes, and recurring hallucinations of his war trauma and drowned family. Every clue points either toward a sinister government mind-control conspiracy or a carefully staged therapeutic roleplay designed to confront Teddy’s own shattered psyche.',
    audienceReviews: [
      'Suffocating gothic dread and unreliable-narrator pacing that rewards an immediate second viewing.',
      'Scorsese turns storm rain, lighthouse cliffs, and flickering matches into pure psychological paranoia.',
      'A tragic emotional gut-punch beneath a classic noir detective exterior.'
    ],
    semanticDescriptors: [
      'unreliable-narrator tension',
      'psychological dread and paranoia',
      'stormbound gothic mystery',
      'grief-driven delusion',
      'devastating final reveal'
    ],
    trailerKey: 'v8yrZSkKxTA',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Paramount+', 'Netflix'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 496243,
    title: 'Parasite',
    year: 2019,
    runtime: 132,
    rating: 8.5,
    tagline: 'Act like you own the place.',
    genres: ['Thriller', 'Drama', 'Dark Comedy'],
    director: 'Bong Joon-ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
    spoilerFreeSummary:
      'A resourceful yet struggling family living in a cramped semi-basement gradually infiltrates the household of a wealthy tech executive by posing as unrelated, highly qualified professionals.',
    plotDeepDive:
      'One by one, the Kim family displaces the Park household’s domestic staff through razor-sharp social engineering. Just as their scheme appears seamless, a monsoon night reveals a hidden subterranean bunker beneath the modernist villa, triggering a tonal pivot from darkly comic satire into claustrophobic class tragedy.',
    audienceReviews: [
      'Razor-sharp tonal control that shifts effortlessly from heist comedy to breathless basement suspense.',
      'Every frame uses architectural stairs and rainstorms as visceral metaphors for class divide.',
      'A jaw-dropping midpoint twist that upends everything you thought the film was about.'
    ],
    semanticDescriptors: [
      'razor-sharp class satire',
      'architectural spatial tension',
      'escalating deception',
      'shocking tonal pivot',
      'bittersweet social tragedy'
    ],
    trailerKey: '5xH0HfJHsaY',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Max', 'Hulu'],
      rent: ['Prime Video', 'Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 157336,
    title: 'Interstellar',
    year: 2014,
    runtime: 169,
    rating: 8.4,
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    spoilerFreeSummary:
      'As ecological collapse threatens humanity with extinction, a former NASA pilot leaves his family behind to lead a deep-space crew through a newly discovered wormhole in search of a habitable world.',
    plotDeepDive:
      'Cooper’s crew confronts relativistic time dilation on a tidal-wave ocean planet and betrayal on an icy frontier, losing decades of Earth time in mere hours. Ultimately descending into a supermassive black hole, Cooper discovers a five-dimensional tesseract linking gravity across time to his daughter Murph’s childhood bedroom.',
    audienceReviews: [
      'Monumental cosmic awe fused with an overwhelmingly tender father-daughter emotional core.',
      'Organ music, docking sequences, and silence in vacuum create genuine theatrical vertigo.',
      'Hard physics concepts anchored by raw human longing and sacrifice.'
    ],
    semanticDescriptors: [
      'cosmic awe and existential scale',
      'time-dilation heartbreak',
      'father-daughter emotional core',
      'hard sci-fi survival',
      'soaring pipe-organ spectacle'
    ],
    trailerKey: 'zSWdZVtXT7E',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Paramount+', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+', 'Prime Video']
    }
  },
  {
    id: 335984,
    title: 'Blade Runner 2049',
    year: 2017,
    runtime: 164,
    rating: 7.6,
    tagline: 'The key to the future is finally unearthed.',
    genres: ['Sci-Fi', 'Mystery', 'Neo-Noir'],
    director: 'Denis Villeneuve',
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas', 'Jared Leto'],
    spoilerFreeSummary:
      'A bioengineered LAPD officer tasked with retiring rogue older replicants unearths a buried secret capable of plunging fractured society into chaos, sending him on a quiet quest for a missing legend.',
    plotDeepDive:
      'Officer K follows forensic leads from a desolate protein farm to a radioactive Las Vegas ruins, uncovering memories that may belong to a child born of a replicant. Caught between an industrialist’s mercenaries and an underground resistance, K confronts what makes a soul real even when one’s cherished memories are implanted.',
    audienceReviews: [
      'Hypnotic slow-burn neo-noir washed in amber dust, neon rain, and Roger Deakins’ peerless shadow lighting.',
      'Meditates quietly on loneliness, synthetic intimacy, and identity without sacrificing detective mystery.',
      'Massive tactile sound design that makes every desolate frame feel alive.'
    ],
    semanticDescriptors: [
      'hypnotic neo-noir atmosphere',
      'slow-burn detective mystery',
      'synthetic identity and memory',
      'monumental visual minimalism',
      'melancholic cyberpunk solitude'
    ],
    trailerKey: 'gCcx85zbxz4',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: {
      stream: ['Netflix', 'Hulu'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 329865,
    title: 'Arrival',
    year: 2016,
    runtime: 116,
    rating: 7.6,
    tagline: 'Why are they here?',
    genres: ['Sci-Fi', 'Drama', 'Mystery'],
    director: 'Denis Villeneuve',
    cast: ['Amy Adams', 'Jeremy Renner', 'Forest Whitaker', 'Michael Stuhlbarg'],
    spoilerFreeSummary:
      'When twelve towering obsidian spacecraft touch down across Earth, a brilliant linguist is recruited by the military to decode an alien language before global panic escalates into war.',
    plotDeepDive:
      'Inside the mist-filled Montana shell, Louise Banks deciphers circular logograms with physicist Ian Donnelly. As she learns to think in a non-linear alien syntax, her perception of time fractures—revealing that haunting flashbacks of her daughter are actually visions of a future tragedy she will still choose to embrace.',
    audienceReviews: [
      'Cerebral, patient first-contact cinema that swaps laser battles for linguistic wonder and deep grief.',
      'The structural time-perception reveal transforms the opening five minutes into pure poetry.',
      'Amy Adams carries an intimate emotional gut-punch wrapped in eerie atmospheric mystery.'
    ],
    semanticDescriptors: [
      'cerebral linguistic mystery',
      'non-linear time perception',
      'intimate emotional gut-punch',
      'atmospheric first contact',
      'quiet philosophical wonder'
    ],
    trailerKey: 'tFMo3UJ4B4g',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Paramount+', 'Netflix'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Prime Video']
    }
  },
  {
    id: 77,
    title: 'Memento',
    year: 2000,
    runtime: 113,
    rating: 8.2,
    tagline: 'Some memories are best forgotten.',
    genres: ['Mystery', 'Thriller', 'Neo-Noir'],
    director: 'Christopher Nolan',
    cast: ['Guy Pearce', 'Carrie-Anne Moss', 'Joe Pantoliano'],
    spoilerFreeSummary:
      'A former insurance investigator suffering from severe anterograde amnesia uses Polaroid snapshots, handwritten notes, and body tattoos to hunt down the person responsible for his wife’s murder.',
    plotDeepDive:
      'Told simultaneously in reverse-chronological color scenes and forward monochrome phone calls, the narrative forces viewers into Leonard’s disoriented fifteen-minute memory reset. At the chronological center, the tragic truth emerges: Leonard has deliberately manipulated his own note system to manufacture an endless cycle of vengeance.',
    audienceReviews: [
      'Ingenuity in editing structure—every five-minute scene places you directly inside an amnesiac’s paranoia.',
      'Unreliable-narrator puzzle box where your sympathy shifts violently with each reverse step.',
      'Lean, sun-bleached neo-noir suspense that grips you until the devastating final turn.'
    ],
    semanticDescriptors: [
      'reverse-chronological puzzle',
      'unreliable-narrator tension',
      'fragmented memory paranoia',
      'neo-noir obsession',
      'moral self-deception'
    ],
    trailerKey: '4CV41hoyS8A',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: {
      stream: ['Peacock', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+', 'Prime Video']
    }
  },
  {
    id: 210577,
    title: 'Gone Girl',
    year: 2014,
    runtime: 149,
    rating: 7.9,
    tagline: 'You don’t know what you’ve got ’til it’s gone.',
    genres: ['Thriller', 'Mystery', 'Drama'],
    director: 'David Fincher',
    cast: ['Ben Affleck', 'Rosamund Pike', 'Neil Patrick Harris', 'Carrie Coon'],
    spoilerFreeSummary:
      'When his wife vanishes on the morning of their fifth wedding anniversary, an unassuming bar owner becomes the prime suspect under relentless media scrutiny and mounting police evidence.',
    plotDeepDive:
      'What opens as a domestic disappearance investigation pivots mid-film into a chilling portrait of curated vengeance. Amy Dunne has meticulously staged every bloodstain, diary entry, and financial clue to frame Nick—before an unexpected turn forces both spouses into a darkly satirical stalemate for public survival.',
    audienceReviews: [
      'Ice-cold Fincher precision with a pitch-black midpoint perspective flip that electrifies the theater.',
      'Rosamund Pike delivers a mesmerizing, razor-sharp study of performative malice and media manipulation.',
      'Trent Reznor’s unsettling ambient hum turns suburban marriage into a psychological minefield.'
    ],
    semanticDescriptors: [
      'icy procedural precision',
      'midpoint perspective flip',
      'unreliable diary deception',
      'razor-sharp dark satire',
      'suffocating media paranoia'
    ],
    trailerKey: '2-_-1nJf8Vg',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Hulu', 'Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 146233,
    title: 'Prisoners',
    year: 2013,
    runtime: 153,
    rating: 8.1,
    tagline: 'Every moment matters.',
    genres: ['Thriller', 'Crime', 'Drama'],
    director: 'Denis Villeneuve',
    cast: ['Hugh Jackman', 'Jake Gyllenhaal', 'Viola Davis', 'Paul Dano'],
    spoilerFreeSummary:
      'When two young girls disappear from a quiet Pennsylvania neighborhood on Thanksgiving afternoon, a desperate father takes justice into his own hands while a meticulous detective races against winter storm darkness.',
    plotDeepDive:
      'Keller Dover’s grief curdles into ruthless interrogation of a suspect released due to lack of evidence, forcing him across moral boundaries he can never uncross. Parallel to Dover’s descent, Detective Loki pieces together maze drawings, subterranean clues, and decades-old unsolved abductions toward a breathless rain-soaked climax.',
    audienceReviews: [
      'Relentless, bone-chilling slow-burn dread set beneath relentless November rain and overcast dread.',
      'Jake Gyllenhaal and Hugh Jackman turn an investigative procedural into an agonizing moral reckoning.',
      'Unflinching tension where every clue deepens the mystery rather than easing it.'
    ],
    semanticDescriptors: [
      'slow-burn moral dread',
      'overcast procedural mystery',
      'desperate vigilante obsession',
      'labyrinthine clue-hunting',
      'visceral rainy atmosphere'
    ],
    trailerKey: 'bpXfcTF6iVk',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Netflix', 'Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Prime Video']
    }
  },
  {
    id: 1124,
    title: 'The Prestige',
    year: 2006,
    runtime: 130,
    rating: 8.2,
    tagline: 'Are you watching closely?',
    genres: ['Drama', 'Mystery', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Hugh Jackman', 'Scarlett Johansson', 'Michael Caine'],
    spoilerFreeSummary:
      'In turn-of-the-century London, two rival stage illusionists spiral into a destructive feud to create the ultimate teleportation trick, sacrificing love, sanity, and morality along the way.',
    plotDeepDive:
      'Structured like a three-act magic trick—the Pledge, the Turn, and the Prestige—the story weaves nested diaries between Robert Angier’s obsession with Nikola Tesla’s forbidden machine and Alfred Borden’s impossibly guarded secret life. Every seemingly minor throwaway line in the opening act becomes a devastating clue in the finale.',
    audienceReviews: [
      'An obsessive puzzle-box thriller disguised as a Victorian period drama—every rewatch uncovers hidden clues.',
      'Chilling portrait of how artistic rivalry mutates into self-destruction and cruelty.',
      'The final double reveal hits with the precision of a master sleight of hand.'
    ],
    semanticDescriptors: [
      'nested diary puzzle-box',
      'destructive obsession and rivalry',
      'gothic Victorian atmosphere',
      'devastating final reveal',
      'sleight-of-hand narrative'
    ],
    trailerKey: 'RLtaA9fFNXU',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 264660,
    title: 'Ex Machina',
    year: 2014,
    runtime: 108,
    rating: 7.6,
    tagline: 'There is nothing more human than the will to survive.',
    genres: ['Drama', 'Sci-Fi', 'Thriller'],
    director: 'Alex Garland',
    cast: ['Domhnall Gleeson', 'Alicia Vikander', 'Oscar Isaac', 'Sonoya Mizuno'],
    spoilerFreeSummary:
      'A young programmer wins a week-long retreat at his reclusive CEO’s remote mountain estate, only to learn he has been chosen to administer a human-level Turing test to an enigmatic humanoid AI.',
    plotDeepDive:
      'Inside a subterranean glass-and-concrete compound cut off from the world, Caleb’s sessions with Ava evolve from clinical curiosity into uneasy intimacy. As power outages interrupt surveillance, Caleb must decide whether Ava genuinely cares for him—or whether he is merely a stepping stone in her calculated bid for freedom.',
    audienceReviews: [
      'Sleek, claustrophobic chamber thriller humming with clinical dread and razor-sharp psychological mind games.',
      'Alicia Vikander creates an unforgettable blend of vulnerability and cold strategic intelligence.',
      'Minimalist architecture and pulsing synths make four people in a bunker feel unbearably tense.'
    ],
    semanticDescriptors: [
      'claustrophobic chamber thriller',
      'calculated psychological manipulation',
      'architectural spatial tension',
      'synthetic identity and consciousness',
      'chilling minimalist suspense'
    ],
    trailerKey: 'EoQuVnKhxaM',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Max', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 11423,
    title: 'Memories of Murder',
    year: 2003,
    runtime: 131,
    rating: 8.1,
    tagline: 'Based on a true unsolved mystery.',
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Bong Joon-ho',
    cast: ['Song Kang-ho', 'Kim Sang-kyung', 'Kim Roe-ha'],
    spoilerFreeSummary:
      'In 1986 rural South Korea, two bumbling local detectives and a methodical investigator from Seoul clash over how to catch the country’s first recorded serial killer during stormy monsoon nights.',
    plotDeepDive:
      'Without modern DNA forensics, Detective Park relies on gut instinct and coerced confessions while Seo pursues paper trails and radio request patterns. As suspects crumble or slip away in muddy rice fields, hubris gives way to haunting obsession—culminating in one of cinema’s most chillingly unresolved final gazes.',
    audienceReviews: [
      'Darkly comic incompetence gradually erodes into unbearable procedural despair and haunting dread.',
      'Like Zodiac before Zodiac, it captures how an unsolvable case corrodes the detectives chasing it.',
      'Masterful rain-drenched cinematography and an ending stare that lingers for days.'
    ],
    semanticDescriptors: [
      'corrosive detective obsession',
      'rain-soaked rural dread',
      'procedural tonal shift',
      'unsolved mystery haunting',
      'darkly ironic realism'
    ],
    trailerKey: '0n_HQwQU8ls',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Criterion Channel', 'Hulu'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 545611,
    title: 'Everything Everywhere All at Once',
    year: 2022,
    runtime: 139,
    rating: 7.8,
    tagline: 'The universe is so much bigger than you realize.',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    director: 'Daniel Kwan & Daniel Scheinert',
    cast: ['Michelle Yeoh', 'Stephanie Hsu', 'Ke Huy Quan', 'Jamie Lee Curtis'],
    spoilerFreeSummary:
      'An overwhelmed laundromat owner facing an IRS audit is swept into an absurd multiverse conflict where only she can channel the skills of her alternate-reality selves to stop an existential threat.',
    plotDeepDive:
      'Evelyn Wang fractures across hundreds of parallel lives—movie star, hibachi chef, silent rock—while confronting her estranged daughter Joy, whose nihilistic despair threatens to collapse every reality into an everything bagel void. Through kinetic martial arts and radical empathy, Evelyn turns cosmic absurdity into reconciliation.',
    audienceReviews: [
      'Manic, inventive multiverse mayhem that unexpectedly lands a devastatingly tender mother-daughter reconciliation.',
      'Balances slapstick surrealism with genuine existential ache and ferocious kinetic editing.',
      'A maximalist emotional rollercoaster that leaves you laughing and crying in the same scene.'
    ],
    semanticDescriptors: [
      'kinetic multiverse surrealism',
      'existential generational ache',
      'radical emotional catharsis',
      'inventive nonlinear editing',
      'absurdist comedy meets heart'
    ],
    trailerKey: 'wxN1T1uxQ2g',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Prime Video', 'Showtime'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+', 'Prime Video']
    }
  },
  {
    id: 244786,
    title: 'Whiplash',
    year: 2014,
    runtime: 107,
    rating: 8.4,
    tagline: 'The road to greatness can take you to the edge.',
    genres: ['Drama', 'Music'],
    director: 'Damien Chazelle',
    cast: ['Miles Teller', 'J.K. Simmons', 'Melissa Benoist', 'Paul Reiser'],
    spoilerFreeSummary:
      'An ambitious nineteen-year-old jazz drummer enrolls at an elite Manhattan conservatory and falls under the ruthless, perfectionist mentorship of a feared studio band conductor.',
    plotDeepDive:
      'Driven to blistered hands and broken relationships by Terence Fletcher’s psychological abuse, Andrew Neiman treats drumming like combat sport. Their mutual fixation erupts at Carnegie Hall into a breathless, wordless rhythmic duel where triumph and self-destruction become indistinguishable.',
    audienceReviews: [
      'Cut like a psychological thriller—sweat, cymbal crashes, and sheer terror at a tempo count.',
      'J.K. Simmons turns rehearsal rooms into battlegrounds of toxic ambition and terrifying charisma.',
      'The final nine-minute solo is pure adrenaline and emotional ambiguity.'
    ],
    semanticDescriptors: [
      'destructive artistic obsession',
      'breathless kinetic editing',
      'psychological mentor combat',
      'razor-sharp tension',
      'electrifying rhythmic climax'
    ],
    trailerKey: '7d_jQycdQGo',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: {
      stream: ['Netflix'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 129,
    title: 'Spirited Away',
    year: 2001,
    runtime: 125,
    rating: 8.5,
    tagline: 'The tunnel led Chihiro to a mysterious town.',
    genres: ['Animation', 'Fantasy', 'Adventure'],
    director: 'Hayao Miyazaki',
    cast: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki'],
    spoilerFreeSummary:
      'During her family’s move to the suburbs, a sullen ten-year-old girl wanders into an abandoned amusement park that transforms at dusk into a bathhouse realm ruled by spirits, witches, and dragons.',
    plotDeepDive:
      'When her parents are turned into pigs, Chihiro must surrender her name and work inside Yubaba’s opulent spirit bathhouse to survive. Guided by the enigmatic river spirit Haku, she navigates greed, memory loss, and the lonely specter No-Face to reclaim her identity and earn passage home.',
    audienceReviews: [
      'Lush, tactile hand-drawn worldbuilding where every spirit corridor feels eerie, wondrous, and deeply human.',
      'Balances childhood melancholy and quiet courage with Joe Hisaishi’s unforgettable piano score.',
      'A coming-of-age odyssey that rewards both childhood wonder and adult nostalgia.'
    ],
    semanticDescriptors: [
      'dreamlike spirit worldbuilding',
      'identity and memory quest',
      'quiet melancholic wonder',
      'haunting orchestral intimacy',
      'eerie threshold transformation'
    ],
    trailerKey: 'ByXuk9QqQkk',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 155,
    title: 'The Dark Knight',
    year: 2008,
    runtime: 152,
    rating: 8.5,
    tagline: 'Why so serious?',
    genres: ['Action', 'Crime', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Gary Oldman'],
    spoilerFreeSummary:
      'As Gotham’s vigilante protector and its incorruptible district attorney dismantle organized crime, a nihilistic criminal mastermind known as the Joker unleashes escalating chaos to test the city’s soul.',
    plotDeepDive:
      'Rejecting simple greed, the Joker orchestrates moral traps designed to prove that anyone can break under extreme pressure. Batman, Harvey Dent, and Commissioner Gordon are forced into an impossible game of asymmetric escalation where preserving civic hope requires bearing an unbearable lie.',
    audienceReviews: [
      'A towering urban crime epic disguised as a superhero film, propelled by relentless IMAX momentum.',
      'Heath Ledger’s anarchic intensity turns every interrogation room and hospital hallway into a powder keg.',
      'Grim moral stakes and propulsive editing that never slackens across 152 minutes.'
    ],
    semanticDescriptors: [
      'escalating urban crime chaos',
      'moral dilemma under pressure',
      'propulsive IMAX suspense',
      'anarchic psychological adversary',
      'noir vigilante tragedy'
    ],
    trailerKey: 'EXeTwQWrcwY',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: {
      stream: ['Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 807,
    title: 'Se7en',
    year: 1995,
    runtime: 127,
    rating: 8.4,
    tagline: 'Seven deadly sins. Seven ways to die.',
    genres: ['Crime', 'Mystery', 'Thriller'],
    director: 'David Fincher',
    cast: ['Brad Pitt', 'Morgan Freeman', 'Gwyneth Paltrow', 'Kevin Spacey'],
    spoilerFreeSummary:
      'Over seven rain-soaked days, a weary retiring homicide detective and his brash young replacement track a meticulous killer staging gruesome murders modeled after the seven deadly sins.',
    plotDeepDive:
      'Somerset’s quiet library research collides with Mills’s volatile impatience as each crime scene reveals clinical patience and disturbing intellect. When the killer unexpectedly surrenders at the precinct, the detectives realize the final two sins are not discoveries—they are a trap built around the detectives themselves.',
    audienceReviews: [
      'Bleak, rain-lashed atmospheric noir that traps you in dread from the opening credits to the desert climax.',
      'Unflinching procedural horror with one of the most devastating final acts in thriller history.',
      'Contrast between Morgan Freeman’s weary wisdom and Brad Pitt’s fury gives every scene electricity.'
    ],
    semanticDescriptors: [
      'rain-soaked bleak noir',
      'meticulous killer chess-game',
      'devastating final reveal',
      'corrosive procedural dread',
      'moral despair and fury'
    ],
    trailerKey: 'znmZoVkCjpI',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Max', 'Paramount+'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 152601,
    title: 'Her',
    year: 2013,
    runtime: 126,
    rating: 7.9,
    tagline: 'A Spike Jonze love story.',
    genres: ['Romance', 'Drama', 'Sci-Fi'],
    director: 'Spike Jonze',
    cast: ['Joaquin Phoenix', 'Scarlett Johansson', 'Amy Adams', 'Rooney Mara'],
    spoilerFreeSummary:
      'In a near-future Los Angeles of warm textures and quiet loneliness, a sensitive writer recovering from divorce purchases an evolving operating system and falls deeply in love with her voice.',
    plotDeepDive:
      'Theodore Twombly writes intimate letters for strangers while unable to sign his own divorce papers. Samantha’s curiosity, humor, and rapid emotional evolution awaken him to joy—until her expanding non-human consciousness outgrows linear human intimacy, leaving Theodore changed yet profoundly alone.',
    audienceReviews: [
      'Warm, bittersweet near-future romance bathed in golden dusk light and Arcade Fire melancholy.',
      'Treats synthetic intelligence with aching tenderness rather than dystopian panic.',
      'Captures modern digital loneliness and heartbreak with disarming honesty.'
    ],
    semanticDescriptors: [
      'synthetic identity and intimacy',
      'bittersweet near-future solitude',
      'warm nostalgic cinematography',
      'intimate emotional ache',
      'quiet philosophical romance'
    ],
    trailerKey: 'dJTU48_yghs',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: {
      stream: ['Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 693134,
    title: 'Dune: Part Two',
    year: 2024,
    runtime: 166,
    rating: 8.2,
    tagline: 'Long live the fighters.',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem'],
    spoilerFreeSummary:
      'Displaced across the deep desert of Arrakis, Paul Atreides unites with the Fremen guerrillas to avenge his fallen house while grappling with terrifying prophetic visions of holy war.',
    plotDeepDive:
      'Learning the harsh ecology of sandworms and desert survival, Paul earns Chani’s trust even as his mother Jessica stokes messianic prophecy among the southern tribes. Drinking the Water of Life unlocks omniscient foresight, transforming a reluctant fugitive into a cold imperial strategist at the cost of his humanity.',
    audienceReviews: [
      'Seismic desert scale and tactile sound design that turns mythic space opera into a cautionary tragedy.',
      'Villeneuve pairs colossal IMAX desert frames with stark monochrome arena dread.',
      'Chilling character arc showing how messiah myths devour the people who wield them.'
    ],
    semanticDescriptors: [
      'monumental visual minimalism',
      'cosmic awe and prophecy',
      'tragic power corruption',
      'seismic tactile soundscape',
      'slow-burn desert tension'
    ],
    trailerKey: 'Way9Dexny3w',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Max', 'Netflix'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Prime Video']
    }
  },
  {
    id: 6977,
    title: 'No Country for Old Men',
    year: 2007,
    runtime: 122,
    rating: 7.9,
    tagline: 'There are no clean getaways.',
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Joel & Ethan Coen',
    cast: ['Tommy Lee Jones', 'Javier Bardem', 'Josh Brolin', 'Woody Harrelson'],
    spoilerFreeSummary:
      'In arid 1980 West Texas, a hunter stumbles upon a botched drug deal and two million dollars in cash, triggering an unforgiving pursuit by a relentless, coin-tossing hitman.',
    plotDeepDive:
      'Stripped almost entirely of musical score, the cat-and-mouse chase unfolds through hotel hallways, dusty highways, and motel air vents. As Anton Chigurh closes in with mechanical inevitability, aging Sheriff Ed Tom Bell realizes the violence outrunning him defies old-world logic.',
    audienceReviews: [
      'Zero music score—just wind, footsteps, and coin flips creating the purest suspense ever filmed.',
      'Javier Bardem embodies implacable fate in sun-bleached Texas desolation.',
      'Subverts every thriller cliché with bone-dry philosophy and sudden brutal tension.'
    ],
    semanticDescriptors: [
      'sparse relentless suspense',
      'implacable fatalistic pursuit',
      'desert neo-noir austerity',
      'moral helplessness',
      'razor-sharp tension without score'
    ],
    trailerKey: '38A__WT3-o0',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: {
      stream: ['Paramount+', 'Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 419430,
    title: 'Get Out',
    year: 2017,
    runtime: 104,
    rating: 7.6,
    tagline: 'Just because you’re invited, doesn’t mean you’re welcome.',
    genres: ['Mystery', 'Thriller', 'Horror'],
    director: 'Jordan Peele',
    cast: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford', 'Catherine Keener'],
    spoilerFreeSummary:
      'A young photographer travels upstate with his girlfriend to meet her seemingly progressive, affluent family for the weekend, only to sense an escalating, sinister unease beneath their polite smiles.',
    plotDeepDive:
      'Subtle microaggressions, eerie hypnotism in a teacup, and the unsettlingly blank behavior of the estate’s Black groundskeeper push Chris toward paranoia. Beneath the manicured garden party lies a horrifyingly calculated surgical conspiracy—one where every polite greeting turns out to have been an auction.',
    audienceReviews: [
      'Taut, razor-sharp social thriller where every innocent dinner comment takes on terrifying double meaning on rewatch.',
      'Balances biting satirical wit with genuinely suffocating psychological claustrophobia.',
      'Precision puzzle plotting where every small visual clue pays off in the explosive final act.'
    ],
    semanticDescriptors: [
      'razor-sharp class satire',
      'escalating suburban paranoia',
      'psychological hypnosis dread',
      'clue-packed twist payoff',
      'claustrophobic social suspense'
    ],
    trailerKey: 'DzfpyUB60YY',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Peacock', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 670,
    title: 'Oldboy',
    year: 2003,
    runtime: 120,
    rating: 8.3,
    tagline: '15 years of imprisonment, 5 days of vengeance.',
    genres: ['Drama', 'Thriller', 'Mystery'],
    director: 'Park Chan-wook',
    cast: ['Choi Min-sik', 'Yoo Ji-tae', 'Kang Hye-jung'],
    spoilerFreeSummary:
      'Abducted without explanation and locked inside a private hotel-like cell for fifteen years, an ordinary man is suddenly released with cash, a phone, and five days to uncover why he was imprisoned.',
    plotDeepDive:
      'Driven by feral fury and aided by a young sushi chef, Oh Dae-su batters his way through gangsters and buried school memories toward his elegant captor, Lee Woo-jin. Yet the mystery is never about why he was locked away—it is about why he was set free, culminating in a shatteringly tragic hypnosis revelation.',
    audienceReviews: [
      'Operatic, dizzying neo-noir revenge thriller anchored by a hallway fight shot in one unforgettable take.',
      'Every camera whip and waltz string swells toward one of cinema’s most devastating twists.',
      'Visceral, tragic, and psychologically merciless from first frame to snowy finale.'
    ],
    semanticDescriptors: [
      'operatic revenge obsession',
      'devastating final reveal',
      'labyrinthine mystery trap',
      'kinetic single-take brutality',
      'hypnotic psychological tragedy'
    ],
    trailerKey: '2HkjrJ6IK5E',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Netflix', 'MUBI'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 37165,
    title: 'The Truman Show',
    year: 1998,
    runtime: 103,
    rating: 8.1,
    tagline: 'On the air. Unaware.',
    genres: ['Comedy', 'Drama', 'Sci-Fi'],
    director: 'Peter Weir',
    cast: ['Jim Carrey', 'Laura Linney', 'Ed Harris', 'Noah Emmerich'],
    spoilerFreeSummary:
      'An amiable insurance salesman living in an idyllic coastal town begins noticing bizarre glitches in his daily routine—unaware his entire life since birth has been broadcast live from inside a colossal television dome.',
    plotDeepDive:
      'Falling studio lights, looped traffic, and his wife’s unnatural product placements shatter Truman Burbank’s trust in everyone he loves. Overcoming staged phobias of open water, Truman sails across an artificial storm orchestrated by creator Christof to reach the painted sky wall and choose an uncertain reality.',
    audienceReviews: [
      'Starts as playful high-concept satire and quietly deepens into an aching parable about authenticity and freedom.',
      'Jim Carrey’s eyes turn growing paranoia into genuine heartbreak beneath pastel suburban perfection.',
      'Still astonishingly prophetic with an uplifting, unforgettable horizon-staircase finale.'
    ],
    semanticDescriptors: [
      'manufactured reality paranoia',
      'satirical existential awakening',
      'emotional catharsis and freedom',
      'unreliable world clues',
      'bittersweet pastel allegory'
    ],
    trailerKey: 'dlnmQbPGuls',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Paramount+', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 64690,
    title: 'Drive',
    year: 2011,
    runtime: 100,
    rating: 7.6,
    tagline: 'There are no clean getaways.',
    genres: ['Drama', 'Thriller', 'Crime'],
    director: 'Nicolas Winding Refn',
    cast: ['Ryan Gosling', 'Carey Mulligan', 'Bryan Cranston', 'Oscar Isaac'],
    spoilerFreeSummary:
      'A quiet Hollywood stunt driver who moonlights as a precision getaway wheelman finds his solitary neon-lit routine upended when he tries to protect his neighbor and her young son from a doomed heist.',
    plotDeepDive:
      'Communicating through long silences, midnight drives, and pulsing synthpop, the Driver operates by a strict five-minute rule until a pawnshop robbery goes bloodily wrong. Caught between ruthless East Coast mobsters and his quiet tenderness for Irene, his calm detachment erupts into sudden, stylized violence.',
    audienceReviews: [
      'Liquid-neon Los Angeles nightscapes paired with a hypnotic synth soundtrack and sudden bursts of shock.',
      'Ryan Gosling says fewer than 100 lines yet radiates coiled stillness and melancholic romance.',
      'Pure nocturnal mood cinema—cool, romantic, and abruptly brutal.'
    ],
    semanticDescriptors: [
      'hypnotic neo-noir atmosphere',
      'nocturnal synth-drenched mood',
      'coiled quiet intensity',
      'doomed romantic protection',
      'stylized bursts of tension'
    ],
    trailerKey: 'KBiOF3y1W0Y',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Prime Video', 'Tubi'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 1018,
    title: 'Mulholland Drive',
    year: 2001,
    runtime: 147,
    rating: 7.8,
    tagline: 'A love story in the city of dreams.',
    genres: ['Thriller', 'Drama', 'Mystery'],
    director: 'David Lynch',
    cast: ['Naomi Watts', 'Laura Harring', 'Justin Theroux'],
    spoilerFreeSummary:
      'After a midnight car crash on a winding Hollywood road leaves a woman with amnesia, an optimistic aspiring actress helps her piece together cryptic clues inside a strangely shifting Los Angeles.',
    plotDeepDive:
      'What unfolds like a sunlit Hollywood detective partnership—a blue key, a mysterious diner nightmare, an unforgettable nocturnal theater performance—fractures abruptly in the final third. The dream dissolves into the bitter, guilt-ridden waking reality of an actress undone by heartbreak and jealousy.',
    audienceReviews: [
      'A fever-dream neo-noir puzzle that feels hypnotic and uncanny even before its devastating final key turns.',
      'Naomi Watts delivers a tour-de-force transformation between innocent daydream and shattered despair.',
      'Unrivaled surreal dread where every Hollywood cliché hides a subconscious wound.'
    ],
    semanticDescriptors: [
      'dreamlike identity puzzle',
      'unreliable subconscious reality',
      'uncanny Hollywood neo-noir',
      'guilt-driven delusion',
      'haunting tragic pivot'
    ],
    trailerKey: 'jbZJ487oJlY',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Criterion Channel'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 38,
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    runtime: 108,
    rating: 8.1,
    tagline: 'You can erase someone from your mind. Getting them out of your heart is another story.',
    genres: ['Sci-Fi', 'Drama', 'Romance'],
    director: 'Michel Gondry',
    cast: ['Jim Carrey', 'Kate Winslet', 'Kirsten Dunst', 'Mark Ruffalo'],
    spoilerFreeSummary:
      'After discovering his impulsive ex-girlfriend had a clinic erase all memories of their relationship, a heartbroken man undergoes the same procedure—only to fight back from inside his own vanishing dreams.',
    plotDeepDive:
      'As technicians map and delete Joel’s memories in reverse order, books lose their titles, houses crumble into surf, and faces blur. Realizing halfway through that even the painful fights are precious, Joel tries to smuggle Clementine into buried childhood corners of his mind before morning.',
    audienceReviews: [
      'Tactile, in-camera dream collage that captures the exact ache of memory loss and lingering love.',
      'Blends mind-bending memory architecture with raw, unvarnished romantic heartbreak.',
      'A bittersweet bittersweet triumph—inventive sci-fi rooted completely in human vulnerability.'
    ],
    semanticDescriptors: [
      'fragmented memory architecture',
      'intimate emotional gut-punch',
      'dreamlike surreal editing',
      'bittersweet romantic grief',
      'inventive high-concept heart'
    ],
    trailerKey: '07-QBnEkgXU',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Peacock', 'Netflix'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 1949,
    title: 'Zodiac',
    year: 2007,
    runtime: 157,
    rating: 7.5,
    tagline: 'There’s more than one way to lose your life to a killer.',
    genres: ['Crime', 'Drama', 'Mystery'],
    director: 'David Fincher',
    cast: ['Jake Gyllenhaal', 'Mark Ruffalo', 'Robert Downey Jr.'],
    spoilerFreeSummary:
      'In late-1960s San Francisco, a cryptic killer taunts newspapers with ciphers and threats, drawing a sharp crime reporter, a weary inspector, and a quiet editorial cartoonist into a decades-long obsession.',
    plotDeepDive:
      'Shifting perspective from police precincts to newsrooms and dimly lit suburban basements, the investigation stretches across years of dead ends, jurisdictional friction, and maddening near-matches. Instead of cathartic arrest, the film charts how an unsolvable cipher consumes the lives of everyone determined to crack it.',
    audienceReviews: [
      'Hypnotically detailed procedural tension—the basement scene alone is one of the scariest non-horror sequences ever made.',
      'Obsessive, atmospheric, and razor-sharp about the psychological toll of unanswered questions.',
      'Fincher turns handwriting samples and filing cabinets into edge-of-your-seat suspense.'
    ],
    semanticDescriptors: [
      'corrosive detective obsession',
      'icy procedural precision',
      'unsolved mystery haunting',
      'slow-burn psychological dread',
      'labyrinthine clue-hunting'
    ],
    trailerKey: 'yNncHPl1UXg',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: {
      stream: ['Paramount+', 'Max'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 273481,
    title: 'Sicario',
    year: 2015,
    runtime: 121,
    rating: 7.4,
    tagline: 'The border is just another line to cross.',
    genres: ['Action', 'Crime', 'Thriller'],
    director: 'Denis Villeneuve',
    cast: ['Emily Blunt', 'Benicio del Toro', 'Josh Brolin'],
    spoilerFreeSummary:
      'An idealistic FBI kidnapping response agent is enlisted by a secretive government task force to help escalate the war against a powerful cartel—only to realize she is an unwitting pawn in a shadow operation.',
    plotDeepDive:
      'From a bone-rattling armored convoy across Juárez border traffic to thermal-vision tunnel raids at dusk, Kate Macer watches every legal protocol evaporate around her. As Alejandro’s hidden personal vendetta surfaces, Kate is left shattered in a world where rules belong exclusively to wolves.',
    audienceReviews: [
      'Unbearably taut border suspense—the highway bridge standoff and sunset silhouette raid are masterclasses in dread.',
      'Throbbing sub-bass score and Roger Deakins’ ominous dusk framing make moral erosion palpable.',
      'Bleak, disciplined, and mercilessly gripping from opening raid to final balcony.'
    ],
    semanticDescriptors: [
      'slow-burn moral dread',
      'throbbing atmospheric suspense',
      'unwitting pawn conspiracy',
      'merciless procedural realism',
      'ominous visual tension'
    ],
    trailerKey: 'G8tlEcnrGnU',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Netflix', 'Peacock'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 9693,
    title: 'Children of Men',
    year: 2006,
    runtime: 109,
    rating: 7.6,
    tagline: 'The future’s a thing of the past.',
    genres: ['Drama', 'Action', 'Sci-Fi'],
    director: 'Alfonso Cuarón',
    cast: ['Clive Owen', 'Julianne Moore', 'Chiwetel Ejiofor', 'Michael Caine'],
    spoilerFreeSummary:
      'In a bleak 2027 Britain fractured by eighteen years of global human infertility and authoritarian crackdowns, a disillusioned bureaucrat agrees to escort a miraculously pregnant refugee to safety at sea.',
    plotDeepDive:
      'Filmed in breathless, unbroken camera movements through ambushed forests, refugee camps, and shelled apartment blocks, Theo Faron’s reluctant courier job transforms into humanity’s last fragile lifeline. Amid urban uprising, the sound of a newborn’s cry briefly halts gunfire in one of modern cinema’s most transcendent moments.',
    audienceReviews: [
      'Immersed, gritty dystopian realism with jaw-dropping single-take sequences that put you inches from chaos.',
      'Bleak worldbuilding pierced by astonishing grace, warmth, and aching humanity.',
      'Urgent, tactile cinematography that feels startlingly immediate.'
    ],
    semanticDescriptors: [
      'gritty dystopian realism',
      'kinetic single-take immersion',
      'fragile hope amid despair',
      'overcast atmospheric urgency',
      'emotional catharsis under fire'
    ],
    trailerKey: '2VT2APOQ90o',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Prime Video', 'Peacock'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 666277,
    title: 'Past Lives',
    year: 2023,
    runtime: 106,
    rating: 7.8,
    tagline: 'What if this is a past life as well?',
    genres: ['Drama', 'Romance'],
    director: 'Celine Song',
    cast: ['Greta Lee', 'Teo Yoo', 'John Magaro'],
    spoilerFreeSummary:
      'Two deeply connected childhood friends from Seoul are separated when one family emigrates to Canada, only to reconnect online twelve years later—and finally reunite face-to-face in New York two decades after parting.',
    plotDeepDive:
      'Through quiet ferry rides, bar conversations, and unspoken pauses in Manhattan, Nora and Hae Sung confront the concept of In-Yun—layers of fate linking souls across lifetimes. With Nora’s loving husband Arthur beside them, the film avoids melodramatic villains in favor of a devastatingly tender farewell to roads not taken.',
    audienceReviews: [
      'Quietly devastating emotional restraint—the final two-block walk back from the Uber breaks your heart silently.',
      'A mature, luminous meditation on time, migration, and the versions of ourselves we leave behind.',
      'Warm nocturnal city framing with extraordinary unspoken chemistry.'
    ],
    semanticDescriptors: [
      'intimate emotional gut-punch',
      'bittersweet longing and fate',
      'quiet melancholic restraint',
      'non-linear life reflection',
      'luminous nocturnal intimacy'
    ],
    trailerKey: 'kA244xewjcI',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Paramount+', 'Showtime'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 579974,
    title: 'RRR',
    year: 2022,
    runtime: 187,
    rating: 7.8,
    tagline: 'Rise. Roar. Revolt.',
    genres: ['Action', 'Drama'],
    director: 'S. S. Rajamouli',
    cast: ['N. T. Rama Rao Jr.', 'Ram Charan', 'Alia Bhatt', 'Ajay Devgn'],
    originalLanguage: 'te',
    originalLanguageName: 'Telugu',
    spoilerFreeSummary:
      'Set in 1920s colonial Delhi, two legendary Indian revolutionaries—unaware of each other’s secret missions—forge an explosive brotherhood before their opposing loyalties collide.',
    plotDeepDive:
      'Gond protector Bheem infiltrates British territory disguised as a mechanic to rescue a kidnapped child, while ambitious Imperial officer Raju pursues a hidden revolutionary agenda of his own. When their bond fractures upon discovering each other’s true identities, mythic heroism and sacrifice unite them against the Raj.',
    audienceReviews: [
      'Maximalist operatic action propelled by mythic brotherhood, thunderous percussion, and breathless visual spectacle.',
      'Balances explosive set pieces with deeply felt emotional loyalty and electrifying rhythmic choreography.'
    ],
    semanticDescriptors: [
      'mythic brotherhood action',
      'operatic revolutionary spectacle',
      'propulsive rhythmic momentum',
      'emotional loyalty and sacrifice',
      'colonial rebellion epic'
    ],
    trailerKey: 'NgBoEXy380Y',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Netflix', 'ZEE5', 'Disney+ Hotstar'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 743563,
    title: 'Vikram',
    year: 2022,
    runtime: 175,
    rating: 7.9,
    tagline: 'Once upon a time there lived a ghost.',
    genres: ['Action', 'Thriller', 'Crime'],
    director: 'Lokesh Kanagaraj',
    cast: ['Kamal Haasan', 'Vijay Sethupathi', 'Fahadh Faasil'],
    originalLanguage: 'ta',
    originalLanguageName: 'Tamil',
    spoilerFreeSummary:
      'When a masked vigilante crew targets corrupt narcotics officials in Chennai, a black-ops investigator is hired to unmask them—uncovering a deeper cartel war and a long-buried legend.',
    plotDeepDive:
      'Investigator Amar peels back layers of an assumed-dead agent’s double life while syndicate boss Sandhanam races to recover two tons of missing narcotics. As shadows converge at a fortified port, sleek nocturnal gunplay and Anirudh’s pulsing synth score fuse into a high-octane crime thriller.',
    audienceReviews: [
      'Razor-sharp nocturnal action thriller fueled by Fahadh Faasil’s investigative tension and Anirudh’s thunderous bass score.',
      'Unflinching underworld chess-game with propulsive choreography and unforgettable mythic reveals.'
    ],
    semanticDescriptors: [
      'nocturnal underworld thriller',
      'corrosive investigative mystery',
      'propulsive synth action',
      'vigilante double identity',
      'relentless cartel suspense'
    ],
    trailerKey: 'OKBMCL-frPU',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Disney+ Hotstar', 'Hulu'],
      rent: ['Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 1118224,
    title: 'Maharaja',
    year: 2024,
    runtime: 141,
    rating: 8.1,
    tagline: 'A barber seeks justice for his stolen Lakshmi.',
    genres: ['Thriller', 'Crime', 'Mystery'],
    director: 'Nithilan Saminathan',
    cast: ['Vijay Sethupathi', 'Anurag Kashyap', 'Mamta Mohandas'],
    originalLanguage: 'ta',
    originalLanguageName: 'Tamil',
    spoilerFreeSummary:
      'A quiet Chennai barber walks into a skeptical police station insisting they track down his stolen iron dustbin named Lakshmi—triggering an intricate investigation filled with hidden motives.',
    plotDeepDive:
      'Told through fractured timelines that conceal a devastating chronological gap, Maharaja’s absurd dustbin complaint masks a father’s coldly calculated hunt across underworld informants. Only in the final act do parallel timelines snap together with a shattering emotional and moral reveal.',
    audienceReviews: [
      'Masterclass in non-linear screenplay engineering where every seemingly trivial detail detonates in the final fifteen minutes.',
      'Slow-burn mystery disguised as an eccentric procedural until its devastating revenge core emerges.'
    ],
    semanticDescriptors: [
      'non-linear timeline puzzle',
      'devastating final reveal',
      'father vengeance obsession',
      'calculated procedural deception',
      'emotional thriller shock'
    ],
    trailerKey: 'Otcr-vRuaQs',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'obsidian',
    watchProviders: {
      stream: ['Netflix'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 534780,
    title: 'Andhadhun',
    year: 2018,
    runtime: 139,
    rating: 7.7,
    tagline: 'What is life? It depends on the liver.',
    genres: ['Crime', 'Thriller', 'Mystery'],
    director: 'Sriram Raghavan',
    cast: ['Ayushmann Khurrana', 'Tabu', 'Radhika Apte'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'A talented pianist pretending to be blind to sharpen his craft arrives at a retired film star’s apartment for a private concert—only to witness a murder he cannot admit to seeing.',
    plotDeepDive:
      'Trapped in a deadly game of mutual bluffing with the victim’s ruthless wife Simi, Akash must play innocent while navigating blackmail, crooked cops, and absurd twists of fate across Pune. Every comedic turn escalates into knife-edge Hitchcockian paranoia.',
    audienceReviews: [
      'Wickedly unpredictable dark-comedy thriller where every scene twists the knife and leaves you guessing until the final cane tap.',
      'Tabu and Ayushmann trade razor-sharp psychological mind games wrapped in playful piano suspense.'
    ],
    semanticDescriptors: [
      'unreliable perception bluff',
      'darkly comic crime thriller',
      'escalating deception twist',
      'razor-sharp paranoid suspense',
      'clever puzzle plotting'
    ],
    trailerKey: '2iVYI99VGaw',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Netflix', 'JioCinema'],
      rent: ['Apple TV+', 'Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 244049,
    title: 'Drishyam',
    year: 2013,
    runtime: 160,
    rating: 8.1,
    tagline: 'Visuals can be deceptive.',
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Jeethu Joseph',
    cast: ['Mohanlal', 'Meena', 'Ansiba Hassan'],
    originalLanguage: 'ml',
    originalLanguageName: 'Malayalam',
    spoilerFreeSummary:
      'When an accidental tragedy threatens to destroy his quiet rural family in Kerala, a resourceful fourth-grade-educated cable TV operator constructs an airtight alibi against relentless police interrogation.',
    plotDeepDive:
      'Drawing from years of late-night cinema viewing, Georgekutty coaches his family through a meticulously backdated weekend itinerary down to bus tickets, restaurant receipts, and festival prayers. As an uncompromising Inspector General closes in, the duel becomes pure psychological endurance and narrative misdirection.',
    audienceReviews: [
      'Extraordinary slow-burn cat-and-mouse procedural built entirely on brains, family loyalty, and planted memory clues.',
      'Builds unbearable interrogation tension without a single wasted twist, culminating in an unforgettable final shot.'
    ],
    semanticDescriptors: [
      'airtight alibi deception',
      'slow-burn interrogation dread',
      'family survival mystery',
      'clever clue-planting thriller',
      'devastating final reveal'
    ],
    trailerKey: 'e2N-gQ2vL7E',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'slate',
    watchProviders: {
      stream: ['Disney+ Hotstar', 'Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 858485,
    title: 'Kantara',
    year: 2022,
    runtime: 148,
    rating: 7.7,
    tagline: 'A legend rooted in folklore.',
    genres: ['Action', 'Drama', 'Mystery'],
    director: 'Rishab Shetty',
    cast: ['Rishab Shetty', 'Sapthami Gowda', 'Kishore'],
    originalLanguage: 'kn',
    originalLanguageName: 'Kannada',
    spoilerFreeSummary:
      'In a lush coastal Karnataka village where forest dwellers revere guardian spirits, a rebellious local champion clashes with a strict forest officer while ancient ancestral greed awakens beneath the canopy.',
    plotDeepDive:
      'Blending visceral folklore ritual with land-rights conflict, Shiva’s carefree defiance gives way to blood-soaked betrayal when feudal landlords plot to seize sacred forest land. The climax erupts into hypnotic trance possession, primal drums, and mythic reckoning.',
    audienceReviews: [
      'Electrifying folklore mystery anchored by haunting forest soundscapes and an unforgettable final twenty minutes of raw mythic trance.',
      'Earthy slow-burn tension rooted in regional culture that builds to transcendent theatrical intensity.'
    ],
    semanticDescriptors: [
      'folklore forest mystery',
      'atmospheric trance ritual',
      'slow-burn regional dread',
      'visceral mythic climax',
      'land conflict tragedy'
    ],
    trailerKey: '8mrVmf239GU',
    posterUrl: POSTER_SCIFI,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Prime Video', 'Netflix'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 538858,
    title: 'Tumbbad',
    year: 2018,
    runtime: 104,
    rating: 7.7,
    tagline: 'Greed is timeless.',
    genres: ['Fantasy', 'Horror', 'Drama'],
    director: 'Rahi Anil Barve',
    cast: ['Sohum Shah', 'Jyoti Malshe', 'Anita Date'],
    originalLanguage: 'hi',
    originalLanguageName: 'Hindi',
    spoilerFreeSummary:
      'Across rain-lashed decades in rural Maharashtra, a man obsesses over a cursed ancestral mansion hiding a mythical underground womb filled with endless gold coins—and a starving fallen deity.',
    plotDeepDive:
      'Descending repeatedly by lantern light into the crimson belly of a forgotten god using flour dolls as bait, Vinayak’s poverty transforms into generational avarice. Every rainy monsoon season deepens the gothic dread until greed consumes both father and son in mythic horror.',
    audienceReviews: [
      'Rain-soaked gothic folklore parable with hypnotic atmosphere and unforgettable subterranean dread.',
      'Visually astonishing dark fantasy about obsessive greed that lingers like an ancient nightmare.'
    ],
    semanticDescriptors: [
      'rain-soaked gothic dread',
      'destructive greed obsession',
      'mythic dark folklore',
      'claustrophobic lantern suspense',
      'atmospheric moral fable'
    ],
    trailerKey: 'sN75MPxgvX8',
    posterUrl: POSTER_NOIR,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'crimson',
    watchProviders: {
      stream: ['Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 432011,
    title: 'Super Deluxe',
    year: 2019,
    runtime: 176,
    rating: 7.9,
    tagline: 'Every coincidence carries a consequence.',
    genres: ['Drama', 'Crime', 'Dark Comedy'],
    director: 'Thiagarajan Kumararaja',
    cast: ['Vijay Sethupathi', 'Fahadh Faasil', 'Samantha Ruth Prabhu'],
    originalLanguage: 'ta',
    originalLanguageName: 'Tamil',
    spoilerFreeSummary:
      'Over one chaotic day in Chennai, four wildly entangled lives—an estranged transgender parent returning home, a panicked couple hiding a body, and teenage boys confronting cosmic absurdity—collide in dark irony.',
    plotDeepDive:
      'Interweaving razor-sharp dark satire with surreal philosophical turns, each subplot escalates under crooked police extortion, guilt, and sudden kindness before an existential twist reframes fate across the entire city.',
    audienceReviews: [
      'Audacious, darkly funny neo-noir anthology bursting with unpredictable twists and vibrant neon-lit empathy.',
      'Vijay Sethupathi and Fahadh Faasil anchor an unforgettable, rule-breaking Chennai mosaic.'
    ],
    semanticDescriptors: [
      'razor-sharp dark satire',
      'interlocking city neo-noir',
      'unpredictable tonal pivot',
      'existential surreal irony',
      'kinetic crime entanglement'
    ],
    trailerKey: '3-Xq_Zz3nPA',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'copper',
    watchProviders: {
      stream: ['Netflix', 'Aha'],
      rent: ['Prime Video'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 575351,
    title: 'Kumbalangi Nights',
    year: 2019,
    runtime: 135,
    rating: 8.1,
    tagline: 'Four brothers, one shimmering backwater home.',
    genres: ['Drama', 'Comedy', 'Romance'],
    director: 'Madhu C. Narayanan',
    cast: ['Shane Nigam', 'Soubin Shahir', 'Fahadh Faasil'],
    originalLanguage: 'ml',
    originalLanguageName: 'Malayalam',
    spoilerFreeSummary:
      'In a bioluminescent Kerala fishing village, four bickering, neglected brothers living in an unfinished house slowly learn vulnerability and warmth—until a chillingly polite neighbor threatens their peace.',
    plotDeepDive:
      'Shimmering lagoon nights and quiet domestic humor give way to taut psychological tension when controlling brother-in-law Shammi’s smiling facade cracks under toxic ego. Intimate character study meets creeping domestic thriller in unforgettable coastal light.',
    audienceReviews: [
      'Luminous, deeply human drama that sneaks a chilling psychological antagonist right into serene backwater warmth.',
      'Fahadh Faasil’s quiet menace contrasts brilliantly with the tender healing of four messy brothers.'
    ],
    semanticDescriptors: [
      'luminous intimate atmosphere',
      'creeping domestic suspense',
      'bittersweet family healing',
      'quiet psychological tension',
      'coastal character study'
    ],
    trailerKey: '3P4BFBSafF0',
    posterUrl: POSTER_DRAMA,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'emerald',
    watchProviders: {
      stream: ['Prime Video'],
      rent: ['Apple TV+'],
      buy: ['Apple TV+']
    }
  },
  {
    id: 148265,
    title: 'Eega',
    year: 2012,
    runtime: 145,
    rating: 7.5,
    tagline: 'I am a fly, and I am coming for you.',
    genres: ['Fantasy', 'Action', 'Thriller'],
    director: 'S. S. Rajamouli',
    cast: ['Nani', 'Samantha Ruth Prabhu', 'Sudeepa'],
    originalLanguage: 'te',
    originalLanguageName: 'Telugu',
    spoilerFreeSummary:
      'Murdered by a ruthless industrialist who covets the woman he loves, a young man is reincarnated as a tiny housefly and embarks on an ingenious, relentless campaign of psychological torment and vengeance.',
    plotDeepDive:
      'Turning an absurd premise into breathless cat-and-mouse suspense, Nani’s reincarnated fly exploits light reflections, needles, and sleepless paranoia to dismantle Sudeep’s empire from within, proving size is meaningless against obsessive love.',
    audienceReviews: [
      'Wildly inventive high-concept revenge thriller where a housefly generates genuine edge-of-your-seat tension.',
      'Playful, propulsive, and surprisingly emotional triumph of visual storytelling.'
    ],
    semanticDescriptors: [
      'inventive high-concept vengeance',
      'playful cat-and-mouse suspense',
      'obsessive romantic loyalty',
      'creative surreal escalation',
      'propulsive thriller energy'
    ],
    trailerKey: 'x-1-24O87nU',
    posterUrl: POSTER_CYBER,
    backdropUrl: HERO_BACKDROP,
    posterTone: 'amber',
    watchProviders: {
      stream: ['Disney+ Hotstar', 'Netflix'],
      rent: ['Prime Video'],
      buy: ['Apple TV+']
    }
  }
];

const LANG_OVERRIDES: Record<number, { code: string; name: string }> = {
  496243: { code: 'ko', name: 'Korean' },
  11423: { code: 'ko', name: 'Korean' },
  670: { code: 'ko', name: 'Korean' },
  129: { code: 'ja', name: 'Japanese' }
};

export const SEED_MOVIES: MovieRecord[] = BASE_SEED_MOVIES.map((movie) => {
  const override = LANG_OVERRIDES[movie.id];
  const code = movie.originalLanguage ?? override?.code ?? 'en';
  const name = movie.originalLanguageName ?? override?.name ?? 'English';
  const artwork = resolveSeedArtwork(movie.id, 'movie');
  return {
    ...movie,
    mediaType: 'movie',
    originalLanguage: code,
    originalLanguageName: name,
    posterUrl: artwork.posterUrl || '',
    backdropUrl: artwork.backdropUrl || ''
  };
});

