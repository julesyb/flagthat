# flagthat - Development Guidelines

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
- No gradients, no drop shadows.
- Every flag sits in a 1px `flagEdge` hairline at its true shape (`FlagImage`), so black or white stripes keep an edge on a ground of the same colour.
- Borders are 1px. `line` for decoration, `lineControl` for anything tappable. In dark mode `lineControl` is kept quiet on purpose; every tappable also carries its own label.
- No large amber slabs. The Results score sits on the normal card with a 1px amber outline (`accentMark`), number in `text` at hero size (64). Small accent marks (`accentMark`, `accentText`) for the streak and the active tab.
- Icons for modes, sections and actions sit in an `IconTile`: soft amber tile (pale amber with near-black glyph in light mode, deep amber tint with amber glyph in dark mode). `muted` for done or unavailable items.
- Primary buttons are full amber (`btn.primary`: `button` fill, `onButton` text, `buttonEdge` edge). Everything else is `btn.secondary`.
- Soft amber (`accentSoft`, `onAccentSoft`, `accentSoftEdge`) is for icon tiles, fact tiles and selected chips, segments and tabs: pale amber in light mode, a deep amber tint in dark mode (pale yellow glares on black). Both are derived from `brand.json`.
- **One control system.** `buildButtons(colors)` defines every control: `primary`, `secondary`, `disabled`/`disabledText`, `choice`/`choiceOn`/`choiceText`/`choiceTextOn` (small selectable controls) and `card`/`cardOn` (option cards and a live answer once picked: the whole card fills with soft amber and takes an amber edge, so a pick reads at a glance). Never hand-build a button, chip or selected state, and never fade a control with opacity: disabled things use `btn.disabled` and stay readable.
- **`SegBtn` is the one selectable control** (segments and chips, `variant="chip"`, optional `sublabel`, `leading`, `icon`). Settings rows (Games Rules) use small `variant="compact"` segments inside one thin `SegTrack`, right of the label, with a `compact` `Dropdown`. Lists of options with a tick (language) are the one exception.
- **Solo Rules are typed**: Lives in a `NumberBox` (3 to start, 1 to 99, or the infinity toggle) and Questions (10 to start, up to what the filter has, or All beside the box so nobody needs to know the count; live Questions too; Impostor a third of that; GeoFacts up to its bank; a challenge link holds up to 300 answers). Every game has a Category (the `setup.filter` key): regions and themes, or for GeoFacts the fact topic. Name them all's Category (which kind of list) is the game itself, not a rule, so it sits above Start as a full-size `Dropdown`. Out of range shows one red line and Start waits. GeoFacts Difficulty is Easy (two options), Medium (four), Hard (every answer typed: only questions with one clear country or capital) and Mixed (half typed); a challenge link carries it and the topic. A row whose controls don't fit beside the label drops them below it.
- **Filters are a `Dropdown`** (with no category picked the first option is Countries, never "All", and it shows in the folded rules) (`src/components/Dropdown.tsx`): a box with the current choice and a chevron, opening a list with a tick (optional groups and counts). Never rows of filter chips; the Atlas region chips, which sit over the map they filter, are the one exception.
- **Icons over words** where the icon says it on its own (sun/moon/device, flag/map, infinity for unlimited, numbers instead of "All"). The word stays as the screen-reader label.
- Green and red mean right and wrong only. Always with a mark and a word (`AnswerMark`: "Correct" / "Your pick"). Text uses `successText`/`errorText`; fills use `successBg`/`errorBg`.
- No coloured side bars, no per-mode colours, no colour-coded difficulty.
- The one place with many colours: the Neighbours answer map, one colour per neighbour (`MAP_SERIES` in `theme.ts`, no amber, green or red; filled at a light tint with its edge in full colour) with a matching dot in the list; the country asked about is solid amber with a thin outline and its name in small plain text on the map, never in a tag (`countryLabel`), since amber alone doesn't say which it is; tapping a name leaves only that country coloured. After submitting, the map and that one list take the question's place: every neighbour with Correct or Missed, then wrong picks with Not a neighbor.
- No emoji anywhere in the UI. Use SVG icons from `src/components/Icons.tsx`.
- No em dashes in user-facing text. Use hyphens or commas.
- No circles in procedurally generated fake flags (impostor mode), and no fake that reads as a hate symbol (`offensiveFlag` in `fakeFlags.ts`).
- Nobody types a name anywhere: live rooms, challenges and Daily shares all use the phone's made-up name (`getBoardName`), shown with `playerLabel` (`playerNames.ts`; `boardNames.ts` makes them and loads no translations, so storage can use it), which also turns any old typed name into a made-up one.
- Countries: the UN's 193 members and 2 observer states (195). Disputed places (`src/data/disputed.ts`): follow the UN, and no question or fact about a place whose status, capital or borders are disputed. Taiwan and Kosovo are not in the game (blank on the map, like Northern Cyprus and Somaliland); Crimea is drawn as Ukraine (`build-world-map.mjs` moves it, since Natural Earth has it as Russia); Palestine's flag can still come up in flag rounds. Where am I? never asks the shape of a country whose outline is disputed (`DISPUTED_OUTLINES`); those countries are still on its map.
- More flags (`src/data/extraFlags.ts`): territories, US states, Canada, the UK nations with the Crown Dependencies, Australia, Germany, Switzerland (cantons, square) and Cities, each a Category of type `set`. Solo Classic Quiz (Questions and Timed), Flag Puzzle and Describe it only: no map, no live, no challenge link, and never in Quick Play, Daily, the atlas, weak flags or Country pages (`getFlagById` and `getAllFlags` stay the 195). In Browse they sit under More flags in the Flags filter. Territories follow the disputed rule too (no Falklands, Gibraltar, Mayotte, Western Sahara, New Caledonia), and Northern Ireland has no agreed flag. Cities only where the city's flag is its own (no Vienna, whose flag is Austria's; no Milan, England's; no Warsaw, the same as Prague's). A name never repeats a country's (`Georgia (US)`; typing Georgia is enough there)

