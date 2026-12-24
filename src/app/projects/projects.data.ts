import { Project } from './project';

// Games hosted on their own at jogar.deficientezinho.pt/<game> (separate repos
// and services, routed by a Cloudflare Worker). Their addresses are built here,
// once, so a new game is a slug and not another pasted URL.
const GAMES_BASE = 'https://jogar.deficientezinho.pt/';
// The trailing slash is the address the Worker serves; without it every click
// is redirected, and the redirect drops any query string.
const gameUrl = (game: string): string => `${GAMES_BASE}${game}/`;

export const PROJECTS: Project[] = [
  {
    slug: 'watchr',
    name: 'Watchr',
    tagline: 'Track every show and film you watch, with the people you watch them with.',
    description:
      'A personal TV and film tracking app with multi-user support, advanced watch history management, calendar views, statistics, badges, and import from IMDb, Trakt.tv, Netflix and TV Time.',
    stack: 'Angular + NestJS + PostgreSQL',
    status: 'live',
    website: 'https://watchr.pt',
    // Watchr's own --accent, light and dark themes.
    accent: { light: '#0369a1', dark: '#38bdf8' },
    // Leads with the origin story: the section is headed "Why it exists",
    // and before this it only described what Watchr does, not why it was
    // built. First person because the reason is Joao's own.
    overview:
      'I tracked everything I watched in TV Time for almost ten years. Then it shut down, and my brain couldn’t keep what I still had to watch organised on its own — so I built Watchr to do it for me. Each invited user gets their own library, watch history and privacy settings, so one shared Watchr instance still feels personal. Shows and films are tracked with metadata pulled live from TMDb, and a show’s status — Plan to Watch, Watching, On Hold, Up to Date, Completed — updates itself overnight and the moment you mark an episode watched, so My Shows never falls out of sync with what actually aired.',
    howItWorks: [
      'Find something to watch on Discover, then press its "+ Track" button to add it to your library.',
      'Everything you track shows up on My Shows, grouped by status, recomputed automatically as episodes air and get watched.',
      'Already have history elsewhere? Import it from IMDb, Trakt.tv, Netflix or TV Time — every import previews what it would change before anything is written.',
      'Calendar, Stats and Badges turn that history, and upcoming film releases, into week/month views, watch-time and genre breakdowns, and milestones as you log episodes.',
    ],
    features: [
      'Real-time metadata from TMDb, with show text auto-translated across 40+ languages.',
      'Watch history with precise date assignment and bulk editing.',
      'Rewatches tracked on their own: a new run through a show has its own progress and next episode, and leaves your original watch dates alone.',
      'Films alongside shows: in your library, Discover, badges and the calendar.',
      'A public Help page covering getting started, what each status means, importing, your data and two-factor authentication.',
      'Calendar view with weekly and monthly zoom levels.',
      'Stats: time watched, episodes by month and weekday, top genres, most-watched shows, longest streak.',
      'Badges to celebrate milestones and streaks.',
      'Import previews from IMDb, Trakt.tv, Netflix and TV Time — nothing is written until you confirm it.',
      'Multi-user support, invite-only: separate libraries, watch history and privacy settings per user.',
      'Two-factor authentication, plus a full data export and account deletion under Profile → Account.',
    ],
  },
  {
    slug: 'digispin',
    name: 'DigiSpin',
    tagline: 'Spin the digits, find the fits.',
    description:
      'Drag, rotate and reason your way through 250 boards — some solved in a minute, some worth sitting with.',
    stack: 'React Native + Expo',
    status: 'live',
    repo: 'https://github.com/joaorodr84/digispin',
    microsite: '/projects/digispin/index.html',
    // The mini site's own --accent pair.
    accent: { light: '#b82c36', dark: '#d6505a' },
  },
  {
    slug: 'sphinx',
    name: 'Sphinx',
    tagline: 'A Mystery appears. Correct or Pass, against the clock.',
    description:
      'A party game app: a Mystery appears, you swipe or tap Correct or Pass against a timer, and a results screen shows at the end.',
    stack: 'React Native + Expo',
    status: 'in development',
    repo: 'https://github.com/joaorodr84/sphinx',
    microsite: '/projects/sphinx/index.html',
    // The mini site's own --accent pair.
    accent: { light: '#1f9d55', dark: '#34d399' },
  },
  {
    slug: 'freecell-plus',
    name: 'Freecell Plus',
    tagline: 'A small userscript upgrade for FreeCell on Solitaire Bliss.',
    description:
      'Adds a one-click way to jump to the next unplayed numbered game, tracks every win’s time, score and moves, and surfaces completion stats and personal bests — all saved locally and exportable as a backup.',
    stack: 'Tampermonkey userscript',
    status: 'live',
    repo: 'https://github.com/joaorodr84/freecell-plus',
    // No brand of its own yet; amber keeps it apart from the others.
    accent: { light: '#a35f00', dark: '#f0a93b' },
    overview:
      'Solitaire Bliss’s FreeCell numbers each game (`?number=`), but leaves finding the next one you haven’t played up to you. Freecell Plus adds a NEXT button built into the site’s own topbar — styled and sized to match the native controls — that jumps straight to the first unplayed number in the sequence instead of just the next one.',
    howItWorks: [
      'A NEXT button sits in the game’s own topbar, inert until you win, then jumps to the first game you haven’t won yet — not just the next number, so replays don’t jam up the sequence.',
      'Every win is recorded with its game number, time, score and moves, detected from the site’s own end-game dialog rather than a timer guess.',
      'A tracker next to NEXT shows the last game won; a second line in the status bar shows completion count, best score and fastest time across your whole history.',
      'Export and Import buttons back up or restore that history as a JSON file, since localStorage doesn’t follow you to another browser or machine.',
    ],
    features: [
      'NEXT button styled and sized to match Solitaire Bliss’s own topbar buttons, with keyboard support (Enter/Space) and an icon.',
      'Jumps to the next unplayed game in sequence, not just current+1 — skips over games you’ve already won.',
      'Win history tracks game number, timestamp, time, score and moves; replaying a game adds its own entry instead of overwriting the last one.',
      'Completion stats — games won, best score, fastest time — each naming which game it came from.',
      'Export/Import to a JSON file, merging on import rather than overwriting.',
      'Warns in the console if Solitaire Bliss’s own markup changes enough to break how a button or tracker mounts.',
      'Runs entirely in the browser via Tampermonkey — no accounts, no server, no analytics.',
    ],
  },
  {
    slug: 'cangupa',
    name: 'Cangupa',
    tagline: 'Hop on every tile. Leave none behind.',
    description:
      'A kangaroo, a board of tiles and one rule: land on every tile before you run out of moves. Step one tile or jump two, and each tile drops away behind you.',
    // The Expo app is the one being built on; the plain HTML/JS original
    // (apps/web-classic) is where the rules were first worked out.
    stack: 'React Native + Expo',
    // No repo link: the repo is private. Live on the App Store now
    // (DEF-72); Google Play is still in development.
    status: 'live',
    microsite: '/projects/cangupa/index.html',
    // The teal of the three matching tiles in Cangupa's icon, and the mini
    // site's own --accent pair. The light value is that teal darkened until
    // it reads on white; the icon's gold was rejected because Freecell Plus
    // already wears amber.
    accent: { light: '#0e7c88', dark: '#29c5d6' },
  },
  {
    slug: 'crivo',
    name: 'Crivo',
    tagline: 'A hundred words in. One picture for each, out.',
    description:
      'Give it a list of keywords. It searches Pixabay for each one, shows you the candidates in your browser so you can pick, then hands your picks back resized to one size in a zip.',
    stack: 'Python + Pillow',
    // On PyPI (pipx install crivo), so anyone can get it today.
    status: 'live',
    repo: 'https://github.com/joaorodr84/crivo',
    microsite: '/projects/crivo/index.html',
    // No brand of its own. Violet is the mini site's --accent pair, chosen
    // because Crivo's own selection page is blue and Watchr already has blue.
    accent: { light: '#6a3fc0', dark: '#a78bfa' },
  },
  {
    slug: 'def-platform',
    // The game's full title is "Deficientezinho: um passeio do cara***". The
    // card drops the prefix, which on this site would only repeat the name
    // over the door; the asterisks are the title as its author wrote it.
    name: 'Um passeio do cara***',
    tagline: 'Roll through a city built by people who never tried it.',
    description:
      'A 2D platformer where you roll a wheelchair through curbs, ramps, a staircase-only "main entrance", a broken elevator and shopping carts with strong opinions. Everything works one key at a time.',
    stack: 'JavaScript + Canvas',
    // Playable in the browser on GitHub Pages.
    status: 'live',
    repo: 'https://github.com/joaorodr84/def-platform',
    website: 'https://joaorodr84.github.io/def-platform/',
    microsite: '/projects/def-platform/index.html',
    // The green of the game's grass. Its own brand teal and coin amber were
    // rejected because Cangupa and Freecell Plus already wear those here.
    accent: { light: '#3d7a22', dark: '#8fd16f' },
  },
  {
    slug: 'arrumador',
    name: 'Arrumador',
    tagline: 'Every crate has a place. Push it there.',
    description:
      'A warehouse puzzle: push every crate onto a target in as few moves as you can. Crates can be pushed but never pulled, across 50 levels that are each checked to be solvable.',
    stack: 'JavaScript + Canvas',
    // Playable in the browser on GitHub Pages.
    status: 'live',
    repo: 'https://github.com/joaorodr84/arrumador',
    website: 'https://joaorodr84.github.io/arrumador/',
    microsite: '/projects/arrumador/index.html',
    // The game's crates are amber, which Freecell Plus already wears here,
    // so this is that amber pushed towards orange, like crate wood.
    accent: { light: '#a8501a', dark: '#f0935a' },
  },
  {
    slug: 'damas',
    name: 'Damas',
    tagline: 'Checkers, the Portuguese way.',
    description:
      'A checkers game that plays by Portuguese rules: flying kings, mandatory captures and the law of majority. Play on one screen, or against a friend over the internet with a six-character code.',
    stack: 'JavaScript + WebRTC',
    // Playable in the browser on GitHub Pages.
    status: 'live',
    repo: 'https://github.com/joaorodr84/damas',
    website: 'https://joaorodr84.github.io/damas/',
    microsite: '/projects/damas/index.html',
    // No brand of its own: the game's boards are wood and marble. Magenta
    // is the one hue no other card here uses.
    accent: { light: '#a02c78', dark: '#f27fc4' },
  },
  {
    slug: 'sem-travoes',
    name: 'Sem Travões',
    tagline: 'Faster and faster. No brakes.',
    description:
      'A one-button endless runner in the spirit of Chrome’s offline dinosaur game: Deficientezinho rolls down a street that was not built for him, hopping curbs, cones, stairs, shopping carts, pigeons and parked cars as the speed only goes up.',
    stack: 'JavaScript + Canvas',
    // Playable in the browser at jogar.deficientezinho.pt. A plain link, never an
    // iframe: the game needs the page's own keyboard and touch focus.
    status: 'live',
    repo: 'https://github.com/joaorodr84/sem-travoes',
    website: gameUrl('sem-travoes'),
    microsite: '/projects/sem-travoes/index.html',
    // The game's own street has no brand colour; this chartreuse is the one hue
    // the cards here don't already wear (amber, orange and green are taken).
    accent: { light: '#66780a', dark: '#c4d83c' },
  },
  {
    slug: 'flipstack',
    name: 'FlipStack',
    tagline: 'Biggest at the bottom. Fewest flips.',
    description:
      'A pancake-sorting puzzle: flip a pancake and everything above it, and order the stack in as few flips as possible. 100 levels, each with a par that a solver has proved is the minimum, plus hints, stars and undo.',
    stack: 'JavaScript + SVG',
    // Playable in the browser at jogar.deficientezinho.pt. The old GitHub Pages
    // address only forwards players and their saved progress there.
    status: 'live',
    repo: 'https://github.com/joaorodr84/flipstack',
    website: gameUrl('flipstack'),
    microsite: '/projects/flipstack/index.html',
    // The game's own amber is the same family Freecell Plus already wears, so this
    // is the coral of its 'bad join' markers instead.
    accent: { light: '#c4452d', dark: '#ff7a6b' },
  },
  {
    slug: 'gota',
    name: 'Gota',
    tagline: 'Blood tests in. A clear history out.',
    description:
      'Drop in the PDF of a blood-analysis report and Gota reads it with no AI needed, keeping every test from every lab in one history per person against its reference limits. It also tracks each person\'s medication: what is left on each prescription and when to go to the pharmacy.',
    stack: 'Node.js + PostgreSQL',
    // Open source and in daily use at home, but it runs on the owner's own computer:
    // there is no hosted version to sign in to yet, so not 'live'.
    status: 'in development',
    repo: 'https://github.com/joaorodr84/gota',
    microsite: '/projects/gota/index.html',
    // A blood-drop crimson, nudged towards rose so it stays apart from DigiSpin's
    // red and Damas's magenta.
    accent: { light: '#b4233f', dark: '#f2788f' },
  },
  {
    slug: 'woodspin',
    name: 'WoodSpin',
    tagline: 'Spin. Carve. Create.',
    description:
      'A tactile 3D wood-turning game for iPhone and iPad. A log spins on a lathe, you guide the tool, and a rough cylinder becomes a vase, a chess piece or a village sign, across 500 story jobs in six different woods.',
    stack: 'React Native + Expo',
    // Not in the App Store yet (device testing and TestFlight come first). The repo is
    // private, so there is no repo link.
    status: 'in development',
    microsite: '/projects/woodspin/index.html',
    // Walnut brown, from the game's own wood. Distinct from Arrumador's orange by
    // being darker and less saturated in the light theme.
    accent: { light: '#8a4b2a', dark: '#e0a878' },
  },
  {
    slug: 'zaragata',
    name: 'Zaragata',
    tagline: 'Thirty-one fighters. Plenty of crates.',
    description:
      'A Portuguese arena brawler inspired by Little Fighter 2: thirty-one fighters, from a baker and a fishwife to emigrants, kings and the Barcelos rooster, each with two special moves, against the computer or a friend on one keyboard.',
    stack: 'JavaScript + Canvas',
    // Not hosted yet (the game's ZAR-15), so no website to link and not 'live';
    // the public repo is how to play it for now.
    status: 'in development',
    repo: 'https://github.com/joaorodr84/zaragata',
    microsite: '/projects/zaragata/index.html',
    // The beige of the game's rooster, darkened to bronze for white. Its comb
    // red and beak green are already worn by DigiSpin and Sphinx.
    accent: { light: '#7a6330', dark: '#ecdcbc' },
  },
];
