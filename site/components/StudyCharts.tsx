import { study } from '@/content/study';
import { studyModels } from '@/lib/figures';
import type { Locale } from '@/lib/i18n';
import { Rich } from './Rich';

/** Conditions compared (lib/figures.ts): meta without the engine, meta with the engine. */
const COMPARED = [1, 2];

/** Without and with the engine: plain bars, each with its figure written beside it, read from the overview table of the study. */
export function StudyCharts({ lang }: { lang: Locale }) {
  const t = study[lang].charts;
  const models = studyModels(lang);
  const [before, link, after] = t.note.split(/[[\]]/);
  const panels = [
    { title: t.successes.replace('{n}', String(models[0].runs)), max: models[0].runs, values: models.map((m) => COMPARED.map((c) => m.successes[c])) },
    { title: t.tokens, max: Math.max(...models.flatMap((m) => COMPARED.map((c) => m.tokens[c] ?? 0))), values: models.map((m) => COMPARED.map((c) => m.tokens[c])) },
  ];
  return (
    <section className="section study-charts" aria-labelledby="h-charts">
      <div className="container">
        <h2 id="h-charts">{t.title}</h2>
        <p className="card-muted">
          <Rich text={t.lead} />
        </p>
        <ul className="bars-legend" aria-hidden="true">
          {t.series.map((s, i) => (
            <li key={s} className={`serie-${i}`}>
              {s}
            </li>
          ))}
        </ul>
        <div className="grid grid-2">
          {panels.map((p) => (
            <figure className="card bars" key={p.title}>
              <figcaption>{p.title}</figcaption>
              <dl>
                {models.map((m, k) => (
                  <div key={m.name}>
                    <dt>{m.name}</dt>
                    {p.values[k].map((v, i) => (
                      <dd key={t.series[i]} className={`serie-${i}`}>
                        <i style={{ width: `calc((100% - 3em) * ${((v ?? 0) / p.max).toFixed(3)})` }} aria-hidden="true" />
                        <span className="visually-hidden">{t.series[i]} </span>
                        <span>{v ?? '—'}</span>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </figure>
          ))}
        </div>
        <p className="card-muted bars-note">
          {before}
          <a href="#resultats">{link}</a>
          {after}
        </p>
      </div>
    </section>
  );
}
