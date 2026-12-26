import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';
import type { Example } from './types';

/**
 * Synthetic examples. Each one follows the plan of a real scenario of the plugin (its slug in `scenario`): the steps,
 * the defaults and the guards come from that plan. Courses, people and figures are invented.
 */
export const examples: Record<Locale, Example[]> = {
  fr: typography([
    {
      id: 'build',
      persona: 'Enseignant, licence de gestion',
      scenario: 'course_full_build',
      request:
        'Construis mon cours “Initiation à la comptabilité” sur quatre semaines : une ressource et une activité par semaine, et un quiz de synthèse à la fin.',
      plan: [
        'Lit le cours, ses sections et ses activités pour savoir s’il est vide.',
        'Le cours est vide : crée le squelette en une opération, quatre sections avec une étiquette d’introduction, une ressource et une activité chacune, plus un quiz final.',
        'Relit les sections et la liste des activités.',
      ],
      result: [
        '« Les quatre semaines sont en place : chacune a son introduction, une page de cours et un forum ou un exercice. Le quiz de synthèse compte 10 questions. Voici la liste relue dans Moodle. La création du squelette peut être annulée si besoin. »',
      ],
      guard: 'Dans un cours qui contient déjà des activités, l’assistant demande confirmation avant d’écrire.',
    },
    {
      id: 'qcm',
      persona: 'Enseignante, collège',
      scenario: 'quiz_from_course_material',
      request: 'Écris un QCM de 10 questions sur la photosynthèse à partir des pages du chapitre 2, avec une explication pour chaque réponse.',
      plan: [
        'Cherche la notion dans le cours et lit les pages du chapitre.',
        'Écrit les questions à partir de ces pages seulement, et vous les montre avec leur source.',
        'Crée le quiz masqué avec ses questions, puis relit la liste dans Moodle.',
      ],
      result: [
        '« Le QCM est en section 2, masqué : 10 questions, quatre réponses chacune, une explication par réponse. Chaque question indique la page dont elle vient. Relisez-le ; je l’afficherai quand vous me le direz. »',
      ],
      guard: 'Le quiz reste masqué jusqu’à votre accord. L’annulation ne défait pas sa création : relisez les questions avant.',
    },
    {
      id: 'game',
      persona: 'Formatrice, sécurité au travail',
      scenario: 'scorm_build',
      request: 'Fais du chapitre sur les extincteurs un jeu noté de 10 minutes, jouable sur téléphone, avec un classement.',
      plan: [
        'Vous demande en un seul message ce qui manque (public, genre, note de passage…), avec une proposition à chaque point.',
        'Écrit le jeu ; le serveur le construit et le contrôle : chaque fin peut être atteinte, avec quelle note.',
        'Crée l’activité SCORM dans la section choisie, puis relit ses réglages.',
      ],
      result: [
        '« Le jeu est en section 2 : une histoire à choix, trois fins, deux questions, une note sur 100 et un seuil de réussite à 70. Chaque stagiaire verra son rang. Jouez-le une fois vous-même, sur un téléphone aussi, avant de l’annoncer. »',
      ],
      guard: 'Un jeu incohérent est refusé avec les raisons : l’assistant le corrige avant de créer l’activité.',
    },
    {
      id: 'quiz',
      persona: 'Enseignant, première année de licence',
      scenario: 'quiz_results_analysis',
      request: 'Comment s’est passé le quiz du chapitre 3 ? Qu’est-ce que je dois reprendre en cours ?',
      plan: [
        'Lit les statistiques du quiz : facilité et discrimination de chaque question.',
        'Lit les réponses des questions ratées pour repérer les erreurs fréquentes.',
        'Regarde qui n’a pas passé le quiz, sans contacter personne.',
      ],
      result: [
        '« Moyenne 11,8/20. Les questions 4 et 7 ont un taux de réussite sous 30 % : la plupart confondent actif et passif. Je vous propose de reprendre ce point avec un exemple. 5 étudiants sont sous 8/20 ; 3 n’ont pas passé le quiz. »',
      ],
      guard: 'Lecture seule : aucune écriture, et les résultats nominatifs restent entre vous et l’assistant.',
    },
    {
      id: 'remedy',
      persona: 'Enseignante, lycée',
      scenario: 'quiz_misconception_remediation',
      request: 'Qui s’est trompé de la même façon à la question 4 ? Prépare un court exercice pour ces élèves seulement.',
      plan: [
        'Repère la mauvaise réponse la plus choisie, puis les élèves qui l’ont choisie.',
        'Vous montre la liste et trois à cinq questions sur ce point, et attend votre accord.',
        'Crée le petit quiz, réservé à un groupe au nom neutre, et prépare le message d’invitation.',
      ],
      result: [
        '« À la question 4, 9 élèves sur 28 ont confondu vitesse et accélération. Le quiz “Atelier B”, 4 questions, n’est visible que d’eux. Le message d’invitation attend votre approbation dans Moodle. »',
      ],
      guard: 'Ni le nom du groupe ni le message ne parlent d’erreur ou de note.',
    },
    {
      id: 'activity',
      persona: 'Référent pédagogique',
      scenario: 'student_activity_review',
      request: 'Quels étudiants ne viennent plus sur le cours depuis deux semaines ?',
      plan: [
        'Lit la participation et l’achèvement du cours, d’abord en agrégé.',
        'Liste les participants dont le dernier accès au cours date de plus de 14 jours.',
        'Propose des suites (message, entretien), sans rien envoyer.',
      ],
      result: [
        '« 4 étudiants n’ont pas ouvert le cours depuis 14 jours ; 2 d’entre eux ont aussi des notes en baisse. Je vous suggère un message personnel pour les 4 ; voulez-vous que je prépare un texte ? »',
      ],
      guard: 'Lecture seule par défaut : l’assistant ne contacte jamais les étudiants dans ce scénario.',
    },
    {
      id: 'reengage',
      persona: 'Enseignante, lycée',
      scenario: 'learner_reengagement',
      request: 'Qui a décroché dans mon cours ? Écris un message à ceux qui ne viennent plus, et un autre à ceux qui n’ont pas rendu le devoir 3.',
      plan: [
        'Lit les élèves sans visite depuis 14 jours, puis ceux qui n’ont pas rendu le devoir.',
        'Range chacun dans une seule situation, pour que personne ne reçoive deux messages.',
        'Vous montre les listes et les deux textes, et attend votre accord avant d’envoyer.',
      ],
      result: [
        '« 5 élèves ne sont pas venus depuis 14 jours ; 7 autres n’ont pas rendu le devoir 3. Les 12 messages sont partis après votre approbation dans Moodle. Aucun n’a été refusé. »',
      ],
      guard: 'Un message ne cite ni un autre élève ni une note ; par défaut, rien ne part avant votre clic dans Moodle.',
    },
    {
      id: 'remind',
      persona: 'Enseignant, lycée professionnel',
      scenario: 'assignment_follow_up',
      request: 'Qui n’a pas rendu le dossier de stage ? Relance-les et donne une semaine de plus à ceux qui ont un justificatif.',
      plan: [
        'Lit le bilan des remises puis la liste complète des « non rendu », page après page.',
        'Vous montre les noms et le texte de la relance, et attend votre accord avant d’envoyer.',
        'Accorde la prolongation uniquement aux personnes que vous nommez.',
      ],
      result: [
        '« 6 élèves n’ont pas rendu. Relance envoyée aux 6 après votre accord. Prolongation jusqu’au 21 accordée à 2 élèves, visible dans la liste des prolongations du devoir. »',
      ],
      guard: 'Un message envoyé ne peut pas être rappelé : vous relisez la liste et le texte dans Moodle, puis vous approuvez d’un clic.',
    },
    {
      id: 'exam',
      persona: 'Enseignante, classe préparatoire',
      scenario: 'exam_setup_secure',
      request: 'Crée l’examen de mi-semestre : 20 questions tirées au hasard parmi les 60 de ma banque, 1 h 30, une seule tentative. Le groupe “Tiers-temps” a 30 minutes de plus.',
      plan: [
        'Vérifie que la catégorie de la banque contient assez de questions pour le tirage.',
        'Crée le quiz avec des réglages verrouillés : une tentative, envoi automatique à l’échéance, correction différée.',
        'Ajoute les 20 questions au hasard et la dérogation de temps du groupe, puis relit les questions et les réglages.',
      ],
      result: [
        '« L’examen est prêt, masqué, avec 20 questions tirées au hasard pour chaque étudiant et une durée de 1 h 30. Le groupe “Tiers-temps” a 2 h. Prévisualisez-le avant de l’ouvrir aux étudiants. »',
      ],
      guard: 'Les réglages d’examen (relecture fermée pendant l’épreuve, une seule tentative) ne changent que sur votre demande expresse.',
    },
    {
      id: 'session',
      persona: 'Responsable de formation continue',
      scenario: 'training_session_open',
      request: 'Ouvre la session de mars de la formation “Sécurité au travail” pour ces douze stagiaires, à partir du cours modèle.',
      plan: [
        'Crée le cours depuis le modèle, sans les participants du modèle, avec les dates de la session.',
        'Prévisualise la création des comptes manquants et vous montre les lignes refusées avant de créer.',
        'Inscrit les stagiaires par une cohorte, crée le groupe de la session, puis publie l’annonce de bienvenue en dernier, après votre approbation dans Moodle.',
      ],
      result: [
        '« La session est ouverte : cours créé avec ses dates, 9 comptes créés et 3 retrouvés, 12 stagiaires inscrits comme étudiants, groupe “Mars” créé. L’annonce de bienvenue est publiée dans le forum des annonces. »',
      ],
      guard: 'Une étape à la fois, chaque résultat relu avant la suivante ; les comptes créés ne s’annulent pas, d’où l’aperçu.',
    },
    {
      id: 'dates',
      persona: 'Enseignante, IUT',
      scenario: 'course_dates_shift',
      request: 'Le semestre commence une semaine plus tard : décale toutes les dates du cours.',
      plan: [
        'Calcule l’aperçu : chaque date du cours et des activités avec sa nouvelle valeur.',
        'Vous montre l’aperçu et attend votre accord.',
        'Applique le décalage avec l’empreinte de l’aperçu ; si une date a changé entre-temps, rien n’est écrit.',
      ],
      result: [
        '« Toutes les dates sont repoussées de 7 jours : début du cours, 9 échéances de devoirs et 4 ouvertures de quiz. Les dates vides restent vides. Le décalage peut être annulé. »',
      ],
      guard: 'Toutes les dates bougent, ou aucune.',
    },
    {
      id: 'grade',
      persona: 'Enseignante, BTS',
      scenario: 'assignment_grading_assist',
      request: 'Aide-moi à corriger le devoir “Étude de cas n° 2” avec la grille d’évaluation du cours.',
      plan: [
        'Lit les copies trois par trois : texte en ligne, fichiers déposés, pages scannées lues comme des images.',
        'Prépare pour chaque copie un brouillon de note et de commentaire, critère par critère.',
        'Vous présente les brouillons ; ne publie que ceux que vous confirmez.',
      ],
      result: [
        '« 24 copies lues, 24 brouillons prêts. Trois copies méritent votre attention : deux sont très courtes, une contient un fichier illisible. Rien n’est publié. Dites-moi lesquelles valider. »',
      ],
      guard: 'Brouillon d’abord, jamais de note publiée sans votre confirmation explicite.',
    },
    {
      id: 'storage',
      persona: 'Administrateur du site',
      scenario: 'storage_cleanup_run',
      request: 'Notre disque se remplit. Qu’est-ce qui prend de la place, et que peut-on libérer sans risque ?',
      plan: [
        'Lit l’inventaire nocturne du stockage : volumes du site, cours les plus lourds, cours inactifs (en écartant les cours masqués, qui peuvent être des modèles).',
        'Propose de supprimer d’abord les sauvegardes les plus anciennes, en gardant la plus récente de chaque cours, avec l’espace récupérable.',
        'Supprime par lots, chacun après un aperçu que vous confirmez.',
      ],
      result: [
        '« Lot confirmé : 14 anciennes sauvegardes supprimées, 3,2 Go récupérables. L’espace revient sur le disque quand Moodle vide sa corbeille interne (toutes les 6 heures). Restent deux cours lourds dont la décision revient à leurs enseignants. »',
      ],
      guard: 'Toute suppression est définitive : aperçu d’abord, puis votre approbation dans Moodle pour chaque lot (réglage par défaut).',
    },
    {
      id: 'undo',
      persona: 'Enseignant, master',
      scenario: 'course_recovery_undo',
      request: 'J’ai demandé de masquer des activités et ce n’étaient pas les bonnes. Peux-tu revenir en arrière ?',
      plan: [
        'Liste vos opérations récentes que l’annulation peut encore défaire.',
        'Vous montre ce qui sera rétabli, et attend votre accord.',
        'Annule l’opération, puis vérifie dans le journal l’opération de compensation.',
      ],
      result: [
        '« Les 5 activités masquées tout à l’heure sont de nouveau visibles. Le journal montre l’annulation. Dites-moi lesquelles il fallait masquer. »',
      ],
      guard: 'Le retour le plus petit possible d’abord ; une restauration plus large demande une confirmation explicite.',
    },
  ]),
  en: [
    {
      id: 'build',
      persona: 'Lecturer, business degree',
      scenario: 'course_full_build',
      request:
        'Build my course "Introduction to accounting" over four weeks: one resource and one activity per week, and a recap quiz at the end.',
      plan: [
        'Reads the course, its sections and activities to know whether it is empty.',
        'The course is empty: creates the skeleton in one operation, four sections each with an intro label, a resource and an activity, plus a final quiz.',
        'Reads the sections and the activity list back.',
      ],
      result: [
        '"The four weeks are in place: each has its introduction, a course page and a forum or an exercise. The recap quiz has 10 questions. Here is the list as Moodle returns it. The skeleton can be undone if needed."',
      ],
      guard: 'In a course that already has activities, the assistant asks for confirmation before writing.',
    },
    {
      id: 'qcm',
      persona: 'Teacher, lower secondary school',
      scenario: 'quiz_from_course_material',
      request: 'Write a 10-question multiple choice quiz on photosynthesis from the pages of chapter 2, with an explanation for each answer.',
      plan: [
        'Searches the course for the topic and reads the pages of the chapter.',
        'Writes the questions from these pages only, and shows them to you with their source.',
        'Creates the quiz, hidden, with its questions, then reads the list back in Moodle.',
      ],
      result: [
        '"The quiz is in section 2, hidden: 10 questions, four answers each, one explanation per answer. Each question names the page it comes from. Review it; I will show it when you tell me to."',
      ],
      guard: 'The quiz stays hidden until you agree. Undo does not reverse its creation: review the questions first.',
    },
    {
      id: 'game',
      persona: 'Trainer, workplace safety',
      scenario: 'scorm_build',
      request: 'Turn the chapter on fire extinguishers into a graded 10-minute game that works on a phone, with a ranking.',
      plan: [
        'Asks you in a single message for what is missing (audience, genre, pass mark…), with a suggestion for each point.',
        'Writes the game; the server builds it and checks it: every ending can be reached, and with which score.',
        'Creates the SCORM activity in the chosen section, then reads its settings back.',
      ],
      result: [
        '"The game is in section 2: a branching story, three endings, two questions, a grade out of 100 and a pass mark of 70. Each trainee will see their own rank. Play it once yourself, on a phone too, before you announce it."',
      ],
      guard: 'An inconsistent game is refused with the reasons: the assistant corrects it before creating the activity.',
    },
    {
      id: 'quiz',
      persona: 'Lecturer, first year',
      scenario: 'quiz_results_analysis',
      request: 'How did the chapter 3 quiz go? What should I teach again?',
      plan: [
        'Reads the quiz statistics: facility and discrimination of each question.',
        'Reads the answers to the questions most students got wrong to find the common mistakes.',
        'Checks who did not take the quiz, without contacting anyone.',
      ],
      result: [
        '"Average 11.8/20. Questions 4 and 7 have a success rate under 30%: most students mix up assets and liabilities. I suggest going over this with an example. 5 students are under 8/20; 3 did not take the quiz."',
      ],
      guard: 'Read-only: no write, and the named results stay between you and the assistant.',
    },
    {
      id: 'remedy',
      persona: 'Teacher, upper secondary school',
      scenario: 'quiz_misconception_remediation',
      request: 'Who made the same mistake in question 4? Prepare a short exercise for those students only.',
      plan: [
        'Finds the wrong answer chosen most, then the students who chose it.',
        'Shows you the list and three to five questions on this point, and waits for your agreement.',
        'Creates the short quiz, open only to a group with a neutral name, and prepares the invitation message.',
      ],
      result: [
        '"In question 4, 9 students out of 28 mixed up speed and acceleration. The quiz ‘Workshop B’, 4 questions, is visible only to them. The invitation message is waiting for your approval in Moodle."',
      ],
      guard: 'Neither the name of the group nor the message mentions a mistake or a grade.',
    },
    {
      id: 'activity',
      persona: 'Programme coordinator',
      scenario: 'student_activity_review',
      request: 'Which students have not come to the course for two weeks?',
      plan: [
        'Reads the participation and completion of the course, aggregated first.',
        'Lists the participants whose last access to the course is older than 14 days.',
        'Suggests follow-ups (a message, a meeting), without sending anything.',
      ],
      result: [
        '"4 students have not opened the course for 14 days; 2 of them also have falling grades. I suggest a personal message to the 4; shall I draft one?"',
      ],
      guard: 'Read-only by default: the assistant never contacts students in this scenario.',
    },
    {
      id: 'reengage',
      persona: 'Teacher, upper secondary school',
      scenario: 'learner_reengagement',
      request: 'Who has dropped out of my course? Write one message to those who no longer come, and another to those who have not handed in assignment 3.',
      plan: [
        'Reads the students with no visit for 14 days, then those who have not handed in the assignment.',
        'Puts each student in one situation only, so that nobody receives two messages.',
        'Shows you the lists and the two texts, and waits for your agreement before sending.',
      ],
      result: [
        '"5 students have not come for 14 days; 7 others have not handed in assignment 3. The 12 messages were sent after your approval in Moodle. None was refused."',
      ],
      guard: 'A message never names another student or a grade; by default, nothing is sent before your click in Moodle.',
    },
    {
      id: 'remind',
      persona: 'Teacher, secondary school',
      scenario: 'assignment_follow_up',
      request: 'Who has not handed in the internship report? Remind them, and give one more week to those with a valid excuse.',
      plan: [
        'Reads the submission summary, then the whole "not submitted" list, page after page.',
        'Shows you the names and the text of the reminder, and waits for your agreement before sending.',
        'Grants the extension only to the people you name.',
      ],
      result: [
        '"6 students have not handed in. Reminder sent to the 6 after your agreement. Extension to the 21st granted to 2 students, shown in the extension list of the assignment."',
      ],
      guard: 'A sent message cannot be recalled: you read the list and the text in Moodle, then approve with a click.',
    },
    {
      id: 'exam',
      persona: 'Teacher, preparatory class',
      scenario: 'exam_setup_secure',
      request: 'Create the mid-term exam: 20 questions drawn at random from the 60 in my bank, 90 minutes, one attempt. The "Extra time" group gets 30 more minutes.',
      plan: [
        'Checks that the category of the bank holds enough questions for the draw.',
        'Creates the quiz with locked settings: one attempt, automatic submission at the deadline, deferred feedback.',
        'Adds the 20 random questions and the time override of the group, then reads the questions and the settings back.',
      ],
      result: [
        '"The exam is ready and hidden, with 20 questions drawn at random for each student and 90 minutes. The ‘Extra time’ group has 2 hours. Preview it before you open it to students."',
      ],
      guard: 'Exam settings (review closed during the attempt, a single attempt) change only on your explicit request.',
    },
    {
      id: 'session',
      persona: 'Training manager',
      scenario: 'training_session_open',
      request: 'Open the March session of the "Workplace safety" training for these twelve trainees, from the template course.',
      plan: [
        'Creates the course from the template, without the people of the template, with the dates of the session.',
        'Previews the creation of the missing accounts and shows you the refused rows before creating them.',
        'Enrols the trainees through a cohort, creates the group of the session, then posts the welcome announcement last, once you approve it in Moodle.',
      ],
      result: [
        '"The session is open: course created with its dates, 9 accounts created and 3 found, 12 trainees enrolled as students, group ‘March’ created. The welcome announcement is in the announcements forum."',
      ],
      guard: 'One step at a time, each result read before the next; created accounts cannot be undone, hence the preview.',
    },
    {
      id: 'dates',
      persona: 'Lecturer, university',
      scenario: 'course_dates_shift',
      request: 'The term starts one week later: shift every date of the course.',
      plan: [
        'Computes the preview: every date of the course and its activities with its new value.',
        'Shows you the preview and waits for your agreement.',
        'Applies the shift with the fingerprint of the preview; if a date has changed since the preview, nothing is written.',
      ],
      result: [
        '"Every date is now 7 days later: the course start, 9 assignment due dates and 4 quiz openings. Empty dates stay empty. The shift can be undone."',
      ],
      guard: 'All the dates move, or none.',
    },
    {
      id: 'grade',
      persona: 'Teacher, vocational college',
      scenario: 'assignment_grading_assist',
      request: 'Help me grade the assignment "Case study 2" with the rubric of the course.',
      plan: [
        'Reads the submissions three at a time: online text, uploaded files, scanned pages read as images.',
        'Drafts a grade and a comment for each submission, criterion by criterion.',
        'Shows you the drafts; publishes only those you confirm.',
      ],
      result: [
        '"24 submissions read, 24 drafts ready. Three need your attention: two are very short, one has an unreadable file. Nothing is published. Tell me which ones to confirm."',
      ],
      guard: 'Draft first, never a published grade without your explicit confirmation.',
    },
    {
      id: 'storage',
      persona: 'Site administrator',
      scenario: 'storage_cleanup_run',
      request: 'Our disk is filling up. What takes the space, and what can we free safely?',
      plan: [
        'Reads the nightly storage inventory: site volumes, heaviest courses, inactive courses (leaving hidden ones aside: they may be templates).',
        'Proposes to delete the oldest backups first, keeping the latest of each course, with the space that can be reclaimed.',
        'Deletes in batches, each after a preview you confirm.',
      ],
      result: [
        '"Batch confirmed: 14 old backups deleted, 3.2 GB reclaimable. The disk gets the space back when Moodle empties its internal trash (every 6 hours). Two heavy courses remain; their teachers decide."',
      ],
      guard: 'Every deletion is permanent: a preview first, then your approval in Moodle for each batch (default setting).',
    },
    {
      id: 'undo',
      persona: 'Lecturer, master’s degree',
      scenario: 'course_recovery_undo',
      request: 'I asked you to hide some activities and they were the wrong ones. Can you go back?',
      plan: [
        'Lists your recent operations that undo can still reverse.',
        'Shows you what will be restored and waits for your agreement.',
        'Undoes the operation, then checks the compensating operation in the log.',
      ],
      result: ['"The 5 activities hidden earlier are visible again. The log shows the undo. Tell me which ones should have been hidden."'],
      guard: 'The smallest revert first; a wider restore needs an explicit confirmation.',
    },
  ],
};
