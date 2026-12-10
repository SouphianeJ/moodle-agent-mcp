import Link from 'next/link';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };

// Served by the web server for any unknown address (see deploy/Caddyfile.site).
export async function generateMetadata({ params }: Props) {
  const lang = asLocale((await params).lang);
  return { title: lang === 'fr' ? 'Page introuvable · MagicMood' : 'Page not found · MagicMood', robots: { index: false } };
}

export default async function Missing({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).missing;
  return (
    <section className="page-head missing">
      <div className="container">
        {/* The mascot of the kit, as a decoration: the text says everything. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="missing-art" src="/brand/magicmood/mascot-graduate-wand-3d.avif" alt="" width={680} height={850} />
        <p className="eyebrow">{t.kicker}</p>
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <div className="actions">
          <Link className="btn btn-primary" href={href(lang)}>
            {t.back}
          </Link>
        </div>
      </div>
    </section>
  );
}
