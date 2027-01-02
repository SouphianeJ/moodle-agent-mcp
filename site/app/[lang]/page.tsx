import Link from 'next/link';
import { DemoLink, DemoThumb, DemoVideo } from '@/components/DemoVideo';
import { HeroSparkles } from '@/components/HeroSparkles';
import { Arrow, Check, FamilyIcon, Shield } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { Proofs } from '@/components/Proofs';
import { Rich } from '@/components/Rich';
import { Teaser } from '@/components/Teaser';
import { teaser, teaserScenes } from '@/content/teaser';
import { getDict } from '@/lib/dict';
import { asLocale, href } from '@/lib/i18n';
import { software, website } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';
import { scenarioCount, scenarioFamilies, toolCount } from '@/lib/scenarios';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), '');
}

const benefitIcons = ['build', 'assess', 'game', 'follow', 'rights', 'undo'];

/** The title with its accent words in orange. */
function HeroTitle({ title, accent }: { title: string; accent: string }) {
  const at = title.indexOf(accent);
  if (at < 0) return <h1>{title}</h1>;
  return (
    <h1>
      {title.slice(0, at)}
      <span className="hl">{accent}</span>
      {title.slice(at + accent.length)}
    </h1>
  );
}

export default async function Home({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).home;
  const words = teaser[lang];
  const families = scenarioFamilies(lang);
  const d = getDict(lang).demos;
  return (
    <>
      <JsonLd data={[website(lang), software(lang)]} />
      <section className="hero">
        {/* The scene of the MagicMood kit v2 (the mascot on the open book, in the clouds) is a background of the section
            (globals.css): purely decorative, so it has no alternative text; title, text and buttons stay in the page. */}
        <HeroSparkles pause={getDict(lang).nav.pauseMotion} />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <HeroTitle title={t.title} accent={t.titleAccent} />
            <p className="lead">
              <Rich text={t.lead} />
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
        </div>
      </section>

      <section className="section" aria-labelledby="demo">
        <div className="container demo-section">
          <div className="section-head">
            <h2 id="demo">{d.homeTitle}</h2>
            <p className="lead">{d.homeLead}</p>
          </div>
          <div className="demo-stage">
            <DemoVideo id="cours-une-demande" lang={lang} t={d} />
            <div className="demo-side">
              <DemoThumb id="jeu-mobile" lang={lang} />
              <DemoThumb id="bilan-examen" lang={lang} />
              <DemoThumb id="croiser-relancer" lang={lang} />
            </div>
          </div>
          <div className="actions">
            <Link className="btn btn-ghost" href={href(lang, 'demos')}>
              {d.all} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start">
        <div className="container">
          <div className="section-head">
            <h2 id="start">{t.doorsTitle}</h2>
          </div>
          <div className="grid grid-2">
            {t.doors.map((door) => (
              <article className="card door" key={door.title}>
                <h3>{door.title}</h3>
                <p className="card-muted">{door.text}</p>
                <ul>
                  {door.links.map((l) => (
                    <li key={l.label}>
                      <Link href={href(lang, ...l.to)}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
                <Link className="btn btn-ghost" href={href(lang, ...door.to)}>
                  {door.cta} <Arrow />
                </Link>
              </article>
            ))}
          </div>
          <p className="card-muted doors-note">{t.doorsNote}</p>
        </div>
      </section>

      <section className="section alt" aria-labelledby="benefits">
        <div className="container">
          <div className="section-head">
            <h2 id="benefits">{t.benefitsTitle}</h2>
          </div>
          <div className="grid grid-3">
            {t.benefits.map((b, i) => (
              <article className="card" key={b.title}>
                <span className="ico">
                  <FamilyIcon name={benefitIcons[i] ?? 'plan'} />
                </span>
                {b.tag ? <p className="card-tag">{b.tag}</p> : null}
                <h3>{b.title}</h3>
                <p className="card-muted">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="teaser">
        <div className="container">
          <div className="section-head">
            <h2 id="teaser">{t.teaser.title}</h2>
            <p className="lead">
              {t.teaser.lead} <Link href={href(lang, 'demos')}>{t.teaser.demos}</Link>
            </p>
          </div>
          <Teaser lang={lang} play={t.teaser.play} pause={t.teaser.pause} words={t.teaser.label} />
          {/* The words of the teaser, for screen readers and search engines: the same file draws them in the video. */}
          <details className="teaser-words">
            <summary>{t.teaser.wordsTitle}</summary>
            <ol>
              <li>{words.open.join(' ')}</li>
              <li>{words.plug}</li>
              {teaserScenes.map((key) => (
                <li key={key}>
                  <strong>{words[key].title.join(' ')}</strong> {words[key].ask.join(' ')} {words[key].does.join(lang === 'fr' ? ' ; ' : '; ')}.
                </li>
              ))}
              <li>
                {words.end.join(' ')} {words.figures(scenarioCount, toolCount)}. {words.badge}.
              </li>
              <li>{words.legal.join(' ')}</li>
            </ol>
          </details>
        </div>
      </section>

      <Proofs lang={lang} />

      <section className="section band" aria-labelledby="how">
        <span className="clouds clouds-top" aria-hidden="true" />
        <span className="clouds clouds-bottom" aria-hidden="true" />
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
          <p className="band-brand">
            <Rich text={t.brandLine} />
          </p>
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
          <div className="grid grid-3">
            {t.news.top.map((n) => (
              <article className="card" key={n.title}>
                <h3>{n.title}</h3>
                <p className="card-muted">{n.text}</p>
                <Link href={href(lang, n.page, n.hash)}>{n.cta}</Link>
              </article>
            ))}
          </div>
          <details className="fold">
            <summary>{t.news.moreTitle}</summary>
            {[
              { title: t.news.itemsTitle, items: t.news.items },
              { title: t.news.beforeTitle, items: t.news.before },
            ].map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul className="done news-list">
                  {g.items.map((item) => (
                    <li key={item}>
                      <Check />
                      <span>
                        <Rich text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
          <p className="demo-links">
            <DemoLink id="badge-dessine" lang={lang} t={d} />
          </p>
        </div>
      </section>
    </>
  );
}
