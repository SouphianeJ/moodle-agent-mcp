import type { NavItem } from '@/components/NavLinks';
import type { Dict } from '@/content/types';
import { href, type Locale, type PageKey } from './i18n';

export type NavGroup = { label: string; items: NavItem[] };

/** The pages by intention, shared by the bar, the menu of small screens and the footer. */
export function navGroups(lang: Locale, t: Dict['nav']): NavGroup[] {
  const item = (page: PageKey, label: string): NavItem => ({ href: href(lang, page), label });
  return [
    { label: t.discover, items: [item('about', t.about), item('examples', t.examples), item('demos', t.demos), item('scenarios', t.scenarios)] },
    { label: t.trust, items: [item('security', t.security), item('approval', t.approval), item('privacy', t.privacy)] },
    { label: t.measures, items: [item('model-tests', t.tests), item('study', t.study)] },
    { label: t.setup, items: [item('install', t.install), item('skills', t.skills), item('faq', t.faq), item('plugins', t.plugins)] },
  ];
}
