# Flag That - Development Guidelines

## Design System

Strict and calm: near-black or near-white ground, three greys for hierarchy, thin borders instead of shadows, one accent colour, and green/red reserved for right and wrong. If a screen starts to look decorated, it is wrong.

### Less is more
- One title, then the thing to do. No stacks of header, subheader, button, header, subheader.
- No explanation paragraphs under titles. If a screen needs explaining, the design is wrong; fix the design.
- A line of help text only where a person would otherwise be stuck (an empty state), and then one short line.

### Brand colour: one place
- The accent lives in `brand.json` and nowhere else. Change it there, then run `npm run brand` to redraw the icon, splash, favicon, web mark and Android icons.
- `src/utils/theme.ts` derives every accent value from it (text, marks, edges, tints, ink on blocks) with `src/utils/color.ts`, checked against WCAG.
- `src/utils/__tests__/color.test.ts` fails if any colour pair drops below AA in either theme. Never hard-code a hex in a screen.

### Typography
- **One family: Inter** (the face Linear uses). Bold (700) for screen titles, big numbers and the wordmark; semibold (600) for labels and emphasis; regular and medium (400, 500) for reading. Always through `fontFamily` tokens.
- Smallest text is 13px (`fontSize.xs`); captions and meta are 14px.
- Sentence case everywhere (proper names like Daily Challenge or Timed Quiz keep their capitals). No uppercase labels, no wide letter-spacing.
- Modest titles: screen titles are 28px. Hierarchy comes from weight, contrast and space, not size. Only numbers that are the point of a screen go big (Results score).
- Wordmark: the `Wordmark` component (icon mark, "flag", "that" in `textTertiary`). Never inside the app icon.

### Visual Rules
- No gradients, no drop shadows (`shadows.flag` under the game flag is the only one).
- Every flag sits in a 1px `flagEdge` hairline at its true shape (`FlagImage`), so black or white stripes keep an edge on a ground of the same colour.
- Borders are 1px. `line` for decoration, `lineControl` for anything tappable. In dark mode `lineControl` is kept quiet on purpose; every tappable also carries its own label.
- No large amber slabs. The Results score sits on the normal card with a 1px amber outline (`accentMark`), number in `text` at hero size (64). Small accent marks (`accentMark`, `accentText`) for the streak and the active tab.
- Icons for modes, sections and actions sit in an `IconTile`: soft amber tile (pale amber with near-black glyph in light mode, deep amber tint with amber glyph in dark mode). `muted` for done or unavailable items.
- Primary buttons are full amber (`btn.primary`: `button` fill, `onButton` text, `buttonEdge` edge). Everything else is `btn.secondary`.
- Soft amber (`accentSoft`, `onAccentSoft`, `accentSoftEdge`) is for icon tiles, fact tiles and selected chips, segments and tabs: pale amber in light mode, a deep amber tint in dark mode (pale yellow glares on black). Both are derived from `brand.json`.
- **One control system.** `buildButtons(colors)` defines every control: `primary`, `secondary`, `disabled`/`disabledText`, `choice`/`choiceOn`/`choiceText`/`choiceTextOn` (small selectable controls) and `card`/`cardOn` (option cards and a live answer once picked: the whole card fills with soft amber and takes an amber edge, so a pick reads at a glance). Never hand-build a button, chip or selected state, and never fade a control with opacity: disabled things use `btn.disabled` and stay readable.
- **`SegBtn` is the one selectable control** (segments and chips, `variant="chip"`, optional `sublabel`, `trailing`, `icon`). Settings rows (Games Rules) use small `variant="compact"` segments inside one thin `SegTrack`, right of the label, with a `compact` `Dropdown`. Lists of options with a tick (language) are the one exception.
- **Solo Rules are typed**: Lives in a `NumberBox` (3 to start, 1 to 99, or the infinity toggle) and Questions (10 to start, up to what the filter has, or All beside the box so nobody needs to know the count; live Questions too; Impostor a third of that; GeoFacts up to its bank; a challenge link holds up to 300 answers). Every game has a Category (the `setup.filter` key): regions and themes, or for GeoFacts the fact topic. Name them all's Category (which kind of list) is the game itself, not a rule, so it sits above Start as a full-size `Dropdown`. Out of range shows one red line and Start waits. GeoFacts Difficulty is Easy (two options), Medium (four), Hard (every answer typed: only questions with one clear country or capital) and Mixed (half typed); a challenge link carries it and the topic. A row whose controls don't fit beside the label drops them below it.
- **Filters are a `Dropdown`** (`src/components/Dropdown.tsx`): a box with the current choice and a chevron, opening a list with a tick (optional groups and counts). Never rows of filter chips.
- **Icons over words** where the icon says it on its own (sun/moon/device, flag/map, infinity for unlimited, numbers instead of "All"). The word stays as the screen-reader label.
- Green and red mean right and wrong only. Always with a mark and a word (`AnswerMark`: "Correct" / "Your pick"). Text uses `successText`/`errorText`; fills use `successBg`/`errorBg`.
- No coloured side bars, no per-mode colours, no colour-coded difficulty.
- The one place with many colours: the Neighbours answer map, one colour per neighbour (`MAP_SERIES` in `theme.ts`, no amber, green or red) with a matching dot in the list; tapping a name leaves only that country coloured.
- No emoji anywhere in the UI. Use SVG icons from `src/components/Icons.tsx`.
- No em dashes in user-facing text. Use hyphens or commas.
- No circles in procedurally generated fake flags (impostor mode).

