import { APP_URL } from './config';
import { getFlagById } from '../data';
import { REGION_IDS } from '../types';
import { livePinFrom } from './live';

/**
 * Web URLs and app links for every screen. Params that are objects (a round,
 * a friend's challenge) can't live in a URL: they are left out, and a page
 * reloaded without them starts fresh or goes Home.
 */

/** Leave a param out of the URL, and out of a page opened from one. */
const dropParam = () => undefined;
const blankParam = () => '';
/**
 * Leave a param out of the URL's query entirely (no "host=" left behind). The library
 * skips a param that stringifies to nothing, though its types only allow a string.
 */
const omitParam = dropParam as unknown as () => string;

/** A whole number from a URL, or nothing when it isn't one. */
const parseCount = (text: string) => {
  const n = Number(text);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : undefined;
};

/** A room PIN from a URL. The text "undefined" (an old host URL) is no PIN at all. */
const parseLivePin = (text: string) => {
  const pin = text.trim();
  return pin && pin.toLowerCase() !== 'undefined' ? livePinFrom(pin) : undefined;
};

const gameScreenConfig = {
  parse: {
    config: (json: string) => {
      try { return JSON.parse(json); } catch { return undefined; }
    },
    // A friend's round is an object; it can't come back from a URL (the link they
    // were sent opens it again), so a refreshed page plays a fresh round instead
    challenge: dropParam,
  },
  stringify: { config: (config: object) => JSON.stringify(config), challenge: blankParam },
};

/** GeoFacts: the quiz's settings come back from a URL; a friend's round does not. */
const geoFactsConfig = {
  parse: { challenge: dropParam, hostChallenge: dropParam, questionCount: parseCount },
  stringify: { challenge: blankParam, hostChallenge: blankParam },
};

export const linking = {
  prefixes: [APP_URL, 'flagthat://'],
  config: {
    screens: {
      // React Navigation already URL-decodes params. Decoding again throws on a stray "%".
      JoinChallenge: { path: 'c/:code' },
      // A live room: flagthat.app/l/PIN joins it
      // PINs aren't case-sensitive: flagthat.app/l/abcde is room ABCDE
      // A host opens the room before it has a PIN, so the PIN is optional in the path (the
      // screen writes it in once made). Host and settings stay out of the URL altogether:
      // a link copied from the address bar must never make a second host
      Live: { path: 'l/:pin?', parse: { pin: parseLivePin, host: dropParam, config: dropParam }, stringify: { host: omitParam, config: omitParam } },
      ChallengeResponse: { path: 'r/:code' },
      DailyShareReceive: { path: 'd/:code' },
      Game: { path: 'Game', ...gameScreenConfig },
      FlagPuzzle: { path: 'FlagPuzzle', ...gameScreenConfig },
      Neighbors: { path: 'Neighbors', ...gameScreenConfig },
      ListGame: { path: 'ListGame', ...gameScreenConfig },
      WhereAmI: { path: 'WhereAmI', ...gameScreenConfig },
      FlagImpostor: { path: 'FlagImpostor', ...gameScreenConfig },
      CapitalConnection: { path: 'CapitalConnection', ...gameScreenConfig },
      GeoFacts: { path: 'GeoFacts', ...geoFactsConfig },
      Describe: { path: 'Describe', parse: { timeLimit: parseCount, teams: parseCount, rounds: parseCount, showName: (v: string) => v !== 'false' } },
      // Tabs and pages a reload should come back to, not Home
      GameSetup: {
        path: 'games',
        parse: { withFriends: (v: string) => v === 'true', initialMode: (v: string) => v || undefined },
      },
      Stats: { path: 'stats' },
      Leaderboard: { path: 'leaderboard' },
      Settings: { path: 'settings' },
      Browse: { path: 'browse' },
      Atlas: { path: 'atlas', parse: { region: (r: string) => ((REGION_IDS as string[]).includes(r) ? r : undefined) } },
      // A bad id comes back as nothing; the page then only offers the way back
      Country: { path: 'country/:id', parse: { id: (id: string) => (getFlagById(id) ? id : '') } },
      // A round's results can't live in a URL: a refreshed Results page goes Home
      Results: {
        path: 'Results',
        parse: { results: () => undefined, config: () => undefined, challenge: () => undefined, restored: dropParam, highlights: dropParam },
        stringify: { results: () => '', config: () => '', challenge: () => '', restored: omitParam, highlights: omitParam },
      },
    },
  },
};
