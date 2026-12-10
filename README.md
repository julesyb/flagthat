# Flag That

A calm flag quiz covering all 195 countries, for iPhone, iPad and the web (flagthat.app).

## What's in it

- **Quick Play**: ten flags from your weakest region.
- **Daily Challenge**: the same ten flags for everyone, once a day, with Today's board.
- **Classic Quiz**: Easy, Medium or Hard (pick from options, or type), or Timed.
- **More games**: Flag Puzzle, Neighbors, Flag Impostor, Capital Quiz, GeoFacts and Name them all.
- **Play with friends**: live rooms with a PIN, or send any solo round as a challenge link.
- **Atlas and Browse**: a world map that fills in as you learn, every flag, fact, capital and neighbour, and a page for each country.

Solo play stays on the device. Live rooms, challenges and Today's board use Supabase.

## Run it

```bash
npm install
npm start          # Expo dev server: i for iOS, w for web
npm test           # Jest
npx tsc --noEmit   # typecheck
npm run build:web  # web build into dist/, deployed on Vercel
npm run build:ios  # App Store build with EAS
```

## Where things live

- `App.tsx`: fonts, navigation, app-wide keys
- `src/screens/`: one file per screen
- `src/components/`: shared UI
- `src/utils/`: game engine, storage, theme, live play, challenges
- `src/data/`: countries, capitals, neighbours, facts and their translations
- `src/locales/`: English, French, Spanish, German, Portuguese and Chinese
- `supabase/migrations/`: the server functions and tables
- `public/`: privacy, terms and support pages for flagthat.app
- `docs/app-store-connect.md`: everything for the App Store listing

## Rules

The design system and coding conventions are in `CLAUDE.md`. The short version: one accent colour (set in `brand.json`, then `npm run brand`), Inter throughout, no shadows or gradients, green and red only for right and wrong, every text in all six languages, and `tsc`, `jest` and the web console all free of warnings.
