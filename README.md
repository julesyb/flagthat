# Flag That

A mobile flag quiz app built with React Native and Expo. Test your knowledge of 197 country flags across multiple game modes on iPhone, iPad and the web.

## Game Modes

- **Easy / Medium / Hard** - Standard flag identification at varying difficulty (2-pick, 4-pick, or free-form)
- **Full Game Setup** - Pick difficulty, display mode (flag or map), category filter, question count, lives (3/5/unlimited)
- **Timed Quiz** - 60 seconds, answer as many as you can
- **Flag Puzzle** - Flag reveals tile by tile, guess before time runs out
- **Neighbors** - Name all bordering countries of a given flag
- **Flag Impostor** - Spot the fake flag among real ones
- **Capital Connection** - Match flags to their capital cities
- **GeoFacts** - Browse flag and country facts or test your knowledge
- **Daily Challenge** - Same 10 flags for everyone, play once per day
- **Practice** - Review your weak flags for targeted improvement

### Categories

Filter by region (Africa, Asia, Europe, Americas, Oceania) or theme (Famous Flags, Tricky Twins, Island Nations, Top Destinations, Short Names).

## Tech Stack

- **React Native** 0.83.2 + **Expo** 55 + **TypeScript** 5.9 (strict)
- **React Navigation** (native-stack) for routing
- **AsyncStorage** for persistent stats
- **expo-image** for flag images, bundled with the app (flagcdn.com only as a backup)
- **expo-audio** / **expo-haptics** for sound and haptics
- **Vercel** for web deployment

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/go) app on your phone (for testing on device)

### Install

```bash
npm install
```

### Run

```bash
npm start
```

This opens the Expo dev menu. From there:

- Scan the QR code with Expo Go (Android) or Camera app (iOS)
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for web browser

### Platform-specific

```bash
npm run android
npm run ios
npm run web
```

### Build for production (web)

```bash
npm run build:web
```

Output goes to `dist/`, deployed via Vercel.

## Project Structure

```
App.tsx                  # Root component, font loading, navigation
src/
  screens/               # All app screens (one per game mode + home, results, stats, browse)
    HomeScreen.tsx        # Opens on a flag from your weakest region, then your atlas, Daily, Learn
    GameScreen.tsx        # Main quiz (easy, medium, hard, timed)
    GameSetupScreen.tsx   # Full game configuration
    ResultsScreen.tsx     # Post-game results and grade
    StatsScreen.tsx       # Lifetime statistics
    BrowseScreen.tsx      # Browse all flags
    FlagPuzzleScreen.tsx  # Progressive flag reveal
    NeighborsScreen.tsx   # Find bordering countries
    FlagImpostorScreen.tsx # Spot the fake flag
    CapitalConnectionScreen.tsx # Match flags to capitals
    GeoFactsScreen.tsx    # Browse facts or quiz on flag/country trivia
    OnboardingScreen.tsx  # First-time user onboarding
    SettingsScreen.tsx    # User preferences and settings
    JoinChallengeScreen.tsx      # Join shared challenges via code
    ChallengeResponseScreen.tsx  # View shared challenge results
  components/            # Shared UI (FlagImage, MapImage, BottomNav, Icons, ErrorBoundary)
  data/                  # Country database (197 countries), capitals, neighbors, aliases, coordinates
  hooks/                 # Shared hooks (animations, countdown, keyboard, swipe, Reduce Motion)
  utils/                 # Game engine, storage, theme, audio/haptic feedback
  types/                 # TypeScript types and navigation params
assets/
  sounds/                # Audio effects
  flags/                 # Bundled flag images
```

## Design System

Strict and calm: near-black or near-white ground, three greys, thin borders instead of shadows, one brand colour (amber) in two steps, green and red only for right and wrong. Full rules are in `CLAUDE.md`.

### Brand colour

The accent colour lives in `brand.json` and nowhere else. To change it:

1. Edit `brand.json`.
2. Run `npm run brand` to redraw the app icon, splash, favicon, web mark and Android icons.

The app derives every accent shade from it and `npm test` checks that every colour pair still meets WCAG AA in light and dark.

### Typography

One font family: **Inter** (the face Linear uses), bold for titles and numbers, semibold for labels, regular for reading.

### Rules

- No gradients, no drop shadows (one soft shadow under the game flag)
- Sentence case everywhere, no uppercase labels
- Primary buttons are full amber; icon tiles and selected states use a pale amber
- No filled colour cards: the Results score is outlined in amber
- Right and wrong always show a mark and a word, never colour alone
- No emoji anywhere in the UI - use SVG icons from Icons.tsx
- No em dashes in user-facing text - use hyphens or commas

