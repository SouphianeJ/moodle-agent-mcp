import data from '@/data/scenarios.json';
import fr from '@/data/scenarios.fr.json';
import families from '@/data/families.json';
import type { Locale } from './i18n';
import { typography } from './typography';

export type Scenario = {
  slug: string;
  family: string;
  title: string;
  summary: string;
  risk: string;
};

/** `quip` is what a teacher says before reaching for the family: the human voice of its card. */
export type Family = { id: string; label: string; quip: string; note?: string; icon: string; scenarios: Scenario[] };

type FamilyLabels = Record<string, { fr: string; en: string; icon: string; quip: { fr: string; en: string }; note?: { fr: string; en: string }; first?: string[] }>;
const translations = fr as unknown as Record<string, [string, string]>;

/** The scenarios of the plugin (generated list), grouped by family, in the order of the families file; `first` names those that open a family. */
export function scenarioFamilies(lang: Locale): Family[] {
  const labels = families as FamilyLabels;
  const rank = (first: string[] = [], slug: string) => (first.includes(slug) ? first.indexOf(slug) : first.length);
  const list = Object.entries(labels).map(([id, label]) => ({
    id,
    label: label[lang],
    quip: label.quip[lang],
    note: label.note?.[lang],
    icon: label.icon,
    scenarios: data.scenarios
      .filter((s) => s.family === id)
      .sort((a, b) => rank(label.first, a.slug) - rank(label.first, b.slug))
      .map((s) => {
        const t = lang === 'fr' ? translations[s.slug] : undefined;
        return { slug: s.slug, family: s.family, risk: s.risk, title: t?.[0] ?? s.title, summary: t?.[1] ?? s.summary };
      }),
  }));
  return lang === 'fr' ? typography(list) : list;
}

export const scenarioCount: number = data.count;
export const toolCount: number = data.tools;
export const scenarioSource: string = data.source;
