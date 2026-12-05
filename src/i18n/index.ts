/*
 * i18n core — Thai (default, at "/") + English (at "/en/").
 * ------------------------------------------------------------------
 * Thai is the source of truth and never moves URL. English pages are
 * authored under src/pages/en/. Components take a `lang` prop (default
 * 'th') and pick their copy from a local { th, en } object, so the Thai
 * output stays byte-identical. Shared, non-copy data (zone names, etc.)
 * that needs an English form lives here.
 */
export type Lang = 'th' | 'en';

export const DEFAULT_LANG: Lang = 'th';

// Label shown in the language switcher for the *other* language.
export const languageNames: Record<Lang, string> = {
  th: 'ไทย',
  en: 'English',
};

// og:locale / hreflang codes.
export const ogLocale: Record<Lang, string> = {
  th: 'th_TH',
  en: 'en_US',
};

/** Prefix a clean (Thai) path with the locale. "/" → "/en", "/x" → "/en/x". */
export function localizedPath(path: string, lang: Lang): string {
  if (lang === 'th') return path;
  if (path === '/' || path === '') return '/en';
  return `/en${path.startsWith('/') ? path : `/${path}`}`;
}

// Romanized zone labels for the English site (Thai script is unusable for
// most expats searching in English). Keyed by the Thai name in site.zones.
export const zoneEn: Record<string, string> = {
  'กรุงเทพกรีฑา': 'Krungthep Kreetha',
  'รามคำแหง': 'Ramkhamhaeng',
  'พระราม 9': 'Rama 9',
  'ลาดกระบัง': 'Lat Krabang',
  'บางพลี': 'Bang Phli',
  'สุวรรณภูมิ': 'Suvarnabhumi',
};

export const zonesNearbyEn: Record<string, string> = {
  'บางกะปิ': 'Bang Kapi',
  'ศรีนครินทร์': 'Srinakarin',
  'มีนบุรี': 'Min Buri',
};

export const provinceEn: Record<string, string> = {
  'กรุงเทพฯ': 'Bangkok',
  'สมุทรปราการ': 'Samut Prakan',
};

/** Localized display label for a Thai zone name. */
export function zoneLabel(th: string, lang: Lang): string {
  return lang === 'en' ? zoneEn[th] ?? th : th;
}
