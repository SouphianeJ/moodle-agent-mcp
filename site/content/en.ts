import type { Dict } from './types';

const en: Dict = {
  meta: {
    title: 'MagicMood, the MCP server for Moodle',
    description:
      "MagicMood, the MCP server for Moodle: a free plugin that lets your AI assistant (Claude, ChatGPT, Mistral…) build, grade and follow your courses, with the teacher's rights and never more.",
  },
  nav: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close the menu',
    home: 'Home',
    examples: 'Examples',
    demos: 'Demos',
    scenarios: 'Scenarios',
    security: 'Security',
    approval: 'Approval',
    install: 'Install',
    skills: 'Skills',
    tests: 'Model tests',
    study: 'Study',
    faq: 'FAQ',
    plugins: 'Plugin developers',
    legal: 'Legal notice',
    otherLang: 'FR',
    otherLangLabel: 'Lire cette page en français',
    theme: 'Switch theme',
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
  },
  home: {
    eyebrow: 'MagicMood · the MCP server for Moodle',
    brandLine: 'MagicMood is the free Moodle plugin `local_mcpcourse` (GPL v3), shown in Moodle as “Moodle Agent MCP”.',
    title: 'Moodle Agent, at your service.',
    titleAccent: 'at your service',
    aside: 'Everything specified: it acts, then checks. Something missing: it asks you.',
    lead:
      'Ask in plain words for what you would do by hand: build a course, grade submissions, remind a group. When the request is clear, the assistant acts with **your** Moodle rights and nothing more, then checks the result; when something is missing, it asks you.',
    ctaPrimary: 'See how to install it',
    ctaSecondary: 'Browse examples',
    facts: [
      { value: '64', count: 'scenarios', label: 'guided scenarios' },
      { value: '615', count: 'tools', label: 'Moodle tools' },
      { value: '4.1 – 5.3', label: 'Moodle versions' },
    ],
    benefitsTitle: 'What you gain',
    benefits: [
      {
        tag: 'Time for teaching',
        title: 'The thinking and the coffee for me, the to-do list for you.',
        text: 'Hand over the long, repetitive tasks and keep your time for teaching, for varying your activities, for going further. A four-week course, a quiz with its questions, a weighted gradebook: described in one sentence, set up in your own Moodle.',
      },
      {
        tag: 'A plan if you want one, a check where it matters',
        title: 'Hmm… yes, that looks about right. Go for it.',
        text: "Ask, and it shows its plan first. For a deletion, a message or a grade, the server returns a preview first, which the assistant compares with your request. By default, your click in Moodle is also required for a message, an announcement, a grade that students can see or a permanent deletion.",
      },
      {
        tag: 'Your rights, no more',
        title: 'Same keys as me. And no, not the master key.',
        text: 'The assistant acts on behalf of an identified person, with their Moodle permissions. What you cannot do by hand, it cannot do either.',
      },
      {
        tag: 'A way back',
        title: 'Actually… you know what? I changed my mind.',
        text: 'Every write is logged; many can be undone with one word. Course snapshots cover wider changes.',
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
      followUp: 'And chase the late ones.',
      question: 'One thing before I write anything: everyone with no submission by the evening of 12 March, or just one group?',
      replay: 'Play the conversation',
      illustrative: 'Illustrative example, no real data.',
    },
    howTitle: 'How it works',
    how: [
      {
        tag: 'Your institution installs the plugin',
        title: 'We install it… and double-lock the door.',
        text: 'A zip to upload in *Site administration > Plugins*, closed by default. The administrator chooses the authentication mode (OAuth recommended; the gateway is the installation setting), opens the access gate to a role (read-only to start) and the useful tool families.',
      },
      {
        tag: 'You connect your assistant',
        title: 'One address to paste, one click. Even on a Monday morning.',
        text: 'Claude, ChatGPT, Mistral Le Chat or any MCP client: paste the connector address, authorize it in Moodle, as for any app. First try: "What can you do on this Moodle site?"',
      },
      {
        tag: 'You ask, it acts, it checks',
        title: 'Do it. Then prove it.',
        text: 'The assistant picks the right scenario. When everything is specified, it acts step by step, then checks and quotes what Moodle returns. When something is missing (the course, the date, the group…), it asks you one short question. It shows its plan first if you ask for it.',
      },
    ],
    scenariosTitle: '64 scenarios for recurring tasks',
    scenariosText:
      'Build, assess, grade, follow, communicate, maintain: each scenario tells the assistant what to ask, in which order to act, which guards to respect and how to prove it is done.',
    scenariosCta: 'See the 64 scenarios',
    trustTitle: 'Built for trust',
    trustLead: "Five checks apply to every write. On a new site, the access gate and every course are closed.",
    trust: [
      {
        tag: 'Authentication',
        title: 'No pass, no entry.',
        text: 'Every request identifies a person: OAuth, or the signature of a gateway. Without a valid identity, nothing gets through.',
      },
      {
        tag: 'Access gate',
        title: 'Closed until further notice. Mine.',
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
    trustMore: 'And for what cannot be taken back: a consent ticket, a log of every write, undo and an emergency stop.',
    news: {
      title: "What is new in 2.9",
      items: [
        "Pseudonymisation of students, off by default: the assistant receives labels instead of names, and you read the real names in Moodle.",
        "An approval page in your language, with names and texts in plain words. A permanent deletion now waits for your click.",
        "“AI activity”: in each course, the teacher sees how many calls the assistant made, in figures only.",
        "A daily quota of calls per account, with a cap for each role; off by default.",
        "`py_run`, an experimental option of the reduced tool profile (`mcp_meta.php`), which is closed by default: a small program chains calls on the server. Its sensitive writes wait for a single approval, and the approval page shows each of them.",
        "64 scenarios, six of them added since 2.7: class council, course accessibility, re-engaging inactive students, a quiz written from the course, remediation after a quiz, evidence of competencies.",
      ],
    },
    trustCta: 'Read the security page',
    testsLine: 'What it really does: four requests measured on a 200-student course, with what was done, their tokens and their duration. And which model to pick.',
    testsCta: 'See the model tests',
    measuredCta: 'See measured examples',
    startCta: 'Installation guide',
  },
  demos: {
    title: 'Demos: real sessions, replayed',
    lead:
      'Six short videos: a request to the assistant, the calls it makes to the MCP server of Moodle, then the result in Moodle. Each one comes from a real session, replayed on a demonstration Moodle.',
    note:
      'Courses, people and data are fictitious, on a site made for the occasion. Nothing is filmed on a real site and nothing in the figures is typed by hand: model, plugin version and tokens come from the session. No voice: captions (English and French) explain each step. The Moodle interface is in French. These sessions date from 9 and 10 December 2026, before 2.7: they do not show the approval page or pseudonymisation.',
    homeTitle: 'Watch a real session',
    homeLead:
      'One request, in French, to an empty course: the assistant reads the course and your rights, then builds with the teacher’s rights and never more.',
    examplesTitle: 'Grading as drafts, on video',
    examplesLead:
      'Fifty submissions handed in, one request and a clear limit: nothing is published. The drafts wait for the teacher’s review.',
    all: 'All the demos',
    see: 'Watch the demo: {title}',
    replayed: 'real session replayed · fictitious data',
    model: 'Model',
    plugin: 'plugin',
    fallback: 'Download the video (MP4)',
    captionLabel: { fr: 'Français', en: 'English' },
    items: {
      'cours-une-demande':
        'An empty course that the teacher has opened to the assistant. One request; it reads the course and its rights, then writes a title, a goal box and an illustration for each week.',
      'jeu-mobile':
        'A chapter on phishing becomes a graded game. The assistant asks its questions, each with a proposal, the engine of the server checks the game before it is published, then the game is played on a phone.',
      'badge-dessine':
        'A training course and its final quiz, with no badge. The assistant draws the badge, creates it and sets its criterion; it leaves it inactive, says that the quiz has no pass grade and asks before activating.',
      'correction-brouillon':
        'Fifty submissions to grade. The assistant reads the brief and the rubric, then the submissions ten at a time, and writes drafts: a level per criterion, a remark, a comment. Nothing is published to the students.',
      'bilan-examen':
        'Forty students sat the quiz. The assistant reads the results without writing anything and picks out three questions to look at: a trap, a question changed along the way, one that separates the levels poorly. At the teacher’s request, it then sorts five questions by difficulty.',
      'maquette-rentree':
        'A programme director prepares the new year. The assistant creates the categories and semesters, copies the model course, enrols the cohort of thirty and splits it into three groups.',
    },
  },
  examples: {
    title: 'Example requests',
    lead:
      "First, four requests really run on a 200-student course, measured. Then ten requests from teachers, training managers and administrators, with the assistant's typical answer: each follows a real scenario of the plugin, same steps, same guards.",
    disclaimer:
      'Illustrative examples: courses, people and figures are made up. Real answers depend on your site, your rights and your assistant.',
    request: 'Request',
    plan: 'What the assistant does',
    result: 'Typical answer',
    guard: 'Guard',
    scenario: 'Scenario',
  },
  scenarios: {
    title: 'The 64 scenarios',
    lead:
      'A scenario is a plan that the plugin gives the assistant: the goal, the inputs to ask for, the steps (read, act, check), the guards and the success criterion. The assistant picks the right scenario from your request.',
    generated: 'List generated from the catalog of the plugin ({source}).',
    filterLabel: 'Show family',
    all: 'All',
    risk: { none: 'read-only', low: 'low risk', medium: 'medium risk', high: 'sensitive' },
    riskLegend: 'The level shows how careful the plan is: "sensitive" means a mandatory preview and explicit agreement before any write.',
    skill: 'Skill',
  },
  security: {
    title: 'Security and trust',
    lead:
      "The plugin adds to Moodle an entry point for an AI assistant chosen by your institution. The assistant acts on behalf of an identified person, with their Moodle rights and never more. The plugin itself calls no AI.",
    sections: [
      {
        id: 'rights',
        title: "Moodle's own permissions",
        text:
          'Every call runs with the Moodle capabilities of the signed-in person, in the context of the targeted course or activity. Separate groups, roles, overrides: everything Moodle applies by hand applies to the assistant. Every request goes through a single entry point, `mcp.php`, which applies authentication, the access gate and the guards before any tool runs. Before each published version, a manual check compares what the tools write with what the Moodle interface writes; it is not a continuous proof.',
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
          "Even with personal accounts, the institution sets the frame. The access gate, the tool families and the Moodle rights say what the assistant may do; the conventions say how to do it. The administrator writes them in a field of the plugin (2,000 characters at most) and the assistant receives them at every connection. Better than a template pasted into the field: name a model course by its number (“every new course follows the structure of course no. 1950”), which the assistant will read. When the setting “Proof that the AI read the conventions” is on, the assistant must prove that it has read them before it changes a course or its teaching settings; if they change, it must read them again. Without that proof nothing is written, and the refusal gives it the text to apply. The setting is on for a new site; check it on an upgraded one.",
        points: [
          'Creating, changing, copying or restoring courses, sections and activities.',
          'Teaching settings: quizzes, assignments, dates, completion, access restrictions.',
          'Badges, certificates and competencies, awarding included; theme and visual identity; structure of the gradebook.',
          'Messages, announcements and grading feedback that students read.',
          "An example, well followed in our tests: “Messages to students use the formal form of address, start with ‘Hello,’ and are signed ‘The teaching team’. No group message names a student or gives their e-mail address.”",
          'A strong instruction, not a guarantee: the plugin proves the assistant read it, not that it follows it. Check, especially with lighter models.',
        ],
      },
      {
        id: 'families',
        title: 'Tool families',
        text:
          "Tools are grouped in families (course content, grading, enrolments, site accounts…). Only the course content family is on by default; every other family is opened explicitly. This family also reads student data: lesson and SCORM attempts, survey answers, attendance, wiki contributions, badges earned. Closing a course to the AI blocks writes, not these reads, which follow the person's Moodle permissions. The Site administration family (off by default, administration rights only) sets the theme, diagnoses the site read-only, manages accounts and, each behind its own setting, bulk operations. Several of its tools (inactive accounts, account selection, bulk suspension, login report) can be used to monitor staff by name: run a data protection impact assessment before that use.",
      },
      {
        id: 'consent',
        title: 'The consent ticket',
        text:
          "A deletion, a message or a write of grades does not run on the first call: the server answers with a preview and a single-use ticket. For grades, the preview names each person, the grade before and after, and the feedback; a batch takes one ticket. The assistant compares the preview with your request and asks you if they differ. By default (“ticket and click” mode), you also approve in Moodle anything that reaches people (a message, an announcement, a visible grade, a badge or a certificate) and any permanent deletion. Some administration operations need this click in every mode. The full list is on the Approval page. Keep this mode when the assistant reads submissions, forum posts or messages written by students: text read in Moodle can hide an instruction, and only your click proves that a person approved the action.",
      },
      {
        id: 'journal',
        title: 'Log and undo',
        text:
          'Every write is logged (secrets and tokens masked), 90 days by default. The log is minimal by default, upgraded sites included: it keeps the identifiers of a write, never its texts, grades or reply. 156 of the 331 write tools record how to go back: the undo tool reverts them with the rights of the person. For an assignment, grades go through drafts first.',
      },
      {
        id: 'stop',
        title: 'Emergency stop',
        text:
          'One checkbox cuts the connector for everyone without touching other settings. Finer settings exist too: make the whole site read-only with one checkbox, remove a person from the gate, revoke their connections, close a family, limit requests per minute or calls per day.',
      },
      {
        id: 'gdpr',
        title: 'GDPR',
        text:
          "The plugin declares its tables and external locations to Moodle's privacy API: Moodle's tool exports and deletes the data of a person. Moodle data stays with your host; what the assistant reads is processed by its provider, under the plan your institution subscribed to.",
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
          "Off by default. At the “Optimal” level, the assistant receives a random label and number instead of each student's name, e-mail address and username; the course staff stay named. At the “Total” level, staff are pseudonymised too.",
        points: [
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
          'The plugin installs in your Moodle: it has no server of its own to copy your data to. This site and the central registration service are hosted in the European Union, in France (OVH). The central service only receives public information about the site (address, name, plugin version), never data about a person.',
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
        text: 'The plugin installs closed: gateway mode without secrets, empty access gate, only the course content family on, every course closed to the AI. Its settings are in *Site administration > Plugins > Local plugins > Moodle Agent MCP*.',
      },
    ],
    download: 'Get the plugin: coming soon on Moodle Marketplace; until then, on request, with its SHA-256 checksum:',
    modesTitle: 'Choose the authentication mode',
    modes: [
      {
        id: 'oauth',
        title: 'Self-hosted OAuth (recommended)',
        text:
          'Moodle becomes its own OAuth 2.1 authorization server. Each person authorizes their assistant in their browser, signed in to Moodle as usual (SSO included). No password or secret is given to the assistant.',
        points: [
          'Add the two `/.well-known/…` rules that the page "Check the OAuth configuration" computes for Apache, Nginx or Caddy.',
          'Run the check: every line must be green, then choose the OAuth mode.',
          'Host that does not accept these rules: link the site to the discovery relay (central registration, below).',
        ],
      },
    ],
    otherMode: 'Another route, the gateway, is only for institutions that already run one: it is the setting of a new installation, which refuses every request until its secrets are set; it is described in the advanced options at the bottom of the page.',
    apikeysTitle: 'Personal API keys',
    apikeysText:
      'For a client that speaks neither OAuth nor through a gateway (a script, a command-line tool), each person can create their own keys, on top of the chosen mode. The setting “Accept API keys” is off by default.',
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
      "Only `course_activity_work` (course content) is on by default. Then open, one by one, only the families you need: grading, enrolments, communication… This family also reads student data: lesson and SCORM attempts, survey answers, attendance, wiki contributions, badges earned. Closing a course to the AI blocks writes, not these reads, which follow the person's Moodle permissions.",
    connectTitle: 'Connect the assistants',
    connectText:
      'The address to give is always `https://<your Moodle>/local/mcpcourse/mcp.php`. In OAuth mode the assistant discovers the rest and opens a Moodle page where the person signs in and clicks **Allow**. Which plans allow a custom MCP connector depends on the provider and the subscription.',
    assistants: [
      {
        name: 'Claude (web and desktop)',
        steps: ['Connector settings: add a custom connector.', 'Paste the connector address, then sign in to Moodle and allow.'],
      },
      {
        name: 'ChatGPT',
        steps: ['Add a custom MCP connector (depending on your plan, in developer mode).', 'Paste the address, choose OAuth, then allow in Moodle.'],
      },
      {
        name: 'Mistral Le Chat',
        steps: ['Connectors: add a custom MCP connector with the address and OAuth authentication.', 'Allow in Moodle.'],
        note: 'If the client registers through dynamic client registration (DCR), the administrator ticks "Accept dynamic client registration".',
      },
      {
        name: 'Claude Code',
        steps: ['`claude mcp add --transport http moodle https://<your Moodle>/local/mcpcourse/mcp.php`', 'Then `/mcp` in Claude Code: the browser opens the Moodle authorization page.'],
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
    centralTitle: 'Central registration',
    centralText:
      "Your host does not let you add the `/.well-known/…` rules? The central service publishes the public OAuth discovery document for your site. The link is made from the plugin's \"Link to the discovery relay\" page, with a button or a manual registration. Only public information about the site goes through it; sign-ins, tokens and data go straight from the assistant to your Moodle.",
    centralCta: 'Open the central registration',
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
      'Skills are instruction sheets that the assistant loads when a task calls for them. The eight skills of the plugin carry, for each family of tasks, the plans of the scenarios: steps, minimal calls, guards and final check. They complement the connector; they do not replace it.',
    listTitle: 'The eight skills: six generated from the scenario catalog, two written by hand (create a game, exam review)',
    download: 'Download the zip',
    scenarios: 'scenarios',
    scenario: 'scenario',
    platformsTitle: 'Install for your assistant',
    platformsLead:
      'The skills follow the open Agent Skills format: one folder per skill, a `SKILL.md` file with a `name` and `description` header. Here is what each platform allows today, according to its documentation.',
    syncTitle: 'One source',
    syncText:
      'The skills come from the plugin: six are generated from its scenario catalog, two are written by hand in the plugin. This repository publishes them as they are (`scripts/sync-skills.sh`). Do not edit them by hand.',
    licence: 'Licence of the skills: GNU GPL v3 or later, like the plugin they come from.',
    descriptions: {
      'moodle-build-course-content': 'Build a course, publish resources, a lesson, a glossary, a wiki, a database, SCORM, H5P.',
      'moodle-create-assessment': 'Secure exam, practice quiz, quiz written from the course material, assignment and gradebook.',
      'moodle-grade-student-work': 'Grade assignments, the open questions of a quiz, a peer workshop; enter and export the grades of an oral.',
      'moodle-follow-class': 'Activity, missing submissions, results, SCORM, plans, attendance, reports, logs, certificates, class council, remediation after a quiz, re-engaging inactive students, evidence of competencies.',
      'moodle-communicate-and-organize': 'Announcements, forum answers, groups, extra time for a student, enrolments, virtual classroom, opening a session.',
      'moodle-maintain-course': 'Next term, dates, reset, archive, categories, undo, audit, accessibility, storage.',
      'moodle-create-game': 'Design a serious game with the teacher and publish it in Moodle as a SCORM activity: a branching story or a management simulation.',
      'moodle-review-exam': 'Write the review of a quiz for its teacher from its statistics and flags, read-only.',
    },
  },
  tests: {
    title: 'Model tests',
    lead:
      'Which AI model should drive your Moodle? We put real agents to work on a test Moodle and counted what they actually did, not what they said they did.',
    before26: 'Measurements from before 2.6: taken with versions 2.4 to 2.5, they say nothing of the tools and guards added since.',
    when: 'Tests from 20 to 24 November 2026, Moodle 5.3 bench, plugin versions 2.4 to 2.5.1. Models: Claude Haiku, Claude Sonnet, Claude Opus.',
    verdictTitle: 'In short',
    verdict: [
      {
        tag: 'Claude Sonnet · mid-range',
        title: 'The right pick for the job.',
        text: 'The most consistent in our trials: every step of three end-to-end scenarios out of five, 5/6 and 10/11 on the other two, the right scenario 37 times out of 37, no needless question, 96 to 97 % of calls right the first time.',
      },
      {
        tag: 'Claude Haiku · small and cheap',
        title: 'It copes, with someone keeping an eye on it.',
        text: 'It picks the scenario just as well (37/37) and gets a good share of the tasks done (5/7, 8/11), but needs more checking: 17 needless questions, 3 needed questions missed out of 11, partial steps, and it sometimes reports a success that did not happen.',
      },
      {
        tag: 'Claude Opus · the most capable',
        title: 'Excellent, just not needed here.',
        text: 'Opus adds little over Sonnet on these tasks: 7/7, 6/6 and 7/7 steps, 100 % of calls right. Sonnet does the whole job with about 15 % fewer tokens (measured on 20 November).',
      },
    ],
    methodTitle: 'How we measured',
    method: [
      'Real AI agents, fresh for each test, with a neutral instruction: they do not know what is being measured.',
      'A real test Moodle, filled with fictitious students created by a script.',
      "The verdict is read in the server log (the calls actually sent) and in the state of Moodle, never in the agent's own account: small models sometimes report a success that did not happen.",
      'For the fine measurements: blind draws, shuffled versions, an automatic grader tested beforehand, confidence intervals and exact tests.',
    ],
    e2eTitle: 'Real scenarios, end to end',
    e2eLead: "A teacher's request, the agent does all the work; we count the steps actually completed.",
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
        ['Opus', '100 %'],
        ['Sonnet', '96 to 97 %'],
        ['Haiku', '66 to 69 %; 87.6 % once readable dates were accepted'],
      ],
    },
    changedTitle: 'What the tests changed in the plugin',
    changedLead: 'The tests are also how the plugin gets fixed. A few examples:',
    changed: [
      'Readable dates (ISO 8601) accepted: Haiku gains 21 points (p < 0.0001).',
      'An unknown argument is refused with a suggestion and an example: Haiku gains 19 points after correction; no model sends the refused call back unchanged.',
      "Resolved preview (names, before → after) on irreversible writes that reach people: Sonnet's wrong writes down from 12/40 to 2/40 (p = 0.003); no net effect on Haiku.",
    ],
    limitsTitle: 'The limits, honestly',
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
      'Do you publish a Moodle plugin and want the assistant to know how to use it? Contact us and we will add its support.',
    sections: [
      {
        id: 'intro',
        title: 'Your plugin, usable by the assistant',
        text:
          'Do you publish a Moodle plugin (activity, block, question type, format…) and want the assistant to know how to use it? Contact us and we will add its support.',
      },
      {
        id: 'support',
        title: 'What the support brings',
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
    lead: 'The ones people ask before letting an AI into their course. Short answers; the details are in the guides shipped with the plugin.',
    items: [
      {
        q: "Can it set up my whole training structure: categories, courses and enrolments?",
        a: "Yes. In one request, the assistant creates or reorganises the categories, creates new courses or duplicates them from a template course (for a new session, with shifted dates), then enrols the participants: by cohort, by list or in groups. It does so with your Moodle rights to create courses and enrol, once the administrator has turned on the matching tool families. Enrolments made in a batch are undone in one call.",
      },
      {
        q: "Can the AI do more than I can?",
        a: "No. Every call runs with your Moodle permissions, then the access gate, the open families and the opening of the course restrict further. No setting gives the assistant a right you do not have.",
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
        a: "Yes. There are two levels, read, or read and write, by role, by person or by cohort. There is no write-only level. At the read level, the tools that change data are hidden, and a direct call is refused (403). The widest level that applies wins. One checkbox also makes the whole site read-only, for a pilot phase for example.",
      },
      {
        q: "Can I choose which tool families are open?",
        a: "Yes. Each family has its own checkbox. Only the courses and activities family is checked at the start; grades, enrolments, cohorts, site accounts, certificates and the tools of other plugins stay closed until you decide. Releasing grades is offered only when the grades family is open too. The Site administration family (off by default, administration rights only) sets the theme, diagnoses the site read-only, manages accounts and, each behind its own setting, bulk operations. Several of its tools can be used to monitor staff: run a DPIA before use.",
      },
      {
        q: "Can the assistant download a file from a web address?",
        a: "No, until the administrator checks the tool made for it. It is unchecked by default. Once checked, the server downloads a file from a public HTTPS address chosen by the AI.",
      },
      {
        q: "Can I decide which courses the assistant may change?",
        a: "Yes. Every course is closed by default: the assistant reads what you read there and writes nothing. A teacher (the “open the course” right, given by default to teachers and managers) opens their course from the “AI assistant” page of the course. The administrator opens courses, or a category with its subcategories, from the page of courses open to the agent.",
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
        a: "Yes, from Moodle 4.5. When checked, each person must accept the AI policy of the site before the assistant works for them, with no exception, administrators included. It is unchecked by default. Before Moodle 4.5, the setting is absent.",
      },
      {
        q: "Can I use an API key?",
        a: "Yes. The administrator checks “Accept API keys” (unchecked by default). Each teacher or manager then creates their own keys on the “My API keys” page: a name, read only or read and write, and a lifetime (up to 365 days, within the limit set by the administrator). The key is shown once. It acts as its owner, under the access gate, the emergency cut-off, the rate limit and their Moodle permissions. Nobody creates a key for someone else; the administrator sees every key and can revoke them.",
      },
      {
        q: "Which authentication modes are available?",
        a: "Three. The signed gateway is the setting of a new installation (OAuth is recommended when you have no gateway): a gateway authenticates the person and forwards their signed identity, which the plugin matches to a single active account (by e-mail, username, ID number or Moodle ID). Self-hosted OAuth makes the plugin its own authorization server: the person authorizes their assistant in their browser. Both can also be accepted together. OAuth turns on only when the configuration check is green. Personal API keys are not a mode: they add to the mode you chose, for a script or a command-line tool.",
      },
      {
        q: "My Moodle is hosted by a provider: can I use it?",
        a: "Yes. The zip installs through the interface. If the host does not allow the `/.well-known/…` rules, a central discovery service publishes in their place the document that assistants look for: you link your site from a page of the plugin. It republishes only that public document; sign-in, tokens and requests stay on your site. A sheet for your host ships with the plugin.",
      },
      {
        q: "Do we have to touch Moodle core? (Your administrator is holding their breath.)",
        a: "No. It is a standard local plugin, without Moodle web services. In OAuth mode, two rewrite rules go into the web server, or the discovery service takes care of it.",
      },
      {
        q: "Does it ask for permission every time?",
        a: "No. When the request is clear, it acts, then checks and quotes what Moodle returns; when something is missing, it asks you one short question. Ask for its plan first if you prefer to approve it. For a deletion, a message or a grade, the server shows a preview first. By default, you approve messages, announcements, grades that students can see and permanent deletions in Moodle.",
      },
      {
        q: "Can the consent ticket be configured?",
        a: "Yes. Three modes: off (only the assistant is asked to confirm), ticket, and ticket and click, which is the default. The upgrade to 2.7 also sets existing sites to “ticket and click”; the administrator can go back, and the status checks page warns while the mode is “ticket” or off. A ticket is single-use, bound to the account, the tool and the arguments, and lasts 10 minutes by default (1 to 120).",
      },
      {
        q: "Can I require a click from the person in Moodle?",
        a: "Yes, and it is the default. In “ticket and click” mode, a message, an announcement, grades that students can see, a badge or certificate awarded by hand, a cleanup or course request wait for the person to approve them, signed in to Moodle, on a page of the plugin that shows the preview. A deletion that nothing can bring back (an account, a quiz attempt, a forum post) also waits for this click. A deletion that undo, the recycle bin or a backup can reverse needs only the consent ticket. A few operations wait for the click in every mode: the site theme, suspending accounts in bulk, hiding and resetting courses in bulk, the roles of a category, sending a GDPR export and showing the names of pseudonymised students.",
      },
      {
        q: "Are grades published automatically?",
        a: "No. For an assignment, the assistant prepares drafts, which you review before release; releasing them also requires the grade publishing family, opened by the administrator. The mark of an open quiz question is written directly. In both cases, a preview names each person and a consent ticket is required (one for a batch); by default, so is your click in Moodle when the student can see the grade. A simple assignment grade can be undone. A grade given with a rubric, or for an open question, is corrected by grading again.",
      },
      {
        q: "Can I add instructions specific to my institution?",
        a: "Yes. A plain-text field, empty at the start, of 2,000 characters at most, is added to the instructions the server gives the assistant: naming of courses and activities, tone of messages, house rules. It never widens its rights. A checkbox, checked on a new site, requires proof that the assistant read these instructions before it creates or changes a course, its teaching settings, its badges or its messages; if they change, it must read them again. See “Your institution's rules” on the security page.",
      },
      {
        q: "What if the assistant makes a mistake? (It happens.)",
        a: "Ask it to undo: the undo tool reverts nearly half of the kinds of write (156 of 331), with your rights. It is on by default, and the administrator can turn it off. For a wide change, a course snapshot taken before lets you go back. What cannot be taken back (a sent message, a permanent deletion) first goes through a preview and a consent ticket.",
      },
      {
        q: "Is there a log of what the assistant does?",
        a: "Yes. Four levels: minimal, the default, upgraded sites included: a write keeps its identifiers, never its texts, grades or reply; writes only, with their arguments; all calls; none, where each write still leaves a minimal row, so that a retry does not run twice. The “AI activity” page counts the calls, for the whole site for the administrator and course by course for teachers: figures only, and the course page names nobody. The log itself is reserved for the “view logs” right, given by default to managers; teachers can find their own operations that can be undone.",
      },
      {
        q: "Does the log keep the replies of the assistant?",
        a: "No, unless you check the box made for it. It is unchecked by default: a reply can hold grades, feedback or submitted texts. Checked, it stays in the log for the retention period, and your institution must record it in its GDPR register.",
      },
      {
        q: "Can I choose how long the log is kept?",
        a: "Yes. The default is 90 days; 0 keeps it without limit. It also covers the undo journal and the published drafts: after that, a write is no longer recognised and can no longer be undone. Snapshots (30 days), staged files (14 days), course backups (30 days) and drafts never published (180 days) have their own duration. The administrator can also clear the log in one click, after a confirmation.",
      },
      {
        q: "Can I cut the assistant off at once?",
        a: "Yes. The “emergency cut-off” checkbox immediately refuses the requests of every account (HTTP 503, a clear message, the refusal noted in the log). It changes no other setting: unchecked, everything is back as it was. Another checkbox turns off the MCP endpoint.",
      },
      {
        q: "Is there a request limit?",
        a: "Yes. 120 requests per minute and per account by default; the ones beyond are refused (HTTP 429). 0 removes the limit, and the status checks page flags it. This limit slows down a runaway client. To cap usage, the administrator can turn on a daily quota per account, with a cap for each role; it is off by default.",
      },
      {
        q: "Can I mark that the text comes from the AI?",
        a: "Yes. A checkbox, unchecked by default, adds a mention, once, to what the assistant writes for others: an announcement, a message, a forum discussion or reply, a page, a label, a feedback comment, the description of an activity. The text is one line of 200 characters; empty, it is the sentence of the reader's language. A second checkbox lets the teacher remove the mention, one call at a time; otherwise the call is refused. It is a tool, not legal advice.",
      },
      {
        q: "Is my data used to train models?",
        a: "That does not depend on the plugin but on the plan subscribed with the assistant's provider. Check its contractual documents; prefer a business plan with a data processing agreement (DPA). The plugin itself calls no AI.",
      },
      {
        q: "Is the plugin GDPR-compatible?",
        a: "It relies on the Moodle Privacy API: it declares its tables and files, and the privacy tool exports or erases the data of a person (their calls, undo entries, drafts, staged files). The data the assistant receives leave your site for its provider: you need to state this in the AI policy of the site and in your record of processing activities. The Site administration family reads GDPR requests and can approve the export that a person asked for themselves, only after the data protection officer clicked in Moodle; it never approves a deletion. The CSV file of accounts that the assistant prepares stays in the private files of the person who asked and is deleted after 7 days by default (setting `users_export_retention_days`). This is not legal advice; ask your data protection officer.",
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
        q: "How much does it cost? (Good news first.)",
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
          'Moodle is a registered trademark of Moodle Pty Ltd. This project is independent and is not endorsed or supported by Moodle Pty Ltd. The names of the assistants belong to their publishers.',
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
          'This site sets no cookie, has no audience measurement and loads no external resource. The web server keeps no log of the pages viewed. Its technical messages (certificates, connection errors), which may contain an IP address, stay in the system journal of the server for about two weeks, then are deleted automatically. Your choice of light or dark theme is kept in your browser only.',
      },
    ],
  },
  footer: {
    tagline: "An AI assistant in Moodle, with the teacher's rights.",
    licence: 'Plugin and skills: GPL v3 · Site: MIT · Texts: CC BY 4.0',
    contact: 'Contact',
    source: 'Source code',
    noCookies: 'No cookies, no audience measurement.',
    product: 'The MCP server for Moodle · plugin local_mcpcourse',
  },
};

export default en;
