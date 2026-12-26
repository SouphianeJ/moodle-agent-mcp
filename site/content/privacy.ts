import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';
import type { Section, Table } from './types';

/**
 * What stays in Moodle, what goes to the provider of the AI assistant, what goes through no central service.
 * Every statement is read in the plugin 2.9.1 (public-docs/README.md "Privacy and outgoing calls", SECURITY.md,
 * docs/DECISIONS.md, classes/privacy/provider.php).
 */
export type Privacy = {
  title: string;
  lead: string;
  sections: Section[];
  tableTitle: string;
  tableLead: string;
  table: Table;
  reduceTitle: string;
  reduce: string[];
  note: string;
  /** The words before the links to the Security and Approval pages. */
  more: string;
};

const fr: Privacy = {
  title: 'Confidentialité : ce qui ne quitte pas votre site',
  lead:
    "Le plugin est installé dans votre Moodle, et l'assistant s'y connecte directement. Ce que l'assistant lit part chez le fournisseur que votre établissement a choisi ; le reste ne sort pas de Moodle.",
  sections: [
    {
      id: 'reste',
      title: 'Ce qui reste dans votre Moodle',
      points: [
        "**Vos données** : comptes, cours, copies, notes. Le plugin n'en fait aucune copie ailleurs, n'exporte rien en arrière-plan et n'envoie pas de statistiques d'usage.",
        "**Les journaux** : appels, annulations, activité de l'IA. Ils sont gardés 90 jours par défaut, dans la base de Moodle.",
        "**Les approbations** : la page s'ouvre dans Moodle, et votre clic y est enregistré. Il ne passe pas par l'assistant.",
        "**La clé des pseudonymes**, si la pseudonymisation est activée : la correspondance entre étiquettes et vrais noms n'est jamais envoyée. C'est Moodle qui écrit les noms dans les messages et les documents.",
        "**Les mots de passe et les secrets** : aucun outil ne les lit. En mode OAuth, vous vous connectez sur la page de Moodle ; l'assistant ne reçoit qu'un jeton d'accès, que vous pouvez révoquer.",
      ],
    },
    {
      id: 'part',
      title: "Ce qui part chez le fournisseur de l'IA",
      points: [
        "**Ce que l'assistant lit pour répondre** : les réponses des outils qu'il appelle, au moment où il les appelle. Selon la demande : contenu de cours, noms, notes, copies, traces d'activité.",
        "**Ce que vous écrivez** dans la conversation, comme avec tout assistant.",
        "**Jamais plus que ce que votre compte peut voir** dans Moodle, et seulement dans les familles d'outils que l'administrateur a ouvertes.",
        "**Sans pseudonymisation, les noms partent aussi.** C'est le réglage par défaut. Une fois activée, elle remplace le nom, l'adresse e-mail et l'identifiant des étudiants par une étiquette, mais ne masque ni les textes qu'ils écrivent ni les fichiers qu'ils déposent.",
      ],
    },
    {
      id: 'direct',
      title: 'Ce qui ne passe par aucun service central',
      points: [
        "**Pas de passerelle MagicMood.** L'assistant appelle l'adresse de votre Moodle, et Moodle lui répond. Demandes, réponses et jetons ne traversent aucun de nos serveurs.",
        "**Un relais facultatif, sans donnée personnelle.** Si votre hébergeur refuse les règles `/.well-known/…`, l'administrateur peut lier le site au relais de découverte. Celui-ci reçoit l'adresse du site, son nom, la version du plugin, un code à usage unique et le document public de connexion.",
        "**La passerelle de votre établissement**, si vous en avez une et choisissez ce mode : les demandes passent alors par elle, et c'est vous qui la gérez.",
      ],
    },
  ],
  tableTitle: 'Donnée par donnée',
  tableLead: "« Si l'assistant le lit » signifie : si une demande le conduit à appeler un outil qui renvoie cette donnée, avec vos droits.",
  table: {
    head: ['Donnée', 'Où elle est gardée', "Envoyée au fournisseur de l'IA", 'Envoyée à MagicMood'],
    rows: [
      ['Contenu des cours', 'Votre Moodle', "Si l'assistant le lit", 'Non'],
      ['Notes, copies et commentaires', 'Votre Moodle', "Si l'assistant les lit", 'Non'],
      ['Noms des étudiants', 'Votre Moodle', "Si l'assistant les lit ; remplacés par des étiquettes si la pseudonymisation est activée", 'Non'],
      ['Correspondance entre étiquettes et noms', 'Votre Moodle, 30 jours par défaut après la fin de la période', 'Non', 'Non'],
      ['Journal des appels', 'Votre Moodle, 90 jours par défaut', "Seulement si une personne qui a le droit de voir les journaux demande à l'assistant de les lire", 'Non'],
      ['Clic d’approbation', 'Votre Moodle', "L'assistant lit l'aperçu du changement ; le clic reste dans Moodle", 'Non'],
      ['Mots de passe', 'Votre Moodle', 'Non', 'Non'],
      ['Adresse et nom du site, version du plugin', 'Votre Moodle', "Si l'assistant les lit", 'Seulement si vous liez le site au relais'],
    ],
  },
  reduceTitle: 'Réduire ce qui part',
  reduce: [
    "N'ouvrir que les familles d'outils utiles, et la porte d'accès aux seules personnes concernées, en lecture pour commencer.",
    'Activer la pseudonymisation des étudiants, au niveau « Optimale » ou « Totale ».',
    "Fermer un cours à l'IA avec le réglage de Moodle « Activer les outils IA » (Moodle 5.1 et plus) : l'assistant n'y lit alors plus rien. Fermer le cours sur la page « Assistant IA » bloque les écritures, pas les lectures.",
    "Choisir une offre professionnelle avec un accord de traitement des données, et vérifier la durée de conservation, le lieu de traitement et l'usage des données pour l'entraînement.",
  ],
  note:
    "Cette page décrit le fonctionnement du logiciel, version 2.9.1 ; ce n'est pas un avis juridique. Une trame d'analyse d'impact (AIPD) et une note d'information pour les élèves, à adapter avec votre délégué à la protection des données, sont livrées avec le plugin.",
  more: 'Pour aller plus loin :',
};

