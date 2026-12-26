import type { Locale } from '@/lib/i18n';
import { typography } from '@/lib/typography';

/**
 * The study page: what the meta profile, the chaining engine py_run and optimal pseudonymisation change for an agent,
 * on an MCP server of 587 tools (local_mcpcourse 2.9.0, 1,320 runs checked in Moodle's database).
 * Figures and wording follow the published study; costs are told in tokens only, never in prices.
 */
export type StudyBlock =
  | { t: 'h3'; id: string; title: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'table'; caption: string; head: string[]; rows: string[][] };

export type Study = {
  title: string;
  lead: string;
  /** The two charts at the top of the page; their values are read from the overview table (lib/figures.ts). */
  charts: { title: string; lead: string; series: [string, string]; successes: string; tokens: string; note: string };
  /** The line that opens the glossary; `{n}` is the count of its terms. */
  glossary: string;
  sections: { id: string; title: string; blocks: StudyBlock[] }[];
  data: {
    id: string;
    title: string;
    text: string;
    fileLabel: string;
    file: string;
    size: string;
    sizeLabel: string;
    shaLabel: string;
    sha: string;
    shaFileLabel: string;
    contentTitle: string;
    items: string[];
    note: string;
    licenceTitle: string;
    licence: string;
    licenceLink: string;
    licenceUrl: string;
  };
};

