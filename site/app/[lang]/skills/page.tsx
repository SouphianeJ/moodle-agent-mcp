import { JsonLd } from '@/components/JsonLd';
import { platforms } from '@/content/platforms';
import { PageHead } from '@/components/PageHead';
import { Download, FamilyIcon } from '@/components/Icons';
import { Rich } from '@/components/Rich';
import { getDict } from '@/lib/dict';
import { asLocale } from '@/lib/i18n';
import { breadcrumb } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';
import { scenarioFamilies } from '@/lib/scenarios';
import { skillZip } from '@/lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'skills');
}

export default async function SkillsPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).skills;
  const families = scenarioFamilies(lang);
  return (
    <>
      <JsonLd data={[breadcrumb(lang, 'skills', t.title)]} />
      <section className="page-head">
        <PageHead art="skills">
          <h1>{t.title}</h1>
          <p className="lead">
            <Rich text={t.lead} />
          </p>
        </PageHead>
      </section>
      <div className="container" style={{ paddingBottom: 72 }}>
        <section className="block" aria-labelledby="h-start">
          <h2 id="h-start">{t.startTitle}</h2>
          <ol className="steps steps-row">
            {t.start.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" aria-labelledby="h-list">
          <h2 id="h-list">{t.listTitle}</h2>
          <p className="card-muted">{t.listNote}</p>
          <div className="grid grid-3">
            {families.map((f) => (
              <article className="card skill-card" key={f.id}>
                <span className="ico">
                  <FamilyIcon name={f.icon} />
                </span>
                <h3 style={{ margin: 0 }}>{f.label}</h3>
                <p className="skill-quip">
                  <span>{t.ask}</span> {f.quip}
                </p>
                <p className="card-muted" style={{ margin: 0, fontSize: '0.95rem' }}>
                  {t.descriptions[f.id]}
                </p>
                <p className="skill-meta">
                  <code>{f.id}</code> · {f.scenarios.length} {f.scenarios.length === 1 ? t.scenario : t.scenarios}
                </p>
                <a className="btn btn-ghost" href={skillZip(f.id)} rel="noopener" aria-label={`${t.download} ${f.id}`}>
                  <Download /> {t.download}
                </a>
              </article>
            ))}
            <article className="card skill-card">
              <span className="ico">
                <FamilyIcon name="build" />
              </span>
              <h3 style={{ margin: 0 }}>{t.layout.label}</h3>
              <p className="skill-quip">
                <span>{t.ask}</span> {t.layout.quip}
              </p>
              <p className="card-muted" style={{ margin: 0, fontSize: '0.95rem' }}>
                {t.layout.description}
              </p>
              <p className="skill-meta">
                <code>{t.layout.id}</code> · {t.layout.meta}
              </p>
              <a className="btn btn-ghost" href={skillZip(t.layout.id)} rel="noopener" aria-label={`${t.download} ${t.layout.id}`}>
                <Download /> {t.download}
              </a>
            </article>
          </div>
        </section>

        <section className="block" aria-labelledby="h-platforms">
          <h2 id="h-platforms">{t.platformsTitle}</h2>
          <p className="lead" style={{ fontSize: '1.05rem' }}>
            <Rich text={t.platformsLead} />
          </p>
          <div className="platforms" style={{ marginTop: 20 }}>
            {platforms[lang].map((p) => (
              <details className="card platform platform-fold" key={p.name}>
                <summary>
                  <h3>{p.name}</h3> <span className="tag">{p.status}</span>
                </summary>
                <ol>
                  {p.steps.map((s) => (
                    <li key={s}>
                      <Rich text={s} />
                    </li>
                  ))}
                </ol>
                <p className="sources">
                  {lang === 'fr' ? 'Sources\u00a0:' : 'Sources:'}{' '}
                  {p.sources.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && ' · '}
                      <a href={s.url} rel="noopener">
                        {s.label}
                      </a>
                    </span>
                  ))}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="block" aria-labelledby="h-sync">
          <div className="split">
            <div>
              <h2 id="h-sync">{t.syncTitle}</h2>
              <p className="card-muted">
                <Rich text={t.syncText} />
              </p>
              <p className="card-muted">{t.licence}</p>
            </div>
            <pre className="terminal" tabIndex={0} role="region" aria-label="Claude Code">
              <code>{`# Claude Code\n/plugin marketplace add SouphianeJ/moodle-agent-mcp\n/plugin install moodle-agent-mcp@moodle-agent-mcp`}</code>
            </pre>
          </div>
        </section>
      </div>
    </>
  );
}
