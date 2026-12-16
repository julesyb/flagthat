import { Analytics, type BeforeSendEvent } from '@vercel/analytics/react';
import { analyticsUrl } from '../utils/analyticsUrl';

/** No code, PIN or round settings leave the browser in a page view or event. */
const beforeSend = (event: BeforeSendEvent): BeforeSendEvent => ({ ...event, url: analyticsUrl(event.url) });

/** Page views and the events in analytics.web.ts, on the website only. */
export default function WebAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
