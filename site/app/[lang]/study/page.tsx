import { JsonLd } from '@/components/JsonLd';
import { Results } from '@/components/Results';
import { Rich } from '@/components/Rich';
import { StudyCharts } from '@/components/StudyCharts';
import { study } from '@/content/study';
import type { StudyBlock } from '@/content/study';
import { asLocale } from '@/lib/i18n';
import { breadcrumb, studyDataset } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'study');
}

function Block({ b }: { b: StudyBlock }) {
  switch (b.t) {
    case 'h3':
      return (
        <h3 id={b.id} style={{ marginTop: 28 }}>
          {b.title}
        </h3>
      );
    case 'p':
      return (
        <p className="card-muted" style={{ marginTop: 14 }}>
          <Rich text={b.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="prose-list">
          {b.items.map((p) => (
            <li key={p}>
              <Rich text={p} />
            </li>
          ))}
        </ul>
      );
    case 'table':
      return <Results table={{ head: b.head, rows: b.rows }} label={b.caption} />;
  }
}

export default async function StudyPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = study[lang];
  const d = t.data;
  const colon = lang === 'fr' ? '\u00a0: ' : ': ';
  const base = `/etude/${d.file}`;
  return (
    <>
      <JsonLd data={[studyDataset(lang), breadcrumb(lang, 'study', t.title)]} />
      <section className="page-head">
        <div className="container">
          <h1>{t.title}</h1>
          <p className="lead">
            <Rich text={t.lead} />
          </p>
        </div>
      </section>
      <StudyCharts lang={lang} />
      {t.sections.map((s, i) => (
        <section className={i % 2 ? 'section alt' : 'section'} key={s.id} id={s.id} aria-labelledby={`h-${s.id}`}>
          <div className="container">
            <h2 id={`h-${s.id}`}>{s.title}</h2>
            {s.id === 'petit-lexique' ? (
              <details className="fold">
                <summary>{t.glossary.replace('{n}', String(s.blocks.reduce((n, b) => n + (b.t === 'ul' ? b.items.length : 0), 0)))}</summary>
                {s.blocks.map((b, j) => (
                  <Block b={b} key={j} />
                ))}
              </details>
            ) : (
              s.blocks.map((b, j) => <Block b={b} key={j} />)
            )}
          </div>
        </section>
      ))}
      <section className={t.sections.length % 2 ? 'section alt' : 'section'} id={d.id} aria-labelledby="h-data">
        <div className="container split">
          <div>
            <h2 id="h-data">{d.title}</h2>
            <p className="card-muted">{d.text}</p>
            <p>
              <a className="btn btn-primary" href={base}>
                {d.fileLabel}
              </a>
            </p>
            <ul className="prose-list">
              <li>
                <code>{d.file}</code>
              </li>
              <li>
                {d.sizeLabel}
                {colon}
                {d.size}
              </li>
              <li>
                {d.shaLabel}
                {colon}
                <code style={{ wordBreak: 'break-all' }}>{d.sha}</code> (<a href={`${base}.sha256`}>{d.shaFileLabel}</a>)
              </li>
            </ul>
            <h3 style={{ marginTop: 28 }}>{d.contentTitle}</h3>
            <ul className="prose-list">
              {d.items.map((p) => (
                <li key={p}>
                  <Rich text={p} />
                </li>
              ))}
            </ul>
            <p className="card-muted">{d.note}</p>
          </div>
          <div>
            <h2>{d.licenceTitle}</h2>
            <p className="card-muted">
              <Rich text={d.licence} />
            </p>
            <p>
              <a href={d.licenceUrl} rel="noopener noreferrer">
                {d.licenceLink}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
