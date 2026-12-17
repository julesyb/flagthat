import { GameConfig, GameResult, GameMode, GeoDifficulty } from './index';
import { ChallengeData } from '../utils/challengeCode';
import type { GeoTopic } from '../data/facts';

/** A new best streak and the countries newly known, worked out once when a round is saved. */
export interface ResultsHighlights { newBestStreak: boolean; newCountries: number }

export type RootStackParamList = {
  Home: undefined;
  GameSetup: { initialMode?: GameMode; initialDifficulty?: 'easy' | 'medium' | 'hard'; withFriends?: boolean } | undefined;
  Game: {
    config: GameConfig;
    challenge?: ChallengeData;
    playerName?: string;
    /** Set by the game itself: a refreshed web page comes back to this round (`roundResume.ts`). */
    round?: string;
  };
  FlagPuzzle: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  Neighbors: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  FlagImpostor: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  CapitalConnection: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  /** Where am I?: solo only, so no challenge. */
  WhereAmI: { config: GameConfig };
  ListGame: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  /** Describe it: one phone, passed around. Plain values, so a refreshed web page keeps them. */
  Describe: { category?: import('./index').CategoryId; timeLimit?: number; showName?: boolean; teams?: number; rounds?: number } | undefined;
  GeoFacts: { challenge?: ChallengeData; playerName?: string; hostChallenge?: boolean; difficulty?: GeoDifficulty; questionCount?: number; topic?: GeoTopic } | undefined;
  /** questionTotal: how many questions the round really had (a small region can't fill the count asked for). */
  /** notReached: flag ids of the questions left when the lives ran out, shown on Results without counting as wrong */
  /** highlights: the notes the round earned when Results first opened, kept for drawing it again after a language change */
  Results: { results: GameResult[]; config: GameConfig; questionTotal?: number; reviewOnly?: boolean; restored?: boolean; highlights?: ResultsHighlights; challenge?: ChallengeData; playerName?: string; notReached?: string[] };
  /** The Daily leaderboard: today's board and yesterday's. */
  Leaderboard: undefined;
  Stats: { highlightChallenge?: string } | undefined;
  Settings: undefined;
  Browse: undefined;
  Atlas: { region?: import('./index').RegionId } | undefined;
  /** One country's profile: capital, people, cities, neighbours and facts. */
  Country: { id: string };
  JoinChallenge: { code?: string } | undefined;
  /** A live room. The host comes with the round's settings; guests with a PIN. */
  Live: { pin?: string; host?: boolean; config?: Pick<import('./index').GameConfig, 'mode' | 'category'> & { questionCount?: number; questionMs?: number; raceMs?: number } } | undefined;
  ChallengeResponse: { code?: string } | undefined;
  DailyShareReceive: { code?: string } | undefined;
};
