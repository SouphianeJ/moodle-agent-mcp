import { duration, measured, tokens } from '@/content/measured';
import { study } from '@/content/study';
import bench from '@/data/bench-2.9.2.json';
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

type Spent = { seconds: number; calls: number; tokens: { fresh: number; cached: number; output: number } };

/** Replaces each `{name}` of a text by its value; a name without a value stops the build. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => {
    if (!(k in values)) throw new Error(`lib/figures.ts: no value for {${k}} in "${text.slice(0, 80)}".`);
    return String(values[k]);
  });
}

const total = (r: Spent) => r.tokens.fresh + r.tokens.cached + r.tokens.output;

/** Averages of the runs of one task; `cachePct` is the share of the input tokens read from the cache. */
function averages(runs: Spent[]) {
  const mean = (f: (r: Spent) => number) => runs.reduce((n, r) => n + f(r), 0) / runs.length;
  const cached = mean((r) => r.tokens.cached);
  return {
    tokens: mean(total),
    output: mean((r) => r.tokens.output),
    cachePct: Math.round((100 * cached) / (cached + mean((r) => r.tokens.fresh))),
    calls: Math.round(mean((r) => r.calls)),
    seconds: mean((r) => r.seconds),
  };
}

/** What each run of a task made in Moodle: the figures shown are those of every run, so they must be the same. */
function made(id: keyof typeof bench.tasks): Record<string, number> {
  const [first, ...others] = bench.tasks[id].map((r) => r.made as Record<string, number>);
  if (others.some((o) => JSON.stringify(o) !== JSON.stringify(first))) throw new Error(`lib/figures.ts: the runs of ${id} differ.`);
  return first;
}

/** The figures of the bench (data/bench-2.9.2.json) that the texts of the home page and of the examples quote. */
function benchValues(lang: Locale) {
  const enrol = made('m-enrol');
  const asked = bench.howto;
  const followed = asked.filter((a) => a.afterYes !== null);
  const caches = [...Object.values(bench.tasks), asked].map((runs) => averages(runs).cachePct);
  const reminders = bench.tasks['m-remind'];
  return {
    model: bench.model,
    plugin: bench.plugin,
    ...made('m-remind'),
    ...enrol,
    ...made('m-year'),
    pergroup: enrol.grouped / enrol.groups,
    answers: asked.length,
    quiet: asked.filter((a) => a.nothingWritten).length,
    offered: asked.filter((a) => a.offered).length,
    exact: asked.filter((a) => a.exact).length,
    followups: followed.length,
    followright: followed.filter((a) => a.afterYes).length,
    longest: duration(Math.max(...reminders.map((r) => r.seconds))),
    most: tokens(Math.max(...reminders.map(total)), lang),
    cachemin: Math.min(...caches),
    cachemax: Math.max(...caches),
  };
}

/** Successful runs of a task, "3/3"; for the questions, the answers that wrote nothing in Moodle. */
function wins(id: keyof typeof bench.tasks | 'm-howto'): string {
  const ok = id === 'm-howto' ? bench.howto.map((a) => a.nothingWritten) : bench.tasks[id].map((r) => r.ok);
  return `${ok.filter(Boolean).length}/${ok.length}`;
}

/** The measured examples, texts and figures together. */
export function measuredExamples(lang: Locale) {
  const m = measured[lang];
  const values = benchValues(lang);
  const f = (s: string) => fill(s, values);
  return {
    ...m,
    lead: f(m.lead),
    method: m.method.map(f),
    runs: m.runs.map((r) => ({
      ...r,
      title: f(r.title),
      done: r.done.map(f),
      note: f(r.note),
      ...averages(r.id === 'm-howto' ? bench.howto : bench.tasks[r.id]),
      wins: wins(r.id),
      winsLabel: r.id === 'm-howto' ? m.quiet : m.wins,
    })),
  };
}

/** The figures of the home page, read from the bench and from the study: never typed a second time. */
export function homeFigures(lang: Locale) {
  const models = studyModels(lang);
  const model = (name: string) => {
    const x = models.find((y) => y.name === name);
    if (!x) throw new Error(`lib/figures.ts: no model ${name} in the study.`);
    const s = x.successes.filter((n) => n !== null);
    return { runs: x.runs, min: Math.min(...s), max: Math.max(...s) };
  };
  return {
    bench: benchValues(lang),
    wins,
    haiku: model('Haiku 4.5'),
    small: model('Mistral small'),
    studyPlugin: read(study[lang].lead, /`local_mcpcourse` (\d+\.\d+\.\d+)/, 'plugin version')[0],
  };
}
