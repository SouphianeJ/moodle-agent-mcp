import Link from 'next/link';
import { PageHead } from '@/components/PageHead';
import { Rich } from '@/components/Rich';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).faq;
  return pageMeta(lang, 'faq', t.title, t.lead);
}

export default async function FaqPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).faq;
  return (
    <>
      <section className="page-head">
        <PageHead mascot="loupe">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </PageHead>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container faq">
          {t.items.map((item) => (
            <details key={item.q}>
              <summary>
                <h2>{item.q}</h2>
              </summary>
              <p>
                <Rich text={item.a} />
                {item.more ? (
                  <>
                    {' '}
                    <Link href={href(lang, 'model-tests', 'pricing')}>{item.more}</Link>
                  </>
                ) : null}
              </p>
              {item.points ? (
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
