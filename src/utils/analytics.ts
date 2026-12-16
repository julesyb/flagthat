import type { AnalyticsEvent } from './analyticsEvents';

export { scoreBand } from './analyticsEvents';
export type { AnalyticsEvent, AnalyticsGame } from './analyticsEvents';

/** The apps send nothing: only the website counts what players do (analytics.web.ts). */
export function trackEvent(_event: AnalyticsEvent): void {}
