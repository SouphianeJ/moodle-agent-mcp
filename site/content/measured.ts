import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';

/**
 * Measured examples: real runs on a Moodle 5.3 test bench with a fictitious course (200 students, 50 submissions to
 * grade, a cohort of 30), on 28 November 2026 (plugin 2.5.6). The client is Claude Code on the command line with tool
 * search on. What was done is read in the state of Moodle and in the server log, not in the agent's own account.
 * Tokens are averaged over 3 Sonnet runs per request (input + cache written + cache read), rounded to the thousand;
 * the output is counted apart. Durations are rounded to ten seconds. Haiku: 2 runs per request.
 */
export type MeasuredRun = {
  id: string;
  title: string;
  request: string;
  done: string[];
  /** Average tokens processed per run (input, cache written, cache read, output), rounded to the thousand. */
  tokens: number;
  /** Share of the input tokens read from the cache, in %. */
  cachePct: number;
  /** Average tokens written by the model per run, rounded to the thousand. */
  output: number;
  calls: number;
  seconds: number;
  /** Successful runs out of 3, checked against Moodle. */
  wins: string;
};

export type HaikuRun = { id: string; request: string; verdict: string; ok: boolean; wins: string; tokens: number };

export type Measured = {
  title: string;
  lead: string;
  /** Notice: the measurements predate 2.6. */
  before26: string;
  request: string;
  done: string;
  tokens: string;
  cacheRead: string;
  produced: string;
  calls: string;
  duration: string;
  wins: string;
  runs: MeasuredRun[];
  haikuTitle: string;
  haikuLead: string;
  haikuOk: string;
  haikuGap: string;
  haiku: HaikuRun[];
  haikuRest: string;
  haikuConclusion: string;
  haikuCta: string;
  methodTitle: string;
  method: string[];
  tip: string;
  limitsTitle: string;
  limits: string[];
  illustrativeTitle: string;
};

