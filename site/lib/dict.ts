import en from '@/content/en';
import fr from '@/content/fr';
import type { Dict } from '@/content/types';
import type { Locale } from './i18n';
import { typography } from './typography';

const dicts: Record<Locale, Dict> = { fr: typography(fr), en };

export function getDict(lang: Locale): Dict {
  return dicts[lang];
}
