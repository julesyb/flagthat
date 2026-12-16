/**
 * The address a page view or event is counted under on the website. Codes,
 * PINs and round settings say nothing about how the site is used and could
 * point at one player, so they never leave the browser: /c/ABCDEF counts as
 * /c/[code], /l/K7Q2M as /l/[pin], and the query (a round's settings) is dropped.
 */
const PLACEHOLDERS: Record<string, string> = { c: '[code]', r: '[code]', d: '[code]', l: '[pin]' };

export function analyticsUrl(href: string): string {
  let url: URL;
  try { url = new URL(href); } catch { return href; }
  const parts = url.pathname.split('/');
  // ['', 'c', 'ABCDEF']: a code or PIN right after its letter
  const placeholder = parts.length > 2 && parts[2] ? PLACEHOLDERS[parts[1].toLowerCase()] : undefined;
  if (placeholder) parts[2] = placeholder;
  return `${url.origin}${parts.join('/')}`;
}
