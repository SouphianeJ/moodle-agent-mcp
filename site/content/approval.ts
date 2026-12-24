import type { Locale } from '@/lib/i18n';

/**
 * The page of approval: when Moodle asks a person to approve what the AI assistant asked, what the page shows, what happens next.
 * Every statement is read in the plugin (classes/local/consent/, consent.php, lang/en/local_mcpcourse.php, docs/DECISIONS.md).
 * The captures in public/approval/ come from a test lab: fictitious accounts and course.
 */
export type ApprovalBlock = { id: string; title: string; lead?: string; points: string[] };

export type Approval = {
  title: string;
  lead: string;
  blocks: ApprovalBlock[];
  figures: { src: string; alt: string; caption: string; width: number; height: number }[];
  figuresTitle: string;
  note: string;
};

const fr: Approval = {
  title: "L'approbation : vous validez dans Moodle",
  lead:
    "Pour une écriture qui touche des personnes ou qui ne se reprend pas, l'assistant ne peut pas agir seul. Il prépare le changement, Moodle vous le montre en clair, et il n'est fait que si vous l'approuvez, connecté à Moodle.",
  blocks: [
    {
      id: 'quand',
      title: 'Quand elle se déclenche',
      lead: "Dans le mode par défaut, « ticket et clic » (réglé sur une installation neuve et à la mise à jour vers la 2.7), trois familles d'écritures attendent votre clic.",
      points: [
        "**Ce qui atteint des personnes pour de bon** : un message personnel, une annonce de cours, des notes que les étudiants voient aussitôt, un badge ou un certificat remis à la main, une demande de nettoyage envoyée aux enseignants, l'acceptation ou le refus d'une demande de cours, des documents remis aux personnes.",
        "**Les suppressions sans retour** : celles que ni l'annulation du plugin, ni la corbeille de Moodle, ni une sauvegarde prise avant ne ramènent (un compte, une tentative, un message de forum, des notes). Une suppression que l'un des trois reprend n'attend que le jeton.",
        "**Quel que soit le mode** : le thème du site, la suspension de comptes en masse, les rôles d'une catégorie, la visibilité de plusieurs cours à la fois, la réinitialisation de plusieurs cours, l'approbation d'une demande RGPD d'export de données, l'affichage des identités des étudiants pseudonymisés à l'assistant.",
        "**Les lots** : quand l'assistant enchaîne des appels dans un programme (`py_run`), les écritures qui demandent l'accord ne sont pas faites pendant le programme. Elles sont notées, puis présentées dans un seul aperçu, avec un seul jeton pour tout le lot. Trop d'écritures en attente pour être relues d'un coup arrête le programme.",
      ],
    },
    {
      id: 'pourquoi',
      title: 'Pourquoi',
      points: [
        "Un message envoyé, une note publiée ou un compte supprimé ne se reprennent pas, et l'assistant lit parfois des textes qu'il ne maîtrise pas : une copie, un message de forum.",
        "Le jeton d'accord seul est la relecture de l'assistant par lui-même : il le renvoie sans vous. Il aide à repérer une erreur, il n'arrête pas une consigne cachée dans un texte lu. Seul votre clic prouve qu'une personne a vu et voulu l'action.",
        "L'administrateur peut régler le mode : « ticket » seul (l'assistant renvoie lui-même le jeton) ou « sans accord ». Le contrôle de configuration de Moodle le signale. Les écritures de la liste « quel que soit le mode » gardent le clic même dans ce cas.",
      ],
    },
    {
      id: 'montre',
      title: "Ce que la page montre",
      lead: 'La page de Moodle est écrite dans la langue de la personne qui approuve, avec les mots de Moodle.',
      points: [
        "**L'action, en clair** : « Envoyer un message personnel », « Supprimer un cours », et le type de changement (ajout, modification, suppression, remplacement avec suppression du contenu actuel).",
        "**Ce qui est visé, par son nom** : le cours, les personnes, le groupe, l'activité, plutôt que des numéros. Si l'assistant ne connaissait les étudiants que sous des pseudonymes, la page donne leurs vrais noms : ce sont eux que le changement atteint.",
        "**Les valeurs, en mots** : les réglages portent le nom qu'ils ont dans Moodle, et leurs valeurs sont dites en mots (« Moyenne pondérée des notes », « Publié », « Arrondis ») plutôt qu'en codes.",
        "**Les textes tels qu'ils seront reçus** : le sujet et le corps d'un message ou d'une annonce. Quand l'assistant a écrit un texte sans les noms, la page montre ce que verront les premiers lecteurs, avec leur nom écrit par Moodle.",
        "**Ce que Moodle ajoute** : les chiffres que seul le serveur connaît (le nombre de personnes atteintes, avec un plafond de 200 par appel pour un message), ce que le changement fait perdre, et une bannière rouge quand il ne se reprend d'aucune façon, par exemple une réinitialisation sans sauvegarde.",
        "**Si l'annulation existe** : la page dit si le changement peut être repris en demandant à l'assistant de l'annuler, repris en partie, ou pas du tout.",
        "**Jusqu'à quand c'est valable**, et la phrase qui dit que fermer la page ne fait rien.",
        "Le résumé anglais lu par l'assistant, le nom de l'outil et les arguments exacts sont gardés dans les détails techniques, repliés.",
      ],
    },
    {
      id: 'apres',
      title: 'Ce qui se passe ensuite',
      points: [
        "**Votre clic ne fait rien d'autre qu'approuver.** La page n'exécute pas le changement : elle affiche « Approuvé. Dites à l'assistant : il peut maintenant faire le changement, une fois. » L'assistant renvoie alors sa demande avec le jeton.",
        "**Un jeton à usage unique.** Il est lié à l'outil, à votre compte et à l'empreinte des arguments : si l'assistant change un argument, un autre outil ou un autre compte, le jeton ne vaut plus. Une fois utilisé, il est épuisé.",
        "**Il expire.** Dix minutes par défaut, réglable par l'administrateur jusqu'à deux heures. Passé ce délai, la page répond que la demande n'est plus ouverte et l'assistant doit recommencer.",
        "**Annuler avant le clic.** Il n'y a pas de bouton « refuser » : fermez la page, ou laissez le délai passer, et rien n'est fait.",
        "**Annuler après.** Beaucoup d'écritures enregistrent leur inverse : l'outil d'annulation les défait avec vos droits, et la page, avant le clic, dit si c'est le cas. Une suppression sans retour reste sans retour.",
        "**Qui peut approuver.** Seul le compte pour lequel la demande a été faite, connecté à Moodle, et qui a le droit natif de Moodle que l'outil exige. Un administrateur « connecté en tant que » la personne ne peut pas approuver à sa place. Ouvrir l'adresse sans cliquer ne change rien, et la page ne s'affiche pas dans un cadre d'un autre site.",
        "**Une exception.** Pour le remplacement du paquet d'une activité SCORM, le jeton, une fois utilisé, vaut aussi pour les remplacements suivants de la même activité par le même compte, jusqu'à son expiration, tant qu'aucun étudiant n'y a commencé de tentative. Chaque remplacement qui le réutilise le dit dans sa réponse et dans le journal.",
      ],
    },
  ],
  figuresTitle: 'La page, vue de Moodle',
  figures: [
    {
      src: '/approval/message-fr.png',
      alt: "La page d'approbation d'un message personnel : action, type de changement, cours et personne visés, valeurs demandées, ce que Moodle précise, date de validité, détails techniques repliés, bouton « Approuver ce changement ».",
      caption: "Un message personnel : tout ce qui sera envoyé est lisible avant le clic. Compte et cours fictifs d'un laboratoire de test.",
      width: 1280,
      height: 900,
    },
    {
      src: '/approval/program-fr.png',
      alt: "La page d'approbation d'un programme de l'assistant : deux écritures, un message personnel et une annonce, présentées ensemble avec leurs textes, sous une bannière.",
      caption: "Un lot : un message et une annonce, approuvés d'un seul clic, avec leurs textes. Compte et cours fictifs d'un laboratoire de test.",
      width: 1280,
      height: 1147,
    },
  ],
  note: "Les écritures qui ne figurent pas dans ces listes (créer un devoir, ajouter une section) ne demandent pas de clic : elles passent par les droits de Moodle de la personne, le journal et l'annulation décrits dans la page Sécurité.",
};

