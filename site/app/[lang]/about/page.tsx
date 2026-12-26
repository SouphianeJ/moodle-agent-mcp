import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Results } from '@/components/Results';
import { Rich } from '@/components/Rich';
import { about } from '@/content/about';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { breadcrumb, software } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'about');
}

export default async function AboutPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = about[lang];
  const nav = getDict(lang).nav;
  return (
    <>
      <JsonLd data={[software(lang), breadcrumb(lang, 'about', t.title)]} />
      <section className="page-head">
        <div className="container">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="en-bref">
        <div className="container">
          <h2 id="en-bref">{t.factsTitle}</h2>
          <Results table={t.facts} label={t.factsTitle} />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          {t.sections.map((s) => (
            <div key={s.id} id={s.id} style={{ marginBottom: 32 }}>
              <h2>{s.title}</h2>
              {s.text ? (
                <p className="card-muted">
                  <Rich text={s.text} />
                </p>
              ) : null}
              {s.points ? (
                <ul className="prose-list">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <p>
            {t.more} <Link href={href(lang, 'study')}>{nav.study}</Link>,{' '}
            <Link href={href(lang, 'security')}>{nav.security}</Link>, <Link href={href(lang, 'privacy')}>{nav.privacy}</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
