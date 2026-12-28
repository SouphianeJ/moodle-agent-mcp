import Link from 'next/link';
import { getDict } from '@/lib/dict';
import { fill, homeFigures } from '@/lib/figures';
import { href, type Locale } from '@/lib/i18n';
import { Arrow } from './Icons';

/** Four measured results, each linked to its source, and what they do not prove. The numbers come from lib/figures.ts. */
export function Proofs({ lang }: { lang: Locale }) {
  const home = getDict(lang).home;
  const t = home.proofs;
  const f = homeFigures(lang);
  const items = t.items.map((p) => ({
    title: fill(p.title, f.bench),
    text: fill(p.text, f.bench),
    source: fill(p.id === 'm-howto' ? t.answersSource : t.runsSource, { ...f.bench, wins: f.wins(p.id) }),
    to: href(lang, 'examples', p.id),
  }));
  return (
    <section className="section" aria-labelledby="proofs">
      <div className="container">
        <div className="section-head">
          <h2 id="proofs">{t.title}</h2>
          <p className="lead">{t.lead}</p>
        </div>
        <ul className="proofs">
          {items.map((p) => (
            <li key={p.to}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
              <Link href={p.to}>{p.source}</Link>
            </li>
          ))}
        </ul>
        <p className="proofs-limit">
          {fill(t.limit, { plugin: f.studyPlugin, runs: f.haiku.runs, haikuMin: f.haiku.min, haikuMax: f.haiku.max, smallMin: f.small.min, smallMax: f.small.max })}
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
