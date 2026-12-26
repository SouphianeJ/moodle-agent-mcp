import { measured } from '@/content/measured';
import { study } from '@/content/study';
import type { Locale } from './i18n';

/** Conditions per model in the overview table of the study: full list, meta without engine, meta with engine, with pseudonymisation. */
const CONDITIONS = 4;

function read(text: string, pattern: RegExp, what: string): string[] {
  const m = pattern.exec(text);
  if (!m) throw new Error(`lib/figures.ts: ${what} not found in "${text.slice(0, 80)}".`);
  return m.slice(1);
}

/** One model of the overview table: its successes out of `runs` and its thousands of tokens, per condition (null: not measured). */
export type StudyModel = { name: string; runs: number; successes: (number | null)[]; tokens: (number | null)[] };

/** The overview table of the study (content/study.ts), as numbers. */
export function studyModels(lang: Locale): StudyModel[] {
  const table = study[lang].sections.find((s) => s.id === 'resultats')?.blocks.find((b) => b.t === 'table');
  if (table?.t !== 'table' || table.rows.length % CONDITIONS) throw new Error('lib/figures.ts: no overview table in content/study.ts.');
  return Array.from({ length: table.rows.length / CONDITIONS }, (_, i) => {
    const rows = table.rows.slice(i * CONDITIONS, (i + 1) * CONDITIONS);
    const scores = rows.map((r) => /^(\d+) \D+ (\d+)/.exec(r[1]));
    const name = rows[0][0].split(' · ')[0];
    if (rows.some((r) => r[0].split(' · ')[0] !== name)) throw new Error(`lib/figures.ts: the rows of ${name} are not together.`);
    return {
      name,
      runs: Number(scores.find(Boolean)?.[2]),
      successes: scores.map((s) => (s ? Number(s[1]) : null)),
      tokens: rows.map((r) => (/^\d+$/.test(r[2]) ? Number(r[2]) : null)),
    };
  });
}

/** The figures of the home page, read from the measured examples and from the study: never typed a second time. */
export function homeFigures(lang: Locale) {
  const m = measured[lang];
  const run = (id: string) => {
    const r = m.runs.find((x) => x.id === id);
    if (!r) throw new Error(`lib/figures.ts: no measured example ${id}.`);
    return { n: read(r.done[0], /^(\d+) /, id)[0], wins: r.wins };
  };
  const models = studyModels(lang);
  const model = (name: string) => {
    const x = models.find((y) => y.name === name);
    if (!x) throw new Error(`lib/figures.ts: no model ${name} in the study.`);
    const s = x.successes.filter((n) => n !== null);
    return { runs: x.runs, min: Math.min(...s), max: Math.max(...s) };
  };
  const [sonnet, opus] = [model('Sonnet 5.5'), model('Opus 5.5')];
  if (sonnet.min !== opus.min || sonnet.min !== sonnet.max || opus.min !== opus.max) throw new Error('lib/figures.ts: Sonnet 5.5 and Opus 5.5 differ.');
  const blocks = study[lang].sections.find((s) => s.id === 'resultats')?.blocks ?? [];
  const leaks = blocks[blocks.findIndex((b) => b.t === 'h3' && b.id === 'pseudonymisation-fuites-d-identite') + 1];
  const [leaked, leakRuns] = read(leaks?.t === 'p' ? leaks.text : '', /\*\*(\d+) \D+ (\d+) \D+\*\*/, 'leaks');
  return {
    courses: run('m-mockup'),
    reminders: run('m-remind'),
    best: sonnet,
    haiku: model('Haiku 4.5'),
    small: model('Mistral small'),
    leaks: { n: leaked, runs: leakRuns },
    measuredPlugin: read(m.lead, /plugin (\d+\.\d+\.\d+)/, 'plugin version')[0],
    studyPlugin: read(study[lang].lead, /`local_mcpcourse` (\d+\.\d+\.\d+)/, 'plugin version')[0],
  };
}
