import type { Dict } from './types';

const en: Dict = {
  meta: {
    title: 'MagicMood, MCP server for Moodle',
  },
  nav: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close the menu',
    home: 'Home',
    about: 'What is MagicMood?',
    examples: 'Examples',
    demos: 'Demos',
    scenarios: 'Scenarios',
    security: 'Security',
    approval: 'Approval',
    privacy: 'Privacy',
    install: 'Install',
    skills: 'Skills',
    tests: 'Model tests',
    study: 'Study',
    faq: 'FAQ',
    plugins: 'Plugin developers',
    legal: 'Legal notice',
    discover: 'Discover',
    trust: 'Trust',
    measures: 'Measurements',
    setup: 'Set up',
    otherLang: 'FR',
    otherLangLabel: 'FR, Lire cette page en français',
    pauseMotion: 'Pause the animations',
    theme: 'Switch theme',
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
  },
  home: {
    eyebrow: 'Free Moodle plugin · GPL v3',
    brandLine: 'MagicMood is an MCP server for Moodle: it connects Claude, ChatGPT, Mistral or another MCP client to your courses. It is the free, open-source plugin `local_mcpcourse` (GPL v3), shown in Moodle as “MagicMood (MCP server for Moodle)”.',
    title: 'MagicMood, MCP server for Moodle',
    titleAccent: 'MCP server for Moodle',
    lead:
      'Ask your AI assistant to create a course, a quiz or a graded game, to tell you what the class has not understood, or to find out who has not handed in their work and prepare the reminders. It acts with **your** Moodle rights, then checks. If something is missing, it asks you.',
    ctaPrimary: 'See how to install it',
    ctaSecondary: 'Browse examples',
    facts: [
      { value: '68', count: 'scenarios', label: 'guided scenarios' },
      { value: '609', count: 'tools', label: 'Moodle tools' },
      { value: '4.1 – 5.3', label: 'Moodle versions' },
    ],
    doorsTitle: 'Where to start',
    doors: [
      {
        title: 'You teach',
        text: 'Create a course, a quiz or a game, see what is not understood and who has done the work, remind the others: what you can ask for, and what waits for your approval.',
        cta: 'See examples',
        to: ['examples', 'illustratifs'],
        links: [
          { label: 'A course in one request, on video', to: ['demos', 'cours-une-demande'] },
          { label: 'A quiz written from the course, as an example', to: ['examples', 'qcm'] },
          { label: 'A graded game, played on a phone, on video', to: ['demos', 'jeu-mobile'] },
          { label: 'The questions to look at after an exam, on video', to: ['demos', 'bilan-examen'] },
          { label: 'Spot who is dropping out, then follow up, on video', to: ['demos', 'croiser-relancer'] },
          { label: 'What waits for your click in Moodle', to: ['approval'] },
        ],
      },
      {
        title: 'You run Moodle',
        text: 'Everything is closed at installation. You choose who gets in, in which courses and for what.',
        cta: 'Follow the installation guide',
        to: ['install'],
        links: [
          { label: 'Open the access gate, role by role', to: ['install', 'gate'] },
          { label: 'Where the data goes', to: ['privacy'] },
          { label: 'Cut access in an emergency', to: ['security', 'stop'] },
        ],
      },
    ],
    doorsNote: 'You teach and your Moodle does not have the plugin? Pass the installation guide on to the person who runs it.',
    benefitsTitle: 'What you can hand over',
    benefits: [
      {
        tag: "Create a course",
        title: "Pages, assignments and a final quiz",
        text: "You can ask for four weeks of teaching in one sentence. A sequence can alternate reading, inquiry, debate, practice and work to hand in. Say which layout you want: boxes, tables and diagrams can still be edited in the Moodle editor. You review the result.",
      },
      {
        tag: "Create a quiz",
        title: "Questions drawn from your own material",
        text: "The assistant writes the questions, with feedback on each answer, and stores them in the question bank. The quiz can draw them at random, so that they vary from one student to the next. You review it before you open it.",
      },
      {
        tag: "Create a SCORM game",
        title: "A revision game, graded if you wish",
        text: "A branching story, a management game, an escape game or a timed quiz: the server builds the game and checks it. It can be played on a phone. In competition mode, students see their own rank, never the name or score of another student.",
      },
      {
        tag: "Analyse a quiz",
        title: "The questions missed and the points to teach again",
        text: "The assistant reads in Moodle the success rate of each question, the wrong answer chosen most and who chose it. It suggests points to teach again; you judge whether that reading is right.",
      },
      {
        tag: "Follow and remind",
        title: "Work handed in, work missing, absences",
        text: "The assistant cross-checks submissions, last visits, attempts and results, then gives you the list. It prepares the reminder messages. By default, nothing is sent before your click in Moodle.",
      },
      {
        tag: "Stay in control",
        title: "Your Moodle rights, and undo where it exists",
        text: "The assistant acts with your Moodle permissions, never more. Nearly half of the write tools (155 of 329) can be undone if you ask it. Before a wide change, it can take a snapshot of the course.",
      },
    ],
    demo: {
      title: 'A complete request, an incomplete one',
      lead: 'This is how a typical conversation goes. The assistant follows the plan of the scenario that the plugin gives it.',
      who: 'Teacher',
      assistant: 'Assistant',
      request: 'In my course "Project management", create the assignment "Progress report" in section 3, file submission, due on 12 March at 23:59.',
      doneTitle: 'Done, and checked',
      done: [
        'Course and sections read (`course_get`, `course_sections_list`).',
        'Assignment "Progress report" created in section 3: file submission, due on 12 March at 23:59.',
        '`activity_list` confirms it; the operation can be undone.',
      ],
      followUp: 'And remind the students who are late.',
      question: 'One thing before I write anything: everyone with no submission by the due date, or just one group?',
      replay: 'Play the conversation',
      illustrative: 'Illustrative example, no real data.',
    },
    howTitle: 'How it works',
    how: [
      {
        tag: 'Your institution installs the plugin',
        title: 'We install it… and double-lock the door.',
        text: 'A zip to upload in *Site administration > Plugins*, closed by default. The administrator chooses the authentication mode (OAuth is recommended; the plugin installs in gateway mode, which you change if you have no gateway), opens the access gate to a role (read-only to start) and the useful tool families.',
      },
      {
        tag: 'You connect your assistant',
        title: "Paste an address, then authorise it in Moodle.",
        text: 'Claude, ChatGPT, Mistral Le Chat or any MCP client: paste the connector address, authorise it in Moodle, as for any app. First try: "What can you do on this Moodle site?"',
      },
      {
        tag: 'You ask, it acts, it checks',
        title: 'Do it. Then prove it.',
        text: 'The assistant picks the right scenario. When everything is specified, it acts step by step, then checks and quotes what Moodle returns. When something is missing (the course, the date, the group…), it asks you one short question. It shows its plan first if you ask for it.',
      },
    ],
    scenariosTitle: '68 scenarios for recurring tasks',
    scenariosText:
      'Build a course, write a quiz, create a game, analyse results, follow a class, send reminders, grade, maintain: each scenario tells the assistant what to ask, in which order to act, which safeguards to respect and how to prove it is done.',
    scenariosCta: 'See the 68 scenarios',
    trustTitle: "What limits the assistant",
    trustLead: "Five checks apply to every write. On a new site, the access gate and every course are closed.",
    trust: [
      {
        tag: 'Authentication',
        title: 'No pass, no entry.',
        text: 'Every request identifies a person: OAuth, or the signature of a gateway. Without a valid identity, nothing gets through.',
      },
      {
        tag: 'Access gate',
        title: "Nobody gets in unless I say so.",
        text: 'Access gate closed by default. It opens by role, by person or by cohort, for reading or for reading and writing.',
      },
      {
        tag: 'Tool families',
        title: 'Only the useful drawers get opened.',
        text: 'Only the course content family is on at installation; every other family is opened explicitly.',
      },
      {
        tag: 'Open course',
        title: 'Hands off that course. Unless I hand it over.',
        text: 'A course accepts AI writes only once a person opened it: a switch on the course page, or by category for the administrator.',
      },
      {
        tag: 'Moodle permissions',
        title: "It can't do anything I couldn't. Not even sneakily.",
        text: "Moodle's own permissions on every call.",
      },
    ],
    trustMore: "There is also approval before any irreversible action, a log of writes, undo where possible and an emergency cut-off.",
    news: {
      title: "What is new in 2.9.4",
      top: [
        {
          title: "“How do I…?” checked on the screens of Moodle",
          text: "The 940 procedures where the assistant reads the steps were checked in a browser on Moodle 4.1 and 5.3, with a teacher, a non-editing teacher, an administrator and a student: every step, label, menu, condition and right. What was wrong is fixed: about one procedure in five before, none on 4.1 and one on 5.3 after. It also gives the whole help of Moodle for each setting, says what your site turned off and gives a step only to a person who can open it. The assistant can still be wrong when it fills a gap: check on the page.",
          cta: "Read the answer in the FAQ",
          page: 'faq',
        },
        {
          title: "Smaller models find the right scenario by themselves",
          text: "In a course, the first call of the assistant names the scenarios you can play, and the tool search suggests two of them for a request to build or change something, in English and French. On four requests for a sequence, Haiku 4.5 succeeded in 6 runs out of 8, against 1 before.",
          cta: "See the scenarios",
          page: 'scenarios',
        },
        {
          title: "Quiz analysis: nothing more than what you ask",
          text: "When you limit the answer (“nothing more”), the assistant adds nothing after it and writes no number that no tool gave it. It finds the course from the name of the quiz, without asking you for an id.",
          cta: "See the examples",
          page: 'examples',
        },
      ],
      moreTitle: "The other new features",
      itemsTitle: "In 2.9.4",
      items: [
        "Gradebook: changing the maximum grade of an item that already has grades can, if you choose, rescale them; the preview says what happens to grades overridden by hand, locked or never given.",
        "A quiz created without questions now says so, and how to add them.",
        "A course copied for the new term: an end date that the weekly format would replace is refused.",
        "No new setting, no default changed; still Moodle 4.1 to 5.3.",
      ],
      beforeTitle: "Already in 2.9, 2.9.1, 2.9.2 and 2.9.3",
      before: [
        "In 2.9.3: “how do I…?” with the steps of your site, more writes waiting for your click, activity settings limited to those of the form, nine duplicate tools removed (their replacements are in the FAQ).",
        "In 2.9.2: a scenario to design a varied sequence, a SCORM game linked to competencies, the deletion of a course always waiting for your click, wider pseudonymisation outside a course, a drawing refused when its text overflows, and the MagicMood name in Moodle.",
        "Eight scenarios added since 2.7: an escape game made from a chapter, spaced recall quizzes, a quiz written from the course, remediation after a quiz, re-engaging inactive students, class council, evidence of competencies from a quiz, course accessibility.",
        "After a quiz, the assistant can read in one call which students chose each answer to a question.",
        "The approval page is in your language: for a reminder, you read the recipients and the message there before you click.",
        "Pseudonymisation of students, off by default: the assistant receives labels instead of names, and you read the real names in Moodle.",
        "Automatic reminders: if the `mod_reengagement` plugin is installed, the assistant can set up a reminder that Moodle then sends by itself.",
        "“Read only” or “Read and change”: you choose when you authorise the assistant (OAuth). Read only is selected first.",
        "A “First set-up” page: the administrator sees the settings to make, in order, and where the site stands.",
        "“AI activity”: in each course, the teacher sees how many calls the assistant made, in figures only.",
        "A more complete GDPR erasure, and a faster one on a large site: from 174 to 30 seconds for a teacher named in some 50 courses, measured with 3 million calls in the log.",
        "A daily quota of calls per account, with a cap for each role; off by default.",
        "Open quiz answers graded in a batch: up to 100 marks and comments per call, with a single approval.",
        "`py_run`, an experimental option of the reduced tool profile (`mcp_meta.php`), which is closed by default: a small program chains calls on the server. Its sensitive writes wait for a single approval, and the approval page shows each of them.",
      ],
    },
    trustCta: 'Read the security page',
    proofs: {
      title: 'What we measured',
      lead: 'Teacher requests on a test Moodle with fictitious students. The result is read in Moodle, not in the assistant’s own account.',
      items: [
        {
          id: 'm-remind',
          title: '{messages} personal reminders',
          text: 'Each late student got their own message, with their first name, the due date and their previous grade, after one or two approval clicks.',
        },
        {
          id: 'm-enrol',
          title: '{grouped} students, {groups} groups',
          text: 'One list pasted in the chat: everyone enrolled and split into {groups} groups of {pergroup}, with no change to anyone else in the course.',
        },
        {
          id: 'm-year',
          title: '{courses} courses ready for the new year',
          text: 'Eight courses copied for the new year in one request: {activities} activities, {dates} dates shifted, no student data copied.',
        },
        {
          id: 'm-howto',
          title: '“How do I…?”: nothing is changed without your say-so',
          text: 'Ask a question and the assistant explains, then offers to do it; it changes nothing in Moodle until you say yes.',
        },
      ],
      runsSource: '{model}, {wins} successful runs, plugin {plugin}',
      answersSource: '{model}, {wins} answers with nothing written, {exact}/{answers} explanations fully right, plugin {plugin}',
      limit:
        'Three runs per request do not guarantee success every time, and models are not equal: in our study (plugin {plugin}), on 20 other requests, Haiku 4.5 succeeds {haikuMin} to {haikuMax} times out of {runs} depending on the settings, Mistral small {smallMin} to {smallMax} times. Always review the result in Moodle.',
      studyCta: 'Read the study',
    },
    testsCta: 'See the model tests',
    measuredCta: 'See measured examples',
    startCta: 'Installation guide',
  },
  demos: {
    title: 'Demos: real sessions, replayed',
    lead:
      'Eight short videos: a request to the assistant, the calls it makes to the MagicMood MCP server, then the result in Moodle. Each one comes from a real session, replayed on a demonstration Moodle.',
    note:
      'Courses, people and data are fictitious, on a site made for the occasion. The model, plugin version and token count shown are those of the session. No voice: captions (English and French) explain each step. The Moodle interface is in French. “A course in one request”, “A quiz in one request” and “Cross-check, then follow up” date from 26 and 27 December 2026 (version 2.9.1). The other five date from 9 and 10 December, before 2.7: they do not show the approval page or pseudonymisation.',
    homeTitle: 'A real session, on video',
    homeLead:
      "A teacher asks, in French, to fill an empty course with a careful layout. The assistant builds four weeks of pages and assignments, a final quiz, then a revision game.",
    examplesTitle: 'Spot who is dropping out, then follow up, on video',
    examplesLead:
      'A course of 24 students. The assistant cross-checks grades, missing assignments and absences, then prepares a personal message for each student to remind. Nothing is sent before the teacher approves.',
    all: 'All the demos',
    see: 'Watch the demo: {title}',
    play: 'Play the video: {title}',
    replayed: 'real session replayed · fictitious data',
    model: 'Model',
    plugin: 'plugin',
    fallback: 'Download the video (MP4)',
    captionLabel: { fr: 'Français', en: 'English' },
    items: {
      'cours-une-demande':
        'An empty course that the teacher has opened to the assistant. From one request, it creates four weeks, each with a course page and an assignment, then a final quiz. The diagrams are coloured blocks that can be edited in the Moodle editor. At the second request, it adds a revision game as a lesson. It says what is left to correct and what it has not checked.',
      'qcm-une-demande':
        'The teacher starts from a page of her course. From one request, the assistant creates a quiz of eight questions: six common to all and two drawn at random from the question bank, with an explanation for each answer. The quiz stays hidden; she reviews it in Moodle, then makes it visible. A student takes it on her phone. Once the class has answered, the assistant gives the two questions missed most, the wrong answer that comes back, the students who chose it and what to go over again. The students and their answers are fictitious, prepared for the demonstration.',
      'jeu-mobile':
        "A chapter on phishing becomes a graded game. The assistant asks questions and suggests an answer to each, the server's game engine checks the game before it is published, then the game is played on a phone.",
      'croiser-relancer':
        'A course of 24 students. The assistant cross-checks three signals (a low grade, an assignment not handed in, more than ten days without a visit) and shows a table, without sending anything. It then prepares a personal message for each of the six students who have not handed in the assignment. The teacher reads the six messages on a single Moodle page and approves them; only then are they sent.',
      'badge-dessine':
        'A training course and its final quiz, with no badge. The assistant draws the badge, creates it and sets its criterion; it leaves it inactive, says that the quiz has no pass grade and asks before activating.',
      'correction-brouillon':
        'Fifty submissions to grade. The assistant reads the brief and the rubric, then the submissions ten at a time, and writes drafts: a level per criterion, a remark, a comment. Nothing is published to the students.',
      'bilan-examen':
        'Forty students sat the quiz. The assistant reads the results without writing anything and picks out three questions to look at: a trap, a question changed along the way, one that separates the levels poorly. At the teacher’s request, it then sorts five questions by difficulty.',
      'maquette-rentree':
        'A programme director prepares the new year. The assistant creates the categories and semesters, copies the template course, enrols the cohort of thirty and splits it into three groups.',
    },
    notes: {
      'qcm-une-demande':
        'This demo uses the “meta” tool profile. It is off by default: the site administrator has to turn it on.',
      'croiser-relancer':
        'This demo uses `py_run`, an experimental feature of the “meta” tool profile. It is off by default: the site administrator has to turn it on.',
    },
  },
  examples: {
    title: 'Example requests',
    lead:
      "First, four examples run and measured on a test Moodle: reminders, enrolments and groups, courses for the new year, “how do I…?” questions. Then fourteen requests to create courses and quizzes, analyse answers, follow a class or send reminders, from teachers, training managers and administrators, with the assistant's typical answer: each follows the steps and safeguards of a plugin scenario.",
    disclaimer:
      'Illustrative examples: courses, people and figures are made up. Real answers depend on your site, your rights and your assistant.',
    request: 'Request',
    plan: 'What the assistant does',
    result: 'Typical answer',
    guard: 'Safeguard',
    scenario: 'Scenario',
  },
  scenarios: {
    title: 'The 68 scenarios',
    lead:
      'A scenario is a plan that the plugin gives the assistant: the goal, the inputs to ask for, the steps (read, act, check), the safeguards and the success criterion. The assistant picks the right scenario from your request.',
    generated: 'List generated from the catalogue of the plugin ({source}).',
    filterLabel: 'Show family',
    all: 'All',
    risk: { none: 'read-only', low: 'low risk', medium: 'medium risk', high: 'sensitive' },
    riskLegend: 'The level shows how careful the plan is: "sensitive" means a mandatory preview and explicit agreement before any write.',
    skill: 'Skill',
  },
  security: {
    title: 'Security and trust',
    lead:
      "The plugin adds to Moodle an entry point for an AI assistant chosen by your institution. The assistant acts on behalf of an identified person, with their Moodle rights: it can only do what that person's account allows. The plugin itself calls no AI.",
    sections: [
      {
        id: 'rights',
        title: "Moodle's own permissions",
        text:
          'Every call runs with the Moodle capabilities of the signed-in person, in the context of the targeted course or activity. Separate groups, roles, overrides: everything Moodle applies when you work by hand applies to the assistant. Every request goes through a single entry point, `mcp.php`, which applies authentication, the access gate and the safeguards before any tool runs. Before each release, we manually compare what the tools write with what the Moodle interface writes. This check is not automated.',
      },
      {
        id: 'editable',
        title: 'The course open to the AI',
        text:
          'A course accepts AI writes only once a person opened it: the teacher, with a switch on the “AI assistant” page of the course, or the administrator, course by course or a whole category. Closed by default; the AI can neither open nor close an existing course, only the courses it creates itself are open to it. On Moodle 5.1 and later, the course setting “Enable AI tools” wins: set to No, the assistant reads and writes nothing in that course, for anybody.',
      },
      {
        id: 'gate',
        title: 'The access gate',
        text:
          'Closed at installation, administrators included. The administrator opens it by role, by person or by cohort, at the read or the read-and-write level. A removal takes effect at the next request.',
      },
      {
        id: 'conventions',
        title: "Your institution's rules",
        text:
          "Even with personal accounts, the institution sets the frame. The access gate, the tool families and the Moodle rights say what the assistant may do; the conventions say how to do it. The administrator writes them in a field of the plugin (2,000 characters at most) and the assistant receives them at every connection. Rather than pasting a template into the field, name a template course by its number (“every new course follows the structure of course no. 1950”), which the assistant will read. When the setting “Proof that the AI read the conventions” is on, the assistant must prove that it has read them before it changes a course or its teaching settings; if they change, it must read them again. Without that proof nothing is written, and the refusal gives it the text to apply. The setting is on for a new site; check it on an upgraded one.",
        points: [
          'Creating, changing, copying or restoring courses, sections and activities.',
          'Teaching settings: quizzes, assignments, dates, completion, access restrictions.',
          'Badges, certificates and competencies, awarding included; theme and visual identity; structure of the gradebook.',
          'Messages, announcements and grading feedback that students read.',
          "An example, well followed in our tests: “Messages to students use the formal form of address, start with ‘Hello,’ and are signed ‘The teaching team’. No group message names a student or gives their e-mail address.”",
          "The plugin checks that the assistant has read this instruction. It cannot guarantee that the assistant follows it: review the result, especially with lighter models.",
        ],
      },
      {
        id: 'families',
        title: 'Tool families',
        text:
          "Tools are grouped in families (course content, communication, enrolments, grading, site accounts…). Only the course content family is on by default; every other family is opened explicitly. This family also reads student data: lesson and SCORM attempts, survey answers, attendance, wiki contributions, badges earned. Closing a course to the AI blocks writes, not these reads, which follow the person's Moodle permissions. The Site administration family (off by default, administration rights only) sets the theme, diagnoses the site read-only, manages accounts and, each behind its own setting, bulk operations. Several of its tools (inactive accounts, account selection, bulk suspension, login report) can be used to monitor staff by name: run a data protection impact assessment before that use.",
      },
      {
        id: 'consent',
        title: 'The consent ticket',
        text:
          "A deletion, a message or a write of grades does not run on the first call: the server answers with a preview and a single-use ticket. For grades, the preview names each person, the grade before and after, and the feedback; a batch takes one ticket. The assistant compares the preview with your request and asks you if they differ. By default (“ticket and click” mode), you also approve in Moodle anything that reaches people (a message, an announcement, a visible grade, a badge or a certificate), the deletion of a course and any permanent deletion. Some administration operations need this click in every mode. The full list is on the Approval page. Keep this mode when the assistant reads submissions, forum posts or messages written by students: text read in Moodle can hide an instruction, and only your click proves that a person approved the action.",
      },
      {
        id: 'journal',
        title: 'Log and undo',
        text:
          'Every write is logged (secrets and tokens masked), 90 days by default. The log is minimal by default, upgraded sites included: it keeps the identifiers of a write, never its texts, grades or reply. 156 of the 332 write tools record how to go back: the undo tool reverts them with the rights of the person. For an assignment, grades go through drafts first.',
      },
      {
        id: 'stop',
        title: 'Emergency cut-off',
        text:
          'One checkbox cuts the connector for everyone without touching other settings. Finer settings exist too: make the whole site read-only with one checkbox, remove a person from the gate, revoke their connections, close a family, limit requests per minute or calls per day.',
      },
      {
        id: 'gdpr',
        title: 'GDPR',
        text:
          "The plugin declares its tables and external locations to Moodle's privacy API: Moodle's tool exports and deletes the data of a person. Moodle data stays with your host (see the Privacy page); what the assistant reads is processed by its provider, under the plan your institution subscribed to.",
        points: [
          'Your institution remains the controller; the AI provider is in principle its processor (DPA).',
          'Minimisation settings: closed families, read level, replies not kept, adjustable retention, pseudonymisation of students (off by default).',
          'Up to you, with your data protection officer (DPO): records of processing, informing the people concerned, impact assessment if the AI helps to assess.',
          'Two templates to adapt, in French, come with the plugin: an outline of the impact assessment and an information notice. Opening access to pupils under 15 (in France) requires an impact assessment that covers this case.',
        ],
      },
      {
        id: 'pseudonymisation',
        title: 'Pseudonymisation of students (optional)',
        text:
          "Off by default. At the “Optimal” level, the assistant receives a random label and number instead of each student's name, e-mail address and username; the course staff stay named. Outside a course, only the staff of the site (teachers, managers, course creators, administrators) stay named: a former student or an account without a role receives a label too. At the “Total” level, staff are pseudonymised too.",
        points: [
          'Lists of people do not follow the order of the names, so that a rank gives nobody away.',
          'You find the real names on your “Pseudonyms” page. Moodle itself writes them into messages and documents.',
          'Enrolling or grouping two people or more then waits for your click, on a page that gives the names.',
          'At the “Optimal” level, you can show names to the assistant for two hours at most, with a click in Moodle.',
          "Limit: free text written by people and the files they hand in are not masked. This is not anonymisation: the assistant's provider still receives personal data.",
        ],
      },
      {
        id: 'ai-notice',
        title: 'AI notice (optional)',
        text:
          'A setting adds a short notice ("Prepared with the help of an AI assistant") to what the assistant publishes for others: announcements, messages, forum posts, grading comments. It is off by default; the institution decides.',
      },
      {
        id: 'hosting',
        title: 'Hosting',
        text:
          "The plugin installs in your Moodle: it does not copy your data to any server of ours. This site and the discovery relay are hosted in the European Union, in France (OVH). The relay only receives public information about the site (address, name, plugin version), never data about a person.",
      },
    ],
    disclaimer:
      'This describes how the software works; it is not legal advice. Whether your use complies (GDPR, EU AI Act) is for your DPO and your counsel to confirm.',
  },
  install: {
    title: 'Install and connect',
    lead:
      'For the Moodle administrator: install the plugin, choose the authentication mode, open the access gate, then connect the assistants. The plugin installs closed: nothing happens until these steps are done.',
    toc: 'On this page',
    rolesTitle: 'Who does what',
    roles: [
      {
        when: 'Once, for the institution',
        who: 'The person who runs Moodle',
        steps: [
          { label: 'Installs the plugin', to: ['install', 'plugin'] },
          { label: 'Chooses the authentication mode', to: ['install', 'mode'] },
          { label: 'Opens the access gate', to: ['install', 'gate'] },
          { label: 'Opens the useful tool families', to: ['install', 'families'] },
        ],
        end: 'The “First set-up” page of the plugin says where the site stands.',
      },
      {
        when: 'Then, each authorised person',
        who: 'The teacher',
        steps: [
          { label: 'Pastes the connector address into their assistant', to: ['install', 'connect'] },
          { label: 'Authorises the assistant in Moodle', to: ['install', 'connect'] },
          { label: 'Opens a first course to the assistant', to: ['security', 'editable'] },
        ],
        end: 'First try: “What can you do on this Moodle site?”',
      },
    ],
    adminTitle: 'Install the plugin',
    adminSteps: [
      {
        title: 'Requirements',
        text: 'Moodle 4.1 to 5.3, PHP 8.1 or later, site served over https. Moodle 4.1 has received no security fixes since 8 December 2025, nor has 5.0 since 5 October 2026. We recommend 4.5 LTS or 5.3 LTS. Take a backup, as before any plugin installation.',
      },
      {
        title: 'Upload the zip',
        text:
          '*Site administration > Plugins > Install plugins*, upload the zip (about 4 MB) and follow the screens. On the server: unzip into `local/mcpcourse` (`public/local/mcpcourse` from Moodle 5.1).',
      },
      {
        title: 'Check',
        text: 'The plugin installs closed: gateway mode without secrets, empty access gate, only the course content family on, every course closed to the AI. Its settings are in *Site administration > Plugins > Local plugins > MagicMood (MCP server for Moodle)*. Its technical name is `local_mcpcourse`: the name of the folder, in the addresses and in the list of plugins of Moodle.',
      },
      {
        title: 'Follow the “First set-up” page',
        text:
          'It lists, in order, the settings without which the connector answers nobody (authentication mode, allowed people, first open course) and says which ones are done. Start with one or two administrators and a trial course without students.',
      },
    ],
    download: 'Get the plugin: coming soon on Moodle Marketplace; until then, on request, with its SHA-256 checksum:',
    modesTitle: 'Choose the authentication mode',
    modes: [
      {
        id: 'oauth',
        title: 'Self-hosted OAuth (recommended)',
        text:
          'Moodle becomes its own OAuth 2.1 authorisation server. Each person authorises their assistant in their browser, signed in to Moodle as usual (SSO included). No password or secret is given to the assistant.',
        points: [
          'Add the two `/.well-known/…` rules that the page "Check the OAuth configuration" computes for Apache, Nginx or Caddy.',
          'Run the check: every line must be green, then choose the OAuth mode.',
          'Host that does not accept these rules: link the site to the discovery relay (below).',
        ],
      },
    ],
    otherMode: "Gateway mode is only for institutions that already run a gateway. It is the active mode after installation, and it refuses every request until its secrets are set. See the advanced options at the bottom of the page.",
    apikeysTitle: 'Personal API keys',
    apikeysText:
      'For a client that supports neither OAuth nor a gateway (a script, a command-line tool), each person can create their own keys, on top of the chosen mode. The setting “Accept API keys” is off by default.',
    apikeysPoints: [
      'Each person creates their own on “My API keys” (editing teachers and managers by default): a name, a scope, read only or read and write, and a mandatory expiry (90 days by default, 365 at most). The key is shown once.',
      'The same barriers as everything else: the key acts for its owner, under the access gate and its level, the families, the open course, the Moodle permissions, the log and the emergency cut-off.',
      'People revoke their own keys; the administrator sees and revokes every key of the site. No key is ever created for someone else.',
    ],
    gateTitle: 'Open the access gate',
    gateText: 'Closed at installation, administrators included. You open it at two levels: read, or read and write.',
    gatePoints: [
      'By role: tick "Teacher" at the read level to start.',
      'By person or by cohort: add them one by one, each with a level.',
      'Moodle permissions always apply on top; a removal counts from the next request.',
    ],
    gateFigure: {
      caption: 'Simplified illustration of the access gate settings.',
      roles: 'Roles',
      read: 'Read',
      readWrite: 'Read and write',
      roleNames: ['Teacher', 'Non-editing teacher', 'Student'],
      add: 'Add',
      search: 'User or cohort…',
      level: 'Read',
      button: 'Add',
    },
    familiesTitle: 'Tool families',
    familiesText:
      "Only `course_activity_work` (course content) is on by default. Then open, one by one, only the families you need: communication, enrolments, grading… This family also reads student data: lesson and SCORM attempts, survey answers, attendance, wiki contributions, badges earned. Closing a course to the AI blocks writes, not these reads, which follow the person's Moodle permissions.",
    connectTitle: 'Connect the assistants',
    connectText:
      'The address to give is always `https://<your Moodle>/local/mcpcourse/mcp.php`. In OAuth mode the assistant discovers the rest and opens a Moodle page where the person signs in and clicks **Allow**. If the assistant asks to write, they choose between “Read only”, selected first, and “Read and change”. Which plans allow a custom MCP connector depends on the provider and the subscription.',
    assistants: [
      {
        name: 'Connect Claude to Moodle (web and desktop)',
        steps: ['Connector settings: add a custom connector.', 'Paste the connector address, then sign in to Moodle and allow.'],
      },
      {
        name: 'Connect ChatGPT to Moodle',
        steps: ['Add a custom MCP connector (depending on your plan, in developer mode).', 'Paste the address, choose OAuth, then allow in Moodle.'],
      },
      {
        name: 'Connect Mistral Le Chat to Moodle',
        steps: ['Connectors: add a custom MCP connector with the address and OAuth authentication.', 'Allow in Moodle.'],
        note: 'If the client uses dynamic client registration (DCR), the administrator ticks "Accept dynamic client registration".',
      },
      {
        name: 'Claude Code',
        steps: ['`claude mcp add --transport http moodle https://<your Moodle>/local/mcpcourse/mcp.php`', 'Then `/mcp` in Claude Code: the browser opens the Moodle authorisation page.'],
      },
      {
        name: 'Other MCP clients',
        steps: [
          'The plugin follows the MCP specification (Streamable HTTP, OAuth 2.1).',
          'A client that identifies itself neither by a metadata document nor by dynamic registration can be declared by the administrator on the "OAuth clients" page.',
        ],
      },
    ],
    firstTry: 'Suggested first try: "What can you do on this Moodle site?" The assistant describes your role, your access level and the open families.',
    centralTitle: 'Discovery relay',
    centralText:
      "Your host does not let you add the `/.well-known/…` rules? The discovery relay publishes the public OAuth discovery document for your site. The link is made from the plugin's \"Link to the discovery relay\" page, with a button or a manual registration. Only public information about the site goes through it; sign-ins, tokens and data go straight from the assistant to your Moodle.",
    centralCta: 'Open the discovery relay',
    marketTitle: 'Moodle Marketplace',
    marketText: 'The listing of the plugin on Moodle Marketplace is being prepared. Until then, the plugin is provided on request.',
    marketSoon: 'Coming soon',
    marketCta: 'See the listing',
    advancedTitle: 'Advanced options',
    advanced: [
      {
        id: 'gateway',
        title: 'Gateway mode',
        text: 'Your institution already runs a gateway or an integration platform that authenticates people? The plugin can plug into it: the gateway signs the identity of the person on every request (HMAC-SHA256, single-use nonce). It is not shipped with the plugin.',
      },
      {
        id: 'sync',
        title: 'A tool that reads Moodle with no person behind it',
        text: 'For a script or a tool of your institution, create a dedicated Moodle account, with a role limited to what it needs and the right to create its own keys. Let this account through the access gate at the read level, then sign in as this account to create its read-only API key, to renew before it expires (365 days at most). There is no "site" key that would carry every right.',
      },
    ],
  },
  skills: {
    title: 'Skills for your assistant',
    lead:
      'Skills are instruction sheets that the assistant loads when a task calls for them. Eight skills of the plugin carry, for each family of tasks, the plans of the scenarios: steps, minimal calls, safeguards and final check. A ninth helps to lay out the texts. Use them together with the connector.',
    startTitle: 'In three steps',
    start: [
      { title: 'Connect the assistant', text: 'A skill gives the plan; the connector is what acts in Moodle.' },
      { title: 'Add a skill', text: 'Start with the one for your most frequent task.' },
      { title: 'Ask as usual', text: 'The assistant loads the skill when the request calls for it.' },
    ],
    listTitle: 'Eight skills by family of tasks, one for layout',
    listNote: 'Six are generated from the scenario catalogue, three are written by hand (create a game, exam review, layout).',
    ask: 'When you say',
    download: 'Download the zip',
    scenarios: 'scenarios',
    scenario: 'scenario',
    platformsTitle: 'Install for your assistant',
    platformsLead:
      'The skills follow the open Agent Skills format: one folder per skill, a `SKILL.md` file with a `name` and `description` header. Here is what each platform allows today, according to its documentation.',
    syncTitle: 'One source',
    syncText:
      "The skills come from the plugin and are published as they are: six are generated from its scenario catalogue, three are written by hand.",
    licence: 'Licence of the skills: GNU GPL v3 or later, like the plugin they come from.',
    layout: {
      id: 'moodle-design-content',
      label: 'Lay out a text',
      quip: 'A box, a table, a diagram. And it has to fit on a phone.',
      description:
        'Blocks ready to copy for pages, instructions, books and questions, checked on Moodle 4.1 and 5.3, and what Moodle removes or cuts. Add it to the skills that write content.',
      meta: 'completes the others',
    },
    descriptions: {
      'moodle-build-course-content': 'Build a course, a varied sequence, a revision escape game, a lesson, H5P, SCORM, a glossary, a wiki, a database, publish resources.',
      'moodle-create-assessment': 'Quiz written from the course material, practice quiz, secure exam with questions drawn at random, spaced retrieval series, assignment and gradebook.',
      'moodle-grade-student-work': 'Grade assignments, the open questions of a quiz, a peer workshop; enter and export the grades of an oral.',
      'moodle-follow-class': 'Activity of each student, missing submissions, re-engaging inactive students, results, SCORM, remediation after a quiz, attendance, class council, reports, logs, plans, certificates, evidence of competencies from a quiz or a game.',
      'moodle-communicate-and-organize': 'Announcements, forum answers, groups, extra time for a student, enrolments, virtual classroom, opening a session.',
      'moodle-maintain-course': 'Next term, dates, reset, archive, categories, undo, audit, accessibility, storage.',
      'moodle-create-game': 'Design a serious game with the teacher and publish it in Moodle as a SCORM activity, graded or not: a branching story, a management simulation or mini-games.',
      'moodle-review-exam': 'Write the review of a quiz for its teacher from its statistics: questions missed, answers chosen, points to teach again. Read-only.',
    },
  },
  tests: {
    title: 'Model tests',
    lead:
      "Which AI model should you choose to work in Moodle? We gave agents tasks on a test Moodle, then checked the result in Moodle and in the server log.",
    before26: 'Measurements from before 2.6: taken with versions 2.4 to 2.5, they say nothing of the tools and safeguards added since.',
    when: 'Tests from 20 to 24 November 2026, Moodle 5.3 bench, plugin versions 2.4 to 2.5.1. Models: Claude Haiku, Claude Sonnet, Claude Opus.',
    verdictTitle: 'In short',
    verdict: [
      {
        tag: 'Claude Sonnet · mid-range',
        title: 'The most consistent in these tests.',
        text: 'Every step of three end-to-end scenarios out of five, 5/6 and 10/11 on the other two, the right scenario 37 times out of 37, no needless question, 96 to 97% of calls right the first time.',
      },
      {
        tag: 'Claude Haiku · small and cheap',
        title: 'Usable, as long as you check.',
        text: 'It picks the scenario just as well (37/37) and gets a good share of the tasks done (5/7, 8/11), but needs more checking: 17 needless questions, 3 needed questions missed out of 11, partial steps, and it sometimes reports a success that did not happen.',
      },
      {
        tag: 'Claude Opus · the most capable',
        title: 'Little difference from Sonnet on these tasks.',
        text: 'Steps completed: 7/7, 6/6 and 7/7; 100% of calls right. Sonnet does the whole job with about 15% fewer tokens (measured on 20 November).',
      },
    ],
    methodTitle: 'How we measured',
    method: [
      'AI agents, fresh for each test, with a neutral instruction: they do not know what is being measured.',
      'A test Moodle, filled with fictitious students created by a script.',
      "The verdict is read in the server log (the calls sent) and in the state of Moodle, never in the agent's own account: small models sometimes report a success that did not happen.",
      'For the fine measurements: blind draws, shuffled versions, an automatic grader tested beforehand, confidence intervals and exact tests.',
    ],
    e2eTitle: 'Scenarios, end to end',
    e2eLead: "A teacher's request, the agent does all the work; we count the steps completed.",
    e2e: {
      head: ['Scenario', 'Sonnet', 'Opus', 'Haiku'],
      rows: [
        ['A · 10-question multiple-choice exam, extra time, grades out of 20, badge', '7/7', '7/7', 'partial'],
        ['B · Assignment with a rubric, PDF and DOCX submissions, grading', '5/5', '6/6', 'unusable that day'],
        ['C · Branching lesson and forum', '5/6', '—', 'partial'],
        ['D · Glossary, wiki, database, SCORM, H5P', '7/7', '7/7', '5/7'],
        ['E · Training offer in 11 steps', '10/11', '—', '8/11'],
      ],
    },
    e2eNotes: [
      'Opus on 20 November for A and B; the other runs of A to D on 21 November; E on 24 November (plugin 2.5.1-dev). "—": no run.',
      'Haiku on B: run unusable because of the bench preparation script, not the model.',
      'Haiku varies a lot from one run to the next and over-reports its success.',
    ],
    routeTitle: 'Understanding a short request',
    routeLead: '37 short requests in French, on 24 November, plugin 2.5.1: the model must pick the right scenario and ask only the useful questions.',
    route: {
      head: ['Measure', 'Haiku', 'Sonnet'],
      rows: [
        ['Right scenario picked', '37/37', '37/37'],
        ['Needless questions asked', '17', '0'],
        ['Needed questions missed (out of 11)', '3', '0'],
      ],
    },
    callsTitle: 'Writing a correct call the first time',
    callsLead: '1,350 calls on 10 heavy tools, from 20 to 22 November.',
    calls: {
      head: ['Model', 'Calls right the first time'],
      rows: [
        ['Opus', '100%'],
        ['Sonnet', '96 to 97%'],
        ['Haiku', '66 to 69%; 87.6% once readable dates were accepted'],
      ],
    },
    changedTitle: 'What the tests changed in the plugin',
    changedLead: 'The tests are also how the plugin gets fixed. A few examples:',
    changed: [
      'Readable dates (ISO 8601) accepted: Haiku gains 21 points (p < 0.0001).',
      'An unknown argument is refused with a suggestion and an example: Haiku gains 19 points after correction; no model sends the refused call back unchanged.',
      "Resolved preview (names, before → after) on irreversible writes that reach people: Sonnet's wrong writes down from 12/40 to 2/40 (p = 0.003); no net effect on Haiku.",
    ],
    limitsTitle: "Limits",
    limits: [
      'A test bench, fictitious data, scenarios written by the plugin team.',
      'Few runs per scenario.',
      "These tests cover Claude models only.",
      'Dated results: plugin versions 2.4 to 2.5.1.',
    ],
    othersTitle: 'What about ChatGPT, Mistral?',
    othersCta: 'See the study',
    othersText: "Mistral medium and Mistral small were measured later, with version 2.9.0. The full list of tools exceeds their window, so they use the meta profile, which shows only a few of them. The ChatGPT models have not been measured.",
  },
  missing: {
    kicker: 'Error 404',
    title: 'This page skipped class.',
    lead: 'Not even undo can bring this one back: the address does not exist, or no longer does.',
    back: 'Back to the home page',
  },
  plugins: {
    title: 'Plugin developers',
    description:
      'Do you publish a Moodle plugin and want the assistant to know how to use it? Contact us to discuss support for it.',
    sections: [
      {
        id: 'intro',
        title: 'Your plugin, usable by the assistant',
        text:
          'Do you publish a Moodle plugin (activity, block, question type, format…) and want the assistant to know how to use it? Contact us to discuss support for it.',
      },
      {
        id: 'support',
        title: 'What support includes',
        points: [
          'The assistant calls the functions of your plugin with the Moodle permissions of the person.',
          'This holds when the plugin is installed, enabled and recent enough. Otherwise, its tools are hidden.',
          "The site's other checks (access gate, tool families, open course) stay in place.",
        ],
      },
      {
        id: 'needs',
        title: 'What we need',
        points: [
          'The name of the component, for example `mod_myplugin`.',
          'The versions of Moodle and of the plugin that you support.',
          'The public API: classes or web services that can be called.',
          'The Moodle permissions (capabilities) that protect each action.',
        ],
      },
      {
        id: 'covered',
        title: 'Already covered',
        points: [
          '`mod_attendance`',
          '`mod_customcert`',
          '`tool_certificate`',
          '`mod_checklist`',
          '`mod_scheduler`',
          '`mod_questionnaire`',
          '`mod_reengagement`',
          '`qtype_multichoiceset`',
          '`qtype_gapfill`',
          '`qtype_formulas`',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        text: 'souphianejender@gmail.com',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    lead: 'The ones people ask before letting an AI into their course. The answers are short; the guides supplied with the plugin give the details.',
    items: [
      {
        q: 'What is MagicMood?',
        a: 'MagicMood is an MCP server for Moodle: a free, open-source plugin (`local_mcpcourse`, GNU GPL v3), installed in your Moodle 4.1 to 5.3. It lets an AI assistant such as Claude, ChatGPT or Mistral Le Chat create courses, quizzes and games, analyse the answers, follow the work of students and prepare reminders, at your request and with your Moodle rights.',
      },
      {
        q: "Can it create a complete course?",
        a: "Yes. From one request, the assistant creates the sections, the pages, the assignments and a quiz with its questions, in a course that you have opened. Say which layout you want: headings, boxes, tables and diagrams can still be edited in the Moodle editor. Review the content before you show it to students.",
      },
      {
        q: "Can it design a varied sequence, not just a reading and a quiz?",
        a: "Yes. Give the course, the sections and the topic. The assistant first shows a table: the objective, what the students do, the activity. It then creates three to five activities per section, ready to use: a page, an inquiry, a forum with a question to debate, a practice quiz, a piece of group work, an assignment. It keeps the activities already there. In our tests on two small models, the sequence was varied 30 times out of 36, against 3 out of 36 without this scenario.",
      },
      {
        q: "Can I create a Moodle quiz with AI?",
        a: "Yes. The assistant reads the course material, writes the questions with feedback on each answer, then creates the quiz. It can write multiple choice, true/false, short answer, numerical and matching questions. The questions go into the question bank, and the quiz can draw them at random from a category. When it starts from your material, the scenario keeps the quiz hidden until you have reviewed it. The undo tool does not reverse the creation of a quiz: if it does not suit you, edit it or delete it.",
      },
      {
        q: "Can it tell what the class has not understood in a quiz?",
        a: "Yes. It reads the statistics of Moodle: the success rate of each question, the answers chosen and their share. It can also list the students who chose a given answer, then suggest points to teach again or a short remedial quiz open only to those students. The administrator must have opened the grades family. A failure rate does not say why: the question may be badly worded. That is for you to decide.",
      },
      {
        q: "Can it create a graded SCORM game?",
        a: "Yes. The server builds and checks branching stories, management games, escape games and mini-games (pairs, steps to put in order, a timed quiz, a text with gaps…). The game becomes a SCORM activity of the course: it can be played on a phone and graded. In competition mode, students see their own rank and the ranking of the groups, never the name or score of another student. In our tests, large models write much better games than small ones.",
      },
      {
        q: "Can a SCORM game be used to assess competencies?",
        a: "It can provide evidence; the rating stays yours. If the course has competencies, each scene of the game that gives points can carry one. The assistant reads the points of each student by competency and the level of the class, then records evidence for those who reach the threshold you set. Only the last game of the last attempt counts, and a competency seen in a single scene proves little. The administrator must have opened the competency family.",
      },
      {
        q: "Can it spot students who are dropping out and remind them?",
        a: "Yes. The assistant cross-checks missing assignments, the last visit to the course, attempts and results, then gives you the list. It writes one message per situation, or one per person. By default, you read the recipients and the text in Moodle, and nothing is sent before your click. The administrator must have opened the matching tool families (people, grades, reports, communication). A missing login does not say why: the list helps you notice, not judge.",
      },
      {
        q: "Can the assistant set up my whole programme: categories, courses and enrolments?",
        a: "Yes. In one request, the assistant creates or reorganises the categories, creates new courses or duplicates them from a template course (for a new session, with shifted dates), then enrols the participants: by cohort, by list or in groups. It does so with your Moodle rights to create courses and enrol, once the administrator has turned on the matching tool families. Enrolments made in a batch are undone in one call.",
      },
      {
        q: "Can the AI do more than I can?",
        a: "No. Every call runs with your Moodle permissions, then the access gate, the open families and the opening of the course restrict further. No setting gives the assistant a right you do not have.",
      },
      {
        q: "Are the settings I ask for on an activity really saved?",
        a: "Yes, or the assistant gets a refusal. Since 2.9.2, the settings that belong to the form of an assignment, a forum or a quiz (time limit, blocking thresholds, grace period…) are written as Moodle would, as are the tags, the language and the grade category. Since 2.9.3, only the settings of the form of the activity are accepted, with the values that the form offers. A setting that the tool cannot write is refused before any change, with an error message that gives the reason.",
      },
      {
        q: "Can I ask the assistant how to do something in Moodle?",
        a: "Yes. Write your need in your own words, for example “how do I get my students to hand in an assignment as a group?”. The assistant answers with the steps on your site: the page and its link, the exact labels in your language, the settings to change and what may block you, such as a missing right. It writes nothing in Moodle; it then offers to do it for you, with your approval. Since 2.9.4, the 940 procedures where it reads these steps are checked on the screens of Moodle 4.1 and 5.3. Measured with 2.9.3 on needs written by others, about 85% of the explanations are entirely right for common needs, and 55 to 63% for rare needs or needs it had never seen: a setting in the wrong place, an option that does not exist. Check the steps on the page before you rely on them.",
      },
      {
        q: "A tool I used no longer exists. What replaces it?",
        a: "2.9.3 removes nine tools that duplicated another one, without an alias: a client that calls one of them gets “unknown tool”. `badge_criteria_get`: `badge_get`. `quiz_attempt_grading_status_get`: `quiz_attempt_get`. `group_visibility_get`: `group_get`. `assign_submission_get`: `assign_grading_status_get`. `course_enrolled_search`: `course_enrolled_list` with `query`. `book_get`: `activity_get`. `assign_submission_settings_update` and `assign_grading_settings_update`: `assign_settings_update`. `group_calendar_event_create`: `calendar_event_create` with `groupid`. Another rename: in `quiz_response_analysis_get`, `unchosen` becomes `answers_never_chosen`.",
      },
      {
        q: "Which assistant do I need?",
        a: "Any MCP client: Claude, ChatGPT, Mistral Le Chat, Claude Code, or another. Whether you can add a custom connector depends on the plan of the provider.",
      },
      {
        q: "Can I restrict access by role or by user?",
        a: "Yes. You check the roles of the site, custom ones included, and the administrators. You can also add people one by one, on the page of allowed users. With nothing checked, no person and no cohort, nobody gets in, administrators included. The roles that would open access to everyone (guest, authenticated user, front page) are not offered.",
      },
      {
        q: "Can I allow a cohort?",
        a: "Yes. On the same page, you allow a cohort, of the site or of a category, with its access level. Its members get in from their next request; a member removed from the cohort is refused, unless a checked role or the list lets them through.",
      },
      {
        q: "Can I limit the assistant to read-only?",
        a: "Yes. There are two levels, read, or read and write, by role, by person or by cohort. There is no write-only level. At the read level, the tools that change data are hidden, and a direct call is refused (403). The widest level that applies wins. In OAuth mode, each person also chooses, when authorising their assistant, “Read only” (selected first) or “Read and change”, within their level. One checkbox also makes the whole site read-only, for a pilot phase for example.",
      },
      {
        q: "Can I choose which tool families are open?",
        a: "Yes. Each family has its own checkbox. Only the courses and activities family is checked at the start; grades, enrolments, cohorts, site accounts, certificates and the tools of other plugins stay closed until you decide. The grades family reads and prepares drafts; releasing grades, grading open quiz questions or changing a rubric also requires the grade publishing family. The Site administration family is off by default. Read the Security page before turning it on: some of its tools can be used to monitor staff.",
      },
      {
        q: "Can the assistant download a file from a web address?",
        a: "No, until the administrator checks the tool made for it. It is unchecked by default. Once checked, the server downloads a file from a public HTTPS address chosen by the AI.",
      },
      {
        q: "Can I decide which courses the assistant may change?",
        a: "Yes. Every course is closed by default: the assistant reads what you read there and writes nothing. A teacher (the “open the course” right, given by default to teachers and managers) opens their course from the “AI assistant” page of the course. The administrator opens courses, or a category with its subcategories, from the page “Courses open to the AI assistant”.",
      },
      {
        q: "Can the assistant open a course itself?",
        a: "No. No tool opens or closes an existing course. A course the assistant creates itself is open from its creation, so it can fill it. A course restored or copied by Moodle is closed.",
      },
      {
        q: "Is the Moodle setting “Enable AI tools” respected?",
        a: "Yes, from Moodle 5.1. In a course or an activity set to No, nothing is read or written, for anyone, administrators included; lists leave them out. Before Moodle 5.1, that setting does not exist.",
      },
      {
        q: "Can I require the AI policy of the site?",
        a: "Yes, from Moodle 4.5. If you check this box, each person must accept the AI policy of the site before using the assistant, with no exception, administrators included. It is unchecked by default. Before Moodle 4.5, the setting is absent.",
      },
      {
        q: "Can I use an API key?",
        a: "Yes. The administrator checks “Accept API keys” (unchecked by default). Each teacher or manager then creates their own keys on the “My API keys” page: a name, read only or read and write, and a lifetime (up to 365 days, within the limit set by the administrator). The key is shown once. It acts as its owner, under the access gate, the emergency cut-off, the rate limit and their Moodle permissions. Nobody creates a key for someone else; the administrator sees every key and can revoke them.",
      },
      {
        q: "Which authentication modes are available?",
        a: "Three. The signed gateway is the active mode after installation; if you have no gateway, choose OAuth. In this mode, a gateway authenticates the person and forwards their signed identity, which the plugin matches to a single active account (by e-mail, username, ID number or Moodle ID). Self-hosted OAuth makes the plugin its own authorisation server: the person authorises their assistant in their browser. Both can also be accepted together. OAuth turns on only when the configuration check is green. Personal API keys are not a mode: they add to the mode you chose, for a script or a command-line tool.",
      },
      {
        q: "My Moodle is hosted by a provider: can I use it?",
        a: "Yes. The zip installs through the interface. If the host does not allow the `/.well-known/…` rules, the discovery relay publishes in their place the document that assistants look for: you link your site from a page of the plugin. It republishes only that public document; sign-in, tokens and requests stay on your site. A sheet for your host ships with the plugin.",
      },
      {
        q: "Do we have to touch Moodle core?",
        a: "No. It is a standard local plugin, without Moodle web services. In OAuth mode, two rewrite rules go into the web server, or the discovery relay takes care of it.",
      },
      {
        q: "Does it ask for permission every time?",
        a: "No. When the request is clear, it acts, then checks and quotes what Moodle returns; when something is missing, it asks you one short question. Ask for its plan first if you prefer to approve it. For a deletion, a message or a grade, the server shows a preview first. By default, you approve messages, announcements, grades that students can see, the deletion of a course and permanent deletions in Moodle.",
      },
      {
        q: "Can the consent ticket be configured?",
        a: "Yes. Three modes: off (only the assistant is asked to confirm), ticket, and ticket and click, which is the default. The upgrade to 2.7 also sets existing sites to “ticket and click”; the administrator can go back, and the status checks page warns while the mode is “ticket” or off. A ticket is single-use, bound to the account, the tool and the arguments, and lasts 10 minutes by default (1 to 120).",
      },
      {
        q: "Can I require a click from the person in Moodle?",
        a: "Yes, and it is the default. In “ticket and click” mode, a message, an announcement, grades that students can see, a badge or certificate awarded by hand, a cleanup or course request wait for the person to approve them, signed in to Moodle, on a page of the plugin that shows the preview. A deletion that nothing can bring back (an account, a quiz attempt, a forum post) also waits for this click, and so does the deletion of a course, even if the recycle bin or a backup keeps it. The other deletions that undo, the recycle bin or a backup can reverse need only the consent ticket. A few operations wait for the click in every mode: the site theme, suspending accounts in bulk, hiding and resetting courses in bulk, the roles of a category, sending a GDPR export and showing the names of pseudonymised students.",
      },
      {
        q: "Are grades published automatically?",
        a: "No. For an assignment, the assistant prepares drafts, which you review before release; releasing them also requires the grade publishing family, opened by the administrator. The mark of an open quiz question is written directly, one at a time or in a batch (up to 100 per call); it requires the same family. In both cases, a preview names each person and a consent ticket is required (one for a batch); by default, so is your click in Moodle when the student can see the grade. A simple assignment grade can be undone. A grade given with a rubric, or for an open question, is corrected by grading again.",
      },
      {
        q: "Can I add instructions specific to my institution?",
        a: "Yes. A plain-text field, empty at the start, of 2,000 characters at most, is added to the instructions the server gives the assistant: naming of courses and activities, tone of messages, house rules. It never widens its rights. A checkbox, checked on a new site, requires proof that the assistant read these instructions before it creates or changes a course, its teaching settings, its badges or its messages; if they change, it must read them again. See “Your institution's rules” on the security page.",
      },
      {
        q: "What if the assistant makes a mistake?",
        a: "Ask it to undo: the undo tool reverts nearly half of the kinds of write (155 of 329), with your rights. It is on by default, and the administrator can turn it off. For a wide change, a course snapshot taken before lets you go back. An irreversible action (a sent message, a permanent deletion) first goes through a preview and an approval.",
      },
      {
        q: "Is there a log of what the assistant does?",
        a: "Yes. The administrator chooses between four levels. The “AI activity” page counts the calls, for the whole site for the administrator and course by course for teachers: figures only, and the course page names nobody. The log itself is reserved for the “view logs” right, given by default to managers; teachers can find their own operations that can be undone.",
        points: [
          "Minimal (default): the identifiers of each write, without texts, grades or the reply.",
          "Writes: with their arguments.",
          "All calls.",
          "None: one minimal row per write remains, so that a retry does not run twice.",
        ],
      },
      {
        q: "Does the log keep the replies of the assistant?",
        a: "No, unless you check the box made for it. It is unchecked by default: a reply can hold grades, feedback or submitted texts. If you check it, replies stay in the log for the retention period, and your institution must record this in its GDPR register.",
      },
      {
        q: "Can I choose how long the log is kept?",
        a: "Yes. The default is 90 days; 0 keeps it without limit. It also covers the undo journal and the published drafts: after that, a write is no longer recognised and can no longer be undone. Snapshots (30 days), staged files (14 days), course backups (30 days) and drafts never published (90 days, or 180 on a site installed before 2.9.1) have their own duration. The administrator can also clear the log in one click, after a confirmation.",
      },
      {
        q: "Can I cut the assistant off at once?",
        a: "Yes. The “AI connector cut-off” checkbox immediately refuses the requests of every account (HTTP 503, a clear message, the refusal noted in the log). It changes no other setting: unchecked, everything is back as it was. Another checkbox turns off the MCP endpoint.",
      },
      {
        q: "Is there a request limit?",
        a: "Yes. 120 requests per minute and per account by default; the ones beyond are refused (HTTP 429). 0 removes the limit, and the status checks page flags it. This limit slows down a runaway client. To cap usage, the administrator can turn on a daily quota per account, with a cap for each role; it is off by default.",
      },
      {
        q: "Can I mark that the text comes from the AI?",
        a: "Yes. A checkbox, unchecked by default, adds a mention, once, to what the assistant writes for others: an announcement, a message, a forum discussion or reply, a page, a label, a feedback comment, the description of an activity. The text is one line of 200 characters; if you leave it empty, a default sentence appears in the reader's language. A second checkbox lets the teacher remove the mention, one call at a time; otherwise the call is refused. Ask your legal adviser whether this notice meets your obligations.",
      },
      {
        q: "Is my data used to train models?",
        a: "That does not depend on the plugin but on the plan subscribed with the assistant's provider. Check its contractual documents; prefer a business plan with a data processing agreement (DPA). The plugin itself calls no AI.",
      },
      {
        q: "Is the plugin GDPR-compatible?",
        a: "The plugin provides the necessary tools, but compliance depends on how you use it and on your contract with the assistant's provider. This is not legal advice; ask your data protection officer.",
        points: [
          "Export and erasure: the privacy tool of Moodle exports or erases a person's data (their calls, undo entries, drafts, staged files). Erasure also empties the undo entries of others about that person and makes the pending approval requests that name them expire.",
          "Data sent to the provider: what the assistant reads leaves your site; you need to state this in the AI policy of the site and in your record of processing activities. Pseudonymisation, which is optional, replaces student names with labels. The Privacy page details what leaves and what stays.",
          "GDPR requests: the Site administration family reads them and can approve the export that a person asked for themselves, after the data protection officer clicks in Moodle. It never approves a deletion.",
          "CSV file of accounts: it stays in the private files of the person who asked for it and is deleted after 7 days by default (setting `users_export_retention_days`).",
        ],
      },
      {
        q: "Does the assistant see the names of the students?",
        a: "Yes, by default: it sees what your account sees. The administrator can turn on pseudonymisation: the assistant then receives labels instead of names, and you read the real names on the “Pseudonyms” page in Moodle. Free text written by students and the files they hand in are not masked. See “Pseudonymisation of students” on the Security page.",
      },
      {
        q: "Which Moodle versions are supported?",
        a: "Moodle 4.1 to 5.3, tested on MariaDB, PostgreSQL and MySQL 8.4 (the latter on Moodle 5.3). SQL Server and Oracle are not tested. 4.1 is the minimum version; Moodle no longer maintains it. Two settings depend on the version: the AI policy (from 4.5) and “Enable AI tools” (from 5.1).",
      },
      {
        q: "Does it work with third-party plugins?",
        a: "Yes, for some: mod_attendance, mod_customcert, tool_certificate, mod_checklist, mod_scheduler, mod_questionnaire, mod_reengagement, and the question types qtype_multichoiceset, qtype_gapfill and qtype_formulas. Their tools appear only when the plugin is installed, enabled and recent enough; otherwise they are hidden. The certificates family is closed by default. A plugin can also declare its own tools: a family closed by default holds them, with the list to review on the page of the tools of other plugins. Do you publish a plugin? See the Plugin developers page.",
      },
      {
        q: "Can the plugin be uninstalled cleanly?",
        a: "Yes. Moodle drops the tables and files of the plugin. The plugin first reports what stays, and deletes nothing: the safety backups moved to a person's private backups, and the links to staged files written into other texts, which will break. It also names the registration of the site at the discovery relay, the competition games that will lose their ranking and the preferences that Moodle keeps. The content created in your courses stays: it is Moodle content.",
      },
      {
        q: "What are skills, and are they required?",
        a: "Optional. The server already gives the assistant the plan of each scenario. The skills are an installable copy of it, useful for the assistant to pick the right approach quickly.",
      },
      {
        q: "How much does it cost?",
        a: "The plugin is free software under the GNU GPL v3. The subscription to the AI assistant is up to your institution, with the provider of its choice. With a Claude subscription, the use falls within the limits of the subscription; through the API, it is paid per token.",
        more: 'What the tokens come to in dollars',
      },
      {
        q: "Who do I contact?",
        a: "Write to souphianejender@gmail.com for a question, a demo or a security report.",
      },
    ],
  },
  legal: {
    title: 'Licence, contact and legal notice',
    description:
      'Licences of the plugin, the skills and the site; publisher, publication director and host; personal data: this site sets no cookies and uses no analytics.',
    sections: [
      {
        id: 'licence',
        title: 'Licences',
        points: [
          'The `local_mcpcourse` plugin is free software under the **GNU GPL v3 or later**.',
          'The skills of this repository come from the plugin and are distributed under the same **GNU GPL v3 or later**.',
          'The code of this site is under the **MIT** licence; its texts and diagrams under **Creative Commons BY 4.0**.',
          'The word Moodle and associated Moodle logos are trademarks or registered trademarks of Moodle Pty Ltd or its related affiliates. ChatGPT is a trademark of OpenAI, Claude a trademark of Anthropic, Mistral Vibe a trademark of Mistral AI. These names only identify the software MagicMood works with; none of their logos is shown. This project is independent: it is not a partner of, nor approved, endorsed or certified by, any of these companies.',
        ],
      },
      { id: 'contact', title: 'Contact', text: 'souphianejender@gmail.com' },
      {
        id: 'publisher',
        title: 'Publisher and hosting',
        points: [
          'Publisher of the site: Souphiane Jender, contact: souphianejender@gmail.com.',
          'Publication director: Souphiane Jender.',
          'Host: OVH SAS, simplified joint-stock company with a capital of €50,000,000, RCS Lille Métropole 424 761 419, 2 rue Kellermann, 59100 Roubaix, France, phone: +33 9 72 10 10 07.',
        ],
      },
      {
        id: 'gdpr',
        title: 'Your rights',
        points: [
          "This site has no forms, accounts, cookies or analytics. Only the technical log of the server may contain an IP address (see “Personal data”).",
          'For any question about your data (technical log of the server, an e-mail exchange) or to exercise your rights of access, rectification or erasure: souphianejender@gmail.com.',
        ],
      },
      {
        id: 'privacy',
        title: 'Personal data',
        text:
          'This site sets no cookie, uses no analytics and loads no external resource. The web server keeps no log of the pages viewed. Its technical messages (certificates, connection errors), which may contain an IP address, stay in the system journal of the server for about two weeks, then are deleted automatically. Your choice of light or dark theme, and the pause of the animations, are kept in your browser only.',
      },
    ],
  },
  footer: {
    project: 'Project',
    tagline: "An AI assistant in Moodle, with the teacher's rights.",
    licence: 'Plugin and skills: GPL v3 · Site: MIT · Texts: CC BY 4.0',
    contact: 'Contact',
    source: 'Source code',
    label: 'Footer',
    noCookies: 'No cookies, no analytics.',
    product: 'MagicMood, MCP server for Moodle · plugin local_mcpcourse',
    trademarks:
      'ChatGPT, Claude, Mistral Vibe and Moodle are trademarks of their respective owners (OpenAI, Anthropic, Mistral AI, Moodle Pty Ltd); MagicMood is independent of them: not a partner of, nor endorsed or certified by, any of them.',
  },
};

export default en;
