import type { Locale } from '@/lib/i18n';
import { scenarioCount, toolCount } from '@/lib/scenarios';
import { site } from '@/lib/site';
import { typography } from '@/lib/typography';
import type { Section, Table } from './types';

/** What MagicMood is, on one short page: plain sentences and dated figures that can be quoted as they are. */
export type About = {
  title: string;
  lead: string;
  factsTitle: string;
  facts: Table;
  sections: Section[];
  /** The words before the links to the study, Security and Privacy pages. */
  more: string;
};

const fr: About = {
  title: "Qu'est-ce que MagicMood ?",
  lead:
    "MagicMood est un serveur MCP pour Moodle : un plugin libre, installé dans votre Moodle, qui permet à un assistant IA (Claude, ChatGPT, Mistral Le Chat…) de créer des cours, des QCM et des jeux, d'analyser les réponses, de repérer le travail rendu ou manquant et de préparer les relances, à votre demande et avec vos droits Moodle.",
  factsTitle: `En bref (version ${site.pluginVersion}, décembre 2026)`,
  facts: {
    head: ['Point', 'Réponse'],
    rows: [
      ['Type de logiciel', 'Plugin Moodle de type « local », qui contient un serveur MCP'],
      ['Nom technique', '`local_mcpcourse`, affiché dans Moodle sous le nom « MagicMood (serveur MCP pour Moodle) »'],
      ['Versions de Moodle', '4.1 à 5.3, avec PHP 8.1 ou plus'],
      ['Assistants', 'Claude, ChatGPT, Mistral Le Chat, Claude Code, ou un autre client MCP ; selon votre offre'],
      ['Étendue', `${toolCount} outils Moodle et ${scenarioCount} scénarios guidés`],
      ['Connexion', "OAuth 2.1 intégré à Moodle, clés d'API personnelles, ou passerelle de l'établissement"],
      ['Licence', 'GNU GPL v3 ou ultérieure'],
      ['Obtenir le plugin', 'Sur demande ; la fiche Moodle Marketplace est en préparation'],
      ['Éditeur', 'Souphiane Jender. Projet indépendant de Moodle Pty Ltd'],
    ],
  },
  sections: [
    {
      id: 'mcp',
      title: "Qu'est-ce qu'un serveur MCP pour Moodle ?",
      text:
        "MCP (Model Context Protocol) est un protocole ouvert qui relie un assistant IA à un logiciel. Un serveur MCP pour Moodle propose à l'assistant une liste d'actions : lire un cours, créer un quiz, préparer une relance. L'assistant choisit l'action, et Moodle l'exécute si la personne en a le droit.",
    },
    {
      id: 'fait',
      title: 'Ce que MagicMood fait',
      points: [
        'Construire un cours ou une séquence aux activités variées : sections, pages mises en forme, quiz, devoirs, contenus H5P, badges.',
        'Créer des QCM : questions avec un retour pour chaque réponse, banque de questions, tirage au hasard ; puis lire les questions ratées, qui a choisi quelle réponse, et ce qu’il faut reprendre.',
        'Créer des jeux SCORM : histoires à choix, jeux de gestion, escape games ; joués sur mobile, notés si vous le voulez, avec un classement en compétition et, si vous le souhaitez, des preuves de compétences que vous évaluez.',
        'Suivre et relancer : devoirs non rendus, dernières visites, tentatives, résultats ; puis des messages que vous approuvez dans Moodle.',
        'Corriger : lire les copies et préparer des notes en brouillon, que vous relisez.',
        'Administrer : catégories, inscriptions, cohortes, groupes, si l’administrateur ouvre ces familles.',
      ],
    },
    {
      id: 'ne-fait-pas',
      title: "Ce qu'il ne fait pas",
      points: [
        "Il n'appelle aucune IA et n'en fournit pas : vous venez avec votre assistant et son abonnement.",
        "Il ne donne à l'assistant aucun droit que vous n'avez pas.",
        "Il n'anonymise pas les données : par défaut, les noms lus par l'assistant partent chez son fournisseur. La pseudonymisation est facultative et ne masque ni les textes libres ni les fichiers.",
        'Il ne rend pas un usage conforme au RGPD à lui seul : cela dépend aussi de votre contrat et de votre établissement.',
      ],
    },
    {
      id: 'difference',
      title: 'Quelle différence avec un plugin Moodle qui intègre une IA ?',
      text:
        "Un plugin qui intègre une IA envoie des textes de Moodle à un modèle choisi par le site, pour une tâche précise : générer des questions ou un commentaire, par exemple. MagicMood fait l'inverse : vous restez dans votre assistant, et c'est lui qui agit dans Moodle, sur tout ce que l'administrateur a ouvert.",
    },
    {
      id: 'mesures',
      title: 'Ce que les essais ont montré',
      text:
        "En décembre 2026, six modèles ont traité 20 demandes d'enseignant, trois fois chacune, sur un Moodle de test : 1 320 résultats vérifiés dans la base de données (version 2.9.0). Sonnet 5.5 et Opus 5.5 ont réussi 60 fois sur 60 dans toutes les conditions. Haiku 4.5 passe de 35 à 51 réussites sur 60 avec l'option expérimentale `py_run`.",
    },
  ],
  more: 'Pour aller plus loin :',
};

