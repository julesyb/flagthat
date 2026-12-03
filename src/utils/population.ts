import type { LocaleCode } from './i18n';
import { getLocale, t } from './i18n';

/** Decimal comma or point, and the thousands mark, per language. */
const DECIMAL: Record<LocaleCode, string> = { en: '.', fr: ',', es: ',', de: ',', 'pt-BR': ',', zh: '.' };
const THOUSANDS: Record<LocaleCode, string> = { en: ',', fr: ' ', es: '.', de: '.', 'pt-BR': '.', zh: ',' };

/** One decimal place at most, dropped when it is a zero (1.4, 66.5, 233). */
const round = (value: number) => (value >= 100 ? Math.round(value) : Math.round(value * 10) / 10);

function grouped(n: number, locale: LocaleCode): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, THOUSANDS[locale]);
}

/** The two units each language counts in: billion and million, or 亿 and 万 in Chinese. */
const UNITS: Record<LocaleCode, [number, number]> = {
  en: [1e9, 1e6], fr: [1e9, 1e6], es: [1e9, 1e6], de: [1e9, 1e6], 'pt-BR': [1e9, 1e6], zh: [1e8, 1e4],
};

/**
 * A population the way people say it: "1.4 billion", "66.5 million",
 * "870,000". Chinese counts in 亿 and 万 (14.5亿, 6650万).
 */
export function formatPopulation(n: number, locale: LocaleCode = getLocale()): string {
  const [big, mid] = UNITS[locale];
  const unit = n >= big ? big : n >= mid ? mid : 0;
  if (!unit) return grouped(n, locale);
  const value = round(n / unit);
  // French and Portuguese keep the unit singular under two (1,4 milliard, 1,2 milhão)
  const key = `country.${unit === big ? 'popBig' : 'popMid'}${value >= 2 ? 'Many' : ''}`;
  return t(key, { n: String(value).replace('.', DECIMAL[locale]) });
}
