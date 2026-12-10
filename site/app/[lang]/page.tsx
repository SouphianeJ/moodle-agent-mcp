import Link from 'next/link';
import { Conversation } from '@/components/Conversation';
import { DemoLink, DemoVideo } from '@/components/DemoVideo';
import { Arrow, Check, FamilyIcon, Shield } from '@/components/Icons';
import { Rich } from '@/components/Rich';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { scenarioCount, scenarioFamilies, toolCount } from '@/lib/scenarios';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), '');
}

const benefitIcons = ['time', 'plan', 'rights', 'undo'];

/** The title with its accent words wrapped, underlined by a hand-drawn stroke. */
function HeroTitle({ title, accent }: { title: string; accent: string }) {
  const at = title.indexOf(accent);
  if (at < 0) return <h1>{title}</h1>;
  // Keep the closing punctuation with the accent words, so that it never wraps alone.
  const end = at + accent.length;
  const tail = /^[.!?…]+/.exec(title.slice(end))?.[0] ?? '';
  return (
    <h1>
      {title.slice(0, at)}
      <span className="hl-wrap">
        <span className="hl">
          {accent}
          <svg className="hl-stroke" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 12C60 5 120 4 180 7s90 4 114-1" />
          </svg>
        </span>
        {tail}
      </span>
      {title.slice(end + tail.length)}
    </h1>
  );
}

/** A card in two voices: the plain name of the feature, what one says to oneself, then the exact explanation. */
function VoiceCard({ tag, title, text, icon }: { tag?: string; title: string; text: string; icon?: string }) {
  return (
    <article className="card voice">
      {icon ? (
        <span className="ico">
          <FamilyIcon name={icon} />
        </span>
      ) : null}
      {tag ? (
        <p className="card-tag">
          <Rich text={tag} />
        </p>
      ) : null}
      <h3>{title}</h3>
      <p className="card-muted">
        <Rich text={text} />
      </p>
    </article>
  );
}

