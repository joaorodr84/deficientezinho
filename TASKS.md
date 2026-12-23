# Deficientezinho task ledger

Every task carries an ID of the form `DEF-<n>`. IDs are assigned once,
never reused, and never renumbered.

**Next ID to assign: `DEF-91`**

If this file and history ever disagree, history wins:

```sh
git log --oneline | grep -oE 'DEF-[0-9]+' | sort -t- -k2 -n | tail -1
```

## Open

| ID | Task | Status | Commit |
| --- | --- | --- | --- |

## Done

| ID | Task | Status | Date | Commit |
| --- | --- | --- | --- | --- |
| DEF-90 | Aligned the Portuguese Cangupa mini site with the app wording: "casas" and "Pacote" instead of "peças" and "Conjunto", and the app Portuguese pack names and descriptions instead of the English ones; English unchanged | done | 2026-12-23 | — |
| DEF-89 | Brought the Cangupa mini site from version 0.2.0 up to 1.2.0, in en-GB and pt-PT: the Down Under collection (packs 11-20), 1,000 levels, mud, tunnel and pillar tiles, 39 achievements, how hints are earned, ads and purchases; pack names, sizes and tile kinds taken from the app's level data. The unreleased every-6th-or-7th-level ad cadence is deliberately not stated | done | 2026-12-23 | — |
| DEF-88 | Brought the Sphinx mini site up to the current app, in en-GB and pt-PT: 47 free categories (full chip list) and 160 more in 10 paid collections, ads with their warning and Remove Ads, image mode no longer advertised (the app has it switched off), changelog and support pages corrected, and the privacy policy synced with the app repo (dated 13 December 2026) | done | 2026-12-23 | — |
| DEF-87 | Brought the Sem Travões mini site up to releases 1.1.0-1.4.0 of the game, in en-GB and pt-PT: daily, weekly and free courses, the shared online top 10, ghost, statistics, decorations, Christmas theme, options and accessibility, controller, what a saved score stores (including the IP address for 30 days), the server, that only high pigeons are faster, and the current open items; game links use the trailing slash | done | 2026-12-23 | — |
| DEF-86 | Pointed FlipStack at its new address, https://jogar.deficientezinho.pt/flipstack/ (the old GitHub Pages page now only forwards players and saved progress there): project data and the mini site's Play links updated, `gameUrl()` now ends in a slash (which also changes the Sem Travões link), and the About page says where the game is published, that the Help panel shows the version, and how progress carries over | done | 2026-12-23 | — |
| DEF-85 | Made every Play link (nav, hero, cards, footer) and both App Store badge links on the static mini sites open in a new tab (`target="_blank" rel="noopener"`), so the mini site stays open when a visitor goes to the game, matching what the Angular project page already does. GitHub and other reference links deliberately unchanged | done | 2026-12-23 | — |
| DEF-84 | Replaced WoodSpin's letter placeholder with the game's own icon and favicon (from the WoodSpin repo's `assets/logo/icon`): the dark rounded tile for the mini site's nav, hero and footer icons, its favicon for the browser tab, and the transparent log on the home card (a `woodspin` case in `home.html`, no cream backing since it is brown on clear). Icon only, never with the wordmark, per the logo README | done | 2026-12-22 | — |
| DEF-83 | Replaced Sem Travões' letter placeholder with the game's own logo and favicon (from the Sem Travões repo's `brand/`, SEMTR-10): the grey logo for the mini site's nav, hero and footer icons, its favicon for the browser tab, and the grey transparent logo on the home card (a `sem-travoes` case in `home.html`, on the same cream backing as the Deficientezinho logo) | done | 2026-12-22 | — |
| DEF-82 | Linked Sem Travões to its live game at https://jogar.deficientezinho.pt/sem-travoes (hosted separately, so a plain link and never a copy or an iframe): `projects.data.ts` gets one `GAMES_BASE` constant and a `gameUrl()` helper that the entry's `website` is built from, so the next game is a slug and not another pasted URL; the card flips from 'in development' to 'live'; and the Sem Travões mini site (added in DEF-77) loses its 'not hosted' copy and gains Play links on every page. New `projects.data.spec.ts` pins the URL and unique slugs | done | 2026-12-22 | — |
| DEF-81 | Replaced FlipStack's letter placeholder with the game's own logo (copied from its repo's `apps/flipstack/assets`): the mini site's nav, hero and footer icons and a tab favicon, and the home card's mark (a `flipstack` case in `home.html`, with no cream backing in `home.scss`, unlike the Deficientezinho logo) | done | 2026-12-22 | — |
| DEF-80 | Added WoodSpin (the 3D wood-turning iOS game; private repo, so no repo link) as a project: a data entry with en-GB/pt-PT home-card copy, flagged 'in development' because it is not in the App Store yet, and a five-page static mini site (`public/projects/woodspin/`: home, how to play, the story, the woods, about) covering the carving controls and tools, scoring, the 500-job village story and cast, the six woods, languages, privacy and what is left before release | done | 2026-12-21 | — |
| DEF-79 | Added Gota (blood-analysis PDFs into a per-person history, plus medication tracking; public repo `joaorodr84/gota`) as a project: a data entry with en-GB/pt-PT home-card copy, flagged 'in development' because it runs on the owner's own computer and is not hosted yet, and a five-page static mini site (`public/projects/gota/`: home, how it works, medication, privacy and security, run it). No screenshots, since the app holds real health data | done | 2026-12-21 | — |
| DEF-78 | Added FlipStack (the pancake-sorting puzzle, `joaorodr84/flipstack`, live on GitHub Pages) as a project: a data entry with en-GB/pt-PT home-card copy and a five-page static mini site (`public/projects/flipstack/`: home, how to play, levels, the puzzle, about) covering the rules, controls, star scoring, hints, the 100-level campaign by stack size, the pancake-sorting maths and the IDA* solver behind every par, settings, accessibility and what the browser stores | done | 2026-12-21 | — |
| DEF-77 | Added Sem Travões (the one-button wheelchair endless runner, `joaorodr84/sem-travoes`) as a project: a data entry and en-GB/pt-PT home-card copy, flagged 'in development' because the game is playable from the repo but not hosted anywhere yet, plus a four-page static mini site (`public/projects/sem-travoes/`: home, how to play, the run, about) with the shared theme and language toggles. No Play link, by design, until SEMTR-3 hosts it | done | 2026-12-21 | — |
| DEF-76 | Rewrote DigiSpin's privacy policy (English and Portuguese) for the ads and in-app purchases arriving in DigiSpin 1.1, dropped its mention of a "reset progress" option the app does not have, and corrected the mini site's "no network calls" claim | done | 2026-12-13 | — |
| DEF-75 | Synced the Cangupa privacy policy page (`public/projects/cangupa/privacy-policy.html`) with the Cangupa repo's `docs/privacy-policy.md`: the Advertising copy now describes the involuntary full-screen interstitial (waived by "Remove Ads") and the App Tracking Transparency prompt Cangupa does show, replacing the false "never a condition to play" and "no ATT prompt" claims; the In-App Purchases copy now names hints, level collections and Remove Ads. Updated en-GB, pt-PT and the inline English fallback together, and the "Last updated" date to 7 December 2026 | done | 2026-12-21 | — |
| DEF-74 | Added `public/app-ads.txt` (one shared file at the domain root covers every mini site hosted under deficientezinho.pt) authorizing Cangupa's AdMob account (`pub-7598786578032894`) as a direct seller — AdMob's app-validation step was failing without it, which Cangupa's CANGUPA-187 traced back as the likely cause of its rewarded hint ad never filling on a real TestFlight build | done | 2026-12-04 | — |
| DEF-73 | Flagged Cangupa as 'live' on the home page (it's on the App Store now) and moved its App Store badge + QR code out of the hero into their own "Download" section right before the footer, matching DigiSpin's DEF-66 | done | 2026-12-04 | — |
| DEF-72 | Add an App Store download badge + QR code to the Cangupa mini site, and fix its stale "not in the App Store yet" copy | done | 2026-12-04 | — |
| DEF-71 | Tweaked the Sphinx mini site's index.html: moved "By the numbers" and "About this build" to the end of the page (right before the footer, after Accessibility); translated the Game modes section's remaining English strings into pt-PT — the three mode headings (Guess It/Clear the List/Banned Words) against the real app's `src/i18n/translations.ts` pt labels (Adivinha/Completa a Lista/Palavras Proibidas), and the untranslated Open Pool/Complete the Set sub-mode labels (Grupo Aberto/Completa o Conjunto, the latter matching the real app's own label); made the banned-words chip row's CSS (`.ban-list`/`.ban-chip`) explicit about flex-direction, width and line-through thickness after the owner reported the chips rendering stacked and without a strikethrough in their browser | done | 2026-11-28 | — |
| DEF-70 | Merged the Sphinx mini site's four content pages (how-to-play, modes, features, accessibility) into index.html as anchor sections (#how-to-play, #modes, #features, #accessibility), per the CLAUDE.md "one long page + 3 standalone pages" plan: deduped the five pages' byte-identical theme-toggle/lang-toggle scripts and site-toolbar markup down to one copy each, merged all four i18n dictionaries into one (renaming modes.html's colliding `intro.*` keys to `modesIntro.*`), restructured accessibility's flat h1/h2 layout into the shared eyebrow/h2/lede section pattern, added `section[id]{scroll-margin-top:76px}` and smooth-scroll CSS so anchor jumps land below the sticky nav, and updated every `how-to-play.html`/`modes.html`/`features.html`/`accessibility.html` link across all 7 mini-site files (including the 3 that stay standalone) to `index.html#anchor`. Deleted the 4 merged files once their content moved. Verified with jsdom: both locales keep the same 226-key set, every data-i18n reference resolves, no duplicate element ids, every `#anchor` href matches a real section id, and the theme/language toggles and anchor navigation all work after the merge. Found but did not fix a pre-existing bug (predates this task, copied verbatim from how-to-play.html): the try-it widget's language-rerender hook reads `localStorage` before the click handler that's about to update it, so it rerenders one locale behind — flagged to the owner as a separate follow-up, not bundled into this merge | done | 2026-11-28 | — |
| DEF-69 | Fixed stale theme-count and category-count facts across the Sphinx mini site's index, Features and Accessibility pages: replaced the 6-swatch Slate/Sunshine/Midnight/Bone/Harbor/Ochre theme grid (cut to 2 palettes by SPHINX-231/232) with the real Light/Dark pair plus a System-follows-device mention, fixed every "24 categories"/"six color themes" count to 25/2, and added the missing Holidays category chip. Also fixed "configurable round timer" undermining the real timer-off capability in Features and Accessibility. Verified both locales keep matching key sets on every file touched | done | 2026-11-28 | — |
| DEF-68 | Rewrote the Sphinx mini site's "Game Modes" page: shrank Guess It to a short pointer at How to Play plus its one comparison-worthy detail (no Reviewer role), added the Clear the List hide-timer toggle and the Banned Words curation caveat (not every word has a curated list yet, verified against the optional `bannedWords` field in src/game/words.ts), and fixed the remaining "24 categories" references. Clear the List's Open Pool/Complete the Set/difficulty-tier content was already accurate and left as-is | done | 2026-11-28 | — |
| DEF-67 | Rewrote the Sphinx mini site's "How to Play" page from 5 steps to 6, grounded in the real app instead of the stale copy it had: added Start-dialog category/age-band picking (Surprise me, Shuffle, All Categories), the Settings pace controls (timer length, timer off, Pass cap), swipe/tap/Tilt/Forehead as alternative inputs, the three ways a round can end, and the Round Menu + optional room-photo prompt at Results. Kept the "Try it yourself" demo untouched. Both locales (en-GB, pt-PT) updated together; dictionary key sets verified to match | done | 2026-11-28 | — |
| DEF-65 | Remove the colour-pack legend from the DigiSpin mini site's Levels section | done | 2026-11-27 | — |
| DEF-66 | Rename the DigiSpin App Store badge SVGs from light/dark to black/white, and move the badge + QR code into their own "Download" section before the footer instead of the hero | done | 2026-11-27 | — |
| DEF-64 | Add an App Store download badge + QR code to the DigiSpin mini site, and fix its stale "not live yet" copy | done | 2026-11-27 | — |
| DEF-63 | Replace the Sphinx and DigiSpin mini sites' old contact emails with info@deficientezinho.pt | done | 2026-11-26 | — |
| DEF-62 | Add a breadcrumb link back to Deficientezinho beside each mini site's own logo in the top-left nav | done | 2026-11-23 | — |
| DEF-53 | Remove the all-projects link list from the home page header nav | done | 2026-11-23 | — |
| DEF-1 | Scaffold the Angular site: home page, a shared project-page route, and pages for DigiSpin, Sphinx, Freecell Plus and Watchr | done | 2026-10-07 | — |
| DEF-2 | Save the brand logo (`logo.png` transparent, `logo-original.png` whitish-bg) into `public/` | done | 2026-10-07 | — |
| DEF-3 | Add `start-services`/`stop-services` agents to run and stop the Angular dev server | done | 2026-10-07 | — |
| DEF-4 | Add a `changelog-updater` agent and the initial `CHANGELOG.md` skeleton it maintains | done | 2026-10-07 | — |
| DEF-5 | Add a `test-runner` agent to run the Vitest suite and report pass/fail | done | 2026-10-07 | — |
| DEF-6 | Point the Watchr page at its public website (watchr.pt) instead of its private repo | done | 2026-10-07 | — |
| DEF-7 | Replace the default Angular `favicon.ico` with one cropped from `logo.png` | done | 2026-10-07 | — |
| DEF-8 | Expand to a full favicon set (16/32px, apple-touch-icon, android-chrome icons, manifest) from an updated `logo.png` master | done | 2026-10-07 | — |
| DEF-9 | Extend `Project`/`project-page.html` with optional richer sections (overview, how-it-works, features) on the shared template | done | 2026-10-07 | — |
| DEF-10 | Write the full DigiSpin page content from the digispin repo | done | 2026-10-07 | — |
| DEF-14 | Refresh the DigiSpin page content from the app's current How to Play reference and its one-page marketing site draft | done | 2026-10-20 | — |
| DEF-15 | Adopt the develop-branch workflow (CLAUDE.md, commit agent) used by Sphinx, DigiSpin and Watchr, and give TODO.md priority levels and grouping | done | 2026-10-22 | — |
| DEF-11 | Bring in the Sphinx marketing microsite (its published HTML pages) under `public/Sphinx/`, and link the home card straight to it | done | 2026-10-22 | — |
| DEF-18 | Group all project microsites under a `public/projects/` directory (one subdirectory per project), instead of scattered straight under `public/` | done | 2026-10-22 | — |
| DEF-17 | Bring in the DigiSpin marketing microsite from the digispin repo under a `digispin` directory, and link the home card straight to it | done | 2026-10-22 | — |
| DEF-19 | Use lowercase directory names for every project microsite under `public/projects/`, renaming the existing `Sphinx` directory to match | done | 2026-10-22 | — |
| DEF-16 | Periodically audit CHANGELOG.md, TODO.md and TASKS.md against each other and against history | done | 2026-10-22 | — |
| DEF-20 | Fix the Sphinx microsite logo mark, accent/pass colors and hero logo size to match the current/correct logo | done | 2026-10-23 | — |
| DEF-13 | Build the Watchr page into a DigiSpin-style mini site from the watchr repo | done | 2026-10-23 | — |
| DEF-12 | Build the Freecell Plus page into a DigiSpin-style mini site from the freecell-plus repo | done | 2026-10-24 | — |
| DEF-21 | Replace the one-page DigiSpin microsite with the multi-page site from the `digispin-site` repo (home, how to play, features, levels, accessibility, changelog, privacy policy, support), now hosted here | done | 2026-11-14 | — |
| DEF-22 | Make the DigiSpin mini site's design the site-wide template: its tokens, type, nav/footer and light/dark/system toggle in the Angular shell and shared project page, one theme choice shared with every mini site, and a per-project accent colour | done | 2026-11-14 | — |
| DEF-23 | Rewrite the home page with livelier project cards: each tinted in its project's colour, with its logo mark or monogram, status pill, stack chips, call to action and hover/entry motion | done | 2026-11-14 | — |
| DEF-24 | Make "Just a crip. Writing code with his mouth. Or telling AI to do it." the home page slogan | done | 2026-11-14 | — |
| DEF-25 | Open the Watchr page's "Why it exists" with why it was built: almost ten years on TV Time, which then shut down | done | 2026-11-14 | — |
| DEF-26 | Label DigiSpin, Freecell Plus and Watchr as live now that they are published; Sphinx stays in development | done | 2026-11-14 | — |
| DEF-27 | Add Cangupa as a fifth project: a home card with its own icon and teal accent, linking to a DigiSpin-style mini site under `public/projects/cangupa/` (home, how to play, features, levels) | done | 2026-11-14 | — |
| DEF-28 | Add Crivo as a project: a home card and a DigiSpin-style mini site under `public/projects/crivo/` (home, how it works, options, Pixabay and licences) | done | 2026-11-14 | — |
| DEF-29 | Add the wheelchair platformer "Um passeio do cara***" (def-platform) as a project: a home card wearing the site logo and a DigiSpin-style mini site under `public/projects/def-platform/` (home, how to play, one key at a time) | done | 2026-11-14 | — |
| DEF-30 | Add Arrumador, the crate-pushing warehouse puzzle, as a project: a home card and a DigiSpin-style mini site under `public/projects/arrumador/` (home, how to play, levels) | done | 2026-11-14 | — |
| DEF-31 | Add Damas, the Portuguese-rules checkers game, as a project: a home card and a DigiSpin-style mini site under `public/projects/damas/` (home, rules, online play, settings) | done | 2026-11-14 | — |
| DEF-32 | Move Watchr's home card to the first position, and give it its own mark (the double-checkmark from its logo) instead of a monogram | done | 2026-11-14 | — |
| DEF-33 | Give Watchr's project page its own hero mark (the same double-checkmark logo as its home card), instead of the plain text-only hero every project shares | done | 2026-11-14 | — |
| DEF-34 | Give Watchr its own project-specific header/nav instead of the shared app shell's all-projects nav | done | 2026-11-14 | — |
| DEF-35 | Same fix for Freecell Plus | done | 2026-11-14 | — |
| DEF-39 | Design and build the shared lightweight translation mechanism for static microsites, and document it in CLAUDE.md | done | 2026-11-14 | — |
| DEF-36 | Add Transloco to the Angular app (en-GB, pt-PT), a nav language switcher, and translate the home page | done | 2026-11-14 | — |
| DEF-37 | Translate Watchr's page content | done | 2026-11-14 | — |
| DEF-38 | Translate Freecell Plus's page content | done | 2026-11-14 | — |
| DEF-40 | Translate the DigiSpin microsite | done | 2026-11-14 | — |
| DEF-41 | Translate the Sphinx microsite | done | 2026-11-14 | — |
| DEF-42 | Translate the Cangupa microsite | done | 2026-11-14 | — |
| DEF-43 | Translate the Crivo microsite | done | 2026-11-15 | — |
| DEF-44 | Translate the def-platform microsite/game UI text | done | 2026-11-15 | — |
| DEF-45 | Translate the Arrumador microsite/game UI text | done | 2026-11-15 | — |
| DEF-46 | Translate the Damas microsite/game UI text | done | 2026-11-15 | — |
| DEF-47 | Fix the pt-PT home page tagline wording ("Apenas um deficientezinho.", "Ou a mandar a IA fazê-lo.") for more natural Portuguese | done | 2026-11-17 | — |
| DEF-48 | Disable Angular CLI usage analytics/telemetry collection in `angular.json` | done | 2026-11-17 | — |
| DEF-49 | Translate the home card's and project page hero's tagline, description and status pill, for every project | done | 2026-11-17 | — |
| DEF-50 | Add the Cangupa mini site's privacy policy page | done | 2026-11-18 | — |
| DEF-51 | Add Railway deploy config (Nixpacks + `serve`, SPA fallback) for deficientezinho.pt | done | 2026-11-18 | — |
| DEF-52 | Add `railpack.json` to stop Railway's Railpack builder auto-deploying as a static Angular site (wrong, hardcoded `./browser` output path) and use our own `start:prod` command instead | done | 2026-11-21 | — |
| DEF-54 | Merge DigiSpin's How to play, Features, Levels and Accessibility pages into one page with nav anchors, keeping Privacy policy/Support/Changelog as separate pages | done | 2026-11-23 | — |
| DEF-55 | Fix production: `serve -s`'s blanket SPA rewrite was swallowing every static mini site (digispin, sphinx, cangupa, crivo, def-platform, arrumador, damas) into the Angular shell instead of serving their real `index.html` | done | 2026-11-23 | — |
| DEF-56 | Match Cangupa, Crivo, Damas, def-platform and Arrumador's `--bg`/`--surface`/`--surface-2` tokens to the main site's palette (Sphinx held back, pending its in-progress page-merge task) | done | 2026-11-23 | — |
| DEF-57 | Change the Angular dev server's default port from 4200 to 4300 (`angular.json`'s `serve.options.port`), to stop clashing with other local servers on this machine | done | 2026-11-23 | — |
| DEF-58 | Match Sphinx's `--bg`/`--surface`/`--surface-2` tokens to the main site's palette, same as DEF-56 did for the other 5 mini sites | done | 2026-11-23 | — |
| DEF-59 | Add `<base href="/projects/<slug>/">` to every mini site page so relative links/assets resolve correctly on each site's cleanUrls-stripped bare home URL | done | 2026-11-23 | — |
| DEF-60 | Match def-platform's `--fg` (main font colour) to the main site's neutral tokens, instead of the greenish tint it kept from DEF-56; introduce the shared `public/theme-tokens.css` as the single external source for it instead of a hardcoded copy | done | 2026-11-23 | — |
| DEF-61 | Same fix for def-platform's `--muted` (secondary/body text), moved into the shared `theme-tokens.css` alongside `--fg` instead of staying tinted to the project's own accent | done | 2026-11-23 | — |