### Colors
- All colours come from `useTheme().colors` (built in `src/utils/theme.ts`). Light and dark are equals.
- Core tokens: `background`, `surface`, `surfaceSecondary`, `line`, `lineControl`, `track`, `text`, `textSecondary`, `textTertiary`, `button`, `onButton`, `buttonEdge`, `accentSoft`, `onAccentSoft`, `accentSoftEdge`, `accentBlock`, `accentBlockBorder`, `accentInk`, `accentText`, `accentMark`, `success`/`successText`/`successBg`, `error`/`errorText`/`errorBg`, `overlay`.
- Older names (`gold`, `goldBright`, `ink`, `border`, `modeRed`...) are role aliases kept so screens map onto the system; prefer the core tokens in new code.

### Component Patterns
- **Press feedback**: every tappable uses `PressableScale` (native-driver spring + light haptic, respects Reduce Motion). Answer buttons pass `haptic={false}` because the answer fires its own correct/wrong haptic.
- **Home**: `BrandHero` (the app icon, big, in amber corner brackets; its flags wave a little each time Home shows, still with Reduce Motion), the name under it, then one big Quick Play (a 10-flag round from the player's weakest region; no settings line under it), Daily Challenge | Play with friends as two secondary buttons with amber icons (Play is the one amber button), Pick a game as one full-width secondary button under them (opens Games), "Your atlas" (a small world map, known countries in amber, learning in half amber, and "X of 197 countries known"; `AtlasMap preview`), then a GeoFacts card, a new fact each time Home comes into view, none repeated until all have shown ("Test me on more facts" after answering). Browse is laid out like Modes: Flags, Facts, Capitals, Neighbours (search and regions shared), with Practise weak flags on top when there are misses. All other modes live in the Modes tab.
- **Icons**: `IconTile` around every mode/section icon.
- **Streak**: `StreakPill` - accent dot, number, "day streak".
- **Answers**: rows with a `lineControl` edge; after answering, tint + coloured edge + `AnswerMark`. The row's mark is the one "Correct"; only typed answers, which have no row, get a line below.
- **Challenge a friend**: playing with friends is playing on your own, then sending the same round. Games is two screens: pick a game (Classic Quiz as one wide card on top, then More games two by two; tapping moves on; Classic Quiz is one wide card with two buttons, Questions and Timed, so Timed Quiz is Classic Quiz picked as Timed and its Rules show a Time limit instead of Lives and Questions; it opens on 3, 2, 1 and the clock starts after, the same `CountIn` live play shows before every flag), then the picked game at the top (tap to change; back returns to the list) with Play (Single player | With friends, the live room; each with a short line under it, "Have a code?" beside it; games that can't be played live have no Play row), then Start straight away, then Set the rules folded to one line of the current settings ("Medium · 3 lives · 10 questions"; tap to open; open on its own while something is out of range). Timed with friends is a race (`racePhaseAt`, `raceStandings`): one 3, 2, 1, then one clock (the Time limit) on every phone; the host deals one deck (`raceDeckSize`), everyone goes through the same flags in the same order at their own speed, sees right or wrong at once and moves on, no waiting and no reveals; most right wins, a tie goes to whoever got there first; the scorecard covers the flags you reached. Live (picked from Play with friends: everyone at once in a live room; Rules are Difficulty for Quiz, Time per question (typed seconds, 15 to start, 3 to 200, sent with the round so every phone keeps the same clock; a bar and "Answers will be revealed in Xs" during each question, and once you have answered "You've answered, just waiting on others"; the room has Start, then Invite | Copy link; once everyone has answered, the host ends the question early on every phone after a short pause (`LIVE_SETTLE_MS`), so the last pick shows before right and wrong), Questions (typed, 10 to start, 1 up to what the region can deal; both typed boxes are `NumberBox`) and Filter where the game has regions; every game: flag rounds for Quiz and Flag Puzzle; capitals; "Which country borders X?" for Neighbors; four flags with a seeded fake for Flag Impostor; GeoFacts as seed + position rebuilt in each phone's language). Each live screen joins the room as the device id plus a per-screen tag, so two tabs are two players; saved stats use the device id. Challenge (sets `hostChallenge`, Results leads with Challenge in amber, Copy link beside it and Play again under them). Every game should be playable with friends: a challenge link carries the round (flags; for Flag Impostor all three real flags per round plus the `seed` that makes the fakes; for GeoFacts just the question count and the `seed`, rebuilt with `generateSeededGeoQuiz` via `src/utils/random.ts`). New challenge modes go at the end of `CHALLENGE_MODES`. Home opens Modes with friends picked; "Have a code?" goes to the Join page, whose one box takes a live PIN or a challenge code. A challenge is a solo round sent on: Results offers Challenge | Copy link (Copy link as in the live room, under New round, the main button: a fresh round with the same settings, never "Beat your score", which reads like a replay) wherever the round can be challenged; Challenge shares the challenge message, Copy link copies the challenge link (a six-letter server code; the long link only offline). Join takes the six-letter code too and fetches the round. A friend's play is saved on the server when Results opens, and their Results shows Everyone who played under the head to head; the sender's Stats fetches every board in one call. Opening a challenge you already played, or your own, shows Everyone who played.
- **Progress**: `ProgressSegments` - one segment per question (empty, current, right, wrong).
- **Leaving a game**: every game screen uses `useGameExit` (`src/hooks/useGameExit.ts`) for both finishing (`finish(results)`) and leaving (`exit`). Leaving with answers asks "End this round?" and then saves and scores what was played (practice out of the questions answered, Daily and friend challenges out of the whole round), and it catches system back. Nothing a player answered is thrown away. Pass `questionTotal` so Results scores out of the round's real size.
- **Name before sharing**: `NameInputModal` closes before it submits on iOS, which won't open the share sheet while a dialog is still closing
- **Questions**: `confirmAction` (`src/utils/confirm.ts`) for any yes/no; `shareMessage` (`src/utils/share.ts`) for any share (copies the link where there is no share sheet).
- **Animated numbers**: `CountUpText` holds its own state so a count-up redraws one line, not the screen.
- **Typed answers**: `checkAnswer` forgives small slips but never another country's name; `suggestCountries` is the one type-ahead.
- **Bottom nav**: accent marker above the active tab.

### Motion
- Native driver for everything that can use it: pass `useNativeDriver: NATIVE_DRIVER` from `src/utils/motion.ts` (native on iOS/Android, JS on web, so the web console stays quiet). 150-250ms, ease-out; springs for press feedback.
- Tabs cross-fade, games push, results fade in (`App.tsx`); all motion off with Reduce Motion (`useReduceMotion`).
- One thing moves at a time. A wrong answer is the red row, the error haptic, then the Learn sheet. No shaking.

## Architecture
- React Native / Expo SDK 58 (iOS, Android, Web)
- Local-first: all data stored via AsyncStorage. Solo play never touches a server
- Live play only: Supabase Realtime (project knowthat.app). Broadcast + presence on a channel per PIN. When a round ends every phone saves its final standings through `public.flagthat_record_game` (first one kept); tables sit in the `flagthat` schema and are only reached through the `flagthat_*` functions (record, my summary, board, forget). Schema changes go in `supabase/migrations/`. Reset data calls `flagthat_forget`. Challenges live there too (`flagthat.challenges` + `challenge_plays`, `src/utils/challengeServer.ts`): sending one saves the round's encoded string under a six-letter code with the sender's play, the link is `flagthat.app/c/CODE`, and every friend's play is saved with it, so nobody sends results back. Offline, the link carries the whole round as before (old long links and /r/ links still work). The client (`src/utils/supabase.ts`) is made on first use, so solo play never connects. Every `flagthat_*` call that takes a player id also sends a per-device secret (`src/utils/playerSecret.ts`); the server keeps its hash in `flagthat.player_keys` (first use claims the id) and refuses a wrong one. The older signatures without `p_secret` stay only until shipped builds have updated, then get dropped. Live broadcasts carry `from`: rounds and early ends count only from the host, answers only from the player they name (`isHostSender`, `acceptAnswer` in `live.ts`; messages with no `from` come from older builds and are taken as before). Any change to what live play sends must update `public/privacy.html`
- Orientation: iPhone is portrait only, iPad turns freely (`ios.infoPlist` in `app.json`; no top-level `orientation`, which would fight it)
- iOS privacy manifest (`app.json`) lists what live play saves: a display name and gameplay content, not linked, not tracking. Keep it in step with `public/privacy.html` and the App Store label
- Navigation: React Navigation native stack with the native header off everywhere (on iOS 26 it floats over the page and hides what sits under it). Pushed screens draw `BackBar` (`src/components/BackBar.tsx`) at the top; tab screens have none. Never switch `headerShown` with `setOptions` after a screen is up: iOS doesn't apply it
- State: local component state + AsyncStorage persistence
- Theme: 3 modes (light/dark/system) via `ThemeContext` + `useTheme()` hook
- i18n: 6 locales (en, fr, es, de, pt-BR, zh) via `t(key)` function from `src/utils/i18n.ts`
- Responsive: `useLayout()` hook provides `contentWidth`, `gameWidth`, `isTablet`, `isDesktop`

## Key Files
- `src/utils/theme.ts` — colors, spacing, typography, font families, `buildButtons()`, `buildNav()`, `shadows`, `layout`
- `src/utils/storage.ts` — all AsyncStorage persistence
- `src/data/factPool/` - curated geography facts in English, one file per category (`extra.ts` holds a second batch). Each has a level (easy, medium, hard, expert), correct option first, countries as codes in `c`
- `src/data/factText/` - translations of every curated fact, one file per locale. `factText.test.ts` fails if a fact is missing in any language
- `src/data/facts.ts` - Fact of the Day, GeoFacts browse and quiz rounds. Difficulty picks the level of fact (`QUIZ_WEIGHTS`: Easy mostly easy and opens on one, Medium about one easy a round and the rest mostly hard, Hard mostly hard and expert), no repeats until a level is used up
- `src/data/generatedQuestions.ts` - quiz questions built from country data (capitals, borders, cities, regions, landlocked, islands), worded by `geofacts.q*` templates
- `src/data/placeNames.ts` - local names for capitals and cities (Munich is München in German); Chinese lists every place
- `src/utils/gameEngine.ts` — question generation, scoring, daily challenge
- `src/utils/feedback.ts` — sound and haptics with runtime toggles
- `src/utils/i18n.ts` — translation system, `t(key)` with interpolation
- `src/utils/useLayout.ts` — responsive breakpoints hook
- `src/utils/notifications.ts` — daily reminder scheduling (`notifications.web.ts` is the no-op web twin)
- `src/utils/challengeCode.ts` — URL-safe challenge encoding/decoding; `serverCodeOf` reads a six-letter server code from a code or link
- `src/utils/challengeServer.ts` - challenges on the server: create, fetch a round, post a play, boards for many codes at once
- `src/utils/challengeSend.ts` - sending and recording a challenge (server code or long link, history entries, posting a friend's play and fetching the board); used by GeoFacts. A friend's play that fails to post is queued in storage and resent when Stats opens
- `src/utils/linking.ts` - deep link config for /c/, /r/, /l/ and /d/ links (unit tested)
- `src/components/StatsModals.tsx` - a challenge on Stats: the game and date, everyone who played best first (or your score once and "Waiting for a friend"), each question with its flag and your marks (and your friend's when there is one), and Send
- `src/utils/config.ts` — app domain, game constants, challenge limits
- `src/utils/levels.ts` — 10-level progression system with requirement types and evaluation
- `src/utils/gameHelpers.ts` — helper functions (countCorrect, countWrong, calculateProgress)
- `src/hooks/useGameAnimations.ts` — shared game animation hook (fade, streak spring)
- `src/hooks/useCountdown.ts` — countdown timer hook for timed game modes
- `src/hooks/useKeyShortcuts.ts` - base web keyboard hook. Only the screen in front hears keys, and keys pause while a dialog is open
- `src/hooks/useGameControls.ts` - shared game controls: 1-9/A-I pick, Enter/Space continue, swipe left continues
- `src/hooks/useSwipe.ts` - swipe gestures on any View (PanResponder). Native always, web on touch screens only
- `src/hooks/useNavTabs.ts` - `useNavTabs()` for BottomNav, `useTabGestures(tab)` for swipe and arrow-key tab switching
- `src/utils/shortcuts.ts` - pure key and swipe helpers (unit tested)
- `src/utils/webInput.ts` - web pointer detection, dialog detection, arrow-key focus movement
- `src/components/ShortcutsHelp.tsx` - shortcuts and gestures sheet. Opens with `?` or from Settings
- `src/components/Icons.tsx` — all SVG icons (no emoji)
- `src/components/BottomNav.tsx` — shared bottom navigation
- `src/components/ScreenContainer.tsx` — max-width wrapper for responsive layout
- `src/components/SegBtn.tsx` — segmented button component
- `src/components/ConfigRow.tsx` — settings row with label + controls
- `src/components/FlagImage.tsx` — flag image display. Uses bundled flags from `src/data/flagAssets.ts` (images in `assets/flags/`); the CDN is only a backup. Flags drawn up to 160px wide (lists, grids, Browse) use the 320px copies in `assets/flags-small/` (`python3 scripts/make-flag-thumbs.py`, then `node scripts/generate-flag-assets.js`), since decoding dozens of 800px flags ran phones out of memory; long flag lists are windowed
- `src/components/MapImage.tsx` - country on a world map for Map mode and Neighbours, drawn from bundled outlines (no map service)
- `src/components/AtlasMap.tsx` + `src/screens/AtlasScreen.tsx` - the atlas as a map, countries tinted by how well they're known; region chips, then Keep learning (every flag in the picked region, or all). The map is a picture with one touch layer over it: a tap finds the country with `countryAt` (`worldMap.ts`, from the outlines), a drag moves, a pinch zooms (one redraw a frame). Never give each country its own touch target: 196 of them froze phones. Countries are memoised shapes with the hairline on their group, so moving only changes the view; the page is one windowed list, so a legend group of 197 draws a screenful of rows at a time
- `src/screens/CountryScreen.tsx` - one country to study from: flag, map, capital, population (`countryPopulation.ts`, the UN's 2026 figure from World Population Prospects 2024, three figures), the five largest cities (`countryLargestCities.ts`, city proper, biggest first; every name also in `placeNames.ts`), neighbours (each opens its own page) and every curated fact about it (`countryFacts.ts`: the fact's flag, its answer, or a country or capital its English text names, longest name first so Niger never matches Nigeria; one fact can sit under several countries). Opens from the Atlas list and detail card and from every Browse flag and row. `formatPopulation` (`src/utils/population.ts`) says 1.4 billion, 66.5 million, or 14.2亿 and 6650万
- `src/data/worldShapes.ts` (generated by `npm run map`) + `src/utils/worldMap.ts` - country outlines and view helpers
- `src/components/BrandMark.tsx` - the app icon drawn live (same geometry as `scripts/generate-brand-assets.js`, keep in step) so its flags can wave; `BrandHero.tsx` frames it on Home
- `src/components/CornerFrame.tsx` - the amber corner brackets: around the icon on Home (`BrandHero`) and around a GeoFacts question that has no flag (no topic icon there)
- `src/components/ModeRow.tsx` - icon tile + title + line + chevron row (Daily, Challenge, Browse study)
- `src/utils/live.ts` - live play: PINs, dealing a round, the shared clock (`phaseAt`), points, standings (unit tested)
- `src/hooks/useLiveRoom.ts` - one live room: presence (who's in), the host's round, answers, catching up late joiners
- `src/screens/LiveScreen.tsx` - name, lobby (big PIN, Start, then Invite | Copy link), then for every flag 3, 2, 1 (with "Question X of Y"), the flag ("You've answered, just waiting on others" once you have), and the reveal with standings; then final standings, with "X% right" under them that opens your scorecard (each question, the answer, what you said). Link: flagthat.app/l/PIN. Players are in the room while still typing their name (shown as Joining); Start waits until everyone is in and there are at least `LIVE_MIN_PLAYERS`
- `src/utils/dailyBoard.ts` + `src/components/DailyBoard.tsx` - Today's board on Daily Results, for everyone. Nothing is sent until the player taps Post my score (`flagthat_daily_post`, first post of the day counts; `flagthat_daily_board` gives the top ten plus your row). Names are generated (animal + number, stored as `otter-42`, shown in each language), never typed; the animal list is kept in step with the migration by a test
- Stats, Daily Challenge: one row per day played (day, score, time; Today opens its results). Only a day a friend also played opens out into a leaderboard titled with the day. A name that is already "You" gets no "(You)"
- `src/utils/liveStats.ts` + `src/components/FriendsBoard.tsx` - saved live games and the Friends board on Stats (games, average place, wins, % right, time to right and wrong answers, head to head per friend). Only fetched once the player has played live
- `src/utils/neighborPool.ts` - which countries a Neighbours round can use per region
- `src/utils/listGame.ts` + `src/screens/ListGameScreen.tsx` - Name them all: one list (countries or capitals starting with a letter, borders of a country, most neighbours, landlocked or island countries in a region, built from country data; official languages and groups, alliances and currencies from the hand-kept `LIST_LANGUAGES` and `LIST_GROUPS`, clear-cut cases only, new entries at the end since a list's code is its place), 3 to 25 answers, typed from memory. A name counts once spelled out (unless a longer name could follow, like Niger and Nigeria), Enter forgives a slip. A challenge link carries the list's code as `seed` and the answers as flags; not live yet
- `src/components/GameTopBar.tsx` — game screen header with score, streak, progress
- `src/components/PageHeader.tsx` — screen title and subtitle header
- `src/components/ErrorBoundary.tsx` — error boundary wrapper for crash recovery
- `src/components/StreakPill.tsx` - day streak pill (accent dot, number, "day streak"), used on Home and Stats
- `src/components/Wordmark.tsx` - icon mark + flag**that** wordmark
- `src/components/PressableScale.tsx` - the one pressable: spring + haptic + Reduce Motion
- `src/components/IconTile.tsx` - pale amber icon tile with near-black glyph
- `src/components/AnswerMark.tsx` - check/cross + "Correct"/"Your pick" label on revealed answers
- `src/components/CountIn.tsx` - 3, 2, 1 (`COUNT_IN_SECONDS`) before Timed Quiz and before every live flag
- `src/components/ProgressSegments.tsx` - per-question progress segments
- `src/hooks/useReduceMotion.ts` - Reduce Motion state for animations
- `src/utils/atlas.ts` - per-region mastery and the weakest region (unit tested)
- `src/utils/color.ts` - contrast maths used to derive the palette from `brand.json`
- `brand.json` + `scripts/generate-brand-assets.js` (`npm run brand`) - brand colour and generated icons
- `src/components/LearnCard.tsx` - after a miss: picked flag next to the answer, waits for "Got it"; the miss that loses the last life always shows it, and Results follows "Got it". A round that ended out of lives still sends the whole round as a challenge (flags never reached count as missed)
- Flag Impostor results: each `GameResult` carries the round's fake (`question.fake`), so the Results review shows the fake flag as the answer ("Fake flag") and the real flag picked as "You said"
- `src/components/ReminderPrompt.tsx` - one-time daily reminder offer after a good round
- `src/contexts/ThemeContext.tsx` — theme provider with light/dark/system support

## Conventions
- DRY: shared components in `src/components/`, shared logic in `src/utils/`
- BottomNav on all non-game screens (Home, Stats, Settings, Browse, Results, GameSetup)
- All screens use SafeAreaView with `colors.background`
- Game screens have Exit button + no bottom nav
- TypeScript strict mode, no `any` types. `noUnusedLocals` and `noUnusedParameters` are on, so dead imports, variables and parameters fail the typecheck (prefix a parameter with `_` only when a signature requires it)
- Platform-only code uses a `.web.ts` twin (e.g. `notifications.web.ts`) rather than loading a native module on web
- Zero warnings: `npx tsc --noEmit`, `npx jest`, `npm ci` and the web build's browser console must all be clean
- Readability is tested: `src/utils/__tests__/color.test.ts` checks every text colour on every ground it is drawn on. Putting text on a new ground means adding it there.
- Locale rules are tested (`src/locales/__tests__/locales.test.ts`): every key in every language, placeholders kept, no em dashes, emoji, exclamation marks or all-caps words.

### Styling
- Spacing, padding, margins and gaps use `spacing` tokens (4px grid). No hand-typed numbers.
- Borders are 1px. Circles use `borderRadius.full`.
- Copy: fewest words that work. Plain words ("use", not "utilize"). Buttons are one or two words.
- Every screen defines a `createStyles(colors: ThemeColors)` function returning `StyleSheet.create({...})`
- Styles are memoized in component: `const styles = useMemo(() => createStyles(colors), [colors])`
- Buttons use `buildButtons(colors)` from theme.ts: `btn.primary`, `btn.primaryText`, `btn.secondary`, `btn.secondaryText`
- Navigation buttons use `buildNav(colors)` from theme.ts

### Layout Patterns
- 2-column rows: `flexDirection: 'row'` + `gap: spacing.sm` container, children get `flex: 1`
- 3-column rows: same pattern (e.g. difficulty grid, theme options)
- Wrap grids: `flexDirection: 'row'` + `flexWrap: 'wrap'` + `gap: spacing.sm`

### i18n
- All user-facing text must use `t(key)` - never hardcode strings
- Translation keys defined in `src/locales/en.ts`, other locales in same directory
- Interpolation: `t('results.score', { correct: 5, total: 10 })`
- **Every new or changed translation key must be added to ALL 6 locale files** (en, fr, es, de, pt-BR, zh). Never add a key to en.ts without adding the corresponding translation to every other locale.
- After any change involving user-facing text, verify that no English strings leak through when switching languages. Treat untranslated strings as bugs.

### Dynamic and Reusable Components
- All new UI should be dynamic and data-driven. Avoid hardcoding values, labels, or lists that could change.
- Before creating new components, check if an existing component in `src/components/` can be reused or extended.
- When adding new features, review surrounding code for opportunities to extract reusable components or shared utilities.
- Prefer configuration and props over duplication. If the same UI pattern appears more than once, extract it into a shared component.

### Accessibility
- All interactive elements need `accessibilityRole="button"` and `accessibilityLabel={t(...)}`
- Selection state: `accessibilityState={{ selected: isActive }}`
- Tab bars use `accessibilityRole="tablist"` / `"tab"`

### Keyboard and Gestures
- Game screens call `useGameControls` and spread its handlers on the root view. Esc and arrow keys come from `GameTopBar`
- Tab screens (Home, Modes, Stats, Browse, Settings) spread `useTabGestures(tab)` on the root view
- New shortcuts or gestures go in the `ShortcutsHelp` lists too

### Sound and Haptics
- Import helpers from `src/utils/feedback.ts`: `hapticTap()`, `hapticSelect()`, `hapticCorrect()`, `hapticWrong()`
- `PressableScale` already taps on press; repeated taps within 120ms count as one
- `hapticSelect()` for toggles and segment changes; correct/wrong haptics for answers
- Haptics are on by default; sound/haptic toggles are runtime-configurable via settings

### Testing
- Jest for unit tests, test files in `__tests__/` directories
- Run with `npx jest`