export default async function Home({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).home;
  const families = scenarioFamilies(lang);
  const d = getDict(lang).demos;
  return (
    <>
      <section className="hero">
        {/* The layers of the MagicMood kit: night gradient (CSS), stars, the illustration and the mascot, clouds at the
            bottom. Every decoration has an empty alt; the text never sits on an image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-stars" src="/brand/starfield.svg" alt="" width={1600} height={800} aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <HeroTitle title={t.title} accent={t.titleAccent} />
            <p className="lead">
              <Rich text={t.lead} />
            </p>
            <p className="hero-brand">
              <Rich text={t.brandLine} />
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href={href(lang, 'install')}>
                {t.ctaPrimary} <Arrow />
              </Link>
              <Link className="btn btn-ghost" href={href(lang, 'examples')}>
                {t.ctaSecondary}
              </Link>
            </div>
            <ul className="facts">
              {t.facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.count === 'scenarios' ? scenarioCount : f.count === 'tools' ? toolCount : f.value}</strong>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-laptop" src="/brand/laptop-books-cap.svg" alt="" width={1200} height={730} aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-mascot" src="/brand/mascot-graduate-wand.svg" alt={t.mascotAlt} width={790} height={850} />
          </div>
        </div>
        <svg className="hero-clouds" viewBox="0 140 1600 480" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hero-cloud" x1="0" y1="0" x2=".12" y2="1">
              <stop stopColor="#e9c0ff" />
              <stop offset=".45" stopColor="#af7dfa" />
              <stop offset="1" stopColor="#7950d7" />
            </linearGradient>
          </defs>
          <path
            className="cloud-back"
            d="M0 432Q0 365 71 366Q103 278 191 311Q247 217 360 278Q398 186 492 215Q574 144 657 232Q763 183 831 285Q915 257 969 323Q1044 247 1130 315Q1249 245 1339 331Q1436 263 1535 353Q1574 332 1600 343V620H0Z"
            fill="url(#hero-cloud)"
          />
          <path
            className="cloud-front"
            d="M0 490Q111 413 225 483Q335 406 445 470Q572 365 676 463Q795 398 906 476Q1002 418 1123 476Q1257 414 1385 485Q1516 432 1600 487V620H0Z"
          />
        </svg>
      </section>

      <section className="section chat-section" aria-labelledby="chat">
        <div className="container chat-grid">
          <div className="section-head">
            <h2 id="chat">{t.demo.title}</h2>
            <p className="lead">{t.demo.lead}</p>
            <p className="chat-aside">
              <svg viewBox="0 0 60 40" fill="none" aria-hidden="true">
                <path d="M4 34C14 14 30 6 52 8M44 2l9 6-8 8" />
              </svg>
              {t.aside}
            </p>
          </div>
          <div className="hero-chat">
            <Conversation t={t.demo} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="demo">
        <div className="container demo-section">
          <div className="section-head">
            <h2 id="demo">{d.homeTitle}</h2>
            <p className="lead">{d.homeLead}</p>
          </div>
          <DemoVideo id="cours-une-demande" lang={lang} t={d} />
          <div className="actions">
            <Link className="btn btn-ghost" href={href(lang, 'demos')}>
              {d.all} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="benefits">
        <div className="container">
          <div className="section-head">
            <h2 id="benefits">{t.benefitsTitle}</h2>
          </div>
          <div className="grid grid-4">
            {t.benefits.map((b, i) => (
              <VoiceCard key={b.title} icon={benefitIcons[i] ?? 'plan'} {...b} />
            ))}
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="how">
        <div className="container">
          <div className="section-head">
            <h2 id="how">{t.howTitle}</h2>
          </div>
          <ol className="flow">
            {t.how.map((s, i) => (
              <li className="flow-step" key={s.title}>
                <span className="flow-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="card-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p>
                  <Rich text={s.text} />
                </p>
              </li>
            ))}
          </ol>
          <div className="actions">
            <Link className="btn btn-primary btn-big" href={href(lang, 'install')}>
              {t.startCta} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="scen">
        <div className="container">
          <div className="section-head">
            <h2 id="scen">{t.scenariosTitle.replace(/\d+/, String(scenarioCount))}</h2>
            <p className="lead">{t.scenariosText}</p>
          </div>
          <div className="grid grid-3">
            {families.map((f) => (
              <Link key={f.id} href={href(lang, 'scenarios', f.id)} className="card voice family-card">
                <span className="ico">
                  <FamilyIcon name={f.icon} />
                </span>
                <span className="card-tag">{f.label}</span>
                <h3 className="family-quip">{f.quip}</h3>
                {f.note ? <span className="family-note">{f.note}</span> : null}
                <span className="card-muted family-list">
                  {f.scenarios
                    .slice(0, 3)
                    .map((s) => s.title)
                    .join(' · ')}
                  {f.scenarios.length > 3 ? ' …' : ''}
                </span>
                <Arrow className="card-arrow" />
              </Link>
            ))}
          </div>
          <div className="actions">
            <Link className="btn btn-ghost" href={href(lang, 'scenarios')}>
              {t.scenariosCta.replace(/\d+/, String(scenarioCount))} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="trust">
        <div className="container">
          <div className="section-head">
            <h2 id="trust" className="with-icon">
              <Shield width={34} height={34} /> {t.trustTitle}
            </h2>
            <p className="lead">{t.trustLead}</p>
          </div>
          <ol className="trust">
            {t.trust.map((item, i) => (
              <li className="card voice" key={item.title}>
                <span className="lock-n" aria-hidden="true">
                  {i + 1}
                </span>
                {item.tag ? (
                  <p className="card-tag">
                    <Rich text={item.tag} />
                  </p>
                ) : null}
                <h3>{item.title}</h3>
                <p className="card-muted">
                  <Rich text={item.text} />
                </p>
              </li>
            ))}
          </ol>
          <p className="card-muted trust-more">{t.trustMore}</p>
          <div className="actions">
            <Link className="btn btn-ghost" href={href(lang, 'security')}>
              {t.trustCta} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="news">
        <div className="container">
          <div className="section-head">
            <h2 id="news">{t.news.title}</h2>
          </div>
          <ul className="done news-list">
            {t.news.items.map((item) => (
              <li key={item}>
                <Check />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="demo-links">
            <DemoLink id="badge-dessine" lang={lang} t={d} />
          </p>
        </div>
      </section>

      <section className="section tests-teaser" aria-label={t.testsCta}>
        <div className="container">
          <div className="callout">
            <p className="teaser-line">{t.testsLine}</p>
            <div className="actions" style={{ marginTop: 0 }}>
              <Link className="btn btn-primary" href={href(lang, 'examples', 'mesures')}>
                {t.measuredCta} <Arrow />
              </Link>
              <Link className="btn btn-ghost" href={href(lang, 'model-tests')}>
                {t.testsCta} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