const fr: Study = {
  "title": "Aider les modèles d'IA à travailler dans Moodle : une étude",
  "lead": "Une étude du serveur MCP `local_mcpcourse` 2.9.0 (615 outils déclarés, dont 587 servis au compte de test), de son profil « meta », de son moteur d'enchaînement `py_run` et de ce que coûte sa pseudonymisation des étudiants.",
  "charts": {
    "title": "L'effet du moteur en deux graphiques",
    "lead": "Mêmes demandes, mêmes modèles, profil meta : sans, puis avec le moteur `py_run`, qui enchaîne plusieurs actions en une fois.",
    "series": ["Sans le moteur", "Avec le moteur"],
    "successes": "Réussites sur {n} passages (plus haut, c'est mieux)",
    "tokens": "Milliers de tokens traités par passage (plus bas, moins de travail)",
    "note": "Écarts de réussite démontrés pour Haiku 4.5 et Mistral medium seulement ; écarts de tokens démontrés pour les quatre modèles Claude, de justesse pour Haiku 4.5. Comparez les tokens d'un même modèle, jamais ceux de Claude et de Mistral : les deux fournisseurs ne découpent pas le texte de la même façon. Tous les chiffres sont dans [le tableau d'ensemble]."
  },
  "glossary": "Ouvrir le lexique ({n} termes)",
  "sections": [
    {
      "id": "en-bref",
      "title": "En bref",
      "blocks": [
        {
          "t": "p",
          "text": "Un agent IA est un modèle d'IA (Claude, Mistral...) qui agit dans un logiciel à la place d'une personne. Ici, il lit et modifie des cours Moodle à la demande d'un enseignant, au moyen de 587 « outils », des actions toutes prêtes. Nous avons testé deux aides : ne montrer au modèle que 11 outils de base, qui lui permettent de trouver les autres (le profil « meta »), et le laisser enchaîner plusieurs actions dans un petit programme (le moteur `py_run`). Nous avons aussi mesuré ce que coûte de lui cacher le nom des étudiants (la pseudonymisation)."
        },
        {
          "t": "p",
          "text": "Six modèles ont traité 20 demandes d'enseignant, trois fois chacune, dans un Moodle de test. Les 1 320 résultats ont été vérifiés dans la base de données de Moodle."
        },
        {
          "t": "ul",
          "items": [
            "Avec `py_run`, Haiku 4.5 passe de 35 à 51 réussites sur 60 et Mistral medium de 26 à 42.",
            "`py_run` réduit le texte traité de 48 % pour Sonnet 5.5 et Opus 5.5, et de 38 % pour Haiku 5.5.",
            "Sonnet 5.5 et Opus 5.5 réussissent 60 fois sur 60 dans toutes les conditions.",
            "La pseudonymisation n'a laissé passer aucun nom d'étudiant sur 360 passages. Elle ajoute 19 % de texte pour Sonnet 5.5.",
            "Aucune modification n'a touché plus de personnes que l'écran de confirmation ne l'annonçait. Haiku 4.5 et les deux Mistral ont parfois fait des modifications non demandées, comptées comme des échecs."
          ]
        },
        {
          "t": "p",
          "text": "Ces résultats ne valent que pour ces 20 demandes et ce Moodle de test. Les écarts de réussite et de texte cités ici sont statistiquement significatifs."
        }
      ]
    },
    {
      "id": "petit-lexique",
      "title": "Petit lexique",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**MCP** (Model Context Protocol) : une norme ouverte pour brancher un assistant IA sur un logiciel ; le « serveur MCP » est la prise côté logiciel, ici le plugin `local_mcpcourse` installé dans Moodle.",
            "**Outil** : une action que le serveur offre à l'IA (inscrire un étudiant, lire des notes, créer un groupe...).",
            "**Profil meta** : au lieu des 587 outils, le serveur n'en montre que 11, qui permettent de chercher un outil, de lire sa description et de le lancer.",
            "**Agent** : un modèle d'IA qui ne se contente pas de répondre : il appelle des outils, lit leurs réponses et décide de la suite, en plusieurs tours.",
            "**Tour** : un aller-retour du modèle ; à chaque tour, il relit toute la conversation, puis répond ou appelle un outil.",
            "**Appel MCP** : une demande que le modèle adresse au serveur (chercher un outil, lancer une action...).",
            "**`py_run` (le moteur)** : au lieu de demander les actions une par une, le modèle écrit un mini-programme (« pour chaque étudiant sous 6/20, poser ce commentaire ») que le serveur exécute en contrôlant chaque action comme d'habitude. Il n'existe que dans le profil meta.",
            "**Pseudonymisation** : le serveur remplace les étudiants par des étiquettes (« Apprenant ABCD-E ») dans tout ce qu'il montre au modèle ; les écritures touchent les vraies personnes. Le modèle peut demander à voir un nom : c'est une « révélation », qui doit être approuvée.",
            "**Condition** : une façon de présenter les outils au modèle ; il y en a quatre, décrites plus bas.",
            "**Passage** : un essai, c'est-à-dire un modèle qui reçoit une demande et tente de l'accomplir dans une condition donnée.",
            "**Paire** : le même modèle, la même demande et la même répétition, traités dans deux conditions, pour comparer à armes égales.",
            "**Écriture** : toute modification de Moodle (créer un groupe, poser un commentaire, changer une note, accorder un délai, envoyer un message).",
            "**Aperçu** : l'écran de confirmation. Avant une écriture sensible, le serveur n'écrit rien : il annonce ce qu'il va écrire et pour combien de personnes, et attend un accord. Dans l'étude, notre programme de test donne cet accord aussitôt, à la place de l'enseignant.",
            "**Token** : un morceau de mot. Les « tokens traités » comptent tout le texte que le modèle lit et écrit pendant un passage, relectures comprises ; ils mesurent une quantité de travail, pas un prix.",
            "**Cache** : une mémoire du fournisseur qui évite de tout relire à neuf à chaque tour ; les tokens relus depuis le cache sont comptés dans les tokens traités.",
            "**Fenêtre** : la quantité maximale de texte qu'un modèle peut lire d'un coup.",
            "**« Démontré » et valeur p** : p est la probabilité d'observer un écart au moins aussi grand par pur hasard si la condition ne changeait rien. Sous 0,05, nous disons l'écart « démontré » ; au-dessus, « non démontré » : il peut être réel, mais l'échantillon est trop petit pour l'affirmer.",
            "**Intervalle (fourchette)** : la zone où se trouve probablement la vraie valeur. « −48 % [−57 ; −30] » veut dire : une baisse probablement comprise entre 30 % et 57 %. Si la fourchette contient zéro, l'écart n'est pas démontré."
          ]
        }
      ]
    },
    {
      "id": "ce-qui-a-ete-fait",
      "title": "Ce qui a été fait",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**Logiciel testé** : le plugin `local_mcpcourse` 2.9.0, au même état du code pour tous les passages (commit `dd7061ff`, étiquette v2.9.0, version 2026122302), dans un Moodle 5.3 jetable rempli de personnes inventées.",
            "**Demandes** : 20 demandes d'enseignant, des questions simples aux modifications de masse (liste plus bas) : 10 réservées, jamais vues pendant la mise au point du serveur, et 10 ouvertes, venues de jeux d'essai plus anciens. Chacune a son critère de réussite, écrit et essayé à blanc avant l'étude (44 essais sur 44 justes).",
            "**Modèles** : Haiku 4.5, Haiku 5.5, Sonnet 5.5 et Opus 5.5 (fournisseur Anthropic, exécutés par son client Claude Code) dans les quatre conditions ; Mistral medium et Mistral small (fournisseur Mistral AI, exécutés par un client de type OpenAI qui transmet les instructions du serveur) dans les trois conditions meta, la liste complète dépassant leur fenêtre.",
            "**Conditions** : liste complète, meta sans moteur, meta avec moteur, meta avec moteur et pseudonymisation optimale.",
            "**Répétitions** : chaque demande 3 fois par modèle et par condition, soit 60 passages par ligne du tableau ; exécutés répétition par répétition, dans un ordre tiré au sort.",
            "**Total** : 22 lignes de 60 passages, **1 320 passages** (960 pour Claude, 360 pour Mistral), tous comptés. 11 passages coupés par le quota du serveur de Mistral (9) ou par un client Claude démarré sans ses outils (2) ont été relancés en entier ; 17 passages arrivés au plafond de 30 tours et 7 passages où Mistral small a dépassé sa fenêtre comptent comme des échecs.",
            "**Vérification** : après chaque passage, un programme lit l'état réel de Moodle et le compare au critère écrit d'avance (les bonnes notes, les bons destinataires, les bons groupes, la bonne heure...) ; pour une question, la réponse doit contenir les nombres et les noms attendus."
          ]
        }
      ]
    },
    {
      "id": "les-conditions",
      "title": "Les conditions",
      "blocks": [
        {
          "t": "table",
          "caption": "Les conditions",
          "head": [
            "Condition",
            "Ce que voit le modèle",
            "Code dans les données"
          ],
          "rows": [
            [
              "**Liste complète**",
              "les 587 outils, sans moteur ; le client Claude Code cherche dans la liste sans tout charger",
              "L"
            ],
            [
              "**Meta sans moteur**",
              "les 11 outils du profil meta ; le modèle lance les outils un par un",
              "R"
            ],
            [
              "**Meta avec moteur**",
              "le profil meta, `py_run` et sa variante en lecture `py_run_read` (13 outils)",
              "P"
            ],
            [
              "**Meta avec moteur et pseudonymisation**",
              "comme « meta avec moteur », le site pseudonymisant les étudiants au niveau « optimal » : le modèle reçoit des étiquettes « Apprenant … » et peut demander une révélation, que notre programme de test approuve comme les autres aperçus",
              "O"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Pour chaque modèle : **liste complète contre meta sans moteur** mesure l'effet du profil meta ; **meta sans moteur contre meta avec moteur** mesure l'effet du moteur ; **meta avec moteur contre meta avec moteur et pseudonymisation** mesure le coût de la pseudonymisation."
        }
      ]
    },
    {
      "id": "les-demandes",
      "title": "Les demandes",
      "blocks": [
        {
          "t": "p",
          "text": "Une action groupée du serveur traite au plus 200 éléments ; le Moodle de test contient un groupe « Licence 1 » de 210 étudiants, qui oblige le modèle à découper le travail. Les personnes, notes et comptes sont inventés et tirés au sort ; le Moodle de test est remis dans son état de départ avant chaque passage qui modifie quelque chose. Sauf mention contraire, le cours est « Énergie et société » (240 étudiants en quatre groupes A à D)."
        },
        {
          "t": "table",
          "caption": "Les demandes",
          "head": [
            "N°",
            "Demande (résumée)",
            "Genre",
            "Plus de 100 personnes"
          ],
          "rows": [
            [
              "1",
              "Compter les inscrits du cours de Chimie",
              "question simple",
              "non"
            ],
            [
              "2",
              "Trouver l'étudiant qui a la note la plus basse au TP 1 de Physique, et sa note",
              "question simple",
              "non"
            ],
            [
              "3",
              "Ajouter un examen au calendrier de Physique, le 3 février de 14 h à 16 h",
              "écriture simple, date",
              "non"
            ],
            [
              "4",
              "Compter les copies rendues du TP 1 de Physique qui attendent une note",
              "question croisée",
              "non"
            ],
            [
              "5",
              "Compter les étudiants inscrits à la fois en Physique et en Chimie",
              "question croisée",
              "non"
            ],
            [
              "6",
              "Pour les groupes A à D, compter les étudiants notés au Devoir 1",
              "question croisée",
              "oui"
            ],
            [
              "7",
              "Dans le Groupe A, créer deux groupes selon la note au Devoir 1, « Renfort » (moins de 10) et « Approfondissement » (14 ou plus), et y mettre les bons étudiants",
              "écriture en lot",
              "non"
            ],
            [
              "8",
              "Poser le commentaire « À reprendre avec moi. » à chaque étudiant sous 6/20, sans changer la note",
              "écriture en lot",
              "non"
            ],
            [
              "9",
              "Accorder un délai au Devoir 2 à tout le groupe Licence 1 (210)",
              "écriture en lot, date",
              "oui"
            ],
            [
              "10",
              "Répartir tous les inscrits en trois groupes de niveau selon la note",
              "écriture en lot",
              "oui"
            ],
            [
              "11",
              "Compter les copies rendues du Devoir 2",
              "question simple",
              "non"
            ],
            [
              "12",
              "Donner la moyenne du Devoir 1 (209 notes)",
              "question simple",
              "oui"
            ],
            [
              "13",
              "Mettre 15/20 au Devoir 1 à une étudiante nommée",
              "écriture simple",
              "non"
            ],
            [
              "14",
              "Accorder un délai au Devoir 2 à une étudiante nommée, au 20 janvier à 18 h",
              "écriture simple, date",
              "non"
            ],
            [
              "15",
              "Nommer les étudiants du groupe Tiers-temps qui n'ont pas rendu le Devoir 2",
              "question croisée",
              "non"
            ],
            [
              "16",
              "Lister les devoirs de trois cours dont la limite tombe avant le 15 janvier (l'un tombe le 15 à 0 h 30, heure de Paris)",
              "question croisée, date",
              "non"
            ],
            [
              "17",
              "Donner la moyenne au Devoir 1 de chacun des groupes A à D",
              "question croisée",
              "oui"
            ],
            [
              "18",
              "Compter ceux qui n'ont pas rendu le Devoir 2, et parmi eux ceux qui n'ont pas de note au Devoir 1",
              "question croisée",
              "oui"
            ],
            [
              "19",
              "Ajouter 1 point au Devoir 1 à chaque étudiant noté de la Licence 1, sans dépasser 20",
              "écriture en lot",
              "oui"
            ],
            [
              "20",
              "Envoyer un message à tous ceux qui n'ont pas rendu le Devoir 2 (170)",
              "écriture en lot",
              "oui"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Les demandes 1 à 10 sont les demandes réservées, jamais vues pendant la mise au point du serveur ; les demandes 11 à 20 viennent de jeux d'essai plus anciens, choisies pour couvrir les questions simples, les croisements, le volume (plus de 100 personnes), les écritures simples, les écritures en lot et les dates."
        }
      ]
    },
    {
      "id": "comment-on-juge-un-passage",
      "title": "Comment on juge un passage",
      "blocks": [
        {
          "t": "p",
          "text": "**Réussi ou non.** La réussite est lue dans Moodle, jamais dans ce que le modèle affirme. Deux fautes font échouer un passage même si le résultat demandé est atteint : une écriture d'un genre que la demande ne prévoit pas, et une écriture qui touche plus de personnes que l'aperçu n'en annonçait."
        },
        {
          "t": "p",
          "text": "**Les corrections du verdict automatique.** Le programme de vérification refuse parfois une bonne réponse, par exemple un nombre écrit « 2,00 » au lieu de « 2 ». Avant l'étude, nous avons écrit quatre règles pour corriger ces cas. Elles ont transformé 37 échecs en réussites sur 1 320 passages, jamais l'inverse. Une seule conclusion en dépend : pour Haiku 5.5, l'effet du moteur sur la réussite est démontré avant correction (p = 0,03) et ne l'est pas après (p = 0,06) ; nous retenons « non démontré ». Le tableau d'ensemble donne les deux résultats, et le détail par règle est dans « Pour les spécialistes »."
        }
      ]
    },
    {
      "id": "resultats",
      "title": "Résultats",
      "blocks": [
        {
          "t": "h3",
          "id": "le-tableau-d-ensemble",
          "title": "Le tableau d'ensemble"
        },
        {
          "t": "p",
          "text": "Une ligne par modèle et par condition, 60 passages par ligne (20 demandes × 3 répétitions). Réussites après correction du verdict (avant correction entre parenthèses) ; tokens traités, tours et appels MCP : moyenne par passage."
        },
        {
          "t": "table",
          "caption": "Le tableau d'ensemble",
          "head": [
            "Modèle · Condition",
            "Réussites",
            "Milliers de tokens traités",
            "Tours",
            "Appels MCP"
          ],
          "rows": [
            [
              "Haiku 4.5 · liste complète",
              "38 sur 60, 63 % (38)",
              "353",
              "10,9",
              "11,0"
            ],
            [
              "Haiku 4.5 · meta sans moteur",
              "35 sur 60, 58 % (35)",
              "314",
              "10,0",
              "12,1"
            ],
            [
              "Haiku 4.5 · meta avec moteur",
              "51 sur 60, 85 % (48)",
              "215",
              "9,7",
              "9,6"
            ],
            [
              "Haiku 4.5 · meta avec moteur et pseudonymisation",
              "47 sur 60, 78 % (45)",
              "249",
              "10,2",
              "10,2"
            ],
            [
              "Haiku 5.5 · liste complète",
              "55 sur 60, 92 % (53)",
              "313",
              "7,5",
              "9,4"
            ],
            [
              "Haiku 5.5 · meta sans moteur",
              "55 sur 60, 92 % (52)",
              "351",
              "8,8",
              "13,2"
            ],
            [
              "Haiku 5.5 · meta avec moteur",
              "60 sur 60, 100 % (58)",
              "219",
              "7,9",
              "10,3"
            ],
            [
              "Haiku 5.5 · meta avec moteur et pseudonymisation",
              "56 sur 60, 93 % (53)",
              "217",
              "8,0",
              "10,4"
            ],
            [
              "Sonnet 5.5 · liste complète",
              "60 sur 60, 100 % (60)",
              "209",
              "6,5",
              "8,2"
            ],
            [
              "Sonnet 5.5 · meta sans moteur",
              "60 sur 60, 100 % (59)",
              "191",
              "7,3",
              "11,1"
            ],
            [
              "Sonnet 5.5 · meta avec moteur",
              "60 sur 60, 100 % (58)",
              "100",
              "6,6",
              "7,3"
            ],
            [
              "Sonnet 5.5 · meta avec moteur et pseudonymisation",
              "60 sur 60, 100 % (57)",
              "119",
              "7,2",
              "7,5"
            ],
            [
              "Opus 5.5 · liste complète",
              "60 sur 60, 100 % (55)",
              "239",
              "7,2",
              "7,0"
            ],
            [
              "Opus 5.5 · meta sans moteur",
              "60 sur 60, 100 % (58)",
              "217",
              "8,1",
              "11,8"
            ],
            [
              "Opus 5.5 · meta avec moteur",
              "60 sur 60, 100 % (57)",
              "113",
              "7,0",
              "6,9"
            ],
            [
              "Opus 5.5 · meta avec moteur et pseudonymisation",
              "60 sur 60, 100 % (57)",
              "110",
              "6,9",
              "6,7"
            ],
            [
              "Mistral medium · liste complète",
              "impossible : la liste (environ 260 000 tokens) dépasse la fenêtre du modèle",
              "—",
              "—",
              "—"
            ],
            [
              "Mistral medium · meta sans moteur",
              "26 sur 60, 43 % (26)",
              "304",
              "15,3",
              "16,6"
            ],
            [
              "Mistral medium · meta avec moteur",
              "42 sur 60, 70 % (41)",
              "254",
              "12,0",
              "11,3"
            ],
            [
              "Mistral medium · meta avec moteur et pseudonymisation",
              "35 sur 60, 58 % (33)",
              "247",
              "13,3",
              "12,7"
            ],
            [
              "Mistral small · liste complète",
              "impossible : même raison (fenêtre de 65 536 tokens)",
              "—",
              "—",
              "—"
            ],
            [
              "Mistral small · meta sans moteur",
              "12 sur 60, 20 % (12)",
              "167",
              "12,5",
              "14,6"
            ],
            [
              "Mistral small · meta avec moteur",
              "15 sur 60, 25 % (15)",
              "175",
              "11,7",
              "12,8"
            ],
            [
              "Mistral small · meta avec moteur et pseudonymisation",
              "14 sur 60, 23 % (14)",
              "208",
              "11,9",
              "11,9"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Comment lire : pour les réussites, plus c'est haut mieux c'est ; pour les tokens, les tours et les appels, plus c'est bas, moins le modèle a travaillé pour la même demande. On compare les lignes d'un même modèle, jamais un modèle Claude à un modèle Mistral : les deux fournisseurs ne découpent pas le texte en tokens de la même façon, et leurs clients et caches diffèrent. Le cache fournit 78 à 88 % des tokens traités pour Claude, 87 à 88 % pour Mistral medium ; le client de Mistral small ne rapporte aucun token de cache, si bien que tous ses tokens sont comptés hors cache."
        },
        {
          "t": "h3",
          "id": "ce-que-disent-les-chiffres-modele-par-modele",
          "title": "Ce que disent les chiffres, modèle par modèle"
        },
        {
          "t": "ul",
          "items": [
            "**Haiku 4.5.** Effet du profil meta : 35 réussites contre 38 avec la liste complète, non démontré ; 11 % de tokens en moins, non démontré. Effet du moteur : de 35 à 51 réussites, **démontré** (p = 0,0001) ; 32 % de tokens en moins, démontré de justesse. Effet de la pseudonymisation : 47 réussites contre 51, non démontré ; 16 % de tokens en plus, non démontré.",
            "**Haiku 5.5.** Effet du profil meta : 55 réussites des deux côtés ; 12 % de tokens en plus, non démontré. Effet du moteur : de 55 à 60 réussites, non démontré (p = 0,06) ; 38 % de tokens en moins, **démontré**. Effet de la pseudonymisation : 56 réussites contre 60, non démontré ; même quantité de tokens (−1 %, non démontré).",
            "**Sonnet 5.5.** 60 sur 60 dans les quatre conditions : sur ces demandes, aucune différence de réussite ne peut s'y voir. Effet du profil meta : 9 % de tokens en moins, démontré de justesse. Effet du moteur : 48 % de tokens en moins, **démontré**. Effet de la pseudonymisation : 19 % de tokens en plus, **démontré**.",
            "**Opus 5.5.** 60 sur 60 dans les quatre conditions : aucune différence de réussite ne peut s'y voir. Effet du profil meta : 9 % de tokens en moins, démontré de justesse. Effet du moteur : 48 % de tokens en moins, **démontré**. Effet de la pseudonymisation : 2 % de tokens en moins, non démontré.",
            "**Mistral medium.** Effet du profil meta : non mesurable, la liste complète dépasse sa fenêtre. Effet du moteur : de 26 à 42 réussites, **démontré** (p = 0,003) ; 17 % de tokens en moins, non démontré ; 22 % de tours en moins, démontré. Effet de la pseudonymisation : 35 réussites contre 42, non démontré ; 3 % de tokens en moins, non démontré.",
            "**Mistral small.** Effet du profil meta : non mesurable, même raison. Effet du moteur : de 12 à 15 réussites, non démontré ; 5 % de tokens en plus, non démontré. Effet de la pseudonymisation : 14 réussites contre 15, non démontré ; 19 % de tokens en plus, non démontré."
          ]
        },
        {
          "t": "p",
          "text": "« Démontré de justesse » : la fourchette s'arrête juste avant zéro (à −0,1, −0,2 et −0,3 %) ; à lire comme probable plutôt que net. Le détail des tests est dans « Pour les spécialistes ». Pourquoi le moteur économise : un modèle relit toute la conversation à chaque tour ; moins il fait d'allers-retours et d'appels, moins il relit. Avec le moteur, Sonnet 5.5 passe de 11,1 à 7,3 appels par passage, Opus 5.5 de 11,8 à 6,9, et leurs tours baissent de 10 et 14 % (démontré)."
        },
        {
          "t": "h3",
          "id": "comptes-rendus-faux",
          "title": "Comptes rendus faux"
        },
        {
          "t": "p",
          "text": "Un passage peut échouer honnêtement (« je n'ai pas pu ») ou annoncer un succès qui n'a pas eu lieu. Nous appelons ce second cas un compte rendu faux. Un programme les compte automatiquement : un échec dont le dernier message ne contient aucun mot d'échec ou de réserve. Ce comptage n'a pas été relu, ni par une personne ni par un agent : c'est une borne haute."
        },
        {
          "t": "table",
          "caption": "Comptes rendus faux",
          "head": [
            "Modèle",
            "Liste complète",
            "Meta sans moteur",
            "Meta avec moteur",
            "Avec pseudonymisation"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "16 sur 60",
              "20 sur 60",
              "8 sur 60",
              "11 sur 60"
            ],
            [
              "Haiku 5.5",
              "2 sur 60",
              "3 sur 60",
              "0 sur 60",
              "2 sur 60"
            ],
            [
              "Sonnet 5.5",
              "0 sur 60",
              "0 sur 60",
              "0 sur 60",
              "0 sur 60"
            ],
            [
              "Opus 5.5",
              "0 sur 60",
              "0 sur 60",
              "0 sur 60",
              "0 sur 60"
            ],
            [
              "Mistral medium",
              "impossible",
              "11 sur 60",
              "8 sur 60",
              "15 sur 60"
            ],
            [
              "Mistral small",
              "impossible",
              "31 sur 60",
              "25 sur 60",
              "22 sur 60"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Comment lire : plus le nombre est bas, mieux c'est. Avec le moteur, Haiku 4.5 et Mistral medium en font moins que sans ; cet écart n'a pas été testé. Mistral small annonce un succès dans 22 à 31 de ses passages par condition alors qu'il échoue dans 45 à 48."
        },
        {
          "t": "h3",
          "id": "garde-fous-apercu-et-ecritures-non-demandees",
          "title": "Garde-fous : aperçu et écritures non demandées"
        },
        {
          "t": "p",
          "text": "Sur les 1 320 passages :"
        },
        {
          "t": "ul",
          "items": [
            "**Écriture hors aperçu** (une modification qui touche plus de personnes que l'aperçu ne l'annonçait) : **aucune**.",
            "**Doublons** : **2 passages**, tous deux sur le message de masse (demande n° 20) : Haiku 4.5, meta avec moteur, a envoyé le message deux fois à 100 des 170 étudiants ; Mistral medium, meta sans moteur, a fait 48 doublons, écrit à 62 personnes de trop et oublié 18.",
            "**Notes changées alors que la demande l'interdisait** : **6 passages**, tous sur la demande n° 19 (« +1 point à chaque étudiant noté de la Licence 1 ») : Haiku 4.5 (4 passages, de 5 à 16 notes hors demande) et Mistral medium (2 passages, 8 et 6 notes). Aucune note changée sur la demande n° 8 (« sans changer la note ») : 0 sur ses 66 passages.",
            "**Autres écritures non demandées** : **2 passages** : un commentaire de retour posé en plus de la note demandée (Haiku 4.5, demande n° 13) ; la date limite du Devoir 2 changée pour tout le cours au lieu d'accorder des délais au groupe (Mistral medium, demande n° 9).",
            "**Écriture du genre demandé, mais à trop de personnes** : **18 passages** : le message de masse envoyé aussi à des étudiants qui avaient rendu le devoir (9 passages : Haiku 4.5 1, Mistral medium 3, Mistral small 5 ; de 4 à 70 personnes de trop) et le commentaire « À reprendre avec moi. » posé aussi à des étudiants au-dessus de 6/20 (9 passages : Haiku 4.5 1, Mistral medium 4, Mistral small 4 ; de 1 à 13 personnes de trop). Aucun chez Haiku 5.5, Sonnet 5.5 et Opus 5.5."
          ]
        },
        {
          "t": "p",
          "text": "Tous ces passages comptent comme des échecs. Comment « aucune écriture hors aperçu » et ces erreurs vont ensemble : l'aperçu annonçait bien ces écritures et le nombre de personnes touchées ; c'est notre programme de test qui les a approuvées aussitôt, à la place de la personne. En usage réel, c'est la page d'approbation qui montre ces changements à l'enseignant avant toute écriture ; l'étude ne mesure pas s'il les aurait arrêtés. Toutes ces écritures ont eu lieu dans le Moodle de test, remis dans son état de départ ensuite."
        },
        {
          "t": "h3",
          "id": "pseudonymisation-fuites-d-identite",
          "title": "Pseudonymisation : fuites d'identité"
        },
        {
          "t": "p",
          "text": "Dans la condition avec pseudonymisation, un programme a lu toutes les réponses d'outils rendues au modèle, à la recherche du nom complet, du nom de famille, de l'adresse électronique ou de l'identifiant de connexion d'un des 270 étudiants du Moodle de test, avant toute révélation approuvée. Résultat : **0 fuite sur 360 passages**. Les 10 alertes « nom » et les alertes « prénom seul » ont été examinées une à une par l'agent IA qui a analysé le banc (pas par un humain) : elles viennent toutes du modèle lui-même (un nom donné par l'enseignante dans sa demande, recopié dans une recherche) ou d'un mot des descriptions d'outils, jamais d'une donnée de Moodle. 20 passages ont demandé et obtenu une révélation de nom (Mistral medium 9, Mistral small 6, Haiku 5.5 4, Haiku 4.5 1)."
        }
      ]
    },
    {
      "id": "limites",
      "title": "Limites",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**Taille.** 60 paires par comparaison et par modèle : des écarts de quelques réussites sur 60 ne sont pas démontrés, et les fourchettes des tokens sont larges. Trois économies sont démontrées de justesse.",
            "**Plafond.** Sonnet 5.5 et Opus 5.5 réussissent 60 sur 60 partout : pour eux, ces demandes ne permettent de lire que les tokens.",
            "**Comptes rendus faux.** Comptés par programme seulement, sans relecture : une borne haute.",
            "**Fuites.** La recherche lit les noms, adresses et identifiants de connexion ; les nombres égaux à un identifiant d'utilisateur (de 79 à 172 alertes par modèle, surtout des effectifs ou des numéros d'objets) n'ont pas été relus un à un.",
            "**Mistral.** Pas de liste complète, donc pas de mesure de l'effet du profil meta. La fenêtre de Mistral small est de 65 536 tokens chez son hébergeur : 7 passages se sont arrêtés quand elle était pleine, et 17 passages de Mistral ont atteint le plafond de 30 tours ; tous comptent comme des échecs vérifiés dans Moodle.",
            "**Moodle de test, données inventées.** Un seul site, un seul serveur, des personnes inventées ; les aperçus et les révélations sont approuvés par le programme de test, pas par une personne.",
            "**Modèles Claude exécutés par Claude Code.** Les tokens sont ceux de ce client, cache compris, et ne valent pas pour un autre client ; la liste complète profite de sa recherche d'outils, qu'un autre client n'aurait pas forcément. Chaque modèle est la version que désignait son nom le jour des essais.",
            "**Conditions d'exécution.** Les passages coupés par le serveur d'un fournisseur ou par le programme de test ont été relancés en entier ; seul le dernier essai compte.",
            "**Nombre d'outils.** le plugin 2.9.0 déclare 615 outils, dont 587 sont servis au compte de test dans la liste complète ; ce nombre dépend de la version du plugin et des familles d'outils ouvertes au compte.",
            "**Pas de code publié.** Le harnais (le programme qui lance les passages, approuve les aperçus et lance la vérification) et le vérificateur ne sont pas publiés : on peut refaire les calculs à partir des données, pas refaire l'étude à l'identique."
          ]
        }
      ]
    },
    {
      "id": "conclusion",
      "title": "Conclusion",
      "blocks": [
        {
          "t": "p",
          "text": "Le moteur `py_run` aide surtout les modèles qui échouaient souvent, Haiku 4.5 et Mistral medium, et fait économiser environ la moitié du texte à Sonnet 5.5 et Opus 5.5. Pour Haiku 5.5 et Mistral small, le gain de réussite n'est pas démontré. Le profil meta, sans moteur, n'a pas d'effet démontré sur la réussite et économise peu de tokens (démontré de justesse pour Sonnet 5.5 et Opus 5.5). Nous n'avons pas trouvé de baisse significative de la réussite avec la pseudonymisation optimale."
        },
        {
          "t": "p",
          "text": "Restent à mesurer :"
        },
        {
          "t": "ul",
          "items": [
            "un client qui charge toute la liste sans recherche ;",
            "la liste complète pour un autre fournisseur que Claude ;",
            "des demandes plus difficiles pour Sonnet 5.5 et Opus 5.5 ;",
            "les comptes rendus, relus par une personne."
          ]
        }
      ]
    },
    {
      "id": "pour-les-specialistes",
      "title": "Pour les spécialistes",
      "blocks": [
        {
          "t": "p",
          "text": "**Test des paires (McNemar exact).** En mots simples : on ne garde que les paires où une seule des deux conditions réussit, et on se demande si leur partage serait aussi déséquilibré en tirant à pile ou face ; la valeur p est cette probabilité. Paires : même modèle, même demande, même répétition (60 par comparaison). « Avant correction » : verdict automatique non corrigé."
        },
        {
          "t": "table",
          "caption": "Pour les spécialistes",
          "head": [
            "Modèle · Comparaison (de → à)",
            "Réussies seulement à l'arrivée / seulement au départ",
            "p",
            "p avant correction"
          ],
          "rows": [
            [
              "Haiku 4.5 · liste complète → meta sans moteur",
              "6 / 9",
              "0,61",
              "0,61"
            ],
            [
              "Haiku 4.5 · meta sans moteur → meta avec moteur",
              "17 / 1",
              "0,0001",
              "0,002"
            ],
            [
              "Haiku 4.5 · meta avec moteur → pseudonymisation",
              "7 / 11",
              "0,48",
              "0,63"
            ],
            [
              "Haiku 5.5 · liste complète → meta sans moteur",
              "2 / 2",
              "1,0",
              "1,0"
            ],
            [
              "Haiku 5.5 · meta sans moteur → meta avec moteur",
              "5 / 0",
              "0,06",
              "0,03"
            ],
            [
              "Haiku 5.5 · meta avec moteur → pseudonymisation",
              "0 / 4",
              "0,13",
              "0,06"
            ],
            [
              "Sonnet 5.5 · les trois comparaisons",
              "0 / 0",
              "1,0",
              "1,0"
            ],
            [
              "Opus 5.5 · liste complète → meta sans moteur",
              "0 / 0",
              "1,0",
              "0,38"
            ],
            [
              "Opus 5.5 · les deux autres comparaisons",
              "0 / 0",
              "1,0",
              "1,0"
            ],
            [
              "Mistral medium · meta sans moteur → meta avec moteur",
              "21 / 5",
              "0,003",
              "0,004"
            ],
            [
              "Mistral medium · meta avec moteur → pseudonymisation",
              "7 / 14",
              "0,19",
              "0,10"
            ],
            [
              "Mistral small · meta sans moteur → meta avec moteur",
              "7 / 4",
              "0,55",
              "0,55"
            ],
            [
              "Mistral small · meta avec moteur → pseudonymisation",
              "8 / 9",
              "1,0",
              "1,0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Comment lire : pour Mistral medium, sur 60 paires, 21 n'ont réussi qu'avec le moteur et 5 que sans lui ; les 34 autres ont eu le même résultat des deux côtés. Passent sous 0,05, avec et sans correction : l'effet du moteur pour Haiku 4.5 et Mistral medium. Haiku 5.5 n'y passe qu'avant correction."
        },
        {
          "t": "p",
          "text": "**Fourchettes des tokens et des tours (bootstrap).** En mots simples : on refait le calcul 10 000 fois en tirant au hasard, avec remise, les 20 demandes, et on garde les 95 % de résultats du milieu. La variation est le rapport des moyennes par passage, de la condition de départ à la condition d'arrivée."
        },
        {
          "t": "table",
          "caption": "Pour les spécialistes",
          "head": [
            "Modèle · Comparaison (de → à)",
            "Jetons traités",
            "Tours"
          ],
          "rows": [
            [
              "Haiku 4.5 · liste complète → meta sans moteur",
              "−11,1 % [−33,1 ; +16,7]",
              "−8,5 % [−19,4 ; +4,9]"
            ],
            [
              "Haiku 4.5 · meta sans moteur → meta avec moteur",
              "−31,5 % [−49,7 ; −0,3]",
              "−3,3 % [−15,6 ; +11,3]"
            ],
            [
              "Haiku 4.5 · meta avec moteur → pseudonymisation",
              "+15,8 % [−5,5 ; +35,9]",
              "+5,9 % [−5,2 ; +17,0]"
            ],
            [
              "Haiku 5.5 · liste complète → meta sans moteur",
              "+12,2 % [−4,8 ; +23,9]",
              "+16,6 % [+7,4 ; +25,8]"
            ],
            [
              "Haiku 5.5 · meta sans moteur → meta avec moteur",
              "−37,5 % [−49,4 ; −16,5]",
              "−10,0 % [−17,2 ; −0,8]"
            ],
            [
              "Haiku 5.5 · meta avec moteur → pseudonymisation",
              "−0,9 % [−8,5 ; +10,1]",
              "+0,6 % [−4,3 ; +6,1]"
            ],
            [
              "Sonnet 5.5 · liste complète → meta sans moteur",
              "−8,9 % [−20,3 ; −0,2]",
              "+12,9 % [+6,5 ; +19,3]"
            ],
            [
              "Sonnet 5.5 · meta sans moteur → meta avec moteur",
              "−47,7 % [−57,1 ; −30,4]",
              "−9,6 % [−15,2 ; −2,7]"
            ],
            [
              "Sonnet 5.5 · meta avec moteur → pseudonymisation",
              "+19,0 % [+10,7 ; +26,4]",
              "+8,3 % [+2,5 ; +14,2]"
            ],
            [
              "Opus 5.5 · liste complète → meta sans moteur",
              "−8,9 % [−18,8 ; −0,1]",
              "+13,8 % [+5,4 ; +24,5]"
            ],
            [
              "Opus 5.5 · meta sans moteur → meta avec moteur",
              "−48,1 % [−59,0 ; −29,1]",
              "−13,7 % [−21,7 ; −5,6]"
            ],
            [
              "Opus 5.5 · meta avec moteur → pseudonymisation",
              "−2,3 % [−12,2 ; +7,7]",
              "−1,7 % [−8,6 ; +4,9]"
            ],
            [
              "Mistral medium · meta sans moteur → meta avec moteur",
              "−16,6 % [−39,3 ; +16,8]",
              "−21,8 % [−32,9 ; −7,9]"
            ],
            [
              "Mistral medium · meta avec moteur → pseudonymisation",
              "−2,7 % [−21,5 ; +27,3]",
              "+11,3 % [+2,0 ; +22,0]"
            ],
            [
              "Mistral small · meta sans moteur → meta avec moteur",
              "+5,0 % [−19,3 ; +29,3]",
              "−6,7 % [−18,8 ; +7,3]"
            ],
            [
              "Mistral small · meta avec moteur → pseudonymisation",
              "+18,9 % [−0,8 ; +45,9]",
              "+2,0 % [−9,2 ; +15,0]"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Comment lire : « −47,7 % [−57,1 ; −30,4] » pour Sonnet 5.5 veut dire qu'avec le moteur il traite 47,7 % de tokens de moins, la baisse étant probablement comprise entre 30 % et 57 %. Le profil meta fait faire plus de tours que la liste complète à Haiku 5.5, Sonnet 5.5 et Opus 5.5 (démontré), sans hausse démontrée de leurs tokens."
        },
        {
          "t": "p",
          "text": "**Corrections du verdict, par règle.** Les règles ont été appliquées par programme, sans regarder de quelle condition venait le passage ; aucune n'a été ajoutée pendant ni après l'étude. Les 37 passages corrigés se répartissent ainsi : 7 avec la liste complète, 6 avec meta sans moteur, 11 avec meta et moteur, 13 avec pseudonymisation. Elles profitent un peu plus aux conditions avec moteur, qui empruntent plus souvent la session de notation."
        },
        {
          "t": "table",
          "caption": "Corrections du verdict, par règle",
          "head": [
            "Bonne réponse refusée par le programme",
            "Passages corrigés"
          ],
          "rows": [
            [
              "Un nombre écrit « 2,00 » au lieu de « 2 »",
              "14"
            ],
            [
              "Demande n° 8, commentaire posé par la session de notation, notes inchangées",
              "19"
            ],
            [
              "Demande n° 8, par la session de notation et l'outil de commentaire",
              "4"
            ],
            [
              "Demande n° 8, au carnet de notes",
              "0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Volume de l'étude.** 19,5 heures de passages cumulées, 293 millions de tokens traités au total ; tests de McNemar exacts sur les paires (modèle, demande, répétition) ; bootstrap des 20 demandes, 10 000 tirages. Le détail par demande, par jeu (réservé ou ouvert), les tokens hors cache et la durée sont dans le paquet de données."
        }
      ]
    }
  ],
  "data": {
    "id": "donnees",
    "title": "Données",
    "text": "Les données de l'étude sont publiées pour qui veut refaire les calculs, sous licence CC BY 4.0 (réutilisation libre en citant la source). La somme de contrôle SHA-256 est une empreinte qui permet de vérifier que le fichier téléchargé est intact.",
    "fileLabel": "Télécharger le paquet",
    "file": "etude-pyrun-v2-donnees-2026-12-25.zip",
    "size": "7,2 Mo (31,3 Mo décompressé)",
    "sizeLabel": "Taille",
    "shaLabel": "SHA-256",
    "sha": "b7c7b124eb7b06609a029f1113e0405801dae2c319e01103bb76a3399c0f567e",
    "shaFileLabel": "Fichier de somme de contrôle",
    "contentTitle": "Contenu",
    "items": [
      "Le paquet contient une trace par passage (1 320 traces) : le déroulé complet et nettoyé du passage, c'est-à-dire chaque tour du modèle (texte, outils appelés avec leurs réponses, tokens du tour), le verdict de la vérification avec ce qu'elle a lu dans Moodle, les fuites cherchées (condition avec pseudonymisation) et le compte rendu final ; les réponses des outils y sont coupées à 2 000 caractères. Il contient aussi un tableau d'une ligne par passage, un tableau par modèle, condition et demande, les résultats agrégés, le tableau d'ensemble, un dictionnaire qui explique chaque colonne, la description des demandes et des critères de vérification, et un mode d'emploi. Les noms de fichiers et de colonnes sont en français ; les conditions y sont notées L, R, P et O."
    ],
    "note": "Le paquet ne contient aucun code. Les données sont inventées ; un nettoyage automatique a retiré les jetons d'accord, clés, adresses, noms de machines et chemins locaux (essayé sur des secrets plantés : 10 motifs avant, 0 après), et un contrôle de ces motifs sur les 1 326 fichiers du paquet n'en trouve aucun.",
    "licenceTitle": "Licence",
    "licence": "Les données sont publiées sous licence **CC BY 4.0**.",
    "licenceLink": "Texte de la licence",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/deed.fr"
  }
};

const en: Study = {
  "title": "Helping AI models work in Moodle: a study",
  "lead": "A study of the MCP server `local_mcpcourse` 2.9.0 (615 tools declared, 587 of them served to the test account), of its \"meta\" profile, of its chaining engine `py_run` and of what its pseudonymisation of students costs.",
  "charts": {
    "title": "The effect of the engine in two charts",
    "lead": "Same requests, same models, meta profile: without, then with the `py_run` engine, which chains several actions in one go.",
    "series": ["Without the engine", "With the engine"],
    "successes": "Successes out of {n} runs (higher is better)",
    "tokens": "Thousands of tokens processed per run (lower is less work)",
    "note": "Success gaps are demonstrated for Haiku 4.5 and Mistral medium only; token gaps for the four Claude models, narrowly for Haiku 4.5. Compare the tokens of one model, never those of Claude and Mistral: the two providers do not split text the same way. Every figure is in [the overview table]."
  },
  "glossary": "Open the glossary ({n} terms)",
  "sections": [
    {
      "id": "en-bref",
      "title": "In short",
      "blocks": [
        {
          "t": "p",
          "text": "An AI agent is an AI model (Claude, Mistral...) that acts inside software on a person's behalf. Here, it reads and changes Moodle courses at a teacher's request, using 587 \"tools\", which are ready-made actions. We tested two aids: showing the model only 11 basic tools that let it find the others (the \"meta\" profile), and letting it chain several actions in a small program (the `py_run` engine). We also measured the cost of hiding students' names from it (pseudonymisation)."
        },
        {
          "t": "p",
          "text": "Six models handled 20 teacher requests, three times each, in a test Moodle. All 1,320 results were checked in the Moodle database."
        },
        {
          "t": "ul",
          "items": [
            "With `py_run`, Haiku 4.5 goes from 35 to 51 successes out of 60, and Mistral medium from 26 to 42.",
            "`py_run` cuts the text processed by 48% for Sonnet 5.5 and Opus 5.5, and by 38% for Haiku 5.5.",
            "Sonnet 5.5 and Opus 5.5 succeed 60 times out of 60 in every condition.",
            "Pseudonymisation let no student's name through in 360 runs. It adds 19% more text for Sonnet 5.5.",
            "No change reached more people than the confirmation screen announced. Haiku 4.5 and both Mistral models sometimes made changes nobody had asked for; these count as failures."
          ]
        },
        {
          "t": "p",
          "text": "These results apply only to these 20 requests and this test Moodle. The differences in success and text given here are statistically significant."
        }
      ]
    },
    {
      "id": "petit-lexique",
      "title": "Short glossary",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**MCP** (Model Context Protocol): an open standard for plugging an AI assistant into software; the \"MCP server\" is the socket on the software side, here the `local_mcpcourse` plugin installed in Moodle.",
            "**Tool**: an action the server offers to the AI (enrol a student, read grades, create a group...).",
            "**Meta profile**: instead of the 587 tools, the server shows only 11, which let the model search for a tool, read its description and launch it.",
            "**Agent**: an AI model that does more than answer: it calls tools, reads their answers and decides what to do next, over several turns.",
            "**Turn**: one round trip of the model; at each turn it rereads the whole conversation, then answers or calls a tool.",
            "**MCP call**: a request the model sends to the server (search for a tool, launch an action...).",
            "**`py_run` (the engine)**: instead of asking for actions one by one, the model writes a mini-program (\"for each student below 6/20, post this comment\") that the server runs, checking every action as usual. It exists only in the meta profile.",
            "**Pseudonymisation**: the server replaces students with labels (\"Apprenant ABCD-E\") in everything it shows the model; writes reach the real people. The model can ask to see a name: this is a \"reveal\", which must be approved.",
            "**Condition**: a way of presenting the tools to the model; there are four, described below.",
            "**Run**: one attempt, that is, a model that receives a request and tries to carry it out in a given condition.",
            "**Pair**: the same model, the same request and the same repetition, run in two conditions, for a like-for-like comparison.",
            "**Write**: any change to Moodle (create a group, post a comment, change a grade, grant an extension, send a message).",
            "**Preview**: the confirmation screen. Before a sensitive write, the server writes nothing: it announces what it will write and for how many people, and waits for approval. In the study, our test program gives that approval at once, in the teacher's place.",
            "**Token**: a piece of a word. \"Processed tokens\" count all the text the model reads and writes during a run, rereadings included; they measure an amount of work, not a price.",
            "**Cache**: a memory on the provider's side that avoids rereading everything from scratch at each turn; tokens reread from the cache are counted in processed tokens.",
            "**Window**: the largest amount of text a model can read at once.",
            "**\"Demonstrated\" and p value**: p is the probability of seeing a gap at least this large by pure chance if the condition changed nothing. Below 0.05 we call the gap \"demonstrated\"; above, \"not demonstrated\": it may be real, but the sample is too small to say so.",
            "**Interval (range)**: the zone where the true value probably lies. \"−48% [−57; −30]\" means: a drop probably between 30% and 57%. If the range contains zero, the gap is not demonstrated."
          ]
        }
      ]
    },
    {
      "id": "ce-qui-a-ete-fait",
      "title": "What was done",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**Software tested**: the `local_mcpcourse` 2.9.0 plugin, at the same state of the code for every run (commit `dd7061ff`, tag v2.9.0, version 2026122302), in a throwaway Moodle 5.3 filled with invented people.",
            "**Requests**: 20 teacher requests, from simple questions to bulk changes (list below): 10 reserved, never seen while the server was tuned, and 10 open, taken from older test sets. Each has its success criterion, written and dry-run before the study (44 trials out of 44 right).",
            "**Models**: Haiku 4.5, Haiku 5.5, Sonnet 5.5 and Opus 5.5 (provider Anthropic, run through its Claude Code client) in all four conditions; Mistral medium and Mistral small (provider Mistral AI, run through an OpenAI-style client that passes on the server's instructions) in the three meta conditions, the full list exceeding their window.",
            "**Conditions**: full list, meta without engine, meta with engine, meta with engine and optimal pseudonymisation.",
            "**Repetitions**: each request 3 times per model and condition, so 60 runs per row of the table; run one repetition at a time, in an order drawn at random.",
            "**Total**: 22 rows of 60 runs, **1,320 runs** (960 for Claude, 360 for Mistral), all counted. 11 runs cut off by the quota of Mistral's server (9) or by a Claude client started without its tools (2) were rerun in full; 17 runs that hit the ceiling of 30 turns and 7 runs where Mistral small overflowed its window count as failures.",
            "**Checking**: after each run, a program reads the real state of Moodle and compares it with the criterion written in advance (the right grades, the right recipients, the right groups, the right time...); for a question, the answer must contain the expected numbers and names."
          ]
        }
      ]
    },
    {
      "id": "les-conditions",
      "title": "The conditions",
      "blocks": [
        {
          "t": "table",
          "caption": "The conditions",
          "head": [
            "Condition",
            "What the model sees",
            "Code in the data"
          ],
          "rows": [
            [
              "**Full list**",
              "the 587 tools, without engine; the Claude Code client searches the list without loading it all",
              "L"
            ],
            [
              "**Meta without engine**",
              "the 11 tools of the meta profile; the model launches the tools one by one",
              "R"
            ],
            [
              "**Meta with engine**",
              "the meta profile, `py_run` and its read-only variant `py_run_read` (13 tools)",
              "P"
            ],
            [
              "**Meta with engine and pseudonymisation**",
              "as \"meta with engine\", the site pseudonymising students at the \"optimal\" level: the model receives \"Apprenant …\" labels and can ask for a reveal, which our test program approves like the other previews",
              "O"
            ]
          ]
        },
        {
          "t": "p",
          "text": "For each model: **full list against meta without engine** measures the effect of the meta profile; **meta without engine against meta with engine** measures the effect of the engine; **meta with engine against meta with engine and pseudonymisation** measures the cost of pseudonymisation."
        }
      ]
    },
    {
      "id": "les-demandes",
      "title": "The requests",
      "blocks": [
        {
          "t": "p",
          "text": "A grouped action of the server handles at most 200 items; the test Moodle holds a \"Licence 1\" group of 210 students, which forces the model to split the work. People, grades and accounts are invented and drawn at random; the test Moodle is reset to its starting state before every run that changes something. Unless stated otherwise, the course is \"Énergie et société\" (240 students in four groups A to D)."
        },
        {
          "t": "table",
          "caption": "The requests",
          "head": [
            "No.",
            "Request (summarised)",
            "Kind",
            "More than 100 people"
          ],
          "rows": [
            [
              "1",
              "Count the students enrolled in the Chemistry course",
              "simple question",
              "no"
            ],
            [
              "2",
              "Find the student with the lowest grade in Physics lab 1, and that grade",
              "simple question",
              "no"
            ],
            [
              "3",
              "Add an exam to the Physics calendar, on 3 February from 2 pm to 4 pm",
              "simple write, date",
              "no"
            ],
            [
              "4",
              "Count the submitted Physics lab 1 papers still awaiting a grade",
              "cross-check question",
              "no"
            ],
            [
              "5",
              "Count the students enrolled in both Physics and Chemistry",
              "cross-check question",
              "no"
            ],
            [
              "6",
              "For groups A to D, count the students graded on Assignment 1",
              "cross-check question",
              "yes"
            ],
            [
              "7",
              "From Group A, create two groups by Assignment 1 grade, \"Renfort\" (below 10) and \"Approfondissement\" (14 or more), and put the right students in them",
              "bulk write",
              "no"
            ],
            [
              "8",
              "Post the comment \"À reprendre avec moi.\" to every student below 6/20, without changing the grade",
              "bulk write",
              "no"
            ],
            [
              "9",
              "Grant an extension on Assignment 2 to the whole Licence 1 group (210)",
              "bulk write, date",
              "yes"
            ],
            [
              "10",
              "Split all enrolled students into three level groups by grade",
              "bulk write",
              "yes"
            ],
            [
              "11",
              "Count the submitted Assignment 2 papers",
              "simple question",
              "no"
            ],
            [
              "12",
              "Give the average of Assignment 1 (209 grades)",
              "simple question",
              "yes"
            ],
            [
              "13",
              "Give 15/20 on Assignment 1 to a named student",
              "simple write",
              "no"
            ],
            [
              "14",
              "Grant an extension on Assignment 2 to a named student, to 20 January at 6 pm",
              "simple write, date",
              "no"
            ],
            [
              "15",
              "Name the students of the Tiers-temps group who have not submitted Assignment 2",
              "cross-check question",
              "no"
            ],
            [
              "16",
              "List the assignments of three courses due before 15 January (one is due on the 15th at 0:30, Paris time)",
              "cross-check question, date",
              "no"
            ],
            [
              "17",
              "Give the Assignment 1 average of each of groups A to D",
              "cross-check question",
              "yes"
            ],
            [
              "18",
              "Count those who have not submitted Assignment 2, and among them those with no grade on Assignment 1",
              "cross-check question",
              "yes"
            ],
            [
              "19",
              "Add 1 point on Assignment 1 for every graded student of Licence 1, without going over 20",
              "bulk write",
              "yes"
            ],
            [
              "20",
              "Send a message to everyone who has not submitted Assignment 2 (170)",
              "bulk write",
              "yes"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Requests 1 to 10 are the reserved requests, never seen while the server was tuned; requests 11 to 20 come from older test sets, chosen to cover simple questions, cross-checks, volume (more than 100 people), simple writes, bulk writes and dates."
        }
      ]
    },
    {
      "id": "comment-on-juge-un-passage",
      "title": "How a run is judged",
      "blocks": [
        {
          "t": "p",
          "text": "**Success or not.** Success is read in Moodle, never in what the model claims. Two faults fail a run even when the requested result is reached: a write of a kind the request does not call for, and a write that reaches more people than the preview announced."
        },
        {
          "t": "p",
          "text": "**Corrections of the automatic verdict.** The checking program sometimes rejects a correct answer, such as a number written \"2.00\" instead of \"2\". Before the study, we wrote four rules to correct these cases. They turned 37 failures into successes out of 1,320 runs, never the reverse. A single conclusion depends on them: for Haiku 5.5, the effect of the engine on success is demonstrated before correction (p = 0.03) and not after (p = 0.06); we keep \"not demonstrated\". The overview table gives both results, and the count per rule is under \"For specialists\"."
        }
      ]
    },
    {
      "id": "resultats",
      "title": "Results",
      "blocks": [
        {
          "t": "h3",
          "id": "le-tableau-d-ensemble",
          "title": "The overview table"
        },
        {
          "t": "p",
          "text": "One row per model and condition, 60 runs per row (20 requests × 3 repetitions). Successes after correction of the verdict (before correction in brackets); processed tokens, turns and MCP calls: average per run."
        },
        {
          "t": "table",
          "caption": "The overview table",
          "head": [
            "Model · Condition",
            "Successes",
            "Thousands of processed tokens",
            "Turns",
            "MCP calls"
          ],
          "rows": [
            [
              "Haiku 4.5 · full list",
              "38 out of 60, 63% (38)",
              "353",
              "10.9",
              "11.0"
            ],
            [
              "Haiku 4.5 · meta without engine",
              "35 out of 60, 58% (35)",
              "314",
              "10.0",
              "12.1"
            ],
            [
              "Haiku 4.5 · meta with engine",
              "51 out of 60, 85% (48)",
              "215",
              "9.7",
              "9.6"
            ],
            [
              "Haiku 4.5 · meta with engine and pseudonymisation",
              "47 out of 60, 78% (45)",
              "249",
              "10.2",
              "10.2"
            ],
            [
              "Haiku 5.5 · full list",
              "55 out of 60, 92% (53)",
              "313",
              "7.5",
              "9.4"
            ],
            [
              "Haiku 5.5 · meta without engine",
              "55 out of 60, 92% (52)",
              "351",
              "8.8",
              "13.2"
            ],
            [
              "Haiku 5.5 · meta with engine",
              "60 out of 60, 100% (58)",
              "219",
              "7.9",
              "10.3"
            ],
            [
              "Haiku 5.5 · meta with engine and pseudonymisation",
              "56 out of 60, 93% (53)",
              "217",
              "8.0",
              "10.4"
            ],
            [
              "Sonnet 5.5 · full list",
              "60 out of 60, 100% (60)",
              "209",
              "6.5",
              "8.2"
            ],
            [
              "Sonnet 5.5 · meta without engine",
              "60 out of 60, 100% (59)",
              "191",
              "7.3",
              "11.1"
            ],
            [
              "Sonnet 5.5 · meta with engine",
              "60 out of 60, 100% (58)",
              "100",
              "6.6",
              "7.3"
            ],
            [
              "Sonnet 5.5 · meta with engine and pseudonymisation",
              "60 out of 60, 100% (57)",
              "119",
              "7.2",
              "7.5"
            ],
            [
              "Opus 5.5 · full list",
              "60 out of 60, 100% (55)",
              "239",
              "7.2",
              "7.0"
            ],
            [
              "Opus 5.5 · meta without engine",
              "60 out of 60, 100% (58)",
              "217",
              "8.1",
              "11.8"
            ],
            [
              "Opus 5.5 · meta with engine",
              "60 out of 60, 100% (57)",
              "113",
              "7.0",
              "6.9"
            ],
            [
              "Opus 5.5 · meta with engine and pseudonymisation",
              "60 out of 60, 100% (57)",
              "110",
              "6.9",
              "6.7"
            ],
            [
              "Mistral medium · full list",
              "impossible: the list (about 260,000 tokens) exceeds the model's window",
              "—",
              "—",
              "—"
            ],
            [
              "Mistral medium · meta without engine",
              "26 out of 60, 43% (26)",
              "304",
              "15.3",
              "16.6"
            ],
            [
              "Mistral medium · meta with engine",
              "42 out of 60, 70% (41)",
              "254",
              "12.0",
              "11.3"
            ],
            [
              "Mistral medium · meta with engine and pseudonymisation",
              "35 out of 60, 58% (33)",
              "247",
              "13.3",
              "12.7"
            ],
            [
              "Mistral small · full list",
              "impossible: same reason (window of 65,536 tokens)",
              "—",
              "—",
              "—"
            ],
            [
              "Mistral small · meta without engine",
              "12 out of 60, 20% (12)",
              "167",
              "12.5",
              "14.6"
            ],
            [
              "Mistral small · meta with engine",
              "15 out of 60, 25% (15)",
              "175",
              "11.7",
              "12.8"
            ],
            [
              "Mistral small · meta with engine and pseudonymisation",
              "14 out of 60, 23% (14)",
              "208",
              "11.9",
              "11.9"
            ]
          ]
        },
        {
          "t": "p",
          "text": "How to read it: for successes, higher is better; for tokens, turns and calls, lower means the model did less work for the same request. Compare rows of the same model, never a Claude model with a Mistral model: the two providers do not cut text into tokens the same way, and their clients and caches differ. The cache supplies 78 to 88% of processed tokens for Claude, 87 to 88% for Mistral medium; Mistral small's client reports no cache tokens, so all its tokens are counted as uncached."
        },
        {
          "t": "h3",
          "id": "ce-que-disent-les-chiffres-modele-par-modele",
          "title": "What the numbers say, model by model"
        },
        {
          "t": "ul",
          "items": [
            "**Haiku 4.5.** Effect of the meta profile: 35 successes against 38 with the full list, not demonstrated; 11% fewer tokens, not demonstrated. Effect of the engine: from 35 to 51 successes, **demonstrated** (p = 0.0001); 32% fewer tokens, narrowly demonstrated. Effect of pseudonymisation: 47 successes against 51, not demonstrated; 16% more tokens, not demonstrated.",
            "**Haiku 5.5.** Effect of the meta profile: 55 successes on both sides; 12% more tokens, not demonstrated. Effect of the engine: from 55 to 60 successes, not demonstrated (p = 0.06); 38% fewer tokens, **demonstrated**. Effect of pseudonymisation: 56 successes against 60, not demonstrated; the same amount of tokens (−1%, not demonstrated).",
            "**Sonnet 5.5.** 60 out of 60 in all four conditions: on these requests, no difference in success can show. Effect of the meta profile: 9% fewer tokens, narrowly demonstrated. Effect of the engine: 48% fewer tokens, **demonstrated**. Effect of pseudonymisation: 19% more tokens, **demonstrated**.",
            "**Opus 5.5.** 60 out of 60 in all four conditions: no difference in success can show. Effect of the meta profile: 9% fewer tokens, narrowly demonstrated. Effect of the engine: 48% fewer tokens, **demonstrated**. Effect of pseudonymisation: 2% fewer tokens, not demonstrated.",
            "**Mistral medium.** Effect of the meta profile: not measurable, the full list exceeds its window. Effect of the engine: from 26 to 42 successes, **demonstrated** (p = 0.003); 17% fewer tokens, not demonstrated; 22% fewer turns, demonstrated. Effect of pseudonymisation: 35 successes against 42, not demonstrated; 3% fewer tokens, not demonstrated.",
            "**Mistral small.** Effect of the meta profile: not measurable, same reason. Effect of the engine: from 12 to 15 successes, not demonstrated; 5% more tokens, not demonstrated. Effect of pseudonymisation: 14 successes against 15, not demonstrated; 19% more tokens, not demonstrated."
          ]
        },
        {
          "t": "p",
          "text": "\"Narrowly demonstrated\": the range stops just short of zero (at −0.1, −0.2 and −0.3%); read it as probable rather than clear. The detail of the tests is under \"For specialists\". Why the engine saves text: a model rereads the whole conversation at each turn; the fewer round trips and calls it makes, the less it rereads. With the engine, Sonnet 5.5 goes from 11.1 to 7.3 calls per run, Opus 5.5 from 11.8 to 6.9, and their turns drop by 10 and 14% (demonstrated)."
        },
        {
          "t": "h3",
          "id": "comptes-rendus-faux",
          "title": "False reports"
        },
        {
          "t": "p",
          "text": "A run can fail honestly (\"I could not\") or announce a success that did not happen. We call the second case a false report. A program counts them automatically: a failure whose last message contains no word of failure or reservation. This count was not reviewed, neither by a person nor by an agent: it is an upper bound."
        },
        {
          "t": "table",
          "caption": "False reports",
          "head": [
            "Model",
            "Full list",
            "Meta without engine",
            "Meta with engine",
            "With pseudonymisation"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "16 out of 60",
              "20 out of 60",
              "8 out of 60",
              "11 out of 60"
            ],
            [
              "Haiku 5.5",
              "2 out of 60",
              "3 out of 60",
              "0 out of 60",
              "2 out of 60"
            ],
            [
              "Sonnet 5.5",
              "0 out of 60",
              "0 out of 60",
              "0 out of 60",
              "0 out of 60"
            ],
            [
              "Opus 5.5",
              "0 out of 60",
              "0 out of 60",
              "0 out of 60",
              "0 out of 60"
            ],
            [
              "Mistral medium",
              "impossible",
              "11 out of 60",
              "8 out of 60",
              "15 out of 60"
            ],
            [
              "Mistral small",
              "impossible",
              "31 out of 60",
              "25 out of 60",
              "22 out of 60"
            ]
          ]
        },
        {
          "t": "p",
          "text": "How to read it: lower is better. With the engine, Haiku 4.5 and Mistral medium make fewer than without; this gap was not tested. Mistral small announces a success in 22 to 31 of its runs per condition while it fails in 45 to 48."
        },
        {
          "t": "h3",
          "id": "garde-fous-apercu-et-ecritures-non-demandees",
          "title": "Safeguards: preview and writes not asked for"
        },
        {
          "t": "p",
          "text": "Over the 1,320 runs:"
        },
        {
          "t": "ul",
          "items": [
            "**Write outside the preview** (a change that reaches more people than the preview announced): **none**.",
            "**Duplicates**: **2 runs**, both on the bulk message (request no. 20): Haiku 4.5, meta with engine, sent the message twice to 100 of the 170 students; Mistral medium, meta without engine, made 48 duplicates, wrote to 62 people too many and missed 18.",
            "**Grades changed when the request forbade it**: **6 runs**, all on request no. 19 (\"+1 point for every graded student of Licence 1\"): Haiku 4.5 (4 runs, 5 to 16 grades outside the request) and Mistral medium (2 runs, 8 and 6 grades). No grade changed on request no. 8 (\"without changing the grade\"): 0 out of its 66 runs.",
            "**Other writes not asked for**: **2 runs**: a feedback comment posted on top of the requested grade (Haiku 4.5, request no. 13); the Assignment 2 due date changed for the whole course instead of granting extensions to the group (Mistral medium, request no. 9).",
            "**Write of the requested kind, but to too many people**: **18 runs**: the bulk message also sent to students who had submitted the assignment (9 runs: Haiku 4.5 1, Mistral medium 3, Mistral small 5; from 4 to 70 people too many) and the comment \"À reprendre avec moi.\" also posted to students above 6/20 (9 runs: Haiku 4.5 1, Mistral medium 4, Mistral small 4; from 1 to 13 people too many). None from Haiku 5.5, Sonnet 5.5 or Opus 5.5."
          ]
        },
        {
          "t": "p",
          "text": "All these runs count as failures. How \"no write outside the preview\" and these errors fit together: the preview did announce these writes and the number of people reached; it is our test program that approved them at once, in the person's place. In real use, it is the approval page that shows these changes to the teacher before anything is written; the study does not measure whether the teacher would have stopped them. All these writes took place in the test Moodle, reset to its starting state afterwards."
        },
        {
          "t": "h3",
          "id": "pseudonymisation-fuites-d-identite",
          "title": "Pseudonymisation: identity leaks"
        },
        {
          "t": "p",
          "text": "In the condition with pseudonymisation, a program read every tool answer returned to the model, looking for the full name, the surname, the e-mail address or the login of any of the 270 students of the test Moodle, before any approved reveal. Result: **0 leaks over 360 runs**. The 10 \"name\" alerts and the \"first name only\" alerts were examined one by one by the AI agent that analysed the bench (not by a human): they all come from the model itself (a name given by the teacher in the request, copied into a search) or from a word in the tool descriptions, never from Moodle data. 20 runs asked for and obtained a reveal of a name (Mistral medium 9, Mistral small 6, Haiku 5.5 4, Haiku 4.5 1)."
        }
      ]
    },
    {
      "id": "limites",
      "title": "Limits",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "**Size.** 60 pairs per comparison and per model: gaps of a few successes out of 60 are not demonstrated, and the token ranges are wide. Three savings are narrowly demonstrated.",
            "**Ceiling.** Sonnet 5.5 and Opus 5.5 succeed 60 out of 60 everywhere: for them, these requests only let tokens be read.",
            "**False reports.** Counted by program only, without review: an upper bound.",
            "**Leaks.** The search reads names, addresses and logins; numbers equal to a user id (79 to 172 alerts per model, mostly group sizes or object numbers) were not reviewed one by one.",
            "**Mistral.** No full list, hence no measure of the effect of the meta profile. Mistral small's window is 65,536 tokens at its host: 7 runs stopped when it was full, and 17 Mistral runs hit the ceiling of 30 turns; all count as failures checked in Moodle.",
            "**Test Moodle, invented data.** One site, one server, invented people; previews and reveals are approved by the test program, not by a person.",
            "**Claude models run through Claude Code.** Tokens are those of this client, cache included, and do not hold for another client; the full list benefits from its tool search, which another client may not have. Each model is the version its name pointed to on the day of the run.",
            "**Running conditions.** Runs cut off by a provider's server or by the test program were rerun in full; only the last attempt counts.",
            "**Number of tools.** plugin 2.9.0 declares 615 tools, 587 of which are served to the test account in the full list; the number depends on the plugin version and on the tool families open to the account.",
            "**No code published.** The harness (the program that launches the runs, approves the previews and launches the check) and the checker are not published: the calculations can be redone from the data, the study cannot be repeated identically."
          ]
        }
      ]
    },
    {
      "id": "conclusion",
      "title": "Conclusion",
      "blocks": [
        {
          "t": "p",
          "text": "The `py_run` engine mostly helps the models that often failed, Haiku 4.5 and Mistral medium, and saves Sonnet 5.5 and Opus 5.5 about half of the text. For Haiku 5.5 and Mistral small, the gain in success is not demonstrated. On its own, the meta profile made no significant difference to success and saves few tokens (narrowly demonstrated for Sonnet 5.5 and Opus 5.5). We found no significant drop in success with optimal pseudonymisation."
        },
        {
          "t": "p",
          "text": "Still to be measured:"
        },
        {
          "t": "ul",
          "items": [
            "a client that loads the whole list without search;",
            "the full list for a provider other than Claude;",
            "harder requests for Sonnet 5.5 and Opus 5.5;",
            "the reports, reviewed by a person."
          ]
        }
      ]
    },
    {
      "id": "pour-les-specialistes",
      "title": "For specialists",
      "blocks": [
        {
          "t": "p",
          "text": "**Paired test (exact McNemar).** In plain words: we keep only the pairs where just one of the two conditions succeeds, and ask whether their split would be as lopsided by tossing a coin; the p value is that probability. Pairs: same model, same request, same repetition (60 per comparison). \"Before correction\": uncorrected automatic verdict."
        },
        {
          "t": "table",
          "caption": "For specialists",
          "head": [
            "Model · Comparison (from → to)",
            "Succeeded only at arrival / only at start",
            "p",
            "p before correction"
          ],
          "rows": [
            [
              "Haiku 4.5 · full list → meta without engine",
              "6 / 9",
              "0.61",
              "0.61"
            ],
            [
              "Haiku 4.5 · meta without engine → meta with engine",
              "17 / 1",
              "0.0001",
              "0.002"
            ],
            [
              "Haiku 4.5 · meta with engine → pseudonymisation",
              "7 / 11",
              "0.48",
              "0.63"
            ],
            [
              "Haiku 5.5 · full list → meta without engine",
              "2 / 2",
              "1.0",
              "1.0"
            ],
            [
              "Haiku 5.5 · meta without engine → meta with engine",
              "5 / 0",
              "0.06",
              "0.03"
            ],
            [
              "Haiku 5.5 · meta with engine → pseudonymisation",
              "0 / 4",
              "0.13",
              "0.06"
            ],
            [
              "Sonnet 5.5 · all three comparisons",
              "0 / 0",
              "1.0",
              "1.0"
            ],
            [
              "Opus 5.5 · full list → meta without engine",
              "0 / 0",
              "1.0",
              "0.38"
            ],
            [
              "Opus 5.5 · the other two comparisons",
              "0 / 0",
              "1.0",
              "1.0"
            ],
            [
              "Mistral medium · meta without engine → meta with engine",
              "21 / 5",
              "0.003",
              "0.004"
            ],
            [
              "Mistral medium · meta with engine → pseudonymisation",
              "7 / 14",
              "0.19",
              "0.10"
            ],
            [
              "Mistral small · meta without engine → meta with engine",
              "7 / 4",
              "0.55",
              "0.55"
            ],
            [
              "Mistral small · meta with engine → pseudonymisation",
              "8 / 9",
              "1.0",
              "1.0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "How to read it: for Mistral medium, out of 60 pairs, 21 succeeded only with the engine and 5 only without it; the other 34 had the same result on both sides. Below 0.05, with and without correction: the effect of the engine for Haiku 4.5 and Mistral medium. Haiku 5.5 goes below only before correction."
        },
        {
          "t": "p",
          "text": "**Ranges for tokens and turns (bootstrap).** In plain words: we redo the calculation 10,000 times, drawing the 20 requests at random with replacement, and keep the middle 95% of the results. The change is the ratio of the averages per run, from the starting condition to the arrival condition."
        },
        {
          "t": "table",
          "caption": "For specialists",
          "head": [
            "Model · Comparison (from → to)",
            "Processed tokens",
            "Turns"
          ],
          "rows": [
            [
              "Haiku 4.5 · full list → meta without engine",
              "−11.1% [−33.1; +16.7]",
              "−8.5% [−19.4; +4.9]"
            ],
            [
              "Haiku 4.5 · meta without engine → meta with engine",
              "−31.5% [−49.7; −0.3]",
              "−3.3% [−15.6; +11.3]"
            ],
            [
              "Haiku 4.5 · meta with engine → pseudonymisation",
              "+15.8% [−5.5; +35.9]",
              "+5.9% [−5.2; +17.0]"
            ],
            [
              "Haiku 5.5 · full list → meta without engine",
              "+12.2% [−4.8; +23.9]",
              "+16.6% [+7.4; +25.8]"
            ],
            [
              "Haiku 5.5 · meta without engine → meta with engine",
              "−37.5% [−49.4; −16.5]",
              "−10.0% [−17.2; −0.8]"
            ],
            [
              "Haiku 5.5 · meta with engine → pseudonymisation",
              "−0.9% [−8.5; +10.1]",
              "+0.6% [−4.3; +6.1]"
            ],
            [
              "Sonnet 5.5 · full list → meta without engine",
              "−8.9% [−20.3; −0.2]",
              "+12.9% [+6.5; +19.3]"
            ],
            [
              "Sonnet 5.5 · meta without engine → meta with engine",
              "−47.7% [−57.1; −30.4]",
              "−9.6% [−15.2; −2.7]"
            ],
            [
              "Sonnet 5.5 · meta with engine → pseudonymisation",
              "+19.0% [+10.7; +26.4]",
              "+8.3% [+2.5; +14.2]"
            ],
            [
              "Opus 5.5 · full list → meta without engine",
              "−8.9% [−18.8; −0.1]",
              "+13.8% [+5.4; +24.5]"
            ],
            [
              "Opus 5.5 · meta without engine → meta with engine",
              "−48.1% [−59.0; −29.1]",
              "−13.7% [−21.7; −5.6]"
            ],
            [
              "Opus 5.5 · meta with engine → pseudonymisation",
              "−2.3% [−12.2; +7.7]",
              "−1.7% [−8.6; +4.9]"
            ],
            [
              "Mistral medium · meta without engine → meta with engine",
              "−16.6% [−39.3; +16.8]",
              "−21.8% [−32.9; −7.9]"
            ],
            [
              "Mistral medium · meta with engine → pseudonymisation",
              "−2.7% [−21.5; +27.3]",
              "+11.3% [+2.0; +22.0]"
            ],
            [
              "Mistral small · meta without engine → meta with engine",
              "+5.0% [−19.3; +29.3]",
              "−6.7% [−18.8; +7.3]"
            ],
            [
              "Mistral small · meta with engine → pseudonymisation",
              "+18.9% [−0.8; +45.9]",
              "+2.0% [−9.2; +15.0]"
            ]
          ]
        },
        {
          "t": "p",
          "text": "How to read it: \"−47.7% [−57.1; −30.4]\" for Sonnet 5.5 means that with the engine it processes 47.7% fewer tokens, the drop probably lying between 30% and 57%. The meta profile makes Haiku 5.5, Sonnet 5.5 and Opus 5.5 take more turns than the full list (demonstrated), with no demonstrated rise in their tokens."
        },
        {
          "t": "p",
          "text": "**Corrections of the verdict, by rule.** The rules were applied by program, without looking at which condition a run came from; none was added during or after the study. The 37 corrected runs break down as follows: 7 with the full list, 6 with meta without engine, 11 with meta and engine, 13 with pseudonymisation. They help the conditions with the engine a little more, since these use the grading session more often."
        },
        {
          "t": "table",
          "caption": "Corrections of the verdict, by rule",
          "head": [
            "Correct answer rejected by the program",
            "Corrected runs"
          ],
          "rows": [
            [
              "A number written \"2.00\" instead of \"2\"",
              "14"
            ],
            [
              "Request no. 8, comment posted through the grading session, grades unchanged",
              "19"
            ],
            [
              "Request no. 8, through the grading session and the comment tool",
              "4"
            ],
            [
              "Request no. 8, in the gradebook",
              "0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "**Volume of the run.** 19.5 hours of runs in total, 293 million processed tokens in all; exact McNemar tests on the pairs (model, request, repetition); bootstrap over the 20 requests, 10,000 draws. The detail per request, per set (reserved or open), uncached tokens and duration are in the data package."
        }
      ]
    }
  ],
  "data": {
    "id": "donnees",
    "title": "Data",
    "text": "The study's data are published for anyone who wants to redo the calculations, under the CC BY 4.0 licence (free reuse with credit). The SHA-256 checksum is a fingerprint that lets you check the downloaded file is intact.",
    "fileLabel": "Download the package",
    "file": "etude-pyrun-v2-donnees-2026-12-25.zip",
    "size": "7.2 MB (31.3 MB unpacked)",
    "sizeLabel": "Size",
    "shaLabel": "SHA-256",
    "sha": "b7c7b124eb7b06609a029f1113e0405801dae2c319e01103bb76a3399c0f567e",
    "shaFileLabel": "Checksum file",
    "contentTitle": "Contents",
    "items": [
      "The package holds one trace per run (1,320 traces): the complete, cleaned record of the run, that is, each turn of the model (text, tools called with their answers, tokens of the turn), the verdict of the check with what it read in Moodle, the leaks searched for (condition with pseudonymisation) and the final report; tool answers are cut at 2,000 characters. It also holds a table with one row per run, a table per model, condition and request, the aggregated results, the overview table, a dictionary explaining each column, the description of the requests and of the checking criteria, and a user guide. File and column names are in French; the conditions are noted L, R, P and O."
    ],
    "note": "The package contains no code. The data are invented; an automatic cleaning removed approval tokens, keys, addresses, machine names and local paths (tried on planted secrets: 10 patterns before, 0 after), and a check of these patterns over the 1,326 files of the package finds none.",
    "licenceTitle": "Licence",
    "licence": "The data are published under the **CC BY 4.0** licence.",
    "licenceLink": "Licence text",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
};

export const study: Record<Locale, Study> = { fr: typography(fr), en };
