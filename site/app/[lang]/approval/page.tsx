import Link from 'next/link';
import { Info } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { PageHead } from '@/components/PageHead';
import { Rich } from '@/components/Rich';
import { approval } from '@/content/approval';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { breadcrumb } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'approval');
}

export default async function ApprovalPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = approval[lang];
  const nav = getDict(lang).nav;
  return (
    <>
      <JsonLd data={[breadcrumb(lang, 'approval', t.title)]} />
      <section className="page-head">
        <PageHead mascot="securite" lang={lang}>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </PageHead>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-2">
            {t.blocks.map((b) => (
              <article className="card" key={b.id} id={b.id}>
                <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-sans)', fontWeight: 650 }}>{b.title}</h2>
                {b.lead && (
                  <p className="card-muted">
                    <Rich text={b.lead} />
                  </p>
                )}
                <ul className="card-muted" style={{ paddingLeft: '1.2em', margin: 0 }}>
                  {b.points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ul>
                {b.after && (
                  <p className="card-muted" style={{ marginTop: 14 }}>
                    <Rich text={b.after} />
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt" aria-labelledby="pages">
        <div className="container">
          <h2 id="pages">{t.figuresTitle}</h2>
          <div className="grid grid-2">
            {t.figures.map((f) => (
              <figure className="card" key={f.src} style={{ margin: 0 }}>
                <picture>
                  <source media="(max-width: 640px)" srcSet={f.small.src} width={f.small.width} height={f.small.height} />
                  <img src={f.src} alt={f.alt} width={f.width} height={f.height} style={{ width: '100%', height: 'auto' }} loading="lazy" />
                </picture>
                <figcaption style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: 12 }}>
                  {f.caption} <a href={f.src}>{t.enlarge}</a>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="notice" role="note" style={{ marginTop: 28 }}>
            <Info />
            <span>
              {t.note} <Link href={href(lang, 'security')}>{nav.security}</Link>.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
