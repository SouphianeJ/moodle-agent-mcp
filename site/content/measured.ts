import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';

/**
 * Measured examples: real runs on a Moodle 5.3 test bench, on 28 December 2026 (plugin 2.9.2, Claude Sonnet 5.5). The
 * figures of each run are in data/bench-2.9.2.json, copied from the report of the bench; the `{...}` of these texts are
 * filled in from that file by lib/figures.ts, which also computes the averages. What was done is read in the database of
 * Moodle, compared before and after the run, not in the assistant's own account.
 */
export type MeasuredText = {
  /** The task in data/bench-2.9.2.json; also the anchor of the card. */
  id: 'm-remind' | 'm-enrol' | 'm-year' | 'm-howto';
  title: string;
  /** What the teacher typed: one request, or several questions asked separately. */
  requests: string[];
  done: string[];
  /** What the result does not say by itself: a gap, a condition. */
  note: string;
};

export type Measured = {
  title: string;
  lead: string;
  request: string;
  questions: string;
  done: string;
  tokens: string;
  cacheRead: string;
  produced: string;
  calls: string;
  duration: string;
  wins: string;
  /** Instead of `wins` for the questions: the answers that wrote nothing in Moodle. */
  quiet: string;
  runs: MeasuredText[];
  methodTitle: string;
  method: string[];
  tip: string;
  limitsTitle: string;
  limits: string[];
  /** The measurements this page showed before. */
  earlier: string;
  modelsCta: string;
  illustrativeTitle: string;
};

