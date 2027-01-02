/**
 * The words of the teaser (design/magicmood/motion/teaser.js draws them; render.mjs serves this file to it as /text.js), and
 * the same words in the home page, for screen readers and search engines. Every line is checked against the tools and
 * scenarios of the plugin 2.9.4: the slug or the tool is in the comment of each scene. No import: render.mjs transpiles
 * this file alone.
 */
type Scene = { title: string[]; ask: string[]; does: string[] };
export type TeaserText = {
  open: string[];
  plug: string;
  plugTall: string[];
  tiles: string[][];
  screen: string;
  course: Scene;
  quiz: Scene;
  game: Scene;
  spot: Scene;
  exam: Scene;
  admin: Scene;
  keep: Scene;
  end: string[];
  figures: (scenarios: number, tools: number) => string;
  badge: string;
  legal: string[];
};

/** The seven requests, in the order of the teaser. */
export const teaserScenes = ['course', 'quiz', 'game', 'spot', 'exam', 'admin', 'keep'] as const;

export const teaser: Record<'fr' | 'en', TeaserText> = {
  fr: {
    open: ['Votre assistant IA,', 'branché sur', 'votre Moodle.'],
    // Nominative use only (LOGOS.md): the assistants are named in words, never shown by their logos.
    plug: 'Fonctionne avec ChatGPT, Claude, Mistral Vibe…',
    plugTall: ['Fonctionne avec', 'ChatGPT, Claude,', 'Mistral Vibe…'],
    tiles: [['ChatGPT'], ['Claude'], ['Mistral', 'Vibe']],
    screen: 'Moodle',
    // sequence_design, course_full_build (journal and undo), activity_create, activity_dates_update.
    course: {
      title: ['Un cours', 'en une demande.'],
      ask: ['« Prépare un cours', 'de 6 semaines sur', 'la photosynthèse. »'],
      does: ['Sections, activités, dates', 'Des activités variées, complètes', 'Vous relisez ; annulation possible'],
    },
    // quiz_from_course_material, formative_quiz_practice, question_upsert.
    quiz: {
      title: ['Demandez', 'avec vos mots.'],
      ask: ['« Crée un QCM à partir', 'de mon chapitre 3. »'],
      does: ['Questions tirées de vos supports', 'Un retour pour chaque réponse', 'Rangé dans votre banque de questions'],
    },
    // scorm_build, competency_evidence_from_game (scorm_competency_evidence_get, user_competency_grade_set by the teacher).
    game: {
      title: ['Révisez', 'en jouant.'],
      ask: ['« Fais-en un jeu relié', 'aux compétences. »'],
      does: ['Chaque scène reliée à une compétence', 'Les points de chaque élève', 'Vous seul évaluez les compétences'],
    },
    // quiz_results_analysis, assignment_follow_up.
    spot: {
      title: ['Repérez', 'ce qui coince.'],
      ask: ['« Qu’est-ce que la classe', 'n’a pas compris ? »'],
      does: ['Les questions ratées', 'Les notions à reprendre', 'Les travaux manquants'],
    },
    // exam_setup_secure, student_accommodation_apply (timelimit x 4/3), quiz_user_override_create, quiz_attempts_list.
    exam: {
      title: ['Sécurisez', 'vos examens.'],
      ask: ['« Prépare l’examen', 'de vendredi, avec', 'le tiers-temps. »'],
      does: ['Une tentative, une durée, une fenêtre', 'Tiers-temps exact et dérogations', 'Le suivi des tentatives'],
    },
    // course_next_term_setup, course_clone_for_term (content only, dates moved, from a template), training_offer_structure,
    // site_health_review.
    admin: {
      title: ['Administrez', 'votre site.'],
      ask: ['« Prépare la rentrée', 'de mes cours. »'],
      does: ['Dates décalées, sans données d’élèves', 'Des cours créés depuis un modèle', 'Catégories et bilan de santé du site'],
    },
    // learner_reengagement, consent tickets, native rights, courses opened by a person.
    keep: {
      title: ['Gardez', 'la main.'],
      ask: ['« Prépare les relances,', 'je valide avant l’envoi. »'],
      does: ['Vos droits Moodle, jamais plus', 'Les messages attendent votre accord', 'Cours fermés à l’IA par défaut'],
    },
    end: ['Le plugin libre qui branche', 'votre IA sur Moodle.'],
    figures: (scenarios, tools) => `${scenarios} scénarios · ${tools} outils`,
    badge: 'Plugin Moodle libre · GPL v3',
    legal: ['ChatGPT, Claude, Mistral Vibe et Moodle sont des marques', 'de leurs propriétaires respectifs ; MagicMood en est indépendant.'],
  },
  en: {
    open: ['Your AI assistant,', 'plugged into', 'your Moodle.'],
    plug: 'Works with ChatGPT, Claude, Mistral Vibe…',
    plugTall: ['Works with', 'ChatGPT, Claude,', 'Mistral Vibe…'],
    tiles: [['ChatGPT'], ['Claude'], ['Mistral', 'Vibe']],
    screen: 'Moodle',
    course: {
      title: ['A course', 'in one request.'],
      ask: ['“Prepare a six-week', 'course on', 'photosynthesis.”'],
      does: ['Sections, activities, dates', 'Varied activities, ready to use', 'You review; undo is possible'],
    },
    quiz: {
      title: ['Ask', 'in your own words.'],
      ask: ['“Create a quiz from', 'my chapter 3.”'],
      does: ['Questions drawn from your material', 'Feedback for every answer', 'Saved in your question bank'],
    },
    game: {
      title: ['Revise', 'by playing.'],
      ask: ['“Make it a game linked', 'to the competencies.”'],
      does: ['Each scene linked to a competency', 'The points of each student', 'Only you rate the competencies'],
    },
    spot: {
      title: ['Spot', 'what is not clear.'],
      ask: ['“What did the class', 'not understand?”'],
      does: ['The questions most got wrong', 'The notions to go over', 'The missing work'],
    },
    exam: {
      title: ['Secure', 'your exams.'],
      ask: ['“Set up Friday’s exam,', 'with a third more time', 'for those who have it.”'],
      does: ['One attempt, a time limit, a window', 'Exact extra time and overrides', 'Attempts followed up'],
    },
    admin: {
      title: ['Run', 'your site.'],
      ask: ['“Get my courses ready', 'for the new term.”'],
      does: ['Dates moved, no student data', 'Courses made from a template', 'Categories and site health check'],
    },
    keep: {
      title: ['Stay', 'in control.'],
      ask: ['“Prepare the reminders,', 'I approve before sending.”'],
      does: ['Your Moodle rights, never more', 'Messages wait for your approval', 'Courses closed to AI by default'],
    },
    end: ['The free plugin that plugs', 'your AI into Moodle.'],
    figures: (scenarios, tools) => `${scenarios} scenarios · ${tools} tools`,
    badge: 'Free Moodle plugin · GPL v3',
    legal: ['ChatGPT, Claude, Mistral Vibe and Moodle are trademarks', 'of their respective owners; MagicMood is independent of them.'],
  },
};