const en: Approval = {
  title: 'Approval: you confirm in Moodle',
  lead:
    "For a write that reaches people or cannot be taken back, the assistant cannot act alone. It prepares the change, Moodle shows it to you in plain words, and it is made only if you approve it, signed in to Moodle.",
  blocks: [
    {
      id: 'quand',
      title: 'When it applies',
      lead: 'In the default mode, "ticket and click" (set on a new install and at the upgrade to 2.7), three kinds of writes wait for your click.',
      points: [
        '**What reaches people for good**: a personal message, a course announcement, grades that students see at once, a badge or a certificate issued by hand, a cleanup request sent to teachers, the approval or rejection of a course request, documents delivered to people.',
        '**Deletions with no way back**: those that neither the plugin undo, nor the Moodle recycle bin, nor a backup taken first brings back (an account, an attempt, a forum post, grades). A deletion that one of the three takes back needs the ticket alone.',
        '**Whatever the mode**: the site theme, suspending accounts in bulk, the roles of a category, the visibility of several courses at once, the reset of several courses, the approval of a privacy request for a data export, and showing the identities of pseudonymised students to the assistant.',
        '**Batches**: when the assistant chains calls in a program (`py_run`), the writes that need approval are not made during the program. They are recorded, then shown in one preview, with one ticket for the whole batch. Too many writes waiting to be read in one go stops the program.',
      ],
    },
    {
      id: 'pourquoi',
      title: 'Why',
      points: [
        'A message sent, a grade published or an account deleted cannot be taken back, and the assistant sometimes reads texts it does not control: a submission, a forum post.',
        'The consent ticket alone is the assistant reading back its own preview: it sends the ticket again without you. It helps catch a mistake; it does not stop an instruction hidden in a text it read. Only your click proves that a person saw and wanted the action.',
        'The administrator can set the mode: "ticket" alone (the assistant sends the ticket back itself) or "no consent". The configuration check of Moodle flags it. The writes of the "whatever the mode" list keep the click even then.',
      ],
    },
    {
      id: 'montre',
      title: 'What the page shows',
      lead: 'The Moodle page is written in the language of the person who approves, with the words of Moodle.',
      points: [
        '**The action, in plain words**: "Send a personal message", "Delete a course", and the kind of change (addition, change, deletion, replacement that deletes the current content first).',
        '**What it applies to, by name**: the course, the people, the group, the activity, rather than numbers. If the assistant only knew the students by pseudonyms, the page gives their real names: they are the ones the change reaches.',
        '**The values, in words**: settings carry the name they have in Moodle, and their values are said in words ("Weighted mean of grades", "Released", "Rounded") rather than codes.',
        '**The texts as they will be received**: the subject and body of a message or an announcement. When the assistant wrote a text without the names, the page shows what the first readers will read, with their name written by Moodle.',
        '**What Moodle adds**: the figures that only the server knows (how many people are reached, with a limit of 200 per call for a message), what the change makes lose, and a red banner when nothing takes it back, such as a reset with no backup.',
        '**Whether it can be undone**: the page says whether the change can be taken back by asking the assistant to undo it, taken back in part, or not at all.',
        '**Until when it is valid**, and the sentence saying that closing the page does nothing.',
        'The English summary read by the assistant, the name of the tool and the exact arguments are kept in the technical details, folded.',
      ],
    },
    {
      id: 'apres',
      title: 'What happens next',
      points: [
        '**Your click only approves.** The page does not run the change: it shows "Approved. Tell the AI assistant: it can now make the change, once." The assistant then sends its request again with the ticket.',
        '**A single-use ticket.** It is bound to the tool, to your account and to the fingerprint of the arguments: if the assistant changes an argument, the tool or the account, the ticket no longer holds. Once used, it is spent.',
        '**It expires.** Ten minutes by default, which the administrator can set up to two hours. After that the page says the request is no longer open and the assistant has to start again.',
        '**Cancelling before the click.** There is no "refuse" button: close the page, or let the time run out, and nothing is done.',
        '**Cancelling after.** Many writes record their inverse: the undo tool takes them back with your rights, and the page says before the click whether that is the case. A deletion with no way back stays that way.',
        '**Who can approve.** Only the account the request was made for, signed in to Moodle, with the native Moodle capability that the tool requires. An administrator "logged in as" the person cannot approve in their place. Opening the address without clicking changes nothing, and the page is never shown in a frame of another site.',
        '**One exception.** For replacing the package of a SCORM activity, the ticket, once used, also covers the next replacements of the same activity by the same account until it expires, as long as no student has started an attempt in it. Each replacement that reuses it says so in its answer and in the log.',
      ],
    },
  ],
  figuresTitle: 'The page, as seen in Moodle',
  figures: [
    {
      src: '/approval/message-en.png',
      alt: 'The approval page of a personal message: action, kind of change, course and person concerned, values asked, what Moodle adds, validity date, folded technical details, "Approve this change" button.',
      caption: 'A personal message: everything that will be sent can be read before the click. Fictitious account and course of a test lab.',
      width: 1280,
      height: 900,
    },
    {
      src: '/approval/program-en.png',
      alt: 'The approval page of a program of the assistant: two writes, a personal message and an announcement, shown together with their texts, under a banner.',
      caption: 'A batch: a message and an announcement, approved with one click, with their texts. Fictitious account and course of a test lab.',
      width: 1280,
      height: 1147,
    },
  ],
  note: 'The writes that are not in these lists (creating an assignment, adding a section) need no click: they go through the Moodle permissions of the person, the log and the undo described in the Security page.',
};

export const approval: Record<Locale, Approval> = { fr, en };
