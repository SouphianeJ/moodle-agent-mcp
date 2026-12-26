import type { Metadata } from 'next';
import { seo } from '@/content/seo';
import { getDict } from './dict';
import { href, type Locale, type PageKey } from './i18n';
import { scenarioCount } from './scenarios';
import { site } from './site';

/** The title and the description of a page (content/seo.ts), with the count of scenarios filled in. */
export function pageSeo(lang: Locale, page: PageKey): { title: string; description: string } {
  const fill = (s: string) => s.replace('{scenarios}', String(scenarioCount));
  const t = seo[lang][page];
  return { title: fill(t.title), description: fill(t.description) };
}

/** Title, description, canonical address and language alternates of a page. */
export function pageMeta(lang: Locale, page: PageKey): Metadata {
  const { title, description } = pageSeo(lang, page);
  return {
    title,
    description,
    metadataBase: new URL(site.url),
    alternates: {
      canonical: href(lang, page),
      languages: { fr: href('fr', page), en: href('en', page), 'x-default': href('fr', page) },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: href(lang, page),
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      alternateLocale: lang === 'fr' ? 'en_GB' : 'fr_FR',
      siteName: 'MagicMood',
      images: [{ url: '/og-magicmood.png', width: 1200, height: 630, alt: getDict(lang).meta.title }],
    },
    twitter: { card: 'summary_large_image' },
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
  };
}
