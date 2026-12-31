import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';

/**
 * The page of approval: when Moodle asks a person to approve what the AI assistant asked, what the page shows, what happens next.
 * Every statement is read in the plugin (classes/local/consent/, consent.php, lang/en/local_mcpcourse.php, docs/DECISIONS.md).
 * The captures in public/approval/ come from a test lab: fictitious accounts and course.
 */
export type ApprovalBlock = { id: string; title: string; lead?: string; points: string[]; after?: string };

export type Approval = {
  title: string;
  lead: string;
  blocks: ApprovalBlock[];
  /** `small`: the same page captured at 390 px, shown on a narrow screen. */
  figures: { src: string; alt: string; caption: string; width: number; height: number; small: { src: string; width: number; height: number } }[];
  figuresTitle: string;
  /** The link under a capture to its full size. */
  enlarge: string;
  note: string;
};

const fr: Approval = {
  title: "L'approbation : vous validez dans Moodle",
  lead:
    "Par défaut, un message, une annonce, une note visible, la suppression d'un cours ou une suppression sans retour attend votre accord dans Moodle. L'assistant prépare le changement, Moodle vous le montre en clair, et il n'est fait que si vous l'approuvez.",
  blocks: [
    {
      id: 'quand',
      title: 'Quand elle se déclenche',
      lead: "Dans le mode par défaut, « jeton et clic », les écritures suivantes attendent votre clic.",
      points: [
        "**Ce qui atteint des personnes pour de bon** : un message personnel, une annonce de cours, des notes que les étudiants voient aussitôt, un badge ou un certificat remis à la main, une demande de nettoyage envoyée aux enseignants, l'acceptation ou le refus d'une demande de cours, des documents remis aux personnes.",
        "**Les suppressions sans retour** : celles que ni l'annulation du plugin, ni la corbeille de Moodle, ni une sauvegarde prise avant ne ramènent (un compte, une tentative, un message de forum, des notes). Une suppression que l'un des trois reprend n'attend que le jeton d'accord, sauf celle d'un cours.",
        "**La suppression d'un cours**, toujours, même si la corbeille ou une sauvegarde le garde. L'aperçu dit combien de personnes y sont inscrites, si la corbeille le garde et pour combien de temps, et si une sauvegarde est faite avant.",
        "**Ce qui touche un travail déjà fait** : annuler une création après que des étudiants ou des collègues y ont ajouté du contenu, changer la note maximale d'une activité ou d'un élément du carnet quand des notes existent, réécrire un message du forum des annonces, joindre un fichier de commentaire que l'étudiant voit aussitôt. L'aperçu nomme ce qui change.",
        "**L'administration du site** : débloquer un compte, exiger un nouveau mot de passe, fermer des sessions, modifier des comptes en masse, vider les caches.",
        "**Quand les étudiants sont pseudonymisés** : inscrire ou grouper deux personnes ou plus, car seule cette page montre leurs vrais noms.",
        "**Dans tous les modes, même sans jeton** : le thème du site, la suspension de comptes en masse, les rôles d'une catégorie, la visibilité de plusieurs cours à la fois, la réinitialisation de plusieurs cours, l'approbation d'une demande RGPD d'export de données, l'affichage des identités des étudiants pseudonymisés à l'assistant.",
      ],
      after:
        "**Les lots.** Quand l'assistant enchaîne des appels dans un programme (`py_run`), les écritures qui demandent l'accord ne sont pas faites pendant le programme. Elles sont notées, puis présentées dans un seul aperçu, avec un seul jeton pour tout le lot. Trop d'écritures en attente pour être relues d'un coup arrête le programme.",
    },
    {
      id: 'pourquoi',
      title: 'Pourquoi',
      points: [
        "On ne peut pas rappeler un message envoyé ni une note déjà vue, ni rétablir un compte supprimé. De plus, l'assistant lit parfois des textes qu'il ne maîtrise pas : une copie, un message de forum.",
        "Avec le jeton d'accord seul, l'assistant relit son propre aperçu et confirme sans vous. Cela aide à repérer une erreur, mais n'arrête pas une consigne cachée dans un texte lu. Seul votre clic prouve qu'une personne a vu et voulu l'action.",
        "L'administrateur peut régler le mode : « jeton » seul (l'assistant renvoie lui-même le jeton d'accord) ou « désactivé ». Le contrôle de configuration de Moodle le signale. Les écritures de la liste « dans tous les modes » gardent le clic même dans ce cas.",
      ],
    },
    {
      id: 'montre',
      title: "Ce que la page montre",
      lead: 'La page de Moodle est écrite dans la langue de la personne qui approuve, avec les mots de Moodle.',
      points: [
        "**L'action, en clair**, dès le titre : « Envoyer un message personnel », « Supprimer un cours », et le type de changement (ajout, modification, suppression, remplacement avec suppression du contenu actuel).",
        "**Ce qui est visé, par son nom** : le cours, les personnes, le groupe, l'activité, plutôt que des numéros. Si l'assistant ne connaissait les étudiants que sous des pseudonymes, la page donne leurs vrais noms : ce sont eux que le changement atteint.",
        "**Les valeurs, en mots** : les réglages portent le nom qu'ils ont dans Moodle, et leurs valeurs sont dites en mots (« Moyenne pondérée des notes », « Publié », « Arrondis ») plutôt qu'en codes.",
        "**Les notes, une par une** : jusqu'à 100 par page, chacune avec l'étudiant, la question ou l'activité, la note avant et après, et le commentaire.",
        "**Les textes tels qu'ils seront reçus** : le sujet et le corps d'un message ou d'une annonce. Quand l'assistant a écrit un texte sans les noms, la page montre ce que verront les premiers lecteurs, avec leur nom écrit par Moodle.",
        "**Ce que Moodle ajoute** : les chiffres que seul le serveur connaît (le nombre de personnes atteintes), ce que le changement fait perdre, et une bannière rouge quand il est irréversible, par exemple une réinitialisation sans sauvegarde.",
        "**Si l'annulation existe** : la page dit si le changement peut être annulé en le demandant à l'assistant, annulé en partie, ou pas du tout.",
        "**Jusqu'à quand c'est valable**, et la phrase qui dit que fermer la page ne fait rien.",
        "Le résumé anglais lu par l'assistant, le nom de l'outil et les arguments exacts sont gardés dans les détails techniques, repliés.",
      ],
    },
    {
      id: 'apres',
      title: 'Ce qui se passe ensuite',
      points: [
        "**Votre clic ne fait rien d'autre qu'approuver.** La page n'exécute pas le changement : elle affiche « Approuvé. Dites-le à l'assistant IA : il peut maintenant faire le changement, une fois. » L'assistant renvoie alors sa demande avec le jeton.",
        "**Un jeton à usage unique.** Il est lié à l'outil, à votre compte et à l'empreinte des arguments : si l'argument, l'outil ou le compte change, le jeton n'est plus valable. Une fois utilisé, il est épuisé.",
        "**Il expire.** Dix minutes par défaut, réglable par l'administrateur jusqu'à deux heures. Passé ce délai, la page répond que la demande n'est plus ouverte et l'assistant doit recommencer.",
        "**Refuser, avant le clic.** Il n'y a pas de bouton « refuser » : fermez la page, ou laissez le délai passer, et rien n'est fait.",
        "**Annuler après.** Beaucoup d'écritures enregistrent leur inverse : l'outil d'annulation les défait avec vos droits, et la page, avant le clic, dit si c'est le cas. Une suppression sans retour reste sans retour.",
        "**Qui peut approuver.** Seul le compte pour lequel la demande a été faite, connecté à Moodle, et qui a le droit natif de Moodle que l'outil exige. Un administrateur « connecté en tant que » la personne ne peut pas approuver à sa place. Ouvrir l'adresse sans cliquer ne change rien, et la page ne s'affiche pas dans un cadre d'un autre site.",
        "**Une exception.** Pour le remplacement du paquet d'une activité SCORM, le jeton, une fois utilisé, vaut aussi pour les remplacements suivants de la même activité par le même compte, jusqu'à son expiration, tant qu'aucun étudiant n'y a commencé de tentative. Chaque remplacement qui le réutilise le dit dans sa réponse et dans le journal.",
      ],
    },
  ],
  figuresTitle: 'La page, vue de Moodle',
  enlarge: 'Agrandir la capture',
  figures: [
    {
      src: '/approval/message-fr.png',
      alt: "La page « À approuver : Envoyer un message personnel » : type de changement, cours et trois personnes visées, sujet et message demandés, ce que Moodle précise, date de validité, détails techniques repliés, bouton « Approuver ce changement ».",
      caption: "Un message à trois étudiants : les destinataires, le sujet et le texte se lisent avant le clic. Personnes et cours fictifs d'un site de test.",
      width: 1280,
      height: 841,
      small: { src: '/approval/message-fr-390.png', width: 780, height: 1740 },
    },
    {
      src: '/approval/grades-fr.png',
      alt: "La page « À approuver : Noter plusieurs réponses de composition d'un test » : le cours, le test, puis six lignes, une par note, avec l'étudiant, la question, la note avant et après et le commentaire.",
      caption: "Six notes d'un quiz, données en un seul appel : chaque ligne nomme l'étudiant, la question, la note et le commentaire. Personnes et cours fictifs d'un site de test.",
      width: 1280,
      height: 999,
      small: { src: '/approval/grades-fr-390.png', width: 780, height: 2374 },
    },
    {
      src: '/approval/program-fr.png',
      alt: "La page d'approbation d'un programme de l'assistant : sous une bannière « 2 écritures d'un programme, approuvées ensemble », un message personnel et une annonce, avec leurs textes et leurs destinataires.",
      caption: "Un lot : un message et une annonce, approuvés d'un seul clic, avec leurs textes. Personnes et cours fictifs d'un site de test.",
      width: 1280,
      height: 1289,
      small: { src: '/approval/program-fr-390.png', width: 780, height: 3002 },
    },
  ],
  note: "Les écritures qui ne figurent pas dans ces listes (créer un devoir, inscrire un étudiant, accorder un délai) ne demandent pas de clic : elles passent par les droits de Moodle de la personne, le journal et l'annulation décrits sur la page",
};

