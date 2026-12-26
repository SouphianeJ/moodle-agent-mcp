import Link from 'next/link';
import { getDict } from '@/lib/dict';
import { homeFigures } from '@/lib/figures';
import { href, type Locale } from '@/lib/i18n';
import { Arrow } from './Icons';

/** Four measured figures, each linked to its source, and what they do not prove. The numbers come from lib/figures.ts. */
export function Proofs({ lang }: { lang: Locale }) {
  const home = getDict(lang).home;
  const t = home.proofs;
  const f = homeFigures(lang);
  const fill = (s: string, values: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(values[k]));
  const items = [
    { figure: f.courses.n, label: t.courses, source: fill(t.measuredSource, { wins: f.courses.wins, plugin: f.measuredPlugin }), to: href(lang, 'examples', 'm-mockup') },
    { figure: f.reminders.n, label: fill(t.reminders, { n: f.reminders.n }), source: fill(t.measuredSource, { wins: f.reminders.wins, plugin: f.measuredPlugin }), to: href(lang, 'examples', 'm-remind') },
    { figure: `${f.best.min} / ${f.best.runs}`, label: t.successes, source: fill(t.studySource, { plugin: f.studyPlugin }), to: href(lang, 'study', 'resultats') },
    { figure: `${f.leaks.n} / ${f.leaks.runs}`, label: t.leaks, source: fill(t.studySource, { plugin: f.studyPlugin }), to: href(lang, 'study', 'pseudonymisation-fuites-d-identite') },
  ];
  return (
    <section className="section" aria-labelledby="proofs">
      <div className="container">
        <div className="section-head">
          <h2 id="proofs">{t.title}</h2>
          <p className="lead">{t.lead}</p>
        </div>
        <ul className="proofs">
          {items.map((p) => (
            <li key={p.label}>
              <strong>{p.figure}</strong>
              <span>{p.label}</span>
              <Link href={p.to}>{p.source}</Link>
            </li>
          ))}
        </ul>
        <p className="proofs-limit">
          {fill(t.limit, { runs: f.haiku.runs, haikuMin: f.haiku.min, haikuMax: f.haiku.max, smallMin: f.small.min, smallMax: f.small.max })}
        </p>
        <div className="actions">
          <Link className="btn btn-ghost" href={href(lang, 'study')}>
            {t.studyCta} <Arrow />
          </Link>
          <Link className="btn btn-ghost" href={href(lang, 'examples', 'mesures')}>
            {home.measuredCta} <Arrow />
          </Link>
          <Link className="btn btn-ghost" href={href(lang, 'model-tests')}>
            {home.testsCta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