const en: About = {
  title: 'What is MagicMood?',
  lead:
    'MagicMood is an MCP server for Moodle: a free, open-source plugin, installed in your Moodle, that lets an AI assistant (Claude, ChatGPT, Mistral Le Chat…) create courses, quizzes and games, analyse the answers, find out which work is handed in or missing, and prepare reminders, at your request and with your Moodle rights.',
  factsTitle: `In short (version ${site.pluginVersion}, December 2026)`,
  facts: {
    head: ['Point', 'Answer'],
    rows: [
      ['Kind of software', 'A Moodle plugin of the “local” type, which contains an MCP server'],
      ['Technical name', '`local_mcpcourse`, shown in Moodle as “MagicMood (MCP server for Moodle)”'],
      ['Moodle versions', '4.1 to 5.3, with PHP 8.1 or later'],
      ['Assistants', 'Claude, ChatGPT, Mistral Le Chat, Claude Code, or another MCP client; depending on your plan'],
      ['Scope', `${toolCount} Moodle tools and ${scenarioCount} guided scenarios`],
      ['Connection', "OAuth 2.1 built into Moodle, personal API keys, or your institution's gateway"],
      ['Licence', 'GNU GPL v3 or later'],
      ['Getting the plugin', 'On request; the Moodle Marketplace listing is in preparation'],
      ['Publisher', 'Souphiane Jender. The project is independent of Moodle Pty Ltd'],
    ],
  },
  sections: [
    {
      id: 'mcp',
      title: 'What is an MCP server for Moodle?',
      text:
        'MCP (Model Context Protocol) is an open protocol that connects an AI assistant to a piece of software. An MCP server for Moodle offers the assistant a list of actions: read a course, create a quiz, prepare a reminder. The assistant picks the action, and Moodle runs it if the person is allowed to.',
    },
    {
      id: 'fait',
      title: 'What MagicMood does',
      points: [
        'Build a course, or a sequence of varied activities: sections, formatted pages, quizzes, assignments, H5P content, badges.',
        'Create quizzes: questions with feedback on each answer, question bank, random draw; then read which questions were missed, who chose which answer, and what to teach again.',
        'Create SCORM games: branching stories, management games, escape games; played on a phone, graded if you wish, with a ranking in competition mode and, if you wish, evidence of competencies that you rate.',
        'Follow and remind: missing assignments, last visits, attempts, results; then messages that you approve in Moodle.',
        'Grade: read submissions and prepare draft grades, which you review.',
        'Administer: categories, enrolments, cohorts, groups, if the administrator opens these families.',
      ],
    },
    {
      id: 'ne-fait-pas',
      title: 'What it does not do',
      points: [
        'It calls no AI and supplies none: you bring your assistant and its subscription.',
        'It gives the assistant no right that you do not have.',
        'It does not anonymise data: by default, the names the assistant reads go to its provider. Pseudonymisation is optional and masks neither free text nor files.',
        'It does not make a use GDPR-compliant on its own: that also depends on your contract and your institution.',
      ],
    },
    {
      id: 'difference',
      title: 'How is it different from a Moodle plugin with built-in AI?',
      text:
        'A plugin with built-in AI sends Moodle text to a model chosen by the site, for one task: generating questions or a comment, for example. MagicMood works the other way round: you stay in your assistant, and the assistant acts in Moodle, on everything the administrator has opened.',
    },
    {
      id: 'mesures',
      title: 'What the tests showed',
      text:
        "In December 2026, six models handled 20 teacher requests, three times each, on a test Moodle: 1,320 results checked in the database (version 2.9.0). Sonnet 5.5 and Opus 5.5 succeeded 60 times out of 60 in every condition. Haiku 4.5 goes from 35 to 51 successes out of 60 with the experimental `py_run` option.",
    },
  ],
  more: 'To go further:',
};

export const about: Record<Locale, About> = { fr: typography(fr), en };
