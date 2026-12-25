import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';
import type { Table } from './types';

/** Public API prices, in US dollars per million tokens, as published on 25 December 2026. */
export const PRICES_DATE = '2026-12-25';
export const PRICES_URL = 'https://platform.claude.com/docs/en/about-claude/pricing';

type Price = { model: string; input: number; write5m: number; write1h: number; read: number; output: number };

export const prices: Price[] = [
  { model: 'Claude Haiku 4.5', input: 1, write5m: 1.25, write1h: 2, read: 0.1, output: 5 },
  { model: 'Claude Haiku 5.5 (≤\u00a0100K)', input: 0.1, write5m: 0.125, write1h: 0.2, read: 0.01, output: 0.5 },
  { model: 'Claude Haiku 5.5 (>\u00a0100K)', input: 0.5, write5m: 0.625, write1h: 1, read: 0.05, output: 2.5 },
  { model: 'Claude Sonnet 5.5', input: 2, write5m: 2.5, write1h: 4, read: 0.1, output: 10 },
  { model: 'Claude Opus 5.5', input: 4, write5m: 5, write1h: 8, read: 0.2, output: 20 },
];

/**
 * The session of the demo « Un cours en une demande » (Claude Sonnet 5.5, plugin 2.6.4-dev, 9 December 2026), summed over
 * its two turns: demos/cours-une-demande/MESURES.json, tokens_by_turn. Nothing else on the site carries a price.
 */
export const demoSession = {
  model: 'Claude Sonnet 5.5',
  cacheRead: 437335 + 752253,
  cacheWrite: 82807 + 42593,
  input: 22 + 14,
  output: 17973 + 13544,
};

/** The cost of a session, in dollars, with the cache written at the 5-minute rate and at the 1-hour rate. */
export function cost(p: Price, s: typeof demoSession) {
  const rest = (s.input * p.input + s.output * p.output + s.cacheRead * p.read) / 1e6;
  return {
    reads: (s.cacheRead * p.read) / 1e6,
    low: rest + (s.cacheWrite * p.write5m) / 1e6,
    high: rest + (s.cacheWrite * p.write1h) / 1e6,
  };
}

const sonnet = prices.find((p) => p.model === demoSession.model)!;
const total = demoSession.cacheRead + demoSession.cacheWrite + demoSession.input + demoSession.output;
const readPct = Math.round((demoSession.cacheRead / total) * 100);
const nbsp = ' ';

export type Pricing = {
  title: string;
  lead: string;
  table: Table;
  notes: string[];
  exampleTitle: string;
  example: string[];
  linkFaq: string;
};

export function getPricing(lang: Locale): Pricing {
  const fr = lang === 'fr';
  const num = (n: number) => n.toLocaleString(fr ? 'fr-FR' : 'en-US').replace(/ /g, nbsp);
  const usd = (n: number, digits = 2) => {
    const s = n.toLocaleString(fr ? 'fr-FR' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return fr ? `${s}${nbsp}$` : `$${s}`;
  };
  const c = cost(sonnet, demoSession);
  const row = (p: Price) => [p.model, ...[p.input, p.write5m, p.write1h, p.read, p.output].map((v) => usd(v, Number.isInteger(v * 100) ? 2 : 3))];
  if (fr) {
    return typography({
      title: 'Ce que représentent ces tokens en dollars',
      lead:
        'Les chiffres de cette page sont des tokens (des morceaux de mots). Pour s’en faire une idée, voici les prix publics de l’API, par million de tokens. Avec un abonnement Claude (Pro, Max, Team…), on ne paie pas au token : l’usage entre dans les limites de l’abonnement.',
      table: {
        head: ['Modèle', 'Entrée nouvelle', 'Écriture en cache (5 min)', 'Écriture en cache (1 h)', 'Relecture du cache', 'Sortie'],
        rows: prices.map(row),
      },
      notes: [
        'Prix publics de l’API au 25 décembre 2026, en dollars, hors taxes, susceptibles de changer : seule la page officielle des tarifs de l’API Claude fait foi.',
        'Le prix de Haiku 5.5 dépend de la longueur de la requête : jusqu’à 100 000 tokens, ou au-delà.',
      ],
      exampleTitle: 'Un exemple : la démonstration « Un cours en une demande »',
      example: [
        `Session ${demoSession.model} : ${num(demoSession.cacheRead)} tokens relus en cache, ${num(demoSession.cacheWrite)} écrits en cache, ${num(demoSession.input)} en entrée, ${num(demoSession.output)} en sortie.`,
        `Au tarif public de l’API, cela fait de ${usd(c.low)} à ${usd(c.high)} selon que le cache est écrit au tarif de 5 minutes ou d’une heure.`,
        `Les relectures du cache, ${readPct}${nbsp}% des tokens, comptent pour environ ${usd(c.reads)}.`,
      ],
      linkFaq: 'Voir aussi « Combien ça coûte ? » dans la FAQ',
    });
  }
  return {
    title: 'What these tokens come to in dollars',
    lead:
      'The figures on this page are tokens. To get an idea, here are the public API prices, per million tokens. With a Claude subscription (Pro, Max, Team…), you do not pay per token: the use falls within the limits of the subscription.',
    table: {
      head: ['Model', 'New input', 'Cache write (5 min)', 'Cache write (1 h)', 'Cache read', 'Output'],
      rows: prices.map(row),
    },
    notes: [
      'Public API prices as of 25 December 2026, in US dollars, before tax, and subject to change: only the official pricing page of the Claude API is authoritative.',
      'The price of Haiku 5.5 depends on the length of the prompt: up to 100,000 tokens, or more.',
    ],
    exampleTitle: 'An example: the “A course in one request” demo',
    example: [
      `${demoSession.model} session: ${num(demoSession.cacheRead)} tokens read from the cache, ${num(demoSession.cacheWrite)} written to the cache, ${num(demoSession.input)} input, ${num(demoSession.output)} output.`,
      `At the public API price, that comes to ${usd(c.low)} to ${usd(c.high)}, depending on whether the cache is written at the 5-minute or the 1-hour rate.`,
      `The cache reads, ${readPct}% of the tokens, account for about ${usd(c.reads)}.`,
    ],
    linkFaq: 'See also “How much does it cost?” in the FAQ',
  };
}