### Colors
- All colours come from `useTheme().colors` (built in `src/utils/theme.ts`). Light and dark are equals.
- Core tokens: `background`, `surface`, `surfaceSecondary`, `line`, `lineControl`, `track`, `text`, `textSecondary`, `textTertiary`, `button`, `onButton`, `buttonEdge`, `accentSoft`, `onAccentSoft`, `accentSoftEdge`, `accentBlock`, `accentInk`, `accentText`, `accentMark`, `success`/`successText`/`successBg`, `error`/`errorText`/`errorBg`, `overlay`.
- Older names (`gold`, `goldBright`, `ink`, `border`, `modeRed`...) are role aliases kept so screens map onto the system; prefer the core tokens in new code.

### Component Patterns
- **Press feedback**: every tappable uses `PressableScale` (native-driver spring + light haptic, respects Reduce Motion). Answer buttons pass `haptic={false}` because the answer fires its own correct/wrong haptic.
- **Home**: `BrandHero` (the app icon, big, in amber corner brackets; its flags wave a little each time Home shows, still with Reduce Motion), the name under it, then one big Quick Play (a 10-flag Medium round from the player's weakest region), Daily Challenge | Play with friends as two secondary buttons with amber icons (once today's Daily is played, its button becomes Leaderboard), Pick a game as one full-width secondary button (opens Games), "Your atlas" (`AtlasMap preview`: known countries in amber, learning in half amber, "X of 195 countries known"), then a GeoFacts card: a new fact each time Home comes into view, none repeated until all have shown, "Test me on more facts" after answering. On the website only, Apple's "Download on the App Store" badge sits last (`AppStoreBadge.web.tsx`, artwork unchanged in `public/app-store-badge.svg`, link in `APP_STORE_URL`; hidden on Android). On iOS and the website, Settings has Review this app under Support, which opens the App Store's review form (`APP_STORE_REVIEW_URL`; hidden on Android).
- **Browse**: Flags, Facts, Capitals, Neighbours (search and regions shared), with Practice weak flags on top when there are misses. The Facts list is `BrowseView`, exported from `GeoFactsScreen.tsx`.
- **Names**: the Games tab is the `Modes` tab id, the `GameSetup` route and the label "Games".
- **Answers**: rows with a `lineControl` edge; after answering, tint + coloured edge + `AnswerMark`. The row's mark is the one "Correct"; only typed answers, which have no row, get a line below.
- **Games**: two screens. First pick a game: each card is a small picture of what the game asks (`GamePicture`: two real flags and one of the app's own fakes for Flag Impostor, a country between two it borders for Neighbors) and its name, no icon and no description. Classic Quiz is one wide card with two buttons, Questions and Timed (Timed Quiz is Classic Quiz picked as Timed: its Rules show a Time limit instead of Lives and Questions, and it opens on `CountIn`), then More games two by two. Then the picked game at the top: its name, then the same picture big inside the logo's corner brackets (`GameHero`: its flags a little askew, Classic Quiz a small pile of flags; it settles with one small bounce when a game is picked, then drifts slowly; still with Reduce Motion) and one line on what it asks (tap to change; back returns to the list), one settings card (Play as a compact Single player | With friends segment, for games that can be played live; then Set the rules folded to one line of the current settings, "3 lives · 10 questions", which opens its rows in the same card and opens on its own while something is out of range), Start, then "Have a code?" under it. Home's Play with friends opens Games with With friends picked. "Have a code?" opens Join, whose one box takes a live PIN or a six-letter challenge code.
- **Live** (With friends): everyone in one room (`LiveScreen`, below). Rules: Difficulty for Quiz; Time per question (`NumberBox`, 15 to start, 3 to 200 seconds, sent with the round so every phone keeps the same clock); Questions (`NumberBox`, 10 to start, up to what the region can deal); Filter where the game has regions. Every game deals a live round: flag rounds for Quiz and Flag Puzzle, capitals, "Which country borders X?" for Neighbors, four flags with a seeded fake for Flag Impostor, GeoFacts as question id + seed + position, built in each phone's language and drawn from the host's history. Once everyone has answered, the host ends the question on every phone after `LIVE_SETTLE_MS`, so the last pick shows before right and wrong. The gap between flags (`LIVE_PACE`: the answer, then a short count-in) is sent with the round; a room with an older build in it, which doesn't say `paced` in its presence, keeps to `LIVE_PACE_OLD` so every phone stays on the same flag. Each live screen joins as the device id plus a per-screen tag, so two tabs are two players.
- **Race** (Timed with friends; `racePhaseAt`, `raceStandings`, `raceDeckSize`): one 3, 2, 1, then one clock on every phone. The host deals one deck; everyone plays the same flags in the same order at their own speed, sees right or wrong at once and moves on. Most right wins; a tie goes to whoever got there first. The scorecard covers the flags you reached.
- **Challenge**: a solo round sent on. Results offers New round (the main button: a fresh round with the same settings, never "Beat your score"), with Challenge | Copy link under it wherever the round can be challenged; a round started as a challenge (`hostChallenge`) leads with Challenge in amber. Results closes with an X (`BackBar close`) to Home. Challenge shares the message, Copy link copies the link: `flagthat.app/c/CODE` with a six-letter server code, or offline the long link holding the whole round. The link carries the round: flags; for Flag Impostor all three real flags per round plus the `seed` for the fakes; for GeoFacts each question's key (`geoKeyOf`, five letters, unique across the bank, tested), which are typed for Mixed, and the `seed` every phone builds each question with (`buildGeoRound`), so phones on different versions still ask the same questions, and a phone missing one says to update (older links with only a count and seed still go through `generateSeededGeoQuiz`). A friend's play is saved on the server when their Results opens, and Results shows Everyone who played under the head to head; the sender's Stats fetches every board in one call. Only an offline (long link) challenge shows "Send results back". New challenge modes go at the end of `CHALLENGE_MODES`.
- **Progress**: `ProgressSegments` - one segment per question (empty, current, right, wrong).
- **Leaving a game**: every game screen except GeoFacts uses `useGameExit` (`src/hooks/useGameExit.ts`) for both finishing (`finish(results)`) and leaving (`exit`). Leaving with answers asks "End this round?", then saves and scores what was played (practice out of the questions answered, Daily and friend challenges out of the whole round), and it catches system back. Pass `questionTotal` so Results scores out of the round's real size. GeoFacts has its own leave prompt and its own end view (score, review, Challenge | Copy link) instead of Results.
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
- Local-first: everything a player does is stored with AsyncStorage. Solo play never touches a server (a finished Daily posts its score unless Post Daily scores is off), and the Supabase client (`src/utils/supabase.ts`) is only made on first use
- Server: Supabase (project knowthat.app), for three things only. Tables sit in the `flagthat` schema and are reached only through the `public.flagthat_*` functions; schema changes go in `supabase/migrations/`.
  - Live play: Realtime broadcast + presence on a channel per PIN. Nothing from a live game is saved. Broadcasts carry `from`: rounds and early ends count only from the host, answers only from the player they name (`isHostSender`, `acceptAnswer` in `live.ts`; a message with no `from` counts for nothing, and answers a host relays with a round are checked the same way). The host can remove a player (`removePlayer` in `useLiveRoom`, `acceptRemovals` in `live.ts`): the removal names the device, not the screen, every phone drops it from the room and the standings, and the host repeats the list to anyone who joins, so the same phone can't come back in with the PIN. A removal with no `from` counts for nothing.
  - Challenges (`flagthat.challenges` + `challenge_plays`, `src/utils/challengeServer.ts`): sending one saves the round's encoded string under a six-letter code with the sender's play, and every friend's play is saved with it, so nobody sends results back. Old long links and /r/ links still work.
  - The Daily Challenge leaderboard (`flagthat.daily_scores`, `src/utils/dailyBoard.ts`).
  - Player keys: every call that takes a player id also sends a per-device secret (`src/utils/playerSecret.ts`); the server keeps its hash in `flagthat.player_keys` (the first call that saves something claims the id; looking at a board or forgetting never does) and refuses a wrong one. Reset data calls `flagthat_forget`, which also drops the key.
  - Fair play: a Daily score or challenge play faster than `MIN_MS_PER_RIGHT` per right answer is saved with `hidden` and shown only to the player who sent it (no error, so nothing to tune a script against). A challenge play's marks must match its count of right answers and fit the round, or it is refused as `bad results`. Old scores, old challenges and keys that never saved anything are cleared daily by pg_cron (`flagthat.tidy`).
  - Calls: every server call goes through `callServer` (`src/utils/server.ts`): the one list of function names, a timeout (`SERVER_TIMEOUT_MS`), and the player id with its secret added for any call made as a player. A lasting refusal throws `ServerRefusal`, and `offlineSync` drops that item instead of resending it; a lost connection or a busy server keeps it queued. The secret is only used once saved, and a failed read never replaces it. Limits both sides hold (name length, code letters and length, most answers in a challenge) live in `config.ts`, and `serverLimits.test.ts` fails if they drift from the migrations.
  - A friend's challenge play counts only out of the sender's round size.
  - Any change to what is sent or saved must update `public/privacy.html`, the iOS privacy manifest and the App Store label
- Orientation: iPhone is portrait only, iPad turns freely (`ios.infoPlist` in `app.json`; no top-level `orientation`, which would fight it). Android phones are portrait only too, through `plugins/withAndroidPortrait.js`; Android 16 and later let tablets turn anyway
- Android permissions: libraries ask for more than the app uses, so `blockedPermissions` in `app.json` takes those out. A new library means checking what it adds. Typing screens use `KeyboardAvoidingView behavior="padding"` on every platform, since Android draws edge to edge and doesn't shrink the page for the keyboard
- Google Play: `docs/google-play.md` goes step by step; pictures come from `store-screenshots.mjs`, `store-promo.mjs` (`android-phone`, `android-tablet`) and `store-feature.mjs`
- iOS privacy manifest (`app.json`) lists what challenges and Daily posts save: a display name and gameplay content, not linked, not tracking. Keep it in step with `public/privacy.html` and the App Store label (`docs/app-store-connect.md`)
- Navigation: React Navigation native stack with the native header off everywhere (on iOS 26 it floats over the page and hides what sits under it). Pushed screens draw `BackBar` (`src/components/BackBar.tsx`) at the top; tab screens have none. Never switch `headerShown` with `setOptions` after a screen is up: iOS doesn't apply it
- State: local component state + AsyncStorage persistence
- Theme: 3 modes (light/dark/system) via `ThemeContext` + `useTheme()` hook
- i18n: 6 locales (en, fr, es, de, pt-BR, zh) via `t(key)` function from `src/utils/i18n.ts`
- Responsive: `useLayout()` hook provides `contentWidth`, `gameWidth`, `isTablet`, `isDesktop`

## Key Files
- `src/utils/theme.ts` - colors, spacing, typography, font families, `buildButtons()`, `buildNav()`, `layout`
- `src/utils/storage.ts` - all AsyncStorage persistence
- No repeats: flag rounds rotate through `selectFlagsForGame` (last shown per flag). Every other game keeps what it asked on the phone with `recordAsked` / `getAskedSync` (GeoFacts questions, Name them all lists, Where am I? shapes and cities, Describe it flags) and deals with `freshFirst` (`src/utils/random.ts`): never asked first, then the older half of what was, so nothing comes back until the rest has had its turn, across launches too. A new game picks its own `AskedGame` key
- `src/data/factPool/` - curated geography facts in English, one file per category (`extra.ts` holds a second batch, `fun.ts` a third of surprising ones). Each has a level (easy, medium, hard, expert), correct option first, countries as codes in `c`
- `src/data/factText/` - translations of every curated fact, one file per locale. `factText.test.ts` fails if a fact is missing in any language
- `src/data/facts.ts` - the Home fact card, the Facts list in Browse, and GeoFacts quiz rounds (the GeoFacts screen is only the quiz). Difficulty picks the level of fact (`QUIZ_WEIGHTS`: Easy mostly easy and opens on one, Medium about one easy a round and the rest mostly hard, Hard mostly hard and expert), no repeat while any question the difficulty can ask is still new (saved on the phone, a friend's challenge counts as seen)
- `src/data/extraFlags.ts` - flags beyond the 195 countries (territories, US states, Canada, UK nations, Australia, Germany, Switzerland, cities) with their names in every language; images from Wikimedia Commons, current flags (Mississippi 2021, Utah and Minnesota 2024)
- `src/data/generatedQuestions.ts` - quiz questions built from country data (capitals, borders, cities, regions, landlocked, islands), worded by `geofacts.q*` templates
- `src/data/placeNames.ts` - local names for capitals and cities (Munich is München in German); Chinese lists every place
- `src/utils/gameEngine.ts` - question generation, scoring, daily challenge
- `src/utils/feedback.ts` - sound and haptics with runtime toggles
- `src/utils/i18n.ts` - translation system, `t(key)` with interpolation
- `src/utils/useLayout.ts` - responsive breakpoints hook
- `src/utils/notifications.ts` - daily reminder scheduling (`notifications.web.ts` is the no-op web twin)
- `src/utils/challengeCode.ts` - URL-safe challenge encoding/decoding; `serverCodeOf` reads a six-letter server code from a code or link
- `src/utils/challengeServer.ts` - challenges on the server: create, fetch a round, post a play, boards for many codes at once
- `src/utils/server.ts` - `callServer`, the one way the app calls a `flagthat_*` function
- `src/utils/challengeSend.ts` - sending and recording a challenge (server code or long link, history entries, posting a friend's play and fetching the board); used by GeoFacts. A friend's play that fails to post is queued in storage and resent when Stats opens
- `src/utils/linking.ts` - deep link config for /c/, /r/, /l/ and /d/ links (unit tested)
- `src/components/StatsModals.tsx` - a challenge on Stats: the game and date, everyone who played best first (or your score once and "Waiting for a friend"), each question with its flag and your marks (and your friend's when there is one), and Send
- `src/utils/config.ts` - app domain, game constants, challenge limits
- `src/utils/gameHelpers.ts` - helper functions (countCorrect, countWrong, calculateProgress, and `asksCapital` / `capitalAnswer`: a review names the capital that was asked for, "Roseau, Dominica")
- `src/hooks/useGameAnimations.ts` - shared game animation hook (fade, streak spring)
- `src/hooks/useCountdown.ts` - countdown timer hook for timed game modes
- `src/hooks/useKeyShortcuts.ts` - base web keyboard hook. Only the screen in front hears keys, and keys pause while a dialog is open
- `src/hooks/useGameControls.ts` - shared game controls: 1-9 or A-I pick (more letters past nine), Enter/Space continue, swipe left continues
- `src/hooks/useSwipe.ts` - swipe gestures on any View (PanResponder). Native always, web on touch screens only
- `src/hooks/useNavTabs.ts` - `useNavTabs()` for BottomNav, `useTabGestures(tab)` for swipe and arrow-key tab switching
- `src/utils/shortcuts.ts` - pure key and swipe helpers (unit tested)
- `src/utils/webInput.ts` - web pointer detection, dialog detection, arrow-key focus movement
- `src/components/ShortcutsHelp.tsx` - shortcuts and gestures sheet. Opens with `?` or from Settings
- `src/components/Icons.tsx` - all SVG icons (no emoji)
- `src/components/BottomNav.tsx` - shared bottom navigation
- `src/components/ScreenContainer.tsx` - max-width wrapper for responsive layout
- `src/components/SegBtn.tsx` - segmented button component
- `src/components/ConfigRow.tsx` - settings row with label + controls
- `src/components/FlagImage.tsx` - flag image display. Uses bundled flags from `src/data/flagAssets.ts` (images in `assets/flags/`); the CDN is only a backup. Flags drawn up to 160px wide (lists, grids, Browse) use the 320px copies in `assets/flags-small/` (`python3 scripts/make-flag-thumbs.py`, then `node scripts/generate-flag-assets.js`), since decoding dozens of 800px flags ran phones out of memory; long flag lists are windowed
- `src/components/MapImage.tsx` - country on a world map for Map mode and Neighbours, drawn from bundled outlines (no map service)
- `src/components/AtlasMap.tsx` + `src/screens/AtlasScreen.tsx` - the atlas as a map, countries tinted by how well they're known; region chips, then Keep learning (every flag in the picked region, or all). The map is a picture with one touch layer over it: a tap finds the country with `countryAt` (`worldMap.ts`, from the outlines), a drag moves, a pinch zooms about the fingers, up to 24 times (one redraw a frame). Never give each country its own touch target: 196 of them froze phones. Countries are memoised shapes with the hairline on their group, so moving only changes the view; the page is one windowed list, so a legend group of 195 draws a screenful of rows at a time
- `src/screens/CountryScreen.tsx` - one country to study from: flag, map, capital, population (`countryPopulation.ts`, the UN's 2026 figure from World Population Prospects 2024, three figures), the five largest cities (`countryLargestCities.ts`, city proper, biggest first; every name also in `placeNames.ts`), and its neighbours (each opens its own page). Opens from the Atlas list and detail card and from every Browse flag and row. `formatPopulation` (`src/utils/population.ts`) says 1.4 billion, 66.5 million, or 14.2亿 and 6650万
- `src/data/worldShapes.ts` (generated by `npm run map`) + `src/utils/worldMap.ts` - country outlines and view helpers; `worldMap.ts` also turns latitude and longitude into map points and back (`latLngToMap`, `mapToLatLng`, the map script's own projection), measures distance in km, and gives a country's picture on its own (`outlineOf`: the main part and what lies near it, so French Guiana doesn't shrink France)
- `src/hooks/useMapView.ts` - drag, pinch, wheel and tap on a map picture, shared by `AtlasMap` and `GuessMap`
- `src/components/BrandMark.tsx` - the app icon drawn live (same geometry as `scripts/generate-brand-assets.js`, keep in step) so its flags can wave; `BrandHero.tsx` frames it on Home
- `src/components/CornerFrame.tsx` - the amber corner brackets: around the icon on Home (`BrandHero`) and around a GeoFacts question that has no flag (no topic icon there)
- `src/components/ModeRow.tsx` - icon tile + title + line + chevron row (Browse study rows); its `ModeItem` type is shared with Home's buttons
- `src/utils/live.ts` - live play: PINs, dealing a round, the shared clock (`phaseAt`, `livePhaseOf`), points, standings (unit tested). `LiveScreen` reads the clock every 100ms but redraws only when `phaseKey` changes (the phase, the flag, the whole seconds); the timer bar is its own component with its own tick
- `src/hooks/useLiveRoom.ts` - one live room: presence (who's in), the host's round, answers, catching up late joiners
- `src/screens/LiveScreen.tsx` - lobby (big PIN, Start, then Invite | Copy link), then 3, 2, 1 (with "Question X of Y"), the flag ("You've answered, just waiting on others" once you have), the answer, and a 2, 1 to the next flag, with the standings so far under it once, halfway through (`isHalfway`, not in a race); then final standings, with "X% right" under them over your scorecard, open to start (`liveCards`: each question with its flag, the answer, what you said, your time, Fastest when you beat everyone else who was right, and your points). Link: flagthat.app/l/PIN, in any case (`livePinFrom`). Nobody types a name: each player shows under a made-up board name (`getBoardName`). Your own name sits in a soft amber pill in the top corner of every live screen, and your chip and standings row fill soft amber with a "You" tag; every standings row says how many that player got right and their average time (`averageMs`), the halfway standings add your row under the top five when you're further down, a second player with the same name takes a fresh one for the room (`uniqueRoomName`), and a typed name from an older build shows as a made-up one (`roomNameKey`). Start waits until everyone is in and there are at least `LIVE_MIN_PLAYERS`. The host has a cross on each other player in the lobby and in the final standings, which asks, then removes them. Lock game (host, in the lobby only, not on the final standings) keeps the room to the devices in it: anyone else with the PIN sees "This game is locked"
- `src/utils/dailyBoard.ts` + `src/components/DailyBoard.tsx` - the Daily leaderboard, for everyone (the local list shows only on a friend's Daily link). The top ten shows before posting: `flagthat_daily_top` takes no player id, so looking sends nothing about the phone (`loadDailyBoard`; a phone that has posted asks with `flagthat_daily_board` and gets its own row). Today's score goes up by itself when its board shows (`flagthat_daily_post`, first post of the day counts), with a one-time line saying so; Settings, Leaderboard has Post Daily scores (`postDaily`, on to start) to turn that off, and Your name with New name. With it off, and for yesterday's score, the board shows Post my score instead. `src/screens/LeaderboardScreen.tsx` is its own page (Today | Yesterday, pull to refresh, fresh again every `LEADERBOARD_REFRESH_MS` while in front, Play today's challenge or Post my score on top; once posted, Share sends your rank with the `/leaderboard` link), opened from Home once the Daily is played and from Stats; Daily Results shows the same board. `startDaily` (`src/utils/dailyNav.ts`) opens a day's Daily. Names are generated (animal + number, stored as `otter-42`, shown in each language), never typed; the same names are used in live rooms. Every animal and number must be fine for kids in every language (no slang, insult, body shaming or hate code anywhere): the reasons for what is left out are in `dailyBoard.ts`, and the animal list is kept in step with the migration by a test
- Stats: the streak, then games, accuracy and best Timed Quiz score; Progress (`ProgressCard`, from `src/utils/progress.ts`: accuracy for each of the last 8 weeks as bars, this week in amber, one line on whether it is going up since the first week with 10 or more answers, and countries known against a month ago; answers and the day's count of countries known are kept per day on the phone, `getProgressLog`, cleared by Reset data); By region (first, best and latest Take test score, See on map, Take test); Recent challenges; Weak flags; Daily Challenge.
- Stats, Daily Challenge: one row per day played (day, score, time; Today opens its results). Only a day a friend also played opens out into a leaderboard titled with the day. A name that is already "You" gets no "(You)"
- **Offline**: everything but live play, opening a six-letter code and the Daily leaderboard works with no connection. `src/utils/connectivity.ts` holds whether the device is online (`useOnline()`), fed by `network.ts` (NetInfo, its Google reachability ping off) and `network.web.ts` (`navigator.onLine`); `callServer` fails at once while offline instead of waiting out the timeout. Online-only controls show a calm offline line (`textSecondary`, never red) instead of failing. `src/utils/offlineSync.ts` sends what was kept offline (friends' challenge plays, challenges sent as long links, a Daily score posted with no connection) on start, on reconnect and when the app comes to the front (`useOfflineSync` in `App.tsx`), and when Stats opens. A challenge sent offline gets its server code later; its history entry keeps the old one as `localCode` so old /r/ links still land. `src/utils/boardCache.ts` keeps the last fetch of every board (the Daily's for two days), shown "As of" offline
- **Web app**: `scripts/build-pwa.mjs` runs after the web export (vercel.json, `npm run build:web`) and writes the manifest, the head links and `sw.js`, which precaches every file of the build so the site installs and opens offline. The service worker registers only in the deployed build (`pwa.web.ts`). Icons in `public/icon-*.png` come from `npm run brand`
- `src/utils/analytics.ts` (+ `analytics.web.ts`, `analyticsEvents.ts`, `analyticsUrl.ts`) - website-only Vercel Web Analytics events (`trackEvent`): Game Start, Game Finish and Challenge Play (game and score as `scoreBand`, nearest 10%), Challenge Send, Live Room, Live Start, Daily Post, App Store Click. The apps send nothing (no-op twin). `WebAnalytics.web.tsx` mounts the page-view tracker with `beforeSend` running `analyticsUrl`, which drops the query and hides codes and PINs (/c/[code], /l/[pin]). At most two properties per event. Never send a name, id, code or PIN; a new event or property means updating `public/privacy.html`
- `src/utils/forgetServer.ts` - Reset data on the server: `forgetServerData` calls `flagthat_forget` when this device posted a Daily score or used a server challenge
- `src/utils/neighborPool.ts` - which countries a Neighbours round can use per region
- `src/utils/listGame.ts` + `src/screens/ListGameScreen.tsx` - Name them all: one list (countries or capitals starting with a letter, borders of a country, most neighbours, landlocked or island countries in a region, built from country data; official languages and groups, alliances and currencies from the hand-kept `LIST_LANGUAGES` and `LIST_GROUPS`, clear-cut cases only, new entries at the end since a list's code is its place), 3 to 25 answers, typed from memory. A name counts once spelled out (unless a longer name could follow, like Niger and Nigeria), Enter forgives a slip. Give up asks first ("End this round?", Keep playing as the cancel), since it sits under the keyboard, then shows the missing countries on the play screen itself, filling the blank slots right after the ones named (red edge, cross and Missed, the keyboard put away, the clock stopped) with See results under them; naming the last one still goes straight to Results. A clock (`ElapsedTime`) counts up in the top bar and stops on the last name; each name's time is the gap since the one before (`listGaps`), so a round's time is when its last name was found. Results shows that time, and a challenge's head to head compares names first, then the faster round time. A challenge link carries the list's code as `seed` and the answers as flags; not live yet
- `src/utils/whereAmI.ts` + `src/screens/WhereAmIScreen.tsx` - Where am I? (mode `whereami`): find a place on the map (`GuessMap`, the one-touch-layer map again). Difficulty is the game: Easy shows the country's shape (`CountryOutline`) with its continent, capital and neighbours' flags, on a map with borders that opens on the continent, and a tap picks a country; Medium shows only the shape and a world map with no borders, where a pin is dropped; both give three tries worth 100, 60 and 30, and a miss shows the country hit, the distance and an arrow. Hard names a city (the capital or the largest other city) and takes one pin, scored by distance (`WHERE_FULL_KM` to `WHERE_ZERO_KM`). The map is square on a phone and 3:2 on a tablet (`GuessMap` `aspect`), under a small shape frame. The map can be dragged across the whole world at any zoom (`bounds` in `useMapView`), and holds a finger once it is down (`holdTouch`), so the page scrolling behind it never takes a drag. A pin counts only when it lands on the country (`PIN_REACH_PX` is 0: the answer view zooms in on the country, so any margin shows as a pin well outside it; zoom in for small ones; Easy's dot countries keep 12), and a pinch zooms about the fingers up to `MAX_ZOOM` (24). 5 questions to start, no lives, Category is regions only. Shapes too small to read or tap, scatters of islands and disputed outlines are never asked (`hasAskableShape`). Results shows points out of the most possible. Solo only: no live, no challenge link, and it leaves the per-flag stats alone
- `src/data/cityPlaces.ts` (generated by `node scripts/build-city-places.mjs path/to/cities500.txt`) - where each country's capital and largest other city are, from GeoNames (CC BY 4.0)
- `src/screens/DescribeScreen.tsx` + `src/utils/tilt.ts` - Describe it: one phone for a room. One player holds it to their forehead, screen out; the team sees a flag (and the country's name, unless Country name is off) and describes the country without naming it. Tip the phone down for got it, up to pass (`tiltStep`, unit tested; `tiltSensor.ts` reads the accelerometer, which needs no permission, and `tiltSensor.web.ts` is the no-op twin), or tap, or 1 and 2 on a keyboard. Every answer is heard and felt, since the holder can't see the screen, and the screen is kept awake. On a phone the round is drawn turned a quarter (the app is portrait only). The flag fills the screen, with small Pass and Got it buttons under it. Rules: Time limit (a `NumberBox` in seconds, `DESCRIBE_SECONDS_MIN` to `DESCRIBE_SECONDS_MAX`, 30 to start), Teams (`DESCRIBE_TEAMS`, 2 to start; 1 is a single round with no score to keep), Rounds (`DESCRIBE_ROUNDS`, turns each team gets, 2 to start), Country name, Category (regions, themes and More flags; a state or city flag has no Country page, so its row on the end view doesn't open one). Teams are Team 1, Team 2 (nobody types a name) and take the phone in turn: after each turn its flags, the running Standings and Next: Team 2; after the last, who won or A tie. One deck for the whole game, so no team gets a flag another has had. Nothing is saved or sent and it never reaches Results, stats, the atlas or weak flags: a pass says nothing about what the player knows. Its own end view lists every flag (each opens its Country page) with Play again. Not live, no challenge link
- `src/components/GameTopBar.tsx` - game screen header with score, streak, progress
- `src/components/PageHeader.tsx` - screen title and subtitle header
- `src/components/ErrorBoundary.tsx` - error boundary wrapper for crash recovery
- `src/components/StreakPill.tsx` - day streak pill (accent dot, number, "day streak"), used on Home and Stats
- `src/components/Wordmark.tsx` - icon mark + flag**that** wordmark
- `src/components/PressableScale.tsx` - the one pressable: spring + haptic + Reduce Motion
- `src/components/IconTile.tsx` - the icon tile around every mode and section icon (soft amber, see Visual Rules)
- `src/components/AnswerMark.tsx` - check/cross + "Correct"/"Your pick" label on revealed answers
- `src/components/CountIn.tsx` - 3, 2, 1 (`COUNT_IN_SECONDS`) before Timed Quiz and a live round; between live flags a shorter count
- `src/components/ProgressSegments.tsx` - per-question progress segments
- `src/hooks/useReduceMotion.ts` - Reduce Motion state for animations
- `src/utils/atlas.ts` - per-region mastery and the weakest region (unit tested)
- `src/utils/color.ts` - contrast maths used to derive the palette from `brand.json`
- `brand.json` + `scripts/generate-brand-assets.js` (`npm run brand`) - brand colour and generated icons
- `src/components/LearnCard.tsx` - after a miss: picked flag next to the answer, waits for "Got it"; the miss that loses the last life always shows it, and Results follows "Got it". A round that ended out of lives still sends the whole round as a challenge (flags never reached count as missed)
- Flag Impostor results: each `GameResult` carries the round's fake (`question.fake`), so the Results review shows the fake flag as the answer ("Fake flag") and the real flag picked as "You said"
- `src/components/ReminderPrompt.tsx` - one-time daily reminder offer after a good round
- `src/contexts/ThemeContext.tsx` - theme provider with light/dark/system support

## Conventions
- DRY: shared components in `src/components/`, shared logic in `src/utils/`
- BottomNav on tab screens (Home, Games, Stats, Browse, Settings) and on Results, Atlas, Join and ChallengeResponse; pushed detail screens (Country) have only `BackBar`
- All screens use SafeAreaView with `colors.background`
- Game screens have Exit button + no bottom nav
- TypeScript strict mode, no `any` types. `noUnusedLocals` and `noUnusedParameters` are on, so dead imports, variables and parameters fail the typecheck (prefix a parameter with `_` only when a signature requires it)
- Platform-only code uses a `.web.ts` twin (e.g. `notifications.web.ts`) rather than loading a native module on web
- Zero warnings: `npx tsc --noEmit`, `npx jest`, `npm ci` and the web build's browser console must all be clean. CI (`.github/workflows/ci.yml`) runs the typecheck and tests on every pull request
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