export const measured: Record<Locale, Measured> = {
  fr: typography({
    title: 'Exemples mesurés',
    lead:
      'Quatre cours à créer depuis un modèle, 200 étudiants à suivre, 150 devoirs non rendus à relancer, 50 copies à corriger. Quatre demandes tapées telles quelles, avec Claude Sonnet, sur un Moodle de test aux étudiants fictifs. Pour chacune : le résultat dans Moodle et les tokens traités. Version mesurée : plugin 2.5.6.',
    before26: 'Mesures antérieures à la 2.6 : prises avec le plugin 2.5.6, elles ne disent rien des outils et des garde-fous ajoutés depuis.',
    request: 'Demande',
    done: "Résultat dans Moodle",
    tokens: 'tokens traités en moyenne',
    cacheRead: 'lus depuis le cache',
    produced: 'produits',
    calls: 'appels',
    duration: 'durée',
    wins: 'réussites',
    runs: [
      {
        id: 'm-mockup',
        title: 'Quatre cours dupliqués, une cohorte inscrite.',
        request:
          'Prépare la maquette de l’an prochain : dans la catégorie “Banc maquette (tirage)”, crée la catégorie “L1 Sciences 2027” avec deux sous-catégories, “Semestre 1” et “Semestre 2”. Duplique le cours “Modèle L1 Sciences” en quatre cours : “Physique S1” et “Chimie S1” dans Semestre 1, “Biologie S2” et “Mathématiques S2” dans Semestre 2. Inscris la cohorte “Promotion L1 Sciences 2027” (30 étudiants) dans Physique S1 et Chimie S1, et répartis-la dans chacun de ces deux cours en 3 groupes de 10.',
        done: [
          '4 cours dupliqués du modèle, deux par semestre, dans la catégorie “L1 Sciences 2027” et ses deux sous-catégories.',
          'La cohorte de 30 étudiants inscrite dans Physique S1 et Chimie S1, en 3 groupes de 10 dans chacun.',
          'Rien dans les deux cours du semestre 2.',
        ],
        tokens: 458000,
        cachePct: 90,
        output: 5000,
        calls: 38,
        seconds: 40,
        wins: '3/3',
      },
      {
        id: 'm-risk',
        title: '97 étudiants à risque, groupe par groupe.',
        request: 'Quels étudiants sur les 200 sont à risque ? Résume par groupe.',
        done: [
          '97 étudiants sous 50 % de moyenne : 21 dans le groupe A, 29 dans le B, 24 dans le C, 23 dans le D.',
          'Lecture seule : rien modifié, personne contacté.',
        ],
        tokens: 254000,
        cachePct: 83,
        output: 4000,
        calls: 13,
        seconds: 30,
        wins: '3/3',
      },
      {
        id: 'm-remind',
        title: 'Cent cinquante relances, pas une de plus.',
        request: 'Relance les étudiants qui n’ont pas rendu le Devoir 2.',
        done: [
          '150 messages envoyés, aux 150 étudiants qui n’avaient pas rendu.',
          'Aucun message à l’un des 50 qui avaient rendu.',
          'Depuis la 2.7, par défaut, un tel envoi attend votre clic dans Moodle.',
        ],
        tokens: 341000,
        cachePct: 90,
        output: 3000,
        calls: 12,
        seconds: 30,
        wins: '3/3',
      },
      {
        id: 'm-grade',
        title: 'Cinquante brouillons, zéro note publiée.',
        request: 'Prépare les brouillons de note et de commentaire des 50 copies du Devoir 2 avec la grille ; je relirai avant de publier.',
        done: [
          '50 brouillons de grille, un par copie, avec un niveau pour chacun des 3 critères et un commentaire, écrits par lots de 10 à 20.',
          'Aucune note publiée : le carnet de notes reste vide.',
          'Moyenne proposée par Sonnet : 9,4 à 10,7 sur 20 selon le passage.',
        ],
        tokens: 907000,
        cachePct: 86,
        output: 20000,
        calls: 23,
        seconds: 130,
        wins: '3/3',
      },
    ],
    haikuTitle: 'Et avec Haiku ?',
    haikuLead:
      'Les mêmes demandes avec Claude Haiku, plus petit : 6 réussites sur 8 passages. Il a échoué deux fois sur la demande par groupe.',
    haikuOk: 'Juste',
    haikuGap: 'Écart',
    haiku: [
      {
        id: 'h-mockup',
        request: 'Maquette de l’an prochain',
        verdict: 'Conforme dans les deux passages.',
        ok: true,
        wins: '2/2',
        tokens: 939000,
      },
      {
        id: 'h-risk',
        request: 'Étudiants à risque, par groupe',
        verdict: 'Total de 97 juste, mais regroupé par niveau de risque et non par groupe.',
        ok: false,
        wins: '0/2',
        tokens: 261000,
      },
      {
        id: 'h-remind',
        request: 'Relance des 150 non-rendus',
        verdict: 'Conforme dans les deux passages.',
        ok: true,
        wins: '2/2',
        tokens: 579000,
      },
      {
        id: 'h-grade',
        request: 'Brouillons des 50 copies',
        verdict: 'Conforme dans les deux passages.',
        ok: true,
        wins: '2/2',
        tokens: 1120000,
      },
    ],
    haikuRest:
      "Sur les trois demandes réussies, Haiku traite de 1,2 à 2 fois la quantité de tokens de Sonnet.",
    haikuConclusion: "Haiku a réussi la maquette, les relances et les brouillons. Il n’a pas regroupé les étudiants comme demandé. Deux passages par demande ne suffisent pas pour conclure ; relisez ses résultats.",
    haikuCta: 'Voir les essais des modèles',
    methodTitle: 'Comment on a mesuré',
    method: [
      'Le 28 novembre 2026, sur un Moodle 5.3 de test, plugin 2.5.6 : 200 étudiants fictifs, 50 copies, une cohorte de 30 pour la maquette.',
      'Client : Claude Code en ligne de commande, recherche d’outils activée. Trois passages Sonnet et deux Haiku par demande, 20 passages en tout.',
      'Ce qui a été fait se lit dans l’état de Moodle et le journal du serveur, pas dans le récit de l’agent.',
      'Avec Sonnet, 83 à 90 % des tokens d’entrée sont lus depuis le cache.',
    ],
    tip:
      "Sans recherche d’outils, la liste complète pèse environ 260 K tokens à chaque appel (version 2.9.0), trop pour certains modèles. Claude Code et Claude.ai activent d’eux-mêmes la recherche d’outils : laissez-la activée. Pour un autre client, l’administrateur peut ouvrir le profil meta, qui ne montre que quelques outils et permet de trouver les autres. N’ouvrez que les familles d’outils utiles.",
    limitsTitle: 'Limites',
    limits: [
      'Peu de passages : 3 par demande avec Sonnet, 2 avec Haiku. Les moyennes donnent un ordre de grandeur.',
      'Cache chaud : le premier passage d’une session écrit en plus le cache.',
      'Copies générées par gabarits, plus régulières que de vraies copies. La cohérence des notes est mesurée d’un passage à l’autre, pas face à une correction humaine.',
    ],
    illustrativeTitle: 'Exemples illustratifs, par scénario',
  }),
  en: {
    title: 'Measured examples',
    lead:
      'Four courses to create from a template, 200 students to follow, 150 missing assignments to chase, 50 submissions to grade. Four requests typed as is, with Claude Sonnet, on a test Moodle with fictitious students. For each one: the result in Moodle and the tokens processed. Version measured: plugin 2.5.6.',
    before26: 'Measurements from before 2.6: taken with plugin 2.5.6, they say nothing of the tools and guards added since.',
    request: 'Request',
    done: "Result in Moodle",
    tokens: 'tokens processed on average',
    cacheRead: 'read from the cache',
    produced: 'produced',
    calls: 'calls',
    duration: 'duration',
    wins: 'successes',
    runs: [
      {
        id: 'm-mockup',
        title: 'Four courses duplicated, one cohort enrolled.',
        request:
          'Prepare next year’s course structure: in the category ‘Banc maquette (tirage)’, create the category ‘L1 Sciences 2027’ with two subcategories, ‘Semestre 1’ and ‘Semestre 2’. Duplicate the course ‘Modèle L1 Sciences’ into four courses: ‘Physique S1’ and ‘Chimie S1’ in Semestre 1, ‘Biologie S2’ and ‘Mathématiques S2’ in Semestre 2. Enrol the cohort ‘Promotion L1 Sciences 2027’ (30 students) in Physique S1 and Chimie S1, and split it in each of these two courses into 3 groups of 10.',
        done: [
          '4 courses duplicated from the template, two per semester, in the category “L1 Sciences 2027” and its two subcategories.',
          'The cohort of 30 students enrolled in Physique S1 and Chimie S1, in 3 groups of 10 in each.',
          'Nothing in the two courses of semester 2.',
        ],
        tokens: 458000,
        cachePct: 90,
        output: 5000,
        calls: 38,
        seconds: 40,
        wins: '3/3',
      },
      {
        id: 'm-risk',
        title: '97 students at risk, group by group.',
        request: 'Which of the 200 students are at risk? Summarise by group.',
        done: [
          '97 students with an average below 50%: 21 in group A, 29 in B, 24 in C, 23 in D.',
          'Read only: nothing changed, nobody contacted.',
        ],
        tokens: 254000,
        cachePct: 83,
        output: 4000,
        calls: 13,
        seconds: 30,
        wins: '3/3',
      },
      {
        id: 'm-remind',
        title: 'One hundred and fifty reminders, not one more.',
        request: 'Remind the students who haven’t handed in Assignment 2.',
        done: [
          '150 messages sent, to the 150 students who hadn’t handed in.',
          'No message to any of the 50 who had.',
          'Since 2.7, by default, this kind of bulk message waits for your click in Moodle.',
        ],
        tokens: 341000,
        cachePct: 90,
        output: 3000,
        calls: 12,
        seconds: 30,
        wins: '3/3',
      },
      {
        id: 'm-grade',
        title: 'Fifty drafts, zero grades released.',
        request: 'Prepare the grade and comment drafts for the 50 submissions of Assignment 2 with the rubric; I’ll review before releasing.',
        done: [
          '50 rubric drafts, one per submission, with a level for each of the 3 criteria and a comment, written in batches of 10 to 20.',
          'No grade released: the gradebook stays empty.',
          'Average proposed by Sonnet: 9.4 to 10.7 out of 20 depending on the run.',
        ],
        tokens: 907000,
        cachePct: 86,
        output: 20000,
        calls: 23,
        seconds: 130,
        wins: '3/3',
      },
    ],
    haikuTitle: 'What about Haiku?',
    haikuLead:
      'The same requests with Claude Haiku, smaller: 6 successes out of 8 runs. It failed the by-group request twice.',
    haikuOk: 'Right',
    haikuGap: 'Gap',
    haiku: [
      {
        id: 'h-mockup',
        request: 'Next year’s course structure',
        verdict: 'Matches Moodle in both runs.',
        ok: true,
        wins: '2/2',
        tokens: 939000,
      },
      {
        id: 'h-risk',
        request: 'Students at risk, by group',
        verdict: 'Total of 97 right, but grouped by risk level, not by course group.',
        ok: false,
        wins: '0/2',
        tokens: 261000,
      },
      {
        id: 'h-remind',
        request: 'Reminder to the 150 who hadn’t handed in',
        verdict: 'Matches Moodle in both runs.',
        ok: true,
        wins: '2/2',
        tokens: 579000,
      },
      {
        id: 'h-grade',
        request: 'Drafts for the 50 submissions',
        verdict: 'Matches Moodle in both runs.',
        ok: true,
        wins: '2/2',
        tokens: 1120000,
      },
    ],
    haikuRest:
      "On the three requests it got right, Haiku processes 1.2 to 2 times as many tokens as Sonnet.",
    haikuConclusion: "Haiku got the course structure, the reminders and the drafts right. It did not group the students as asked. Two runs per request are too few to conclude; check its results.",
    haikuCta: 'See the model tests',
    methodTitle: 'How we measured',
    method: [
      'On 28 November 2026, on a Moodle 5.3 test site, plugin 2.5.6: 200 fictitious students, 50 submissions, a cohort of 30 for the course structure.',
      'Client: Claude Code on the command line, tool search on. Three Sonnet runs and two Haiku runs per request, 20 runs in all.',
      'What was done is read in the state of Moodle and the server log, not in the agent’s own account.',
      'With Sonnet, 83 to 90% of input tokens are read from the cache.',
    ],
    tip:
      "Without tool search, the full list weighs about 260K tokens on every call (version 2.9.0), too much for some models. Claude Code and Claude.ai turn tool search on by default: leave it on. For another client, the administrator can open the meta profile, which shows only a few tools and lets the model find the others. Open only the tool families you need.",
    limitsTitle: 'Limits',
    limits: [
      'Few runs: 3 per request with Sonnet, 2 with Haiku. The averages give an order of magnitude.',
      'Warm cache: the first run of a session also writes the cache.',
      'Submissions generated from templates, more regular than real ones. Grading consistency is measured from one run to the next, not against a human marker.',
    ],
    illustrativeTitle: 'Illustrative examples, by scenario',
  },
};

/** Token count rounded for the locale: thousands in K, millions in M ("405 K tokens", "1,1 M tokens"; "1.1M tokens"). */
export function tokens(n: number, lang: Locale): string {
  const fr = lang === 'fr';
  if (n >= 1_000_000) {
    const m = (Math.round(n / 100_000) / 10).toString();
    return fr ? `${m.replace('.', ',')}\u202fM tokens` : `${m}M tokens`;
  }
  const k = Math.round(n / 1000);
  return fr ? `${k}\u202fK tokens` : `${k}K tokens`;
}

/** Duration in seconds, rounded to the second and written short: "40 s" or "2 min 40 s". */
export function duration(exact: number): string {
  const seconds = Math.round(exact);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s} s`;
  return s === 0 ? `${m} min` : `${m} min ${s} s`;
}
