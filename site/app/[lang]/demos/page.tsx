import { DemoVideo } from '@/components/DemoVideo';
import { JsonLd } from '@/components/JsonLd';
import { PageHead } from '@/components/PageHead';
import { Info } from '@/components/Icons';
import { Rich } from '@/components/Rich';
import { demos } from '@/lib/demos';
import { getDict } from '@/lib/dict';
import { asLocale } from '@/lib/i18n';
import { breadcrumb } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'demos');
}

export default async function DemosPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).demos;
  return (
    <>
      <JsonLd data={[breadcrumb(lang, 'demos', t.title)]} />
      <section className="page-head">
        <PageHead mascot="salue" lang={lang}>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <p className="notice" role="note">
            <Info />
            <span>{t.note}</span>
          </p>
        </PageHead>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="demo-grid">
            {demos.map((d) => (
              <article key={d.id} className="demo-card">
                <DemoVideo id={d.id} lang={lang} t={t} heading="h2" />
                <p className="card-muted">{t.items[d.id]}</p>
                {t.notes[d.id] ? (
                  <p className="card-muted">
                    <Rich text={t.notes[d.id]} />
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
