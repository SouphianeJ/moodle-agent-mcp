import type { Locale, PageKey } from '@/lib/i18n';
import { typography } from '@/lib/typography';

/**
 * Title and description of each page for the search engines and the link previews: a title of 60 characters at most (the
 * brand comes last), a description of 160 at most. {scenarios} is the count of the generated catalog.
 */
export type Seo = Record<PageKey, { title: string; description: string }>;

const fr: Seo = {
  '': {
    title: 'MagicMood, serveur MCP pour Moodle · plugin libre',
    description:
      "Créer un cours Moodle avec l'IA, un jeu SCORM noté, suivre les élèves et les relancer : un plugin libre qui relie Claude, ChatGPT ou Mistral à Moodle.",
  },
  about: {
    title: "Qu'est-ce que MagicMood ? Un serveur MCP pour Moodle",
    description:
      'Un assistant IA dans Moodle pour créer des cours et des jeux, suivre les étudiants et relancer : ce que fait MagicMood, versions, licence et limites.',
  },
  examples: {
    title: 'Que demander à une IA dans Moodle ? Exemples · MagicMood',
    description:
      'Créer des cours, un jeu SCORM, repérer les décrocheurs, relancer : quatre demandes mesurées sur un Moodle de test, puis douze exemples par métier.',
  },
  demos: {
    title: "Créer un cours Moodle avec l'IA : démos vidéo · MagicMood",
    description:
      'Sept courtes vidéos de sessions réelles : créer un cours Moodle en une demande, un jeu SCORM noté sur mobile, repérer les décrocheurs et les relancer.',
  },
  scenarios: {
    title: "{scenarios} scénarios d'IA pour Moodle · MagicMood",
    description:
      "Cours, jeu SCORM, suivi des élèves Moodle, relances, quiz, correction : les {scenarios} plans que suit l'assistant IA, avec leurs étapes et leurs garde-fous.",
  },
  security: {
    title: "IA dans Moodle : sécurité et contrôle d'accès · MagicMood",
    description:
      "L'assistant IA agit avec les droits Moodle de la personne. Porte d'accès, cours ouverts un par un, jeton d'accord, journal, annulation, coupure d'urgence.",
  },
  approval: {
    title: "Valider dans Moodle ce que l'IA prépare · MagicMood",
    description:
      "Un message, une note visible ou une suppression sans retour attend votre clic dans Moodle. Ce que montre la page d'approbation, captures à l'appui.",
  },
  privacy: {
    title: 'IA, Moodle et RGPD : quelles données partent ? · MagicMood',
    description:
      "Noms, notes, copies : ce qui reste dans votre Moodle, ce que reçoit le fournisseur de l'IA, donnée par donnée, et comment en envoyer moins.",
  },
  install: {
    title: 'Connecter Claude, ChatGPT ou Mistral à Moodle · MagicMood',
    description:
      "Pour l'administrateur Moodle 4.1 à 5.3 : installer le plugin MCP, régler OAuth, ouvrir l'accès, puis connecter Claude, ChatGPT ou Mistral Le Chat.",
  },
  skills: {
    title: 'Skills Moodle pour Claude, ChatGPT, Gemini CLI · MagicMood',
    description:
      'Huit skills libres pour guider un assistant IA dans Moodle : contenu, jeux, suivi, messages, évaluation, bilan d’examen, correction, entretien.',
  },
  'model-tests': {
    title: "Quel modèle d'IA pour Moodle ? Nos essais · MagicMood",
    description:
      "Des modèles d'IA ont reçu des tâches d'enseignant sur un Moodle de test. Résultats vérifiés dans Moodle, tokens utilisés, limites de la mesure.",
  },
  study: {
    title: "Étude : six modèles d'IA dans Moodle · MagicMood",
    description:
      "Six modèles, 20 demandes d'enseignant, 1 320 résultats vérifiés dans la base de Moodle. Méthode, tableaux, limites et données sous licence CC BY 4.0.",
  },
  faq: {
    title: 'FAQ : assistant IA Moodle, cours, suivi, RGPD · MagicMood',
    description:
      "Créer un cours ou un jeu, repérer les décrocheurs, choisir l'assistant, qui a accès, ce que l'IA voit des étudiants, le coût : des réponses courtes.",
  },
  plugins: {
    title: "Plugins Moodle tiers et assistant IA · MagicMood",
    description:
      "Vous éditez un plugin Moodle et voulez que l'assistant IA sache s'en servir ? Ce que permet la prise en charge, et ce dont nous avons besoin.",
  },
  legal: {
    title: 'Licence, contact et mentions légales · MagicMood',
    description:
      'Licences du plugin MagicMood, des skills et du site ; éditeur et hébergeur ; données personnelles : aucun cookie, aucune mesure d’audience.',
  },
};

