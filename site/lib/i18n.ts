export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function asLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** The pages of the site, in menu order; '' is the home page. */
export const pages = ['', 'about', 'examples', 'demos', 'scenarios', 'security', 'approval', 'privacy', 'install', 'skills', 'model-tests', 'study', 'faq', 'plugins', 'legal'] as const;
export type PageKey = (typeof pages)[number];

/** The day the main text of each page last changed, for the sitemap: change it with the text, never at every deployment. */
export const updated: Record<PageKey, string> = {
  '': '2026-12-26',
  about: '2026-12-26',
  examples: '2026-12-25',
  demos: '2026-12-25',
  scenarios: '2026-12-26',
  security: '2026-12-26',
  approval: '2026-12-26',
  privacy: '2026-12-26',
  install: '2026-12-26',
  skills: '2026-12-26',
  'model-tests': '2026-12-25',
  study: '2026-12-26',
  faq: '2026-12-26',
  plugins: '2026-12-25',
  legal: '2026-12-25',
};

export function href(lang: Locale, page: PageKey | string = '', hash = ''): string {
  const path = page ? `/${lang}/${page}/` : `/${lang}/`;
  return hash ? `${path}#${hash}` : path;
}