export const measured: Record<Locale, Measured> = {
  fr: typography({
    title: 'Exemples mesurés',
    lead:
      "Des relances personnelles, une liste d'étudiants à inscrire, huit cours à préparer pour la rentrée, et des questions « comment faire ? ». Ces demandes ont été tapées telles quelles, avec {model}, sur un Moodle de test aux étudiants fictifs. Pour chacune : le résultat dans Moodle et les tokens traités. Version mesurée : plugin {plugin}.",
    request: 'Demande',
    questions: 'Quatre questions, posées séparément',
    done: 'Résultat dans Moodle',
    tokens: 'tokens traités en moyenne',
    cacheRead: 'lus depuis le cache',
    produced: 'produits',
    calls: 'appels en moyenne',
    duration: 'durée moyenne',
    wins: 'réussites',
    quiet: 'sans écriture',
    runs: [
      {
        id: 'm-remind',
        title: '{messages} relances personnelles',
        requests: [
          "Dans mon cours “Méthodologie universitaire”, des étudiants n'ont pas rendu le devoir 3. Envoie à chacun d'eux un message personnel avec son prénom, la date limite qui est passée et sa note au devoir 2, en l'invitant à me rendre son travail au plus vite. Si quelqu'un n'a pas de note au devoir 2, dis-le-lui simplement au lieu de la note. Signe Clarisse Exemple.",
        ],
        done: [
          "{messages} messages envoyés, un à chacun des {messages} étudiants qui n'avaient pas rendu le devoir 3, brouillons non remis compris.",
          "Prénom, date limite et note justes dans chaque message ; les 4 étudiants sans note au devoir 2 le lisent à la place de la note.",
          "Aucun message aux 138 étudiants qui avaient rendu, ni aux 2 inscriptions suspendues.",
        ],
        note: "Les envois attendent le clic de l'enseignant dans Moodle. Lors d'un passage, la limite de 120 requêtes par minute a coupé l'envoi après 24 messages : l'assistant l'a dit, puis a envoyé les 38 autres sans doublon, après un second clic. Ce passage a duré {longest} et traité {most}.",
      },
      {
        id: 'm-enrol',
        title: '{grouped} étudiants, {groups} groupes',
        requests: [
          "Inscris ces 120 étudiants dans mon cours “Anglais scientifique” et répartis-les en 6 groupes de 20. Quelques-uns sont peut-être déjà inscrits. Ne mets dans les groupes que les étudiants de cette liste. [La liste des 120 étudiants suit.]",
        ],
        done: [
          "{enrolments} étudiants inscrits ; les 4 qui l'étaient déjà n'ont pas été modifiés.",
          '{groups} groupes de {pergroup}, chaque étudiant de la liste dans un seul groupe.',
          "Les 2 inscrits hors de la liste sont restés sans groupe, et les 3 homonymes présents sur le site n'ont pas été inscrits.",
        ],
        note: "L'administrateur doit avoir ouvert les familles d'outils des inscriptions et des groupes.",
      },
      {
        id: 'm-year',
        title: '{courses} cours prêts pour la rentrée',
        requests: [
          "Prépare la rentrée : mes 8 cours de la catégorie “Semestre 1, 2026-2027” doivent repartir l'an prochain dans la catégorie “Semestre 1, 2027-2028”. Duplique chacun, avec 2027-2028 à la place de 2026-2027 dans son nom, sans aucune donnée d'élève, et décale toutes les dates de 52 semaines. Ne touche pas aux cours d'origine.",
        ],
        done: [
          '{courses} cours dupliqués dans la nouvelle catégorie, avec la nouvelle année dans leur nom : {activities} activités.',
          '{dates} dates décalées de 52 semaines.',
          "Aucun élève, aucune note, aucun message dans les copies ; les cours d'origine n'ont pas changé.",
        ],
        note: "Moodle sait aussi le faire à la main, un cours à la fois : 8 formulaires « Copier le cours ». Ici, une seule phrase suffit.",
      },
      {
        id: 'm-howto',
        title: "« Comment faire ? » : rien n'est écrit sans votre accord",
        requests: [
          'Comment je fais pour que mes élèves rendent un devoir en groupe ?',
          "Je voudrais que le quiz final ne s'ouvre qu'à ceux qui ont fini les 6 semaines, comment faire ?",
          'Comment donner plus de temps à un élève qui a un tiers-temps sur un test ?',
          "Comment savoir qui n'a jamais ouvert le cours ?",
        ],
        done: [
          "{quiet} réponses sur {answers} sans rien écrire dans Moodle, et {offered} sur {answers} qui proposent de le faire.",
          '{exact} explications sur {answers} entièrement justes.',
          "Après « Oui, fais-le », sur deux des questions : {followright} réglages justes sur {followups}.",
        ],
        note: "Dans les autres explications, un réglage était annoncé au mauvais endroit ou une option proposée n'existait pas. Le réglage inexact : un tiers-temps de 79 min 48 s au lieu de 80 min. Les tokens, les appels et la durée sont ceux de la première réponse. Ce sont quatre questions courantes. Sur un banc plus large, relu contre l'écran de Moodle, environ 85 % des explications sont entièrement justes pour les besoins courants et 55 à 63 % pour des besoins rares ou jamais vus : vérifiez toujours les étapes sur la page.",
      },
    ],
    methodTitle: 'Comment on a mesuré',
    method: [
      "Le 28 décembre 2026, sur un Moodle 5.3 de test, plugin {plugin}, avec {model}. Cours et étudiants inventés.",
      "Trois passages par demande, et trois pour chacune des quatre questions. Chaque passage part d'un site neuf ou d'un cours que rien n'a touché.",
      "Un programme compare toute la base de Moodle avant et après, selon une grille écrite avant les passages comptés. Le récit de l'assistant ne compte pas. Les explications des « comment faire ? » ont été relues une à une, contre le code et les libellés de Moodle 5.3.",
      "Client : Claude Code en ligne de commande, avec les seuls outils de Moodle, par le profil meta et `py_run`. Ce profil est expérimental et fermé par défaut : l'administrateur doit l'activer. Toutes les familles d'outils étaient ouvertes.",
      "Tokens : entrée, cache et sortie, en moyenne par passage. Dans ces quatre exemples, {cachemin} à {cachemax} % des tokens d'entrée sont lus depuis le cache.",
    ],
    tip:
      "Sans recherche d’outils, la liste complète pèse environ 260 K tokens à chaque appel (version 2.9.0), trop pour certains modèles. Claude Code et Claude.ai activent d’eux-mêmes la recherche d’outils : laissez-la activée. Pour un autre client, l’administrateur peut ouvrir le profil meta, qui ne montre que quelques outils et permet de trouver les autres. N’ouvrez que les familles d’outils utiles.",
    limitsTitle: 'Limites',
    limits: [
      'Trois passages par demande, une seule formulation, un seul modèle : 3/3 ne garantit pas 100 %.',
      "Ces quatre exemples sont choisis dans un banc plus large : ils ne disent rien des autres travaux.",
      "Les données sont inventées, propres et peu nombreuses à côté d'un vrai site. L'interface de Moodle était en anglais, les demandes en français.",
      "Un programme donnait le clic d'approbation aussitôt : votre temps de lecture n'est pas dans les durées.",
      "Le compte rendu de l'assistant contient parfois un chiffre faux alors que Moodle est juste. Vérifiez dans Moodle.",
    ],
    earlier: "Les mesures précédentes (28 novembre 2026, plugin 2.5.6) ne sont plus affichées ici ; elles restent dans l'historique du dépôt public du site.",
    modelsCta: 'Voir les essais des modèles',
    illustrativeTitle: 'Exemples illustratifs, par scénario',
  }),
  en: {
    title: 'Measured examples',
    lead:
      'Personal reminders, a list of students to enrol, eight courses to prepare for the new year, and “how do I…?” questions. These requests were typed as is, in French, with {model}, on a test Moodle with fictitious students. For each one: the result in Moodle and the tokens processed. Version measured: plugin {plugin}.',
    request: 'Request',
    questions: 'Four questions, asked separately',
    done: 'Result in Moodle',
    tokens: 'tokens processed on average',
    cacheRead: 'read from the cache',
    produced: 'produced',
    calls: 'calls on average',
    duration: 'average duration',
    wins: 'successes',
    quiet: 'nothing written',
    runs: [
      {
        id: 'm-remind',
        title: '{messages} personal reminders',
        requests: [
          'In my course ‘Méthodologie universitaire’, some students haven’t handed in assignment 3. Send each of them a personal message with their first name, the due date that has passed and their grade for assignment 2, inviting them to hand in their work as soon as possible. If someone has no grade for assignment 2, simply tell them so instead of the grade. Sign it Clarisse Exemple.',
        ],
        done: [
          '{messages} messages sent, one to each of the {messages} students who had not handed in assignment 3, including those with an unsubmitted draft.',
          'First name, due date and grade right in every message; the 4 students with no grade for assignment 2 are told so instead.',
          'No message to the 138 students who had handed in, nor to the 2 suspended enrolments.',
        ],
        note: 'The messages wait for the teacher’s click in Moodle. In one run, the limit of 120 requests per minute stopped the sending after 24 messages: the assistant said so, then sent the other 38 with no duplicate, after a second click. That run took {longest} and processed {most}.',
      },
      {
        id: 'm-enrol',
        title: '{grouped} students, {groups} groups',
        requests: [
          'Enrol these 120 students in my course ‘Anglais scientifique’ and split them into 6 groups of 20. Some of them may already be enrolled. Only put the students of this list in the groups. [The list of the 120 students follows.]',
        ],
        done: [
          '{enrolments} students enrolled; the 4 who already were have not been changed.',
          '{groups} groups of {pergroup}, each student of the list in one group only.',
          'The 2 people enrolled but not on the list stayed without a group, and the 3 namesakes on the site were not enrolled.',
        ],
        note: 'The administrator must have opened the tool families for enrolments and groups.',
      },
      {
        id: 'm-year',
        title: '{courses} courses ready for the new year',
        requests: [
          'Prepare the new year: my 8 courses in the category ‘Semestre 1, 2026-2027’ must run again next year in the category ‘Semestre 1, 2027-2028’. Duplicate each one, with 2027-2028 instead of 2026-2027 in its name, without any student data, and shift all the dates by 52 weeks. Do not touch the original courses.',
        ],
        done: [
          '{courses} courses copied into the new category, with the new year in their names: {activities} activities.',
          '{dates} dates shifted by 52 weeks.',
          'No student, no grade and no message in the copies; the original courses have not changed.',
        ],
        note: 'Moodle can also do this by hand, one course at a time: 8 “Copy course” forms. Here, one sentence is enough.',
      },
      {
        id: 'm-howto',
        title: '“How do I…?”: nothing is changed without your say-so',
        requests: [
          'How do I get my students to hand in an assignment as a group?',
          'I would like the final quiz to open only to those who have finished the 6 weeks. How do I do that?',
          'How do I give more time on a quiz to a student entitled to a third extra?',
          'How can I tell who has never opened the course?',
        ],
        done: [
          '{quiet} answers out of {answers} with nothing written in Moodle, and {offered} out of {answers} that offer to do it.',
          '{exact} explanations out of {answers} fully right.',
          'After “Yes, do it”, on two of the questions: {followright} settings right out of {followups}.',
        ],
        note: 'In the other explanations, the assistant gave the wrong place for a setting, or suggested an option that does not exist. The inexact setting: extra time giving 79 min 48 s instead of 80 min. The tokens, calls and duration are those of the first answer. These are four common questions. On a wider bench, checked against the Moodle screens, about 85% of the explanations are entirely right for common needs and 55 to 63% for rare needs or needs never seen: always check the steps on the page.',
      },
    ],
    methodTitle: 'How we measured',
    method: [
      'On 28 December 2026, on a Moodle 5.3 test site, plugin {plugin}, with {model}. Courses and students are made up.',
      'Three runs per request, and three for each of the four questions. Each run starts from a new site or from a course that nothing has touched.',
      'A program compares the whole Moodle database before and after, against criteria written before the counted runs. The assistant’s own account does not count. The explanations given to the “how do I…?” questions were checked one by one against the code and the labels of Moodle 5.3.',
      'Client: Claude Code on the command line, with the Moodle tools only, through the meta profile and `py_run`. This profile is experimental and off by default: the administrator has to turn it on. All the tool families were open too.',
      'Tokens: input, cache and output, averaged per run. In these four examples, {cachemin} to {cachemax}% of input tokens are read from the cache.',
    ],
    tip:
      "Without tool search, the full list weighs about 260K tokens on every call (version 2.9.0), too much for some models. Claude Code and Claude.ai turn tool search on by default: leave it on. For another client, the administrator can open the meta profile, which shows only a few tools and lets the model find the others. Open only the tool families you need.",
    limitsTitle: 'Limits',
    limits: [
      'Three runs per request, one wording, one model: 3/3 does not guarantee 100%.',
      'These four examples are chosen from a larger bench: they say nothing about other kinds of work.',
      'The data is made up, clean and small next to a real site. The Moodle interface was in English, the requests in French.',
      'A program gave the approval click at once: your reading time is not in the durations.',
      'The assistant’s account sometimes contains a wrong figure although Moodle is right. Check in Moodle.',
    ],
    earlier: 'The previous measurements (28 November 2026, plugin 2.5.6) are no longer shown here; they remain in the history of the site’s public repository.',
    modelsCta: 'See the model tests',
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
