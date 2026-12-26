import Link from 'next/link';
import { Info } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { Results } from '@/components/Results';
import { Rich } from '@/components/Rich';
import { privacy } from '@/content/privacy';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { breadcrumb } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'privacy');
}

export default async function PrivacyPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = privacy[lang];
  const nav = getDict(lang).nav;
  return (
    <>
      <JsonLd data={[breadcrumb(lang, 'privacy', t.title)]} />
      <section className="page-head">
        <div className="container">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            {t.sections.map((s) => (
              <article className="card" key={s.id} id={s.id}>
                <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-sans)', fontWeight: 650 }}>{s.title}</h2>
                <ul className="card-muted" style={{ paddingLeft: '1.2em', margin: 0 }}>
                  {s.points?.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt" aria-labelledby="donnees">
        <div className="container">
          <h2 id="donnees">{t.tableTitle}</h2>
          <p className="card-muted">{t.tableLead}</p>
          <Results table={t.table} label={t.tableTitle} />
        </div>
      </section>
      <section className="section" aria-labelledby="reduire">
        <div className="container">
          <h2 id="reduire">{t.reduceTitle}</h2>
          <ul>
            {t.reduce.map((p) => (
              <li key={p}>
                <Rich text={p} />
              </li>
            ))}
          </ul>
          <p className="notice" role="note" style={{ marginTop: 28 }}>
            <Info />
            <span>
              {t.note} {t.more} <Link href={href(lang, 'security')}>{nav.security}</Link>,{' '}
              <Link href={href(lang, 'approval')}>{nav.approval}</Link>.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
