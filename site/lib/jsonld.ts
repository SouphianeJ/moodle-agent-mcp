import { study } from '@/content/study';
import type { Dict } from '@/content/types';
import { getDict } from './dict';
import { href, type Locale, type PageKey } from './i18n';
import { pageSeo } from './meta';
import { site } from './site';

/** schema.org objects. Every statement is also written on a page of the site: no rating, no price, no invented organisation. */
const abs = (path: string) => `${site.url}${path}`;
const plain = (text: string) => text.replace(/`([^`]+)`/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1');

/** The publisher named in the legal notice: a person. */
const publisher = { '@type': 'Person', '@id': abs('/#publisher'), name: 'Souphiane Jender', url: abs(href('fr', 'legal')) };

export function website(lang: Locale) {
  return {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: 'MagicMood',
    alternateName: ['MagicMood (MCP server for Moodle)', 'moodle-mcp.petits-detours.fr'],
    url: abs(href(lang)),
    inLanguage: lang,
    publisher,
  };
}

export function software(lang: Locale) {
  return {
    '@type': 'SoftwareApplication',
    '@id': abs('/#software'),
    name: 'MagicMood',
    alternateName: ['MagicMood (MCP server for Moodle)', 'local_mcpcourse'],
    description: pageSeo(lang, '').description,
    url: abs(href(lang)),
    image: abs('/og-magicmood.png'),
    applicationCategory: 'EducationalApplication',
    operatingSystem: `Moodle ${site.moodleRange}`,
    softwareVersion: site.pluginVersion,
    softwareRequirements: `Moodle ${site.moodleRange}, PHP 8.1+`,
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    sameAs: site.marketplace ? [site.repo, site.marketplace] : [site.repo],
    author: publisher,
    publisher,
  };
}

export function breadcrumb(lang: Locale, page: PageKey, name: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'MagicMood', item: abs(href(lang)) },
      { '@type': 'ListItem', position: 2, name: plain(name), item: abs(href(lang, page)) },
    ],
  };
}

export function faqPage(lang: Locale, items: Dict['faq']['items']) {
  return {
    '@type': 'FAQPage',
    '@id': abs(href(lang, 'faq')),
    inLanguage: lang,
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: plain([i.a, ...(i.points ?? [])].join(' ')) },
    })),
  };
}

export function studyDataset(lang: Locale) {
  const t = study[lang];
  return {
    '@type': 'Dataset',
    '@id': abs(`${href(lang, 'study')}#${t.data.id}`),
    name: t.title,
    description: `${pageSeo(lang, 'study').description} ${plain(t.data.text)}`,
    url: abs(href(lang, 'study')),
    inLanguage: 'fr',
    datePublished: '2026-12-25',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
    creator: publisher,
    about: getDict(lang).meta.title,
    distribution: {
      '@type': 'DataDownload',
      contentUrl: abs(`/etude/${t.data.file}`),
      encodingFormat: 'application/zip',
      sha256: t.data.sha,
    },
  };
}