const en: Seo = {
  '': {
    title: 'MagicMood, MCP server for Moodle · free plugin',
    description:
      'Create a Moodle course with AI, a graded SCORM game, follow students and remind them: a free plugin that connects Claude, ChatGPT or Mistral to Moodle.',
  },
  about: {
    title: 'What is MagicMood? An MCP server for Moodle',
    description:
      'An AI assistant in Moodle to create courses and games, follow students and send reminders: what MagicMood does, versions, licence and limits.',
  },
  examples: {
    title: 'What to ask an AI in Moodle: examples · MagicMood',
    description:
      'Create courses, build a SCORM game, spot who is dropping out, send reminders: four requests measured on a test Moodle, then twelve examples by role.',
  },
  demos: {
    title: 'Create a Moodle course with AI: video demos · MagicMood',
    description:
      'Seven short videos from real sessions: a Moodle course from one request, a graded SCORM game on a phone, spotting students who drop out and reminding them.',
  },
  scenarios: {
    title: '{scenarios} AI scenarios for Moodle teachers · MagicMood',
    description:
      'Courses, SCORM games, student follow-up, reminders, quizzes, grading: the {scenarios} plans the AI assistant follows in Moodle, with their safeguards.',
  },
  security: {
    title: 'AI in Moodle: security and access control · MagicMood',
    description:
      "The AI assistant acts with the person's own Moodle rights. Access gate, courses opened one by one, consent ticket, log, undo, emergency cut-off.",
  },
  approval: {
    title: 'Approve in Moodle what the AI prepares · MagicMood',
    description:
      'A message, a visible grade or a permanent deletion waits for your click in Moodle. What the approval page shows, with screenshots.',
  },
  privacy: {
    title: 'AI, Moodle and GDPR: what data leaves? · MagicMood',
    description:
      'Names, grades, submissions: what stays in your Moodle, what the AI provider receives, item by item, and how to send less.',
  },
  install: {
    title: 'Connect Claude, ChatGPT or Mistral to Moodle · MagicMood',
    description:
      'For the administrator of Moodle 4.1 to 5.3: install the MCP plugin, set up OAuth, open the access, then connect Claude, ChatGPT or Mistral Le Chat.',
  },
  skills: {
    title: 'Moodle skills for Claude, ChatGPT, Gemini CLI · MagicMood',
    description:
      'Eight free skills that guide an AI assistant in Moodle: content, games, follow-up, messages, assessment, exam review, grading, upkeep.',
  },
  'model-tests': {
    title: 'Which AI model for Moodle? Our tests · MagicMood',
    description:
      'AI models were given teacher tasks on a test Moodle. Results checked in Moodle, tokens used, limits of the measurement.',
  },
  study: {
    title: 'Study: six AI models working in Moodle · MagicMood',
    description:
      "Six models, 20 teacher requests, 1,320 results checked in Moodle's database. Method, tables, limits, and the data under CC BY 4.0.",
  },
  faq: {
    title: 'FAQ: Moodle AI assistant, courses, GDPR · MagicMood',
    description:
      'Create a course or a game, spot who is dropping out, choose an assistant, who gets access, what the AI sees of students, the cost: short answers.',
  },
  plugins: {
    title: 'Third-party Moodle plugins and AI · MagicMood',
    description:
      'You publish a Moodle plugin and want the AI assistant to know how to use it? What support includes, and what we need from you.',
  },
  legal: {
    title: 'Licence, contact and legal notice · MagicMood',
    description:
      'Licences of the MagicMood plugin, the skills and the site; publisher and host; personal data: no cookies, no analytics.',
  },
};

export const seo: Record<Locale, Seo> = { fr: typography(fr), en };
