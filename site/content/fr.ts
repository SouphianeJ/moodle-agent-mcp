import type { Dict } from './types';

const fr: Dict = {
  meta: {
    title: 'MagicMood, serveur MCP pour Moodle',
  },
  nav: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    close: 'Fermer le menu',
    home: 'Accueil',
    about: 'Qu’est-ce que MagicMood ?',
    examples: 'Exemples',
    demos: 'Démos',
    scenarios: 'Scénarios',
    security: 'Sécurité',
    approval: 'Approbation',
    privacy: 'Confidentialité',
    install: 'Installer',
    skills: 'Skills',
    tests: 'Essais',
    study: 'Étude',
    faq: 'FAQ',
    plugins: 'Éditeurs de plugins',
    legal: 'Mentions légales',
    discover: 'Découvrir',
    trust: 'Confiance',
    measures: 'Mesures',
    setup: 'Mettre en place',
    otherLang: 'EN',
    otherLangLabel: 'EN, Read this page in English',
    pauseMotion: 'Mettre en pause les animations',
    theme: 'Changer de thème',
    themeLight: 'Thème clair',
    themeDark: 'Thème sombre',
  },
  home: {
    eyebrow: 'Plugin Moodle libre · GPL v3',
    brandLine:
      'MagicMood est un serveur MCP pour Moodle : il relie Claude, ChatGPT, Mistral ou un autre client MCP à vos cours. C’est le plugin libre `local_mcpcourse` (GPL v3), affiché dans Moodle sous le nom « MagicMood (serveur MCP pour Moodle) ».',
    title: 'MagicMood, serveur MCP pour Moodle',
    titleAccent: 'serveur MCP pour Moodle',
    lead:
      "Demandez à votre assistant IA de créer un cours, un QCM ou un jeu noté, de dire ce que la classe n'a pas compris, ou de repérer qui n'a pas rendu son travail et de préparer les relances. Il agit avec **vos** droits Moodle, puis vérifie. S'il lui manque une information, il vous la demande.",
    ctaPrimary: "Voir comment l'installer",
    ctaSecondary: 'Parcourir des exemples',
    facts: [
      { value: '68', count: 'scenarios', label: 'scénarios guidés' },
      { value: '609', count: 'tools', label: 'outils Moodle' },
      { value: '4.1 – 5.3', label: 'versions de Moodle' },
    ],
    doorsTitle: 'Par où commencer',
    doors: [
      {
        title: 'Vous enseignez',
        text: "Créer un cours, un QCM ou un jeu, voir ce qui n'est pas compris et qui a travaillé, relancer les autres : ce que vous pouvez demander, et ce qui attend votre accord.",
        cta: 'Voir des exemples',
        to: ['examples', 'illustratifs'],
        links: [
          { label: 'Un cours en une demande, en vidéo', to: ['demos', 'cours-une-demande'] },
          { label: 'Un QCM écrit à partir du cours, en exemple', to: ['examples', 'qcm'] },
          { label: 'Un jeu noté, joué sur mobile, en vidéo', to: ['demos', 'jeu-mobile'] },
          { label: 'Les questions à revoir après un examen, en vidéo', to: ['demos', 'bilan-examen'] },
          { label: 'Repérer qui décroche, puis relancer, en vidéo', to: ['demos', 'croiser-relancer'] },
          { label: 'Ce qui attend votre clic dans Moodle', to: ['approval'] },
        ],
      },
      {
        title: 'Vous administrez Moodle',
        text: "Tout est fermé à l'installation. Vous choisissez qui entre, dans quels cours et pour quoi faire.",
        cta: "Suivre le guide d'installation",
        to: ['install'],
        links: [
          { label: "Ouvrir la porte d'accès, rôle par rôle", to: ['install', 'gate'] },
          { label: 'Où vont les données', to: ['privacy'] },
          { label: "Couper l'accès en urgence", to: ['security', 'stop'] },
        ],
      },
    ],
    doorsNote: "Vous enseignez et le plugin n'est pas installé chez vous ? Transmettez le guide d'installation à la personne qui administre votre Moodle.",
    benefitsTitle: 'Ce que vous pouvez lui confier',
    benefits: [
      {
        tag: "Créer un cours",
        title: "Des pages, des devoirs et un quiz final",
        text: "Quatre semaines de cours se demandent en une phrase. Une séquence peut alterner lecture, recherche, débat, entraînement et travail à rendre. Précisez la mise en page voulue : encadrés, tableaux et schémas restent modifiables dans l'éditeur de Moodle. Vous relisez le résultat.",
      },
      {
        tag: "Créer un QCM",
        title: "Des questions tirées de vos supports",
        text: "L'assistant écrit les questions, avec un retour pour chaque réponse, et les range dans la banque de questions. Le quiz peut les tirer au hasard, pour varier d'un étudiant à l'autre. Vous le relisez avant de l'ouvrir.",
      },
      {
        tag: "Créer un jeu SCORM",
        title: "Un jeu de révision, noté si vous le voulez",
        text: "Histoire à choix, jeu de gestion, escape game ou quiz chronométré : le serveur construit le jeu et le contrôle. Il se joue sur mobile. En compétition, chaque étudiant voit son rang, jamais le nom ni le score d'un autre.",
      },
      {
        tag: "Analyser un QCM",
        title: "Les questions ratées et les notions à reprendre",
        text: "L'assistant lit dans Moodle la réussite de chaque question, la mauvaise réponse la plus choisie et qui l'a choisie. Il en déduit des notions à reprendre ; vous jugez si l'interprétation est juste.",
      },
      {
        tag: "Suivre et relancer",
        title: "Le travail rendu, le travail manquant, les absences",
        text: "L'assistant croise les devoirs rendus, les dernières visites, les tentatives et les résultats, puis vous donne la liste. Il prépare les messages de relance. Par défaut, rien ne part avant votre clic dans Moodle.",
      },
      {
        tag: "Garder la main",
        title: "Vos droits Moodle, et l'annulation quand elle existe",
        text: "L'assistant agit avec vos permissions Moodle, jamais plus. Près de la moitié des outils d'écriture (155 sur 329) peuvent être annulés si vous le lui demandez. Avant un changement large, il peut prendre un instantané du cours.",
      },
    ],
    demo: {
      title: 'Une demande complète, une demande incomplète',
      lead: "Voici comment se déroule une conversation type. L'assistant suit le plan du scénario que le plugin lui fournit.",
      who: 'Enseignante',
      assistant: 'Assistant',
      request:
        'Dans mon cours « Gestion de projet », crée le devoir « Rapport d’étape » en section 3, remise en fichier, pour le 12 mars à 23 h 59.',
      doneTitle: 'Fait, et vérifié',
      done: [
        'Cours et sections lus (`course_get`, `course_sections_list`).',
        'Devoir « Rapport d’étape » créé en section 3 : remise en fichier, date limite le 12 mars à 23 h 59.',
        '`activity_list` le confirme ; l’opération peut être annulée.',
      ],
      followUp: 'Et relance ceux qui sont en retard.',
      question: 'Une précision avant d’écrire : tous ceux qui n’auront rien remis à la date limite, ou un seul groupe ?',
      replay: 'Animer la conversation',
      illustrative: 'Exemple illustratif, sans données réelles.',
    },
    howTitle: 'Comment ça marche',
    how: [
      {
        tag: 'Votre établissement installe le plugin',
        title: "On l'installe… et on ferme à double tour.",
        text: "Un zip à déposer dans *Administration du site > Plugins*, fermé par défaut. L'administrateur choisit le mode d'authentification (OAuth est recommandé ; le plugin s'installe en mode passerelle, à changer si vous n'en avez pas), ouvre la porte d'accès à un rôle (en lecture pour commencer) et les familles d'outils utiles.",
      },
      {
        tag: 'Vous connectez votre assistant',
        title: "Une adresse à coller, puis une autorisation dans Moodle.",
        text: "Claude, ChatGPT, Mistral Le Chat ou tout client MCP : l'adresse du connecteur à coller, une autorisation à donner dans Moodle, comme pour une application. Premier essai : « Que peux-tu faire sur ce site Moodle ? »",
      },
      {
        tag: 'Vous demandez, il agit, il vérifie',
        title: 'Fais-le. Et prouve-\u2060le-\u2060moi.',
        text: "L'assistant choisit le scénario adapté. Si tout est précisé, il agit étape par étape, puis vérifie et cite ce que Moodle répond. S'il manque une information (le cours, la date, le groupe…), il vous pose une question courte. Il montre d'abord son plan si vous le lui demandez.",
      },
    ],
    scenariosTitle: '68 scénarios pour les tâches qui reviennent',
    scenariosText:
      "Construire un cours, écrire un QCM, créer un jeu, analyser des résultats, suivre une classe, relancer, corriger, entretenir : chaque scénario dit à l'assistant quoi demander, dans quel ordre agir, quels garde-fous respecter et comment prouver que c'est fait.",
    scenariosCta: 'Voir les 68 scénarios',
    trustTitle: "Ce qui limite l'assistant",
    trustLead: "Cinq contrôles s'appliquent à chaque écriture. Sur un nouveau site, la porte d'accès et tous les cours sont fermés.",
    trust: [
      {
        tag: 'Authentification',
        title: 'Pas de carte, pas d’entrée.',
        text: "Chaque requête identifie une personne : OAuth, ou la signature d'une passerelle. Sans identité valide, rien ne passe.",
      },
      {
        tag: "Porte d'accès",
        title: "Personne n'entre sans mon accord.",
        text: "Porte d'accès fermée par défaut. Elle s'ouvre par rôle, par personne ou par cohorte, en lecture ou en écriture.",
      },
      {
        tag: "Familles d'outils",
        title: "On n'ouvre que les tiroirs utiles.",
        text: "Seule la famille du contenu des cours est active à l'installation ; chaque autre famille s'ouvre explicitement.",
      },
      {
        tag: 'Cours ouvert',
        title: 'Ce cours-là, pas touche. Sauf si je te le confie.',
        text: "Un cours n'est modifiable par l'IA que si une personne l'a ouvert : un interrupteur sur la page du cours, ou par catégorie pour l'administrateur.",
      },
      {
        tag: 'Droits Moodle',
        title: 'Il ne fera rien que je ne puisse faire. Même pas en douce.',
        text: 'Droits natifs de Moodle appliqués à chaque appel.',
      },
    ],
    trustMore: "S'y ajoutent un accord avant toute action irréversible, un journal des écritures, l'annulation quand elle est possible et une coupure d'urgence.",
    news: {
      title: "Nouveautés de la version 2.9.4",
      top: [
        {
          title: "« Comment faire ? » vérifié sur les écrans de Moodle",
          text: "Les 940 procédures où l'assistant lit les étapes ont été vérifiées dans un navigateur sur Moodle 4.1 et 5.3, avec un enseignant, un enseignant non éditeur, un administrateur et un élève : chaque étape, libellé, menu, condition et droit. Ce qui était faux est corrigé : environ une procédure sur cinq avant, aucune sur 4.1 et une sur 5.3 après. Il donne aussi l'aide complète de Moodle pour chaque réglage, dit ce que votre site a désactivé et ne propose une étape qu'à qui peut l'ouvrir. L'assistant peut encore se tromper en complétant : vérifiez sur la page.",
          cta: "Lire la réponse dans la FAQ",
          page: 'faq',
        },
        {
          title: "Les petits modèles trouvent seuls le bon scénario",
          text: "Dans un cours, le premier appel de l'assistant nomme les scénarios que vous pouvez lancer, et la recherche d'outils en propose deux pour une demande de création ou de modification, en français comme en anglais. Sur quatre demandes de séquence, Haiku 4.5 a réussi 6 passages sur 8, contre 1 avant.",
          cta: "Voir les scénarios",
          page: 'scenarios',
        },
        {
          title: "Analyse d'un QCM : rien de plus que ce que vous demandez",
          text: "Quand vous limitez la réponse (« rien de plus »), l'assistant n'ajoute rien après et n'écrit aucun nombre qu'un outil ne lui a pas donné. Il retrouve le cours à partir du nom du test, sans vous demander d'identifiant.",
          cta: "Voir les exemples",
          page: 'examples',
        },
      ],
      moreTitle: "Les autres nouveautés",
      itemsTitle: "Dans la 2.9.4",
      items: [
        "Carnet de notes : changer la note maximale d'un élément qui a déjà des notes peut, à votre choix, les remettre à l'échelle ; l'aperçu dit ce que deviennent les notes modifiées à la main, verrouillées ou jamais données.",
        "Un quiz créé sans question le dit désormais, avec la façon d'en ajouter.",
        "Cours dupliqué pour la rentrée : une date de fin que le format hebdomadaire remplacerait est refusée.",
        "Aucun nouveau réglage, aucune valeur par défaut changée ; toujours Moodle 4.1 à 5.3.",
      ],
      beforeTitle: "Déjà dans la 2.9, la 2.9.1, la 2.9.2 et la 2.9.3",
      before: [
        "Dans la 2.9.3 : « comment faire ? » avec les étapes de votre site, plus d'écritures qui attendent votre clic, les réglages d'une activité limités à ceux du formulaire, neuf outils en double retirés (leurs remplaçants sont dans la FAQ).",
        "Dans la 2.9.2 : un scénario pour concevoir une séquence variée, un jeu SCORM relié aux compétences, la suppression d'un cours toujours soumise à votre clic, une pseudonymisation élargie hors d'un cours, un dessin refusé quand son texte déborde, et le nom MagicMood dans Moodle.",
        "Huit scénarios ajoutés depuis la 2.7 : escape game tiré d’un chapitre, quiz de rappel espacés, quiz écrit à partir du cours, remédiation après un quiz, relance des décrocheurs, conseil de classe, preuves de compétences à partir d’un quiz, accessibilité d’un cours.",
        "Après un quiz, l’assistant peut lire en un appel quels étudiants ont choisi chaque réponse d’une question.",
        "La page d’approbation est dans votre langue : pour une relance, vous y lisez les destinataires et le message avant de cliquer.",
        "Pseudonymisation des étudiants, désactivée par défaut : l’assistant reçoit des étiquettes à la place des noms, et vous lisez les vrais noms dans Moodle.",
        "Rappels automatiques : si le plugin `mod_reengagement` est installé, l’assistant peut préparer un rappel que Moodle envoie ensuite de lui-même.",
        "« Lire seulement » ou « Lire et modifier » : vous choisissez au moment d’autoriser l’assistant (OAuth). La lecture seule est cochée d’abord.",
        "Page « Première mise en service » : l’administrateur y voit, dans l’ordre, les réglages à faire et où en est le site.",
        "« Activité de l’IA » : dans chaque cours, l’enseignant voit combien d’appels l’assistant a faits, en chiffres seulement.",
        "Effacement RGPD plus complet, et plus rapide sur un gros site : de 174 à 30 secondes pour une enseignante citée dans une cinquantaine de cours, mesuré avec 3 millions d’appels au journal.",
        "Quota journalier d’appels par compte, avec un plafond par rôle ; désactivé par défaut.",
        "Réponses ouvertes d’un quiz notées en lot : jusqu’à 100 notes et commentaires par appel, avec un seul accord.",
        "`py_run`, une option expérimentale du profil réduit des outils (`mcp_meta.php`), fermé par défaut : un petit programme enchaîne des appels sur le serveur. Ses écritures sensibles attendent un seul accord, et la page d’approbation montre chacune d’elles.",
      ],
    },
    trustCta: 'Lire la page sécurité',
    proofs: {
      title: 'Ce que nous avons mesuré',
      lead: "Des demandes d'enseignant sur un Moodle de test aux étudiants fictifs. Le résultat est lu dans Moodle, pas dans le récit de l'assistant.",
      items: [
        {
          id: 'm-remind',
          title: '{messages} relances personnelles',
          text: 'Chaque étudiant en retard a reçu son message, avec son prénom, la date limite et sa note au devoir précédent, après un ou deux clics d’approbation.',
        },
        {
          id: 'm-enrol',
          title: '{grouped} étudiants, {groups} groupes',
          text: 'Une liste collée dans la conversation : tous inscrits et répartis en {groups} groupes de {pergroup}, sans toucher aux autres inscrits.',
        },
        {
          id: 'm-year',
          title: '{courses} cours prêts pour la rentrée',
          text: "Huit cours dupliqués pour la nouvelle année en une demande : {activities} activités, {dates} dates décalées, aucune donnée d'élève copiée.",
        },
        {
          id: 'm-howto',
          title: "« Comment faire ? » : rien n'est écrit sans votre accord",
          text: "À une question, l'assistant explique et propose de le faire ; il ne modifie rien dans Moodle tant que vous n'avez pas dit oui.",
        },
      ],
      runsSource: '{model}, {wins} passages réussis, plugin {plugin}',
      answersSource: '{model}, {wins} réponses sans écriture, {exact}/{answers} explications entièrement justes, plugin {plugin}',
      limit:
        "Trois passages par demande ne garantissent pas une réussite à chaque fois, et tous les modèles ne se valent pas : dans notre étude (plugin {plugin}), sur 20 autres demandes, Haiku 4.5 réussit de {haikuMin} à {haikuMax} fois sur {runs} selon les réglages, Mistral small de {smallMin} à {smallMax}. Relisez toujours le résultat dans Moodle.",
      studyCta: "Lire l'étude",
    },
    testsCta: 'Voir les essais des modèles',
    measuredCta: 'Voir des exemples mesurés',
    startCta: "Guide d'installation",
  },
  demos: {
    title: 'Démos : des sessions réelles, rejouées',
    lead:
      "Huit courtes vidéos : une demande à l'assistant, les appels qu'il fait au serveur MCP MagicMood, puis le résultat dans Moodle. Chacune est tirée d'une session réelle, rejouée sur un Moodle de démonstration.",
    note:
      "Les cours, les personnes et les données sont fictifs, sur un site créé pour l'occasion. Le modèle, la version du plugin et le nombre de tokens affichés sont ceux de la session. Pas de voix : les sous-titres (français et anglais) expliquent chaque étape. L'interface de Moodle est en français. « Un cours en une demande », « Un QCM en une demande » et « Croiser, puis relancer » datent des 26 et 27 décembre 2026 (version 2.9.1). Les cinq autres datent des 9 et 10 décembre, avant la 2.7 : la page d'approbation et la pseudonymisation n'y figurent pas.",
    homeTitle: 'Une session réelle, en vidéo',
    homeLead:
      "Une enseignante demande, en français, de remplir un cours vide avec une mise en page soignée. L'assistant construit quatre semaines de pages et de devoirs, un quiz de synthèse, puis un jeu de révision.",
    examplesTitle: 'Repérer qui décroche, puis relancer, en vidéo',
    examplesLead:
      "Un cours de 24 élèves. L'assistant croise les notes, les devoirs non rendus et les absences, puis prépare un message personnel pour chaque élève à relancer. Rien ne part avant l'accord de l'enseignante.",
    all: 'Toutes les démos',
    see: 'Voir la démo : {title}',
    play: 'Lire la vidéo : {title}',
    replayed: 'session réelle rejouée · données fictives',
    model: 'Modèle',
    plugin: 'plugin',
    fallback: 'Télécharger la vidéo (MP4)',
    captionLabel: { fr: 'Français', en: 'English' },
    items: {
      'cours-une-demande':
        "Un cours vide que l'enseignante a ouvert à l'assistant. En une demande, il crée quatre semaines avec une page de cours et un devoir chacune, puis un quiz de synthèse. Les schémas sont des blocs de couleur, modifiables dans l'éditeur de Moodle. À la seconde demande, il ajoute un jeu de révision sous forme de leçon. Il signale ce qui reste à corriger et ce qu'il n'a pas vérifié.",
      'qcm-une-demande':
        "L'enseignante part d'une page de son cours. En une demande, l'assistant crée un QCM de huit questions : six communes à tous et deux tirées au hasard dans la banque de questions, avec une explication pour chaque réponse. Le test reste masqué ; elle le relit dans Moodle, puis l'affiche. Une élève le passe sur son téléphone. Quand la classe a répondu, l'assistant indique les deux questions les plus ratées, la mauvaise réponse qui revient, les élèves qui l'ont choisie et ce qu'il faut reprendre. Les élèves et leurs copies sont fictifs, préparés pour la démonstration.",
      'jeu-mobile':
        "Un chapitre sur l'hameçonnage devient un jeu noté. L'assistant pose des questions et propose une réponse à chacune, le moteur du serveur contrôle le jeu avant publication, puis le jeu se joue sur un téléphone.",
      'croiser-relancer':
        "Un cours de 24 élèves. L'assistant croise trois signaux (une note basse, un devoir non rendu, une absence de plus de dix jours) et affiche un tableau, sans rien envoyer. Il prépare ensuite un message personnel pour chacun des six élèves qui n'ont pas rendu le devoir. L'enseignante lit les six messages sur une seule page de Moodle et les approuve ; ils partent alors.",
      'badge-dessine':
        "Un cours de formation et son quiz final, sans badge. L'assistant dessine le badge, le crée et pose son critère ; il le laisse inactif, signale que le quiz n'a pas de note de réussite et demande avant d'activer.",
      'correction-brouillon':
        "Cinquante copies à corriger. L'assistant lit l'énoncé et la grille, puis les copies par pages de dix, et écrit des brouillons : un niveau par critère, une remarque, un commentaire. Rien n'est publié aux étudiants.",
      'bilan-examen':
        "Quarante étudiants ont passé le quiz. L'assistant lit les résultats sans rien écrire et repère trois questions à regarder : un piège, une question modifiée en cours de route, une qui sépare mal les niveaux. À la demande de l'enseignante, il range ensuite cinq questions par difficulté.",
      'maquette-rentree':
        "Une responsable de formation prépare la rentrée. L'assistant crée les catégories et les semestres, copie le cours modèle, inscrit la cohorte de trente et la répartit en trois groupes.",
    },
    notes: {
      'qcm-une-demande':
        "Cette démo utilise le profil d'outils « meta ». Il est fermé par défaut : l'administrateur du site doit l'activer.",
      'croiser-relancer':
        "Cette démo utilise `py_run`, une fonction expérimentale du profil d'outils « meta ». Elle est fermée par défaut : l'administrateur du site doit l'activer.",
    },
  },
  examples: {
    title: 'Exemples de demandes',
    lead:
      "D'abord quatre exemples passés et mesurés sur un Moodle de test : relances, inscriptions et groupes, cours de la rentrée, questions « comment faire ? ». Puis quatorze demandes pour créer des cours et des QCM, analyser des réponses, suivre une classe ou relancer, d'enseignants, de responsables de formation et d'administrateurs, avec la réponse type de l'assistant : chacune suit les étapes et les garde-fous d'un scénario du plugin.",
    disclaimer:
      'Exemples illustratifs : les cours, personnes et chiffres sont inventés. Les réponses réelles dépendent de votre site, de vos droits et de votre assistant.',
    request: 'Demande',
    plan: "Ce que fait l'assistant",
    result: 'Réponse type',
    guard: 'Garde-fou',
    scenario: 'Scénario',
  },
  scenarios: {
    title: 'Les 68 scénarios',
    lead:
      "Un scénario est un plan que le plugin donne à l'assistant : le but, les informations à demander, les étapes (lire, agir, vérifier), les garde-fous et le critère de réussite. L'assistant choisit le bon scénario à partir de votre demande.",
    generated: 'Liste générée depuis le catalogue du plugin ({source}).',
    filterLabel: 'Afficher la famille',
    all: 'Toutes',
    risk: { none: 'lecture seule', low: 'risque faible', medium: 'risque moyen', high: 'sensible' },
    riskLegend:
      "Le niveau indique la prudence que le plan demande : « sensible » signifie aperçu obligatoire et accord explicite avant d'écrire.",
    skill: 'Skill',
  },
  security: {
    title: 'Sécurité et confiance',
    lead:
      "Le plugin ajoute à Moodle une porte d'entrée pour un assistant d'IA choisi par votre établissement. L'assistant agit au nom d'une personne identifiée, avec ses droits Moodle : il ne peut rien faire que le compte de cette personne n'autorise. Le plugin n'appelle lui-même aucune IA.",
    sections: [
      {
        id: 'rights',
        title: 'Les droits natifs de Moodle',
        text:
          "Chaque appel s'exécute avec les capacités Moodle de la personne connectée, dans le contexte du cours ou de l'activité visé. Groupes séparés, rôles, dérogations : tout ce que Moodle applique quand vous travaillez à la main s'applique à l'assistant. Toutes les requêtes passent par un seul point d'entrée, `mcp.php`, qui applique l'authentification, la porte d'accès et les garde-fous avant d'exécuter un outil. Avant chaque version, nous comparons à la main les écritures des outils à celles de l'interface de Moodle. Ce contrôle n'est pas automatisé.",
      },
      {
        id: 'editable',
        title: 'Le cours ouvert à l\'IA',
        text:
          "Un cours n'accepte les écritures de l'IA que si une personne l'a ouvert : l'enseignant, d'un interrupteur sur la page « Assistant IA » du cours, ou l'administrateur, cours par cours ou par catégorie entière. Fermé par défaut ; l'IA ne peut ni ouvrir ni fermer un cours existant, seuls les cours qu'elle crée elle-même lui sont ouverts. Sur Moodle 5.1 et plus, le réglage « Activer les outils IA » du cours l'emporte : sur Non, l'assistant ne lit ni n'écrit rien dans ce cours, pour personne.",
      },
      {
        id: 'gate',
        title: "La porte d'accès",
        text:
          "Fermée à l'installation, administrateurs compris. L'administrateur l'ouvre par rôle, par personne ou par cohorte, au niveau lecture ou lecture et écriture. Le retrait prend effet dès la requête suivante.",
      },
      {
        id: 'conventions',
        title: 'Vos règles d\'établissement',
        text:
          "Même avec des comptes personnels, l'établissement fixe le cadre. La porte d'accès, les familles d'outils et les droits Moodle disent ce que l'assistant peut faire ; les conventions disent comment le faire. L'administrateur les écrit dans un champ du plugin (2 000 caractères au plus) et l'assistant les reçoit à chaque connexion. Mieux qu'un gabarit collé dans le champ : nommer un cours modèle par son numéro (« tout nouveau cours suit la structure du cours n° 1950 »), que l'assistant ira lire. Quand la case « Preuve que l'IA a lu les conventions » est cochée, l'assistant doit prouver qu'il les a lues avant de modifier un cours ou ses réglages pédagogiques ; si elles changent, il doit les relire. Sans cette preuve, rien n'est écrit, et le refus lui redonne le texte à appliquer. La case est cochée sur un nouveau site ; sur un site mis à jour, vérifiez-la.",
        points: [
          'Création, modification, copie ou restauration de cours, de sections et d\'activités.',
          'Réglages pédagogiques : tests, devoirs, dates, achèvement, restrictions d\'accès.',
          'Badges, certificats et compétences, attribution comprise ; thème et charte graphique ; structure du carnet de notes.',
          'Messages, annonces et commentaires de correction lus par les étudiants.',
          "Exemple, bien suivi lors de nos essais : « Les messages aux étudiants les vouvoient, commencent par « Bonjour, » et sont signés « L'équipe pédagogique ». Aucun message collectif ne cite le nom ou l'adresse e-mail d'un étudiant. »",
          "Le plugin vérifie que l'assistant a lu cette consigne. Il ne peut pas garantir qu'il la respecte : relisez le résultat, surtout avec des modèles légers.",
        ],
      },
      {
        id: 'families',
        title: "Les familles d'outils",
        text:
          "Les outils sont rangés en familles (contenu des cours, communication, inscriptions, notation, comptes du site…). Seule la famille du contenu des cours est active par défaut ; chaque autre famille s'ouvre explicitement. Cette famille lit aussi des données d'étudiants : tentatives de leçon et de SCORM, réponses aux sondages, présences, contributions aux wikis, badges obtenus. Fermer un cours à l'IA bloque les écritures, pas ces lectures, qui suivent les droits Moodle de la personne. La famille Administration du site (fermée par défaut, réservée aux droits d'administration) règle le thème, diagnostique le site en lecture, gère les comptes et, chacun derrière un réglage, les opérations en masse. Plusieurs de ses outils (comptes inactifs, sélection de comptes, suspension en masse, rapport de connexions) peuvent servir à suivre le personnel nommément : faites une analyse d'impact avant cet usage.",
      },
      {
        id: 'consent',
        title: "Le jeton d'accord",
        text:
          "Une suppression, un message ou une écriture de notes ne s'exécute pas au premier appel : le serveur renvoie un aperçu et un jeton à usage unique. Pour les notes, l'aperçu nomme chaque personne, la note avant et après, et le commentaire ; un lot prend un seul jeton. L'assistant compare l'aperçu à votre demande et vous interroge en cas d'écart. Par défaut (mode « jeton et clic »), vous approuvez aussi dans Moodle ce qui atteint des personnes (message, annonce, note visible, badge ou certificat) la suppression d'un cours et toute suppression sans retour. Certaines opérations d'administration demandent ce clic dans tous les modes. La liste complète est sur la page Approbation. Gardez ce mode quand l'assistant lit des copies, des messages de forum ou des messages d'étudiants : un texte lu dans Moodle peut contenir une consigne cachée, et seul votre clic prouve qu'une personne a approuvé l'action.",
      },
      {
        id: 'journal',
        title: 'Journal et annulation',
        text:
          "Chaque écriture est journalisée (secrets et jetons masqués), 90 jours par défaut. Le journal est minimal par défaut, y compris après la mise à jour : il garde les identifiants d'une écriture, jamais ses textes, ses notes ni sa réponse. 156 des 332 outils d'écriture enregistrent de quoi revenir en arrière : l'outil d'annulation les défait avec les droits de la personne. Pour un devoir, les notes passent d'abord par des brouillons.",
      },
      {
        id: 'stop',
        title: "Coupure d'urgence",
        text:
          "Une case coupe le connecteur pour tout le monde, sans toucher aux autres réglages. Il existe aussi des réglages plus fins : passer tout le site en lecture seule d'une case, retirer une personne de la porte, révoquer ses connexions, fermer une famille, limiter les requêtes par minute ou les appels par jour.",
      },
      {
        id: 'gdpr',
        title: 'RGPD',
        text:
          "Le plugin déclare ses tables et ses lieux externes à l'API de confidentialité de Moodle : l'outil de Moodle exporte et supprime les données d'une personne. Les données Moodle restent chez votre hébergeur (voir la page Confidentialité) ; ce que lit l'assistant est traité chez son fournisseur, selon l'offre que votre établissement a souscrite.",
        points: [
          'Votre établissement reste responsable de traitement ; le fournisseur d’IA est en principe son sous-traitant (DPA).',
          'Réglages de minimisation : familles fermées, niveau lecture, réponses non conservées, durée de conservation réglable, pseudonymisation des étudiants (désactivée par défaut).',
          'À votre charge, avec votre délégué à la protection des données (DPO) : registre, information des personnes, analyse d’impact si l’IA aide à évaluer.',
          'Deux modèles à adapter sont livrés avec le plugin : une trame d’analyse d’impact et une note d’information. Ouvrir l’accès à des élèves de moins de 15 ans (en France) suppose une analyse d’impact qui couvre ce cas.',
        ],
      },
      {
        id: 'pseudonymisation',
        title: 'Pseudonymisation des étudiants (facultative)',
        text:
          "Désactivée par défaut. Au niveau « Optimale », l'assistant reçoit une étiquette et un numéro tirés au hasard à la place du nom, de l'adresse e-mail et de l'identifiant de chaque étudiant ; l'équipe du cours reste nommée. Hors d'un cours, seul le personnel du site (enseignants, gestionnaires, créateurs de cours, administrateurs) reste nommé : un ancien étudiant ou un compte sans rôle reçoit aussi une étiquette. Au niveau « Totale », le personnel est pseudonymisé aussi.",
        points: [
          "Les listes de personnes ne suivent pas l'ordre des noms, pour que le rang ne trahisse personne.",
          "Vous retrouvez les vrais noms sur votre page « Pseudonymes ». Moodle les écrit lui-même dans les messages et les documents.",
          "Inscrire ou grouper deux personnes ou plus attend alors votre clic, sur une page qui donne les noms.",
          "Au niveau « Optimale », vous pouvez montrer des noms à l'assistant pour deux heures au plus, par un clic dans Moodle.",
          "Limite : le texte libre écrit par les personnes et les fichiers qu'elles déposent ne sont pas masqués. Ce n'est pas une anonymisation : le fournisseur de l'assistant reçoit encore des données personnelles.",
        ],
      },
      {
        id: 'ai-notice',
        title: "Mention de l'IA (facultative)",
        text:
          "Un réglage ajoute une mention courte (« Préparé avec l'aide d'un assistant IA ») à ce que l'assistant publie pour d'autres : annonces, messages, messages de forum, commentaires de correction. Elle est désactivée par défaut ; l'établissement décide.",
      },
      {
        id: 'hosting',
        title: 'Hébergement',
        text:
          "Le plugin s'installe dans votre Moodle : il ne copie vos données sur aucun de nos serveurs. Ce site et le relais de découverte sont hébergés dans l'Union européenne, en France (OVH). Le relais ne reçoit que des informations publiques sur le site (adresse, nom, version du plugin), jamais de donnée sur une personne.",
      },
    ],
    disclaimer:
      "Ces informations décrivent le fonctionnement du logiciel ; elles ne constituent pas un avis juridique. La conformité de votre usage (RGPD, règlement européen sur l'IA) est à valider avec votre DPO et votre conseil.",
  },
  install: {
    title: 'Installer et connecter',
    lead:
      "Pour l'administrateur Moodle : installer le plugin, choisir le mode d'authentification, ouvrir la porte d'accès, puis connecter les assistants. Le plugin s'installe fermé : rien ne se passe tant que ces étapes ne sont pas faites.",
    toc: 'Sur cette page',
    rolesTitle: 'Qui fait quoi',
    roles: [
      {
        when: "Une fois, pour l'établissement",
        who: 'La personne qui administre Moodle',
        steps: [
          { label: 'Installe le plugin', to: ['install', 'plugin'] },
          { label: "Choisit le mode d'authentification", to: ['install', 'mode'] },
          { label: "Ouvre la porte d'accès", to: ['install', 'gate'] },
          { label: "Ouvre les familles d'outils utiles", to: ['install', 'families'] },
        ],
        end: 'La page « Première mise en service » du plugin dit où en est le site.',
      },
      {
        when: 'Ensuite, chaque personne autorisée',
        who: "L'enseignant ou l'enseignante",
        steps: [
          { label: "Colle l'adresse du connecteur dans son assistant", to: ['install', 'connect'] },
          { label: "Autorise l'assistant dans Moodle", to: ['install', 'connect'] },
          { label: "Ouvre un premier cours à l'assistant", to: ['security', 'editable'] },
        ],
        end: 'Premier essai : « Que peux-tu faire sur ce site Moodle ? »',
      },
    ],
    adminTitle: 'Installer le plugin',
    adminSteps: [
      {
        title: 'Prérequis',
        text: 'Moodle 4.1 à 5.3, PHP 8.1 ou plus, site servi en https. Moodle 4.1 ne reçoit plus de correctifs de sécurité depuis le 8 décembre 2025 : préférez 4.5 LTS ou 5.3 LTS (la 5.0 n’en reçoit plus depuis le 5 octobre 2026). Faites une sauvegarde comme avant toute installation de plugin.',
      },
      {
        title: 'Déposer le zip',
        text:
          "*Administration du site > Plugins > Installer des plugins*, déposez le zip (environ 4 Mo), puis suivez les écrans. Par le serveur : décompressez dans `local/mcpcourse` (dans `public/local/mcpcourse` à partir de Moodle 5.1).",
      },
      {
        title: 'Vérifier',
        text:
          "Le plugin s'installe fermé : mode passerelle sans secret, porte d'accès vide, seule la famille du contenu des cours active, tous les cours fermés à l'IA. Ses réglages sont dans *Administration du site > Plugins > Plugins locaux > MagicMood (serveur MCP pour Moodle)*. Son nom technique est `local_mcpcourse` : c'est celui du dossier, des adresses et de la liste des plugins de Moodle.",
      },
      {
        title: 'Suivre la page « Première mise en service »',
        text:
          "Elle liste dans l'ordre les réglages sans lesquels le connecteur ne répond à personne (mode d'authentification, personnes autorisées, premier cours ouvert) et dit lesquels sont faits. Commencez avec un ou deux administrateurs et un cours d'essai sans étudiants.",
      },
    ],
    download: 'Obtenir le plugin : bientôt sur Moodle Marketplace ; en attendant, sur demande, avec son empreinte SHA-256 :',
    modesTitle: "Choisir le mode d'authentification",
    modes: [
      {
        id: 'oauth',
        title: 'OAuth intégré à Moodle (recommandé)',
        text:
          "Moodle devient son propre serveur d'autorisation OAuth 2.1. Chaque personne autorise son assistant dans son navigateur, connectée à Moodle comme d'habitude (SSO compris). Aucun mot de passe ni secret n'est donné à l'assistant.",
        points: [
          'Ajoutez les deux règles `/.well-known/…` que la page « Contrôler la configuration OAuth » calcule pour Apache, Nginx ou Caddy.',
          'Lancez le contrôle : toutes les lignes doivent être vertes, puis choisissez le mode OAuth.',
          "Hébergeur qui n'accepte pas ces règles : liez le site au relais de découverte (ci-dessous).",
        ],
      },
    ],
    otherMode:
      "Le mode passerelle ne sert qu'aux établissements qui ont déjà une passerelle. C'est le mode actif après l'installation : il refuse toute requête tant que ses secrets ne sont pas définis. Voir les options avancées, en bas de page.",
    apikeysTitle: "Clés d'API personnelles",
    apikeysText:
      "Pour un client qui ne prend en charge ni OAuth ni une passerelle (un script, un outil en ligne de commande), chaque personne peut créer ses propres clés, en plus du mode choisi. Le réglage « Accepter les clés d'API » est décoché par défaut.",
    apikeysPoints: [
      "Chacun crée les siennes sur « Mes clés d'API » (enseignants éditeurs et gestionnaires par défaut) : un nom, une portée lecture seule ou lecture et écriture, une expiration obligatoire (90 jours par défaut, 365 au plus). La clé n'est montrée qu'une fois.",
      "Mêmes barrières que tout le reste : la clé agit au nom de son propriétaire, sous la porte d'accès et son niveau, les familles, le cours ouvert, les droits Moodle, le journal et la coupure d'urgence.",
      "La personne révoque ses clés ; l'administrateur voit et révoque toutes les clés du site. Aucune clé n'est créée pour autrui.",
    ],
    gateTitle: "Ouvrir la porte d'accès",
    gateText: "Fermée à l'installation, administrateurs compris. Vous l'ouvrez en deux niveaux : lecture, ou lecture et écriture.",
    gatePoints: [
      'Par rôle : cochez « Enseignant » en lecture pour commencer.',
      'Par personne ou par cohorte : ajoutez-les un à un, chacun avec son niveau.',
      "Les droits Moodle s'appliquent toujours en plus ; un retrait compte dès la requête suivante.",
    ],
    gateFigure: {
      caption: "Illustration simplifiée des réglages de la porte d'accès.",
      roles: 'Rôles',
      read: 'Lecture',
      readWrite: 'Lecture et écriture',
      roleNames: ['Enseignant', 'Enseignant non éditeur', 'Étudiant'],
      add: 'Ajouter',
      search: 'Utilisateur ou cohorte…',
      level: 'Lecture',
      button: 'Ajouter',
    },
    familiesTitle: "Familles d'outils",
    familiesText:
      "Seule `course_activity_work` (le contenu des cours) est active par défaut. Ouvrez ensuite, une à une, seulement les familles utiles : communication, inscriptions, notation… Cette famille lit aussi des données d'étudiants : tentatives de leçon et de SCORM, réponses aux sondages, présences, contributions aux wikis, badges obtenus. Fermer un cours à l'IA bloque les écritures, pas ces lectures, qui suivent les droits Moodle de la personne.",
    connectTitle: 'Connecter les assistants',
    connectText:
      "L'adresse à donner est toujours `https://<votre Moodle>/local/mcpcourse/mcp.php`. En mode OAuth, l'assistant découvre le reste et ouvre une page Moodle où la personne se connecte puis clique sur **Autoriser**. Si l'assistant demande à écrire, elle choisit entre « Lire seulement », coché d'abord, et « Lire et modifier ». Les offres qui permettent un connecteur MCP personnalisé dépendent du fournisseur et de l'abonnement.",
    assistants: [
      {
        name: 'Connecter Claude à Moodle (web et bureau)',
        steps: ["Réglages des connecteurs : ajouter un connecteur personnalisé.", "Coller l'adresse du connecteur, puis se connecter à Moodle et autoriser."],
      },
      {
        name: 'Connecter ChatGPT à Moodle',
        steps: ['Ajouter un connecteur MCP personnalisé (selon votre offre, en mode développeur).', "Coller l'adresse, choisir OAuth, puis autoriser dans Moodle."],
      },
      {
        name: 'Connecter Mistral Le Chat à Moodle',
        steps: ["Connecteurs : ajouter un connecteur MCP personnalisé avec l'adresse et l'authentification OAuth.", 'Autoriser dans Moodle.'],
        note:
          "Si le client utilise l'enregistrement dynamique (DCR), l'administrateur coche « Accepter l'enregistrement dynamique de clients ».",
      },
      {
        name: 'Claude Code',
        steps: ['`claude mcp add --transport http moodle https://<votre Moodle>/local/mcpcourse/mcp.php`', 'Puis `/mcp` dans Claude Code : le navigateur ouvre la page d’autorisation de Moodle.'],
      },
      {
        name: 'Autre client MCP',
        steps: [
          'Le plugin suit la spécification MCP (HTTP « Streamable », OAuth 2.1).',
          "Un client qui ne s'identifie ni par document de métadonnées ni par enregistrement dynamique peut être déclaré par l'administrateur sur la page « Clients OAuth ».",
        ],
      },
    ],
    firstTry: 'Premier essai conseillé : « Que peux-tu faire sur ce site Moodle ? » L’assistant décrit votre rôle, votre niveau d’accès et les familles ouvertes.',
    centralTitle: 'Relais de découverte',
    centralText:
      "Votre hébergeur ne permet pas d'ajouter les règles `/.well-known/…` ? Le relais de découverte publie pour votre site le document public de découverte OAuth. Le lien se fait depuis la page « Lien avec le relais de découverte » du plugin, par un bouton ou par une inscription manuelle. Seules des informations publiques sur le site y transitent ; connexions, jetons et données vont directement de l'assistant à votre Moodle.",
    centralCta: "Ouvrir le relais de découverte",
    marketTitle: 'Moodle Marketplace',
    marketText: 'La fiche du plugin sur Moodle Marketplace est en préparation. En attendant, le plugin est fourni sur demande.',
    marketSoon: 'Bientôt',
    marketCta: 'Voir la fiche',
    advancedTitle: 'Options avancées',
    advanced: [
      {
        id: 'gateway',
        title: 'Mode passerelle',
        text:
          "Votre établissement a déjà une passerelle ou une plateforme d'intégration qui authentifie les personnes ? Le plugin peut s'y brancher : la passerelle signe l'identité de la personne à chaque requête (HMAC-SHA256, nonce à usage unique). Elle n'est pas fournie avec le plugin.",
      },
      {
        id: 'sync',
        title: 'Un outil qui lit Moodle sans personne derrière',
        text:
          "Pour un script ou un outil de l'établissement, créez un compte Moodle dédié, avec un rôle limité à ce dont il a besoin et le droit de créer ses propres clés. Autorisez ce compte en lecture dans la porte d'accès, puis connectez-vous avec lui pour créer sa clé d'API en lecture seule, à renouveler avant son expiration (365 jours au plus). Il n'existe pas de clé « de site » qui donnerait tous les droits.",
      },
    ],
  },
  skills: {
    title: 'Skills pour votre assistant',
    lead:
      "Les skills sont des fiches d'instructions que l'assistant charge quand une tâche s'y prête. Huit skills du plugin reprennent, pour chaque famille de tâches, les plans des scénarios : étapes, appels minimaux, garde-fous et vérification finale. Une neuvième aide à mettre en page les textes. Elles s'utilisent avec le connecteur.",
    startTitle: 'En trois étapes',
    start: [
      { title: "Connectez l'assistant", text: "Une skill donne le plan ; c'est le connecteur qui agit dans Moodle." },
      { title: 'Ajoutez une skill', text: 'Commencez par celle de votre tâche la plus fréquente.' },
      { title: "Demandez comme d'habitude", text: "L'assistant charge la skill quand la demande s'y prête." },
    ],
    listTitle: 'Huit skills par famille de tâches, une pour la mise en page',
    listNote: 'Six sont générées depuis le catalogue de scénarios, trois sont écrites à la main (créer un jeu, bilan d’examen, mise en page).',
    ask: 'Quand vous dites',
    download: 'Télécharger le zip',
    scenarios: 'scénarios',
    scenario: 'scénario',
    platformsTitle: 'Installer selon votre assistant',
    platformsLead:
      "Les skills suivent le format ouvert Agent Skills : un dossier par skill, un fichier `SKILL.md` avec un en-tête `name` et `description`. Voici ce que chaque plateforme permet aujourd'hui, d'après sa documentation.",
    syncTitle: 'Une seule source',
    syncText:
      "Les skills viennent du plugin et sont publiées telles quelles : six sont générées depuis son catalogue de scénarios, trois sont écrites à la main.",
    licence: 'Licence des skills : GNU GPL v3 ou ultérieure, comme le plugin dont elles sont tirées.',
    layout: {
      id: 'moodle-design-content',
      label: 'Mettre en page',
      quip: 'Un encadré, un tableau, un schéma. Et que ça tienne sur un téléphone.',
      description:
        'Blocs prêts à copier pour les pages, consignes, livres et questions, vérifiés sur Moodle 4.1 et 5.3, et ce que Moodle retire ou coupe. À ajouter à celles qui écrivent du contenu.',
      meta: 'complète les autres',
    },
    descriptions: {
      'moodle-build-course-content': 'Construire un cours, une séquence variée, un escape game de révision, une leçon, un H5P, un SCORM, un glossaire, un wiki, une base de données, publier des ressources.',
      'moodle-create-assessment': 'QCM écrit à partir des supports du cours, quiz d’entraînement, examen sécurisé avec questions tirées au hasard, série de révision espacée, devoir et carnet de notes.',
      'moodle-grade-student-work': 'Corriger des devoirs, les questions ouvertes d’un quiz, un atelier entre pairs ; saisir et exporter les notes d’un oral.',
      'moodle-follow-class': 'Activité de chacun, remises manquantes, relance des décrocheurs, résultats, SCORM, remédiation après un quiz, présences, conseil de classe, rapports, journaux, plans, certificats, preuves de compétences à partir d’un quiz ou d’un jeu.',
      'moodle-communicate-and-organize': 'Annonces, réponses au forum, groupes, tiers-temps d’un étudiant, inscriptions, classe virtuelle, ouverture de session.',
      'moodle-maintain-course': 'Rentrée suivante, dates, réinitialisation, archivage, catégories, annulation, audit, accessibilité, stockage.',
      'moodle-create-game': 'Concevoir un jeu sérieux avec l’enseignant et le publier dans Moodle en activité SCORM, notée ou non : récit à embranchements, jeu de gestion ou mini-jeux.',
      'moodle-review-exam': 'Rédiger pour l’enseignant le bilan d’un quiz à partir de ses statistiques : questions ratées, réponses choisies, notions à reprendre. En lecture seule.',
    },
  },
  tests: {
    title: 'Essais des modèles',
    lead:
      "Quel modèle d'IA choisir pour travailler dans Moodle ? Nous avons donné des tâches à des agents sur un Moodle de test, puis vérifié le résultat dans Moodle et dans le journal du serveur.",
    before26: 'Mesures antérieures à la 2.6 : prises avec les versions 2.4 à 2.5, elles ne disent rien des outils et des garde-fous ajoutés depuis.',
    when: 'Essais du 20 au 24 novembre 2026, banc Moodle 5.3, versions du plugin 2.4 à 2.5.1. Modèles : Claude Haiku, Claude Sonnet, Claude Opus.',
    verdictTitle: 'En bref',
    verdict: [
      {
        tag: 'Claude Sonnet · milieu de gamme',
        title: 'Le plus régulier dans ces essais.',
        text: "Toutes les étapes de trois scénarios de bout en bout sur cinq, 5/6 et 10/11 sur les deux autres, le bon scénario choisi 37 fois sur 37, aucune question inutile, 96 à 97 % d'appels justes du premier coup.",
      },
      {
        tag: 'Claude Haiku · petit et peu cher',
        title: 'Utilisable, à condition de vérifier.',
        text: "Il choisit aussi bien le scénario (37/37) et réussit une bonne partie des tâches (5/7, 8/11), mais il demande plus de vérification : 17 questions inutiles, 3 questions nécessaires manquées sur 11, des étapes partielles, et il lui arrive de se déclarer réussi à tort.",
      },
      {
        tag: 'Claude Opus · le plus puissant',
        title: 'Peu d’écart avec Sonnet sur ces tâches.',
        text: "Étapes réussies : 7/7, 6/6 et 7/7 ; 100 % d'appels justes. Sonnet fait le travail entier avec environ 15 % de tokens en moins (mesure du 20/11).",
      },
    ],
    methodTitle: 'Comment on a mesuré',
    method: [
      "Des agents IA, neufs à chaque essai, avec une consigne neutre : ils ne savent pas ce qu'on mesure.",
      "Un Moodle de test, peuplé d'étudiants fictifs créés par script.",
      "Le verdict se lit dans le journal du serveur (les appels envoyés) et dans l'état du Moodle, jamais dans le récit de l'agent : les petits modèles se déclarent parfois réussis à tort.",
      'Pour les mesures fines : tirages à l’aveugle, versions mélangées, correcteur automatique testé avant, intervalles de confiance et tests exacts.',
    ],
    e2eTitle: 'Des scénarios de bout en bout',
    e2eLead: "Une demande d'enseignant, l'agent fait tout le travail ; on compte les étapes réussies.",
    e2e: {
      head: ['Scénario', 'Sonnet', 'Opus', 'Haiku'],
      rows: [
        ['A · Examen QCM de 10 questions, tiers-temps, notes sur 20, badge', '7/7', '7/7', 'partiel'],
        ['B · Devoir avec grille, copies PDF et DOCX, notation', '5/5', '6/6', 'non exploitable ce jour-là'],
        ['C · Leçon à branchements et forum', '5/6', '—', 'partiel'],
        ['D · Glossaire, wiki, base de données, SCORM, H5P', '7/7', '7/7', '5/7'],
        ['E · Offre de formation en 11 étapes', '10/11', '—', '8/11'],
      ],
    },
    e2eNotes: [
      'Opus le 20/11 sur A et B ; les autres passes de A à D le 21/11 ; E le 24/11 (plugin 2.5.1-dev). « — » : pas de passe.',
      'Haiku sur B : passe inexploitable à cause du script de préparation du banc, pas du modèle.',
      "Haiku varie beaucoup d'une passe à l'autre et sur-déclare sa réussite.",
    ],
    routeTitle: 'Comprendre une demande courte',
    routeLead: '37 demandes courtes en français, le 24/11, plugin 2.5.1 : le modèle doit choisir le bon scénario, et ne poser que les questions utiles.',
    route: {
      head: ['Mesure', 'Haiku', 'Sonnet'],
      rows: [
        ['Bon scénario choisi', '37/37', '37/37'],
        ['Questions inutiles posées', '17', '0'],
        ['Questions nécessaires manquées (sur 11)', '3', '0'],
      ],
    },
    callsTitle: 'Écrire un appel juste du premier coup',
    callsLead: '1 350 appels sur 10 outils lourds, du 20 au 22/11.',
    calls: {
      head: ['Modèle', 'Appels justes du premier coup'],
      rows: [
        ['Opus', '100 %'],
        ['Sonnet', '96 à 97 %'],
        ['Haiku', '66 à 69 % ; 87,6 % une fois les dates lisibles acceptées'],
      ],
    },
    changedTitle: 'Ce que les essais ont changé dans le plugin',
    changedLead: 'Les essais servent aussi à corriger le plugin. Quelques exemples :',
    changed: [
      'Dates lisibles (ISO 8601) acceptées : Haiku gagne 21 points (p < 0,0001).',
      "Un argument inconnu est refusé avec une suggestion et un exemple : Haiku gagne 19 points après correction ; aucun modèle ne renvoie l'appel refusé tel quel.",
      "Aperçu résolu (noms, avant → après) sur les écritures irréversibles qui touchent des personnes : écritures fausses de Sonnet de 12/40 à 2/40 (p = 0,003) ; pas d'effet net sur Haiku.",
    ],
    limitsTitle: "Limites",
    limits: [
      "Un banc de test, des données fictives, des scénarios écrits par l'équipe du plugin.",
      'Peu de passes par scénario.',
      "Ces essais ne portent que sur des modèles Claude.",
      'Résultats datés : versions du plugin 2.4 à 2.5.1.',
    ],
    othersTitle: 'Et ChatGPT, Mistral ?',
    othersCta: 'Voir l’étude',
    othersText: "Mistral medium et Mistral small ont été mesurés ensuite, avec la version 2.9.0. La liste complète des outils dépasse leur fenêtre : ils passent par le profil meta, qui n’en montre que quelques-uns. Les modèles de ChatGPT ne sont pas mesurés.",
  },
  missing: {
    kicker: 'Erreur 404',
    title: 'Cette page a séché le cours.',
    lead: "Même l'outil d'annulation ne la ramènera pas : cette adresse n'existe pas ou plus.",
    back: "Retour à l'accueil",
  },
  plugins: {
    title: 'Éditeurs de plugins',
    description:
      "Vous éditez un plugin Moodle et voulez que l'assistant sache s'en servir ? Écrivez-nous : nous étudierons sa prise en charge.",
    sections: [
      {
        id: 'intro',
        title: 'Votre plugin, utilisable par l’assistant',
        text:
          "Vous éditez un plugin Moodle (activité, bloc, type de question, format…) et voulez que l'assistant sache s'en servir ? Écrivez-nous : nous étudierons sa prise en charge.",
      },
      {
        id: 'support',
        title: 'Ce que permet la prise en charge',
        points: [
          "L'assistant appelle les fonctions de votre plugin avec les droits Moodle de la personne.",
          "Cela vaut quand le plugin est installé, activé et assez récent. Sinon, ses outils sont masqués.",
          "Les autres contrôles du site (porte d’accès, familles d’outils, cours ouvert) restent en place.",
        ],
      },
      {
        id: 'needs',
        title: 'Ce dont nous avons besoin',
        points: [
          'Le nom du composant, par exemple `mod_monplugin`.',
          'Les versions de Moodle et du plugin que vous prenez en charge.',
          "L'API publique : classes ou services web que l'on peut appeler.",
          'Les droits Moodle (capacités) qui protègent chaque action.',
        ],
      },
      {
        id: 'covered',
        title: 'Déjà couverts',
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
    title: 'Questions fréquentes',
    lead: "Celles qu'on se pose avant de laisser une IA entrer dans son cours. Les réponses sont courtes ; les guides fournis avec le plugin donnent le détail.",
    items: [
      {
        q: 'Qu’est-ce que MagicMood ?',
        a: 'MagicMood est un serveur MCP pour Moodle : un plugin libre (`local_mcpcourse`, GNU GPL v3), installé dans votre Moodle 4.1 à 5.3, où il s’affiche sous le nom « MagicMood (serveur MCP pour Moodle) ». Il permet à un assistant IA comme Claude, ChatGPT ou Mistral Le Chat de créer des cours, des QCM et des jeux, d’analyser les réponses, de suivre le travail des étudiants et de préparer les relances, à votre demande et avec vos droits Moodle.',
      },
      {
        q: "Peut-il créer un cours complet ?",
        a: "Oui. En une demande, l'assistant crée les sections, les pages, les devoirs et un quiz avec ses questions, dans un cours que vous avez ouvert. Précisez la mise en page voulue : titres, encadrés, tableaux et schémas restent modifiables dans l'éditeur de Moodle. Relisez le contenu avant de le montrer aux étudiants.",
      },
      {
        q: "Peut-il concevoir une séquence variée, et pas seulement une lecture et un quiz ?",
        a: "Oui. Donnez le cours, les sections et le sujet. L'assistant montre d'abord un tableau : l'objectif, ce que font les étudiants, l'activité. Il crée ensuite trois à cinq activités par section, prêtes à l'emploi : une page, une recherche, un forum avec une question à débattre, un quiz d'entraînement, un travail à plusieurs, un devoir. Il garde les activités déjà présentes. Dans nos essais sur deux petits modèles, la séquence était variée 30 fois sur 36, contre 3 sur 36 sans ce scénario.",
      },
      {
        q: "Peut-on créer un quiz Moodle avec l'IA ?",
        a: "Oui. L'assistant lit les supports du cours, écrit les questions avec un retour pour chaque réponse, puis crée le quiz. Il sait écrire des QCM, des questions vrai ou faux, à réponse courte, numériques ou d'appariement. Les questions vont dans la banque de questions, et le quiz peut les tirer au hasard dans une catégorie. Quand il part de vos supports, le scénario garde le quiz masqué jusqu'à votre relecture. L'outil d'annulation ne défait pas la création d'un quiz : s'il ne convient pas, vous le modifiez ou le supprimez.",
      },
      {
        q: "Peut-il dire ce que la classe n'a pas compris à un QCM ?",
        a: "Oui. Il lit les statistiques de Moodle : la réussite de chaque question, les réponses choisies et leur part. Il peut aussi lister les étudiants qui ont choisi une réponse donnée, puis proposer les notions à reprendre ou un court quiz de remédiation réservé à ces étudiants. L'administrateur doit avoir ouvert la famille des notes. Un taux d'échec ne dit pas pourquoi : la question est peut-être mal posée. À vous de trancher.",
      },
      {
        q: "Peut-il créer un jeu SCORM noté ?",
        a: "Oui. Le serveur construit et contrôle des histoires à choix, des jeux de gestion, des escape games et des mini-jeux (paires, étapes à remettre en ordre, quiz chronométré, texte à trous…). Le jeu devient une activité SCORM du cours : il se joue sur mobile et peut être noté. En compétition, un étudiant voit son rang et le classement des groupes, jamais le nom ni le score d'un autre étudiant. Dans nos essais, les grands modèles écrivent de bien meilleurs jeux que les petits.",
      },
      {
        q: "Un jeu SCORM peut-il servir à évaluer des compétences ?",
        a: "Il peut fournir des preuves ; l'évaluation reste la vôtre. Si le cours a des compétences, chaque scène notée du jeu peut en porter une. L'assistant lit les points de chaque étudiant par compétence et le niveau de la classe, puis consigne une preuve pour ceux qui atteignent le seuil que vous fixez. Seule la dernière partie de la dernière tentative compte, et une compétence vue dans une seule scène prouve peu. L'administrateur doit avoir ouvert la famille des compétences.",
      },
      {
        q: "Peut-il repérer les étudiants qui décrochent et les relancer ?",
        a: "Oui. L'assistant croise les devoirs non rendus, la dernière visite au cours, les tentatives et les résultats, puis vous donne la liste. Il écrit un message par situation, ou un par personne. Par défaut, vous lisez les destinataires et le texte dans Moodle, et rien ne part avant votre clic. L'administrateur doit avoir ouvert les familles d'outils correspondantes (personnes, notes, rapports, communication). Une absence de connexion ne dit pas pourquoi : la liste sert à repérer, pas à juger.",
      },
      {
        q: "L'assistant peut-il créer toute ma maquette de formation : catégories, cours et inscriptions ?",
        a: "Oui. Dans une même demande, l'assistant crée ou réorganise les catégories, crée les cours neufs ou les duplique depuis un cours modèle (pour une nouvelle session, avec les dates décalées), puis inscrit les participants : par cohorte, par liste ou en groupes. Il le fait avec vos droits Moodle de création et d'inscription, une fois que l'administrateur a ouvert les familles d'outils correspondantes. Les inscriptions faites par lot s'annulent en un appel.",
      },
      {
        q: "L'IA peut-elle faire plus que moi ?",
        a: "Non. Chaque appel s'exécute avec vos permissions Moodle, puis la porte d'accès, les familles ouvertes et l'ouverture du cours restreignent encore. Aucun réglage ne donne à l'assistant un droit que vous n'avez pas.",
      },
      {
        q: "Les réglages que je demande pour une activité sont-ils bien enregistrés ?",
        a: "Oui, ou l'assistant reçoit un refus. Depuis la 2.9.2, les réglages propres au formulaire d'un devoir, d'un forum ou d'un quiz (temps limité, seuils de blocage, délai de grâce…) sont écrits comme Moodle le ferait, ainsi que les tags, la langue et la catégorie de notes. Depuis la 2.9.3, seuls les réglages du formulaire de l'activité sont acceptés, avec les valeurs que le formulaire propose. Un réglage que l'outil ne sait pas écrire est refusé avant toute modification, avec un message d'erreur qui en donne la raison.",
      },
      {
        q: "Puis-je demander à l'assistant comment faire quelque chose dans Moodle ?",
        a: "Oui. Écrivez votre besoin avec vos mots, par exemple « comment je fais pour que mes élèves rendent un devoir en groupe ? ». L'assistant répond avec les étapes de votre site : la page et son lien, les libellés exacts dans votre langue, les réglages à changer et ce qui peut bloquer, par exemple un droit manquant. Il n'écrit rien dans Moodle ; il propose ensuite de le faire pour vous, avec votre accord. Depuis la 2.9.4, les 940 procédures où il lit ces étapes sont vérifiées sur les écrans de Moodle 4.1 et 5.3. Mesuré avec la 2.9.3 sur des besoins écrits par d'autres, environ 85 % des explications sont entièrement justes pour les besoins courants, et 55 à 63 % pour des besoins rares ou jamais vus : un réglage placé au mauvais endroit, une option qui n'existe pas. Vérifiez les étapes sur la page avant de vous y fier.",
      },
      {
        q: "Un outil que j'utilisais n'existe plus. Que le remplace-t-il ?",
        a: "La 2.9.3 retire neuf outils qui en doublaient un autre, sans alias : un client qui les appelle reçoit « outil inconnu ». `badge_criteria_get` : `badge_get`. `quiz_attempt_grading_status_get` : `quiz_attempt_get`. `group_visibility_get` : `group_get`. `assign_submission_get` : `assign_grading_status_get`. `course_enrolled_search` : `course_enrolled_list` avec `query`. `book_get` : `activity_get`. `assign_submission_settings_update` et `assign_grading_settings_update` : `assign_settings_update`. `group_calendar_event_create` : `calendar_event_create` avec `groupid`. Autre changement de nom : dans `quiz_response_analysis_get`, `unchosen` devient `answers_never_chosen`.",
      },
      {
        q: "Quel assistant faut-il ?",
        a: "Tout client compatible MCP : Claude, ChatGPT, Mistral Le Chat, Claude Code, ou un autre. La possibilité d’ajouter un connecteur personnalisé dépend de l’offre du fournisseur.",
      },
      {
        q: "Puis-je restreindre l'accès par rôle ou par utilisateur ?",
        a: "Oui. Vous cochez les rôles du site, y compris les rôles personnalisés, et les administrateurs. Vous pouvez aussi ajouter des personnes une à une, sur la page des utilisateurs autorisés. Rien de coché, aucune personne, aucune cohorte : personne n'entre, administrateurs compris. Les rôles qui ouvriraient l'accès à tout le monde (invité, utilisateur authentifié, page d'accueil) ne sont pas proposés.",
      },
      {
        q: "Puis-je autoriser une cohorte ?",
        a: "Oui. Sur la même page, vous autorisez une cohorte, du site ou d'une catégorie, avec son niveau d'accès. Ses membres passent dès leur requête suivante ; un membre retiré de la cohorte est refusé, sauf si un rôle coché ou la liste le laisse passer.",
      },
      {
        q: "Puis-je limiter l'assistant à la lecture seule ?",
        a: "Oui. Il y a deux niveaux, lecture, ou lecture et écriture, par rôle, par personne ou par cohorte. Il n'y a pas de niveau « écriture seule ». En lecture, les outils qui modifient sont masqués, et un appel direct est refusé (403). Le niveau le plus large qui s'applique l'emporte. En mode OAuth, chaque personne choisit aussi, en autorisant son assistant, « Lire seulement » (coché d'abord) ou « Lire et modifier », dans la limite de son niveau. Une case met aussi tout le site en lecture seule, par exemple pour une phase pilote.",
      },
      {
        q: "Puis-je choisir les familles d'outils ouvertes ?",
        a: "Oui. Chaque famille a sa case. Seule la famille des cours et des activités est cochée au départ ; les notes, les inscriptions, les cohortes, les comptes du site, les certificats et les outils d'autres plugins restent fermés jusqu'à votre décision. La famille des notes lit et prépare des brouillons ; publier des notes, noter les questions ouvertes d'un quiz ou modifier une grille demande en plus la famille de publication des notes. La famille Administration du site est fermée par défaut. Avant de l'ouvrir, lisez la page Sécurité : certains outils permettent de suivre le personnel.",
      },
      {
        q: "L'assistant peut-il télécharger un fichier depuis une adresse web ?",
        a: "Non, tant que l'administrateur n'a pas coché l'outil prévu pour cela. Il est décoché par défaut. Une fois coché, le serveur télécharge un fichier depuis une adresse HTTPS publique choisie par l'IA.",
      },
      {
        q: "Puis-je décider quels cours l'assistant peut modifier ?",
        a: "Oui. Tout cours est fermé par défaut : l'assistant y lit ce que vous lisez, sans rien écrire. Un enseignant (droit « ouvrir le cours », donné par défaut aux enseignants et aux gestionnaires) ouvre son cours depuis la page « Assistant IA » du cours. L'administrateur ouvre des cours, ou une catégorie avec ses sous-catégories, depuis la page « Cours ouverts à l'assistant IA ».",
      },
      {
        q: "L'assistant peut-il ouvrir un cours lui-même ?",
        a: "Non. Aucun outil n'ouvre ni ne ferme un cours existant. Un cours que l'assistant crée lui-même est ouvert dès sa création, pour qu'il le remplisse. Un cours restauré ou copié par Moodle est fermé.",
      },
      {
        q: "Le réglage Moodle « Activer les outils IA » est-il respecté ?",
        a: "Oui, dès Moodle 5.1. Dans un cours ou une activité réglés sur Non, rien n'est lu ni écrit, pour personne, administrateurs compris ; les listes les passent sous silence. Avant Moodle 5.1, ce réglage n'existe pas.",
      },
      {
        q: "Puis-je exiger la politique IA du site ?",
        a: "Oui, dès Moodle 4.5. Si vous cochez cette case, chaque personne doit accepter la politique IA du site avant d'utiliser l'assistant, sans exception, administrateurs compris. La case est décochée par défaut. Avant Moodle 4.5, le réglage est absent.",
      },
      {
        q: "Puis-je utiliser une clé d'API ?",
        a: "Oui. L'administrateur coche « Accepter les clés d'API » (décoché par défaut). Chaque enseignant ou gestionnaire crée alors ses propres clés sur la page « Mes clés d'API » : un nom, lecture seule ou lecture et écriture, une durée (jusqu'à 365 jours, selon la limite fixée par l'administrateur). La clé est montrée une seule fois. Elle agit comme son titulaire, sous la porte d'accès, la coupure d'urgence, la limite de requêtes et ses droits Moodle. Personne ne crée de clé pour un autre ; l'administrateur voit toutes les clés et peut les révoquer.",
      },
      {
        q: "Quels modes d'authentification sont possibles ?",
        a: "Trois. La passerelle signée est le mode actif après l'installation ; si vous n'avez pas de passerelle, choisissez OAuth. Dans ce mode, une passerelle authentifie la personne et transmet son identité signée, que le plugin rapproche d'un seul compte actif (par e-mail, nom d'utilisateur, numéro d'identification ou identifiant Moodle). L'OAuth intégré à Moodle fait du plugin son propre serveur d'autorisation : la personne autorise son assistant dans son navigateur. Les deux peuvent aussi être acceptés ensemble. L'OAuth ne s'active que si le contrôle de configuration est au vert. Les clés d'API personnelles ne sont pas un mode : elles s'ajoutent au mode choisi, pour un script ou un outil en ligne de commande.",
      },
      {
        q: "Mon Moodle est hébergé chez un prestataire : est-ce possible ?",
        a: "Oui. Le zip s'installe par l'interface. Si l'hébergeur ne permet pas d'ajouter les règles `/.well-known/…`, le relais de découverte publie à sa place le document que les assistants cherchent : vous liez votre site depuis une page du plugin. Il ne republie que ce document public ; la connexion, les jetons et les requêtes restent sur votre site. Une fiche à transmettre à l'hébergeur est fournie avec le plugin.",
      },
      {
        q: "Faut-il toucher au cœur de Moodle ?",
        a: "Non. C'est un plugin local standard, sans service web de Moodle. En mode OAuth, deux règles de réécriture sont à ajouter au serveur web, ou le relais de découverte s'en charge.",
      },
      {
        q: "Me demande-t-il la permission à chaque fois ?",
        a: "Non. Si la demande est claire, il agit, puis vérifie et vous cite ce que Moodle répond ; s'il lui manque une information, il vous pose une question courte. Demandez-lui son plan d'abord si vous préférez le valider. Pour une suppression, un message ou une note, le serveur montre d'abord un aperçu. Par défaut, vous approuvez dans Moodle les messages, les annonces, les notes visibles des étudiants, la suppression d'un cours et les suppressions sans retour.",
      },
      {
        q: "Le jeton d'accord est-il réglable ?",
        a: "Oui. Il y a trois modes : désactivé (seul l'assistant est invité à confirmer), « jeton », et « jeton et clic », qui est le défaut. Les sites venus d'une version antérieure à la 2.7 ont été réglés de même à la mise à jour ; l'administrateur peut revenir en arrière, et la page de contrôle du site avertit tant que le mode est « jeton » ou désactivé. Le jeton d'accord est à usage unique, lié au compte, à l'outil et aux arguments, et vaut 10 minutes par défaut (de 1 à 120).",
      },
      {
        q: "Puis-je exiger un clic de la personne dans Moodle ?",
        a: "Oui, et c'est le réglage par défaut. En mode « jeton et clic », un message, une annonce, des notes visibles des étudiants, un badge ou un certificat remis à la main, une demande de nettoyage ou de cours attendent que la personne les approuve, connectée à Moodle, sur une page du plugin qui montre l'aperçu. Une suppression que rien ne peut ramener (un compte, une tentative de quiz, un message de forum) attend aussi ce clic, comme la suppression d'un cours, même si la corbeille ou une sauvegarde le garde. Les autres suppressions que l'annulation, la corbeille ou une sauvegarde peut reprendre ne demandent que le jeton d'accord. Quelques opérations attendent le clic dans tous les modes : le thème du site, la suspension de comptes en masse, le masquage et la réinitialisation de cours en masse, les rôles d'une catégorie, l'envoi d'un export RGPD et l'affichage des noms d'étudiants pseudonymisés.",
      },
      {
        q: "Les notes sont-elles publiées automatiquement ?",
        a: "Non. Pour un devoir, l'assistant prépare des brouillons, que vous relisez avant publication ; publier demande aussi que l'administrateur ait ouvert la famille de publication des notes. La note d'une question ouverte de quiz s'écrit directement, une par une ou en lot (jusqu'à 100 par appel) ; elle demande la même famille. Dans les deux cas, un aperçu nomme chaque personne et un jeton d'accord est exigé (un seul pour un lot) ; par défaut, votre clic dans Moodle l'est aussi si l'étudiant voit la note. Une note simple de devoir peut être annulée. Une note donnée avec une grille ou à une question ouverte se corrige en notant de nouveau.",
      },
      {
        q: "Puis-je ajouter des consignes propres à mon établissement ?",
        a: "Oui. Un champ de texte brut, vide au départ, de 2 000 caractères au plus, s'ajoute aux instructions que le serveur donne à l'assistant : noms des cours et des activités, ton des messages, règles de la maison. Il n'élargit jamais ses droits. Une case, cochée sur un nouveau site, exige la preuve que l'assistant a lu ces consignes avant de créer ou de modifier un cours, ses réglages pédagogiques, ses badges ou ses messages ; si elles changent, il doit les relire. Voir « Vos règles d'établissement » sur la page sécurité.",
      },
      {
        q: "Et si l'assistant se trompe ?",
        a: "Demandez-lui d'annuler : l'outil d'annulation défait près de la moitié des types d'écriture (155 sur 329), avec vos droits. Il est activé par défaut, et l'administrateur peut le retirer. Pour un changement large, un instantané de cours pris avant permet de revenir en arrière. Une action irréversible (message envoyé, suppression définitive) passe d'abord par un aperçu et un accord.",
      },
      {
        q: "Y a-t-il un journal de ce que fait l'assistant ?",
        a: "Oui. L'administrateur choisit entre quatre niveaux. La page « Activité de l'IA » compte les appels, pour tout le site chez l'administrateur et cours par cours pour les enseignants : des chiffres seulement, et celle du cours ne nomme personne. Le journal lui-même est réservé au droit « voir les journaux », donné par défaut aux gestionnaires ; un enseignant retrouve ses propres opérations annulables.",
        points: [
          "Minimal (par défaut) : les identifiants de chaque écriture, sans les textes, les notes ni la réponse.",
          "Écritures : avec leurs arguments.",
          "Tous les appels.",
          "Aucun : il reste une ligne minimale par écriture, pour éviter qu'une nouvelle tentative s'exécute deux fois.",
        ],
      },
      {
        q: "Le journal garde-t-il les réponses de l'assistant ?",
        a: "Non, sauf si vous cochez la case prévue. Elle est décochée par défaut : une réponse peut contenir des notes, des retours ou des textes rendus. Si vous la cochez, les réponses restent dans le journal pendant la durée de conservation, et votre établissement doit les inscrire à son registre RGPD.",
      },
      {
        q: "Puis-je choisir la durée de conservation du journal ?",
        a: "Oui. La durée est de 90 jours par défaut ; 0 garde sans limite. Elle vaut aussi pour le journal d'annulation et les brouillons publiés : passé ce délai, un envoi n'est plus reconnu et ne peut plus être annulé. Les instantanés (30 jours), les fichiers préparés (14 jours), les sauvegardes de cours (30 jours) et les brouillons jamais publiés (90 jours, ou 180 sur un site installé avant la 2.9.1) ont leur propre durée. L'administrateur peut aussi vider le journal d'un clic, après confirmation.",
      },
      {
        q: "Puis-je couper l'assistant d'un geste ?",
        a: "Oui. La case « Coupure du connecteur IA » refuse aussitôt les requêtes de tous les comptes (HTTP 503, message clair, refus noté dans le journal). Elle ne change aucun autre réglage : décochée, tout revient comme avant. Une autre case désactive le point d'accès MCP.",
      },
      {
        q: "Y a-t-il une limite de requêtes ?",
        a: "Oui. 120 requêtes par minute et par compte par défaut ; les suivantes sont refusées (HTTP 429). 0 supprime la limite, et la page des contrôles d'état le signale. Cette limite sert à freiner un client qui s'emballe. Pour plafonner l'usage, l'administrateur peut activer un quota journalier par compte, avec un plafond par rôle ; il est désactivé par défaut.",
      },
      {
        q: "Puis-je signaler que le texte vient de l'IA ?",
        a: "Oui. Une case, décochée par défaut, ajoute une mention, une seule fois, à ce que l'assistant écrit pour d'autres : annonce, message, discussion ou réponse de forum, page, étiquette, commentaire de retour, description d'activité. Le texte tient en une ligne de 200 caractères ; si vous le laissez vide, une phrase par défaut s'affiche dans la langue du lecteur. Une seconde case laisse l'enseignant retirer la mention, appel par appel ; sinon l'appel est refusé. Vérifiez auprès de votre conseil si cette mention suffit à vos obligations.",
      },
      {
        q: "Mes données servent-elles à entraîner des modèles ?",
        a: "Cela ne dépend pas du plugin mais de l'offre souscrite auprès du fournisseur de l'assistant. Vérifiez ses documents contractuels ; préférez une offre professionnelle avec accord de traitement des données (DPA). Le plugin n'appelle lui-même aucune IA.",
      },
      {
        q: "Le plugin est-il compatible avec le RGPD ?",
        a: "Le plugin fournit les outils nécessaires, mais la conformité dépend de votre usage et du contrat avec le fournisseur de l'assistant. Ce n'est pas un avis juridique ; demandez à votre délégué à la protection des données.",
        points: [
          "Export et effacement : l'outil de confidentialité de Moodle exporte ou efface les données d'une personne (ses appels, ses entrées d'annulation, ses brouillons, ses fichiers préparés). L'effacement vide aussi les entrées d'annulation des autres qui la concernent et fait expirer les demandes d'accord qui la nomment.",
          "Données envoyées au fournisseur : ce que l'assistant lit sort de votre site ; à vous de l'indiquer dans la politique IA du site et dans votre registre. La pseudonymisation, facultative, remplace les noms des étudiants par des étiquettes. La page Confidentialité détaille ce qui part et ce qui reste.",
          "Demandes RGPD : la famille Administration du site les lit et peut approuver l'export qu'une personne a demandé pour elle-même, après le clic du délégué à la protection des données dans Moodle. Elle n'approuve jamais une suppression.",
          "Fichier CSV de comptes : il reste dans les fichiers privés de la personne qui l'a demandé et s'efface au bout de 7 jours par défaut (réglage `users_export_retention_days`).",
        ],
      },
      {
        q: "L'assistant voit-il le nom des étudiants ?",
        a: "Oui, par défaut : il voit ce que votre compte voit. L'administrateur peut activer la pseudonymisation : l'assistant reçoit alors des étiquettes à la place des noms, et vous lisez les vrais noms sur la page « Pseudonymes » de Moodle. Le texte libre écrit par les étudiants et les fichiers qu'ils déposent ne sont pas masqués. Voir « Pseudonymisation des étudiants » sur la page Sécurité.",
      },
      {
        q: "Quelles versions de Moodle sont prises en charge ?",
        a: "De Moodle 4.1 à 5.3, testé sur MariaDB, PostgreSQL et MySQL 8.4 (ce dernier sur Moodle 5.3). SQL Server et Oracle ne sont pas testés. La 4.1 est la version minimale ; Moodle ne la maintient plus. Deux réglages dépendent de la version : la politique IA (dès 4.5) et « Activer les outils IA » (dès 5.1).",
      },
      {
        q: "Fonctionne-t-il avec des plugins tiers ?",
        a: "Oui, pour certains : mod_attendance, mod_customcert, tool_certificate, mod_checklist, mod_scheduler, mod_questionnaire, mod_reengagement, et les types de questions qtype_multichoiceset, qtype_gapfill et qtype_formulas. Leurs outils n'apparaissent que si le plugin est installé, activé et assez récent ; sinon ils sont masqués. La famille des certificats est fermée par défaut. Un plugin peut aussi déclarer ses propres outils : une famille fermée par défaut les accueille, avec la liste à relire sur la page des outils d'autres plugins. Vous éditez un plugin ? Voyez la page Éditeurs de plugins.",
      },
      {
        q: "Peut-on désinstaller le plugin proprement ?",
        a: "Oui. Moodle supprime les tables et les fichiers du plugin. Le plugin affiche d'abord ce qui reste, sans rien effacer : les sauvegardes de sécurité déplacées dans les sauvegardes privées d'une personne, et les liens vers des fichiers préparés écrits dans d'autres textes, qui seront rompus. Il signale aussi l'inscription du site au relais de découverte, les jeux en compétition qui perdront leur classement et les préférences que Moodle conserve. Le contenu créé dans vos cours reste : c'est du contenu Moodle.",
      },
      {
        q: "Que sont les skills, et sont-elles obligatoires ?",
        a: "Facultatives. Le serveur donne déjà à l'assistant le plan de chaque scénario. Les skills en sont une copie installable dans l'assistant, utile pour qu'il choisisse vite la bonne démarche.",
      },
      {
        q: "Combien ça coûte ?",
        a: "Le plugin est un logiciel libre sous licence GNU GPL v3. L’abonnement à l’assistant d’IA reste à la charge de votre établissement, auprès du fournisseur de son choix. Avec un abonnement Claude, l’usage entre dans les limites de l’abonnement ; par l’API, il se paie au token.",
        more: 'Ce que représentent les tokens en dollars',
      },
      {
        q: "Qui contacter ?",
        a: "Écrivez à souphianejender@gmail.com pour une question, une démonstration ou un signalement de sécurité.",
      },
    ],
  },
  legal: {
    title: 'Licence, contact et mentions légales',
    description:
      "Licences du plugin, des skills et du site ; éditeur, directeur de la publication et hébergeur ; données personnelles : ce site ne dépose aucun cookie et ne mesure pas son audience.",
    sections: [
      {
        id: 'licence',
        title: 'Licences',
        points: [
          'Le plugin `local_mcpcourse` est un logiciel libre distribué sous licence **GNU GPL v3 ou ultérieure**.',
          'Les skills de ce dépôt sont tirées du plugin et sont distribuées sous la même licence **GNU GPL v3 ou ultérieure**.',
          'Le code de ce site est sous licence **MIT** ; ses textes et schémas sous licence **Creative Commons BY 4.0**.',
          'Le mot Moodle et les logos Moodle sont des marques, déposées ou non, de Moodle Pty Ltd ou de ses sociétés affiliées. ChatGPT est une marque d’OpenAI, Claude une marque d’Anthropic, Mistral Vibe une marque de Mistral AI. Ces noms ne servent qu’à désigner les logiciels avec lesquels MagicMood fonctionne ; aucun de leurs logos n’est montré. Ce projet est indépendant : il n’est ni partenaire, ni approuvé, ni recommandé, ni certifié par ces sociétés.',
        ],
      },
      { id: 'contact', title: 'Contact', text: 'souphianejender@gmail.com' },
      {
        id: 'publisher',
        title: 'Éditeur et hébergement',
        points: [
          'Éditeur du site : Souphiane Jender, contact : souphianejender@gmail.com.',
          'Directeur de la publication : Souphiane Jender.',
          'Hébergeur : OVH SAS, société par actions simplifiée au capital de 50 000 000 €, RCS Lille Métropole 424 761 419, 2 rue Kellermann, 59100 Roubaix, France, téléphone : +33 9 72 10 10 07.',
        ],
      },
      {
        id: 'gdpr',
        title: 'Vos droits',
        points: [
          "Ce site n'a ni formulaire, ni compte, ni cookie, ni mesure d'audience. Seul le journal technique du serveur peut contenir une adresse IP (voir « Données personnelles »).",
          "Pour toute question sur vos données (journal technique du serveur, échange par e-mail) ou pour exercer vos droits d'accès, de rectification ou d'effacement : souphianejender@gmail.com.",
        ],
      },
      {
        id: 'privacy',
        title: 'Données personnelles',
        text:
          "Ce site ne dépose aucun cookie, ne contient aucun outil de mesure d'audience et ne charge aucune ressource externe. Le serveur web ne tient aucun journal des pages consultées. Ses messages techniques (certificats, erreurs de connexion), qui peuvent contenir une adresse IP, restent dans le journal système du serveur environ deux semaines, puis sont effacés automatiquement. Le choix du thème clair ou sombre, et la pause des animations, sont gardés dans votre navigateur seulement.",
      },
    ],
  },
  footer: {
    tagline: 'Un assistant IA dans Moodle, avec les droits de l’enseignant.',
    licence: 'Plugin et skills : GPL v3 · Site : MIT · Textes : CC BY 4.0',
    contact: 'Contact',
    source: 'Code source',
    project: 'Projet',
    label: 'Pied de page',
    noCookies: 'Aucun cookie, aucune mesure d’audience.',
    product: 'MagicMood, serveur MCP pour Moodle · plugin local_mcpcourse',
    trademarks:
      'ChatGPT, Claude, Mistral Vibe et Moodle sont des marques de leurs propriétaires respectifs (OpenAI, Anthropic, Mistral AI, Moodle Pty Ltd) ; MagicMood en est indépendant : ni partenaire, ni recommandé, ni certifié par eux.',
  },
};

export default fr;
