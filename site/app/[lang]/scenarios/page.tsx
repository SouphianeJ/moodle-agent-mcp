import { JsonLd } from '@/components/JsonLd';
import { PageHead } from '@/components/PageHead';
import { ScenarioBrowser } from '@/components/ScenarioBrowser';
import { getDict } from '@/lib/dict';
import { demoById } from '@/lib/demos';
import { asLocale, href } from '@/lib/i18n';
import { breadcrumb } from '@/lib/jsonld';
import { pageMeta } from '@/lib/meta';
import { scenarioCount, scenarioFamilies, scenarioSource } from '@/lib/scenarios';

/** The video that shows a family of scenarios: a link to the /demos page, never a player (one video at most per page). */
const familyDemos: Record<string, string> = {
  'moodle-build-course-content': 'cours-une-demande',
  'moodle-create-game': 'jeu-mobile',
  'moodle-follow-class': 'croiser-relancer',
  'moodle-grade-student-work': 'correction-brouillon',
  'moodle-review-exam': 'bilan-examen',
  'moodle-maintain-course': 'maquette-rentree',
};

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta(asLocale((await params).lang), 'scenarios');
}

export default async function ScenariosPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).scenarios;
  const d = getDict(lang).demos;
  return (
    <>
      <JsonLd data={[breadcrumb(lang, 'scenarios', t.title.replace(/\d+/, String(scenarioCount)))]} />
      <section className="page-head">
        <PageHead mascot="reflechit" lang={lang}>
          <h1>{t.title.replace(/\d+/, String(scenarioCount))}</h1>
          <p className="lead">{t.lead}</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
            {t.generated.replace('{source}', scenarioSource)} {t.riskLegend}
          </p>
        </PageHead>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ScenarioBrowser
            families={scenarioFamilies(lang)}
            demos={Object.fromEntries(
              Object.entries(familyDemos).map(([family, id]) => [family, { href: href(lang, 'demos', id), label: d.see.replace('{title}', demoById(id).title[lang]) }]),
            )}
            labels={{ filterLabel: t.filterLabel, all: t.all, risk: t.risk, skill: t.skill }} />
        </div>
      </section>
    </>
  );
}
