import { GameQuestion, GameConfig, GameResult, GameMode, GeoDifficulty } from './index';
import { ChallengeData } from '../utils/challengeCode';
import type { GeoTopic } from '../data/facts';

export type RootStackParamList = {
  Home: undefined;
  GameSetup: { initialMode?: GameMode; initialDifficulty?: 'easy' | 'medium' | 'hard'; withFriends?: boolean } | undefined;
  Game: {
    config: GameConfig;
    challenge?: ChallengeData;
    playerName?: string;
    /** A question already answered on Home: it becomes question 1 of the round. */
    opening?: { question: GameQuestion; answer: string; shownAt: number };
  };
  FlagPuzzle: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  Neighbors: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  FlagImpostor: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  CapitalConnection: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  ListGame: { config: GameConfig; challenge?: ChallengeData; playerName?: string };
  GeoFacts: { tab?: 'browse' | 'quiz'; challenge?: ChallengeData; playerName?: string; hostChallenge?: boolean; difficulty?: GeoDifficulty; questionCount?: number; topic?: GeoTopic } | undefined;
  /** questionTotal: how many questions the round really had (a small region can't fill the count asked for). */
  /** notReached: flag ids of the questions left when the lives ran out, shown on Results without counting as wrong */
  Results: { results: GameResult[]; config: GameConfig; questionTotal?: number; reviewOnly?: boolean; challenge?: ChallengeData; playerName?: string; notReached?: string[] };
  Stats: { highlightChallenge?: string } | undefined;
  Settings: undefined;
  Browse: { region?: string } | undefined;
  Atlas: { region?: import('./index').BaselineRegionId } | undefined;
  /** One country's profile: capital, people, cities, neighbours and facts. */
  Country: { id: string };
  JoinChallenge: { code?: string } | undefined;
  /** A live room. The host comes with the round's settings; guests with a PIN. */
  Live: { pin?: string; host?: boolean; config?: Pick<import('./index').GameConfig, 'mode' | 'category'> & { questionCount?: number; questionMs?: number; raceMs?: number } } | undefined;
  ChallengeResponse: { code?: string } | undefined;
  DailyShareReceive: { code?: string } | undefined;
};