const en: Approval = {
  title: 'Approval: you confirm in Moodle',
  lead:
    "By default, a message, an announcement, a visible grade, the deletion of a course or a permanent deletion waits for your approval in Moodle. The assistant prepares the change, Moodle shows it to you in plain words, and it is made only if you approve it.",
  blocks: [
    {
      id: 'quand',
      title: 'When it applies',
      lead: "In the default mode, “ticket and click”, the following writes wait for your click.",
      points: [
        '**What reaches people for good**: a personal message, a course announcement, grades that students see at once, a badge or a certificate issued by hand, a cleanup request sent to teachers, the approval or rejection of a course request, documents delivered to people.',
        '**Deletions with no way back**: those that neither the plugin undo, nor the Moodle recycle bin, nor a backup taken first brings back (an account, an attempt, a forum post, grades). A deletion that one of the three can reverse needs the ticket alone, except the deletion of a course.',
        '**The deletion of a course**, always, even if the recycle bin or a backup keeps it. The preview says how many people are enrolled, whether the recycle bin keeps the course and for how long, and whether a backup is taken first.',
        '**What touches work already done**: undoing a creation after students or colleagues added content to it, changing the maximum grade of an activity or a gradebook item once grades exist, rewriting a post of the announcements forum, attaching a feedback file that the student sees at once. The preview names what changes.',
        '**Site administration**: unlocking an account, forcing a new password, ending sessions, updating accounts in bulk, purging the caches.',
        '**When students are pseudonymised**: enrolling or grouping two people or more, since only this page shows their real names.',
        '**In every mode, even without a ticket**: the site theme, suspending accounts in bulk, the roles of a category, the visibility of several courses at once, the reset of several courses, the approval of a privacy request for a data export, and showing the identities of pseudonymised students to the assistant.',
      ],
      after:
        '**Batches.** When the assistant chains calls in a program (`py_run`), the writes that need approval are not made during the program. They are recorded, then shown in one preview, with one ticket for the whole batch. Too many writes waiting to be read in one go stops the program.',
    },
    {
      id: 'pourquoi',
      title: 'Why',
      points: [
        'A sent message or a grade already seen cannot be recalled, and a deleted account cannot be restored. Moreover, the assistant sometimes reads texts it does not control: a submission, a forum post.',
        'With the ticket alone, the assistant checks its own preview and confirms without you. This helps catch a mistake, but it does not stop an instruction hidden in a text it read. Only your click proves that a person saw and wanted the action.',
        'The administrator can set the mode: "ticket" alone (the assistant sends the ticket back itself) or "off". The configuration check of Moodle flags it. The writes of the "in every mode" list keep the click even then.',
      ],
    },
    {
      id: 'montre',
      title: 'What the page shows',
      lead: 'The Moodle page is written in the language of the person who approves, with the words of Moodle.',
      points: [
        '**The action, in plain words**, from the title on: "Send a personal message", "Delete a course", and the kind of change (addition, change, deletion, replacement that deletes the current content first).',
        '**What it applies to, by name**: the course, the people, the group, the activity, rather than numbers. If the assistant only knew the students by pseudonyms, the page gives their real names: they are the ones the change reaches.',
        '**The values, in words**: settings carry the name they have in Moodle, and their values are said in words ("Weighted mean of grades", "Released", "Rounded") rather than codes.',
        '**Grades, one by one**: up to 100 on a page, each with the student, the question or the activity, the grade before and after, and the feedback.',
        '**The texts as they will be received**: the subject and body of a message or an announcement. When the assistant wrote a text without the names, the page shows what the first readers will read, with their name written by Moodle.',
        '**What Moodle adds**: the figures that only the server knows (how many people are reached), what will be lost, and a red banner when the change cannot be undone, such as a reset with no backup.',
        '**Whether it can be undone**: the page says whether the change can be undone by asking the assistant, undone in part, or not at all.',
        '**Until when it is valid**, and the sentence saying that closing the page does nothing.',
        'The English summary read by the assistant, the name of the tool and the exact arguments are kept in the technical details, folded.',
      ],
    },
    {
      id: 'apres',
      title: 'What happens next',
      points: [
        '**Your click only approves.** The page does not run the change: it shows "Approved. Tell the AI assistant: it can now make the change, once." The assistant then sends its request again with the ticket.',
        '**A single-use ticket.** It is bound to the tool, to your account and to the fingerprint of the arguments: if the argument, the tool or the account changes, the ticket is no longer valid. Once used, it is spent.',
        '**It expires.** Ten minutes by default, which the administrator can set up to two hours. After that the page says the request is no longer open and the assistant has to start again.',
        '**Before the click: how to refuse.** There is no "refuse" button: close the page, or let the time run out, and nothing is done.',
        '**After the change: undo.** Many writes record their inverse: the undo tool takes them back with your rights, and the page says before the click whether that is the case. A deletion with no way back stays that way.',
        '**Who can approve.** Only the account the request was made for, signed in to Moodle, with the native Moodle capability that the tool requires. An administrator "logged in as" the person cannot approve in their place. Opening the address without clicking changes nothing, and the page is never shown in a frame of another site.',
        '**One exception.** For replacing the package of a SCORM activity, the ticket, once used, also covers the next replacements of the same activity by the same account until it expires, as long as no student has started an attempt in it. Each replacement that reuses it says so in its answer and in the log.',
      ],
    },
  ],
  figuresTitle: 'The page, as seen in Moodle',
  enlarge: 'Enlarge the screenshot',
  figures: [
    {
      src: '/approval/message-en.png',
      alt: 'The page "Approve: Send a personal message": kind of change, course and three people concerned, subject and message asked, what Moodle adds, validity date, folded technical details, "Approve this change" button.',
      caption: 'A message to three students: recipients, subject and text can be read before the click. Fictitious people and course of a test site.',
      width: 1280,
      height: 841,
      small: { src: '/approval/message-en-390.png', width: 780, height: 1788 },
    },
    {
      src: '/approval/grades-en.png',
      alt: 'The page "Approve: Grade several essays of a quiz": the course, the quiz, then six lines, one for each mark, with the student, the question, the mark before and after and the feedback.',
      caption: 'Six marks of a quiz, given in a single call: each line names the student, the question, the mark and the feedback. Fictitious people and course of a test site.',
      width: 1280,
      height: 937,
      small: { src: '/approval/grades-en-390.png', width: 780, height: 2172 },
    },
    {
      src: '/approval/program-en.png',
      alt: 'The approval page of a program of the assistant: under a banner "2 write(s) of a chain, approved together", a personal message and an announcement, with their texts and recipients.',
      caption: 'A batch: a message and an announcement, approved with one click, with their texts. Fictitious people and course of a test site.',
      width: 1280,
      height: 1289,
      small: { src: '/approval/program-en-390.png', width: 780, height: 2848 },
    },
  ],
  note: 'The writes that are not in these lists (creating an assignment, enrolling a student, granting an extension) need no click: they go through the Moodle permissions of the person, the log and the undo described on the page',
};

export const approval: Record<Locale, Approval> = { fr: typography(fr), en };