const en: Privacy = {
  title: 'Privacy: what does not leave your site',
  lead:
    'The plugin is installed in your Moodle, and the assistant connects to it directly. What the assistant reads goes to the provider your institution chose; the rest does not leave Moodle.',
  sections: [
    {
      id: 'reste',
      title: 'What stays in your Moodle',
      points: [
        '**Your data**: accounts, courses, submissions, grades. The plugin copies none of it elsewhere, exports nothing in the background and sends no usage statistics.',
        '**The logs**: calls, undo entries, AI activity. They are kept for 90 days by default, in the Moodle database.',
        '**The approvals**: the page opens in Moodle, and your click is recorded there. It does not go through the assistant.',
        '**The key to the pseudonyms**, if pseudonymisation is on: the match between labels and real names is never sent. Moodle itself writes the names into messages and documents.',
        '**Passwords and secrets**: no tool reads them. In OAuth mode you sign in on the Moodle page; the assistant only receives an access token, which you can revoke.',
      ],
    },
    {
      id: 'part',
      title: 'What goes to the AI provider',
      points: [
        '**What the assistant reads to answer**: the replies of the tools it calls, when it calls them. Depending on the request: course content, names, grades, submissions, traces of activity.',
        '**What you write** in the conversation, as with any assistant.',
        '**Never more than your account can see** in Moodle, and only within the tool families the administrator opened.',
        '**Without pseudonymisation, names go too.** That is the default setting. Once on, it replaces the name, e-mail address and username of students with a label, but it does not mask the texts they write or the files they hand in.',
      ],
    },
    {
      id: 'direct',
      title: 'What goes through no central service',
      points: [
        '**No MagicMood gateway.** The assistant calls the address of your Moodle, and Moodle answers it. Requests, replies and tokens cross none of our servers.',
        '**An optional relay, with no personal data.** If your host refuses the `/.well-known/…` rules, the administrator can link the site to the discovery relay. It receives the address of the site, its name, the plugin version, a one-time code and the public connection document.',
        "**Your institution's own gateway**, if you have one and choose that mode: requests then go through it, and you are the one running it.",
      ],
    },
  ],
  tableTitle: 'Item by item',
  tableLead: '“If the assistant reads it” means: if a request leads it to call a tool that returns this data, with your rights.',
  table: {
    head: ['Data', 'Where it is kept', 'Sent to the AI provider', 'Sent to MagicMood'],
    rows: [
      ['Course content', 'Your Moodle', 'If the assistant reads it', 'No'],
      ['Grades, submissions and feedback', 'Your Moodle', 'If the assistant reads them', 'No'],
      ['Student names', 'Your Moodle', 'If the assistant reads them; replaced with labels when pseudonymisation is on', 'No'],
      ['Match between labels and names', 'Your Moodle, 30 days by default after the period ends', 'No', 'No'],
      ['Log of the calls', 'Your Moodle, 90 days by default', 'Only if a person with the right to view the logs asks the assistant to read them', 'No'],
      ['Approval click', 'Your Moodle', 'The assistant reads the preview of the change; the click stays in Moodle', 'No'],
      ['Passwords', 'Your Moodle', 'No', 'No'],
      ['Address and name of the site, plugin version', 'Your Moodle', 'If the assistant reads them', 'Only if you link the site to the relay'],
    ],
  },
  reduceTitle: 'Sending less',
  reduce: [
    'Open only the tool families you need, and the access gate only to the people concerned, at the read level to begin with.',
    'Turn on the pseudonymisation of students, at the “Optimal” or “Total” level.',
    'Close a course to the AI with the Moodle setting “Enable AI tools” (Moodle 5.1 and later): the assistant then reads nothing in it. Closing the course on its “AI assistant” page blocks writes, not reads.',
    'Choose a business plan with a data processing agreement, and check how long data is kept, where it is processed and whether it is used for training.',
  ],
  note:
    'This page describes how the software works, version 2.9.1; it is not legal advice. An outline of the data protection impact assessment and an information notice for students, both in French and to be adapted with your data protection officer, come with the plugin.',
  more: 'Read more:',
};

export const privacy: Record<Locale, Privacy> = { fr: typography(fr), en };
