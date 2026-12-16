import { track } from '@vercel/analytics';
import type { AnalyticsEvent } from './analyticsEvents';

export { scoreBand } from './analyticsEvents';
export type { AnalyticsEvent, AnalyticsGame } from './analyticsEvents';

/** Counted with Vercel Web Analytics. A failure to count never reaches the game. */
export function trackEvent(event: AnalyticsEvent): void {
  try {
    track(event.name, 'props' in event ? event.props : undefined);
  } catch { /* not counted */ }
}
