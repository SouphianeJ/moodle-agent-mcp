import { about } from '@/content/about';
import { getDict } from '@/lib/dict';
import { href, type PageKey } from '@/lib/i18n';
import { pageSeo } from '@/lib/meta';
import { site } from '@/lib/site';

// /llms.txt: the site in one text file for the AI assistants (llmstxt.org), built from the same content as the pages.
export const dynamic = 'force-static';

const sections: [string, PageKey[]][] = [
  ['Start here', ['about', 'install', 'faq']],
  ['What it does', ['scenarios', 'examples', 'demos', 'skills']],
  ['Security and privacy', ['security', 'approval', 'privacy']],
  ['Measurements', ['study', 'model-tests']],
  ['Optional', ['plugins', 'legal']],
];

export function GET() {
  const t = about.en;
  const link = (page: PageKey) => {
    const s = pageSeo('en', page);
    return `- [${s.title.replace(' · MagicMood', '')}](${site.url}${href('en', page)}): ${s.description}`;
  };
  const facts = t.facts.rows.map(([k, v]) => `- ${k}: ${v}`);
  const text = [
    `# MagicMood`,
    `> ${t.lead}`,
    `${t.factsTitle}:`,
    facts.join('\n'),
    ...sections.map(([title, pages]) => `## ${title}\n\n${pages.map(link).join('\n')}`),
    `## Français\n\n- [${getDict('fr').meta.title}](${site.url}/fr/) : ${pageSeo('fr', '').description}\n- [${pageSeo('fr', 'about').title}](${site.url}${href('fr', 'about')}) : ${pageSeo('fr', 'about').description}`,
    `## Source\n\n- [Skills and website](${site.repo}): public repository. Texts of the site: CC BY 4.0.`,
  ].join('\n\n');
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
