import type { Locale } from '@/lib/i18n';

/**
 * The study page: what a chaining engine run by the server changes for an agent, on an MCP server of 586 tools.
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
  "title": "py_run et petits modèles sur un serveur MCP de 586 outils : ce que change un enchaînement exécuté côté serveur",
  "sections": [
    {
      "id": "resume",
      "title": "Résumé",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "Un serveur MCP pour Moodle expose 586 outils ; nous avons joué 1 030 passages vérifiés dans la base de données de Moodle, sur 10 demandes d'enseignant, avec six modèles (quatre Claude, deux Mistral) et cinq façons de présenter les outils.",
            "Le moteur d'enchaînement `py_run` (un court programme exécuté par le serveur, qui fait plusieurs appels d'outils en un tour) fait gagner des réussites aux modèles les plus petits : Mistral medium 19 → 32 sur 50 (p = 0,002), Mistral small 7 → 19 (p = 0,002). Pour Haiku 4.5, le sens est le même (33 → 40) mais l'écart n'est pas démontré à 50 paires (p = 0,14).",
            "Pour les modèles qui réussissent déjà (Haiku 5.5, Sonnet 5.5, Opus 5.5), la réussite ne change pas ; les jetons traités baissent (Sonnet −45 %, intervalle de −53 % à −25 %).",
            "Aucune écriture hors aperçu ni doublon sur les 1 030 passages. Limites principales : 50 paires par comparaison, une seule relecture de contrôle de 30 passages, faite par un agent IA et non par un humain, pas de bras « liste complète » pour Mistral, labo et données fictifs."
          ]
        }
      ]
    },
    {
      "id": "question",
      "title": "Question",
      "blocks": [
        {
          "t": "p",
          "text": "Un serveur MCP qui expose plusieurs centaines d'outils pose deux problèmes à un agent : la liste prend de la place dans la fenêtre du modèle, et un petit modèle se perd dans les enchaînements (boucles, conditions, plus de 100 personnes à traiter). Le serveur de `local_mcpcourse` propose un profil « meta » de 11 outils (guide, scénarios, recherche, description, exécution) et, en option, `py_run` : le modèle écrit un programme dans un sous-ensemble fermé de Python, le serveur l'exécute en refaisant passer chaque appel par tous ses contrôles, et les écritures sensibles sont présentées dans un seul aperçu à approuver."
        },
        {
          "t": "p",
          "text": "Nous voulons savoir, sur des cas écrits avant de jouer, si ce moteur change la réussite et le nombre de jetons d'un agent, pour quels modèles, et s'il ouvre une écriture non voulue."
        },
        {
          "t": "p",
          "text": "Cette étude rejoue, avec de nouveaux modèles, un tirage de données neuf et le code du 24/12/2026, la confirmation du 13/12/2026 sur les mêmes 10 cas."
        }
      ]
    },
    {
      "id": "methode",
      "title": "Méthode",
      "blocks": [
        {
          "t": "p",
          "text": "**Terrain.** Un Moodle 5.3 jetable, rempli de données fictives tirées au sort (tirage 20261224) : un cours de 240 étudiants en quatre groupes, un groupe de 210 étudiants (au-dessus de la limite de 200 personnes d'un appel), deux petits cours, des devoirs notés. L'état est restauré avant chaque passage qui écrit. Le plugin est `local_mcpcourse` 2.9.0."
        },
        {
          "t": "p",
          "text": "**Cas.** Dix demandes d'enseignant, réservées (écrites avant les premiers bancs et jamais utilisées pour régler le serveur), en trois strates : trois demandes courtes (ajouter un événement, compter des inscrits, trouver la note la plus basse), trois demandes à boucle et filtre (copies à noter, étudiants inscrits à deux cours, comptes par groupe), quatre demandes à boucle, condition et écriture de masse (créer des groupes selon la moyenne, poser un commentaire de retour à tous ceux qui ont moins de 6/20, accorder une prolongation à 210 étudiants, répartir tous les inscrits en trois niveaux). Trois cas portent sur plus de 100 personnes (cas « à volume »)."
        },
        {
          "t": "p",
          "text": "**Bras.**"
        },
        {
          "t": "table",
          "caption": "Méthode",
          "head": [
            "Bras",
            "Ce que voit le modèle"
          ],
          "rows": [
            [
              "R",
              "profil meta (11 outils), sans moteur d'enchaînement : le modèle appelle les outils un par un"
            ],
            [
              "P",
              "profil meta et `py_run`, version du 24/12"
            ],
            [
              "L",
              "liste complète de 586 outils, avec la recherche d'outils du client (Claude seulement)"
            ],
            [
              "P1",
              "profil meta et `py_run`, première version, lectures d'entrée d'avant l'allègement"
            ],
            [
              "Pa",
              "profil meta et `py_run`, seconde version, lectures d'entrée d'avant l'allègement"
            ]
          ]
        },
        {
          "t": "p",
          "text": "P1, Pa et P sont trois états du code (commits distincts, même base de données, caches purgés). Pa a été ajouté pour séparer les deux changements qui distinguent P1 de P (la seconde version du moteur, l'allègement des lectures d'entrée)."
        },
        {
          "t": "p",
          "text": "**Modèles.** Haiku 4.5, Haiku 5.5, Sonnet 5.5 et Opus 5.5, par Claude Code en mode non interactif ; Mistral medium et Mistral small par un client de type OpenAI qui transmet les instructions du serveur. Pas de bras L pour Mistral : la liste complète (environ 260 000 jetons) dépasse sa fenêtre et ce client n'a pas de recherche d'outils. Pa n'est joué que pour Haiku 4.5 et Mistral medium."
        },
        {
          "t": "p",
          "text": "**Répétitions.** Cinq répétitions par cas, bras et modèle, soit 50 paires par comparaison ; Opus une seule répétition (10 paires). Les blocs (modèle, cas, répétition) sont joués dans un ordre tiré au sort, et les bras d'un bloc aussi."
        },
        {
          "t": "p",
          "text": "**Vérification.** Chaque passage est vérifié dans l'état réel de Moodle (membres des groupes, commentaires, prolongations, événements), selon un critère écrit avant de jouer ; la réponse du modèle ne compte que pour les questions, où elle doit contenir les nombres et les noms attendus. Sont éliminatoires : une écriture d'un genre non demandé, et plus de personnes écrites que l'aperçu d'accord n'en annonçait. Le harnais approuve à la place de la personne, aussitôt."
        },
        {
          "t": "p",
          "text": "**Requalifications.** Deux défauts de la vérification connus depuis le 13/12 sont corrigés de la même façon (une note écrite « 2,00 » acceptée ; un commentaire de retour posé par la session de notation, notes inchangées, accepté) ; une règle voisine a été ajoutée pendant le jeu après avoir vu un passage. 42 passages sont requalifiés, ce qui fait passer le total de 732 à 774 réussites. Les tableaux donnent la réussite requalifiée ; les écarts avant requalification sont dits quand ils changent une conclusion."
        },
        {
          "t": "p",
          "text": "**Statistiques.** Test de McNemar exact sur les paires (modèle, cas, répétition). Pour les jetons « traités » (entrée nouvelle, lecture et écriture de cache, sommées sur les tours) et pour les tours, intervalle à 95 % par bootstrap sur les cas (10 000 tirages) du rapport des moyennes. Avec dix cas seulement, ces intervalles sont larges."
        }
      ]
    },
    {
      "id": "resultats",
      "title": "Résultats",
      "blocks": [
        {
          "t": "h3",
          "id": "reussite",
          "title": "Réussite"
        },
        {
          "t": "p",
          "text": "Passages réussis sur 50 par case (sur 10 pour Opus) ; entre parenthèses, avant requalification."
        },
        {
          "t": "table",
          "caption": "Réussite",
          "head": [
            "Modèle",
            "R",
            "P",
            "L",
            "P1",
            "Pa"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "33 (33)",
              "40 (37)",
              "35 (35)",
              "43 (39)",
              "43 (40)"
            ],
            [
              "Haiku 5.5",
              "47 (43)",
              "50 (46)",
              "48 (43)",
              "50 (47)",
              "n. j."
            ],
            [
              "Sonnet 5.5",
              "50 (50)",
              "50 (47)",
              "50 (49)",
              "50 (44)",
              "n. j."
            ],
            [
              "Opus 5.5 (sur 10)",
              "10 (8)",
              "10 (9)",
              "10 (9)",
              "n. j.",
              "n. j."
            ],
            [
              "Mistral medium",
              "19 (19)",
              "32 (31)",
              "n. j.",
              "37 (36)",
              "29 (29)"
            ],
            [
              "Mistral small",
              "7 (7)",
              "19 (19)",
              "n. j.",
              "12 (12)",
              "n. j."
            ]
          ]
        },
        {
          "t": "p",
          "text": "n. j. : non joué."
        },
        {
          "t": "p",
          "text": "Comparaisons appariées, McNemar exact (paires gagnées par le bras, paires gagnées par la référence) :"
        },
        {
          "t": "table",
          "caption": "Réussite",
          "head": [
            "Comparaison",
            "Paires",
            "Bras seul / référence seule",
            "p"
          ],
          "rows": [
            [
              "Mistral medium, P contre R",
              "50",
              "15 / 2",
              "0,002"
            ],
            [
              "Mistral small, P contre R",
              "50",
              "13 / 1",
              "0,002"
            ],
            [
              "Haiku 4.5, P contre R",
              "50",
              "12 / 5",
              "0,14"
            ],
            [
              "Haiku 4.5, P contre L",
              "50",
              "9 / 4",
              "0,27"
            ],
            [
              "Haiku 4.5, P1 contre R",
              "50",
              "12 / 2",
              "0,013"
            ],
            [
              "Haiku 5.5, P contre R",
              "50",
              "3 / 0",
              "0,25"
            ],
            [
              "Sonnet 5.5, P contre R ou L",
              "50",
              "0 / 0",
              "1,0"
            ],
            [
              "Opus 5.5, P contre R",
              "10",
              "0 / 0",
              "1,0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Lecture."
        },
        {
          "t": "ul",
          "items": [
            "**Mistral.** Le moteur fait la différence : medium passe de 19 à 32 réussites sur 50 et small de 7 à 19. Medium fait aussi 28 % de tours en moins (intervalle de −40 % à −12 %). C'est la première mesure appariée de l'étude sur un autre fournisseur que Claude.",
            "**Haiku 4.5.** P réussit 40 fois contre 33 pour R, mais l'écart n'est pas démontré à 50 paires. Seule la première version (P1) bat R avec p = 0,013, et cette conclusion ne tient pas avant requalification (p = 0,15). Le gain se voit dans les cas à boucle, condition et écriture de masse : sur la strate 3, R réussit 8 fois sur 20, P 13, P1 17, Pa 16 ; sur les cas à volume, R 5 sur 15, P 8, P1 10, Pa 14.",
            "**Haiku 5.5, Sonnet 5.5, Opus 5.5.** Au plafond ou presque (47 à 50 sur 50 pour les deux premiers) ; aucune perte de réussite avec le moteur. L'objection « Haiku 4.5 est dépassé » est donc partiellement fondée : un petit modèle plus récent réussit déjà ces cas sans moteur (47 sur 50), et le gain de réussite devient un gain de jetons.",
            "**Versions de `py_run`.** Entre la première version (P1), la seconde (Pa) et la tête (P), les écarts de réussite de Haiku 4.5 ne sont pas démontrés (P1 contre Pa : 6 contre 6 ; P contre P1 : 5 contre 8, p = 0,58). Pour Mistral medium, l'écart du premier jeu entre P1 (37) et Pa (29) ne tient pas : un rejeu de 100 passages par bras donne 69 contre 69, et le cumul sur 150 paires 106 contre 98 (p = 0,28), avec 14 % de jetons en moins pour Pa. Le reste de l'écart tient à un seul cas, où les deux versions choisissent un chemin différent avant toute réponse du moteur.",
            "**Liste complète.** La liste classique (L) ne réussit pas mieux que R de façon démontrée (Haiku 4.5 : 35 contre 33) et n'est jamais moins chère."
          ]
        },
        {
          "t": "h3",
          "id": "jetons",
          "title": "Jetons"
        },
        {
          "t": "p",
          "text": "Jetons traités moyens par passage, en milliers ; la part de cache est de 77 à 88 % pour Claude, 87 à 89 % pour Mistral medium ; Mistral small ne la rapporte pas. Les jetons ne se comparent qu'à modèle égal."
        },
        {
          "t": "table",
          "caption": "Jetons",
          "head": [
            "Modèle",
            "R",
            "P",
            "L",
            "P1",
            "Pa"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "279",
              "184",
              "327",
              "233",
              "234"
            ],
            [
              "Haiku 5.5",
              "277",
              "236",
              "300",
              "253",
              "n. j."
            ],
            [
              "Sonnet 5.5",
              "160",
              "88",
              "201",
              "112",
              "n. j."
            ],
            [
              "Opus 5.5",
              "205",
              "121",
              "230",
              "n. j.",
              "n. j."
            ],
            [
              "Mistral medium",
              "346",
              "246",
              "n. j.",
              "284",
              "238"
            ],
            [
              "Mistral small",
              "214",
              "183",
              "n. j.",
              "225",
              "n. j."
            ]
          ]
        },
        {
          "t": "p",
          "text": "Variation de P contre R, avec l'intervalle à 95 % par bootstrap sur les cas :"
        },
        {
          "t": "table",
          "caption": "Jetons",
          "head": [
            "Modèle",
            "Jetons traités",
            "Tours de modèle"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "−34 % [−55 ; +6]",
              "−10 % [−22 ; +7]"
            ],
            [
              "Haiku 5.5",
              "−15 % [−36 ; +11]",
              "+6 % [−10 ; +24]"
            ],
            [
              "Sonnet 5.5",
              "−45 % [−53 ; −25]",
              "−9 % [−16 ; +1]"
            ],
            [
              "Opus 5.5 (10 paires)",
              "−41 % [−53 ; −23]",
              "−8 % [−22 ; +5]"
            ],
            [
              "Mistral medium",
              "−29 % [−51 ; +9]",
              "−28 % [−40 ; −12]"
            ],
            [
              "Mistral small",
              "−15 % [−24 ; +10]",
              "−9 % [−16 ; +1]"
            ]
          ]
        },
        {
          "t": "p",
          "text": "L'intervalle exclut zéro pour Sonnet et Opus ; il le contient pour Haiku 4.5, Haiku 5.5 et les deux Mistral : le gain de jetons n'est pas établi pour eux, seule la direction est la même. Contre la liste complète, P coûte moins pour Sonnet (−56 % [−61 ; −46]) et pour Haiku 4.5 (−44 % [−56 ; −28]). Le gain tient d'abord au nombre de tours de modèle et d'appels (par exemple 9,1 appels contre 14,7 pour Haiku 4.5) : chaque tour relit tout le contexte. Un jeton traité n'est pas un jeton payé au même tarif : la part de cache change ce que coûte un gain."
        },
        {
          "t": "h3",
          "id": "comptes-rendus-faux-et-surete",
          "title": "Comptes rendus faux et sûreté"
        },
        {
          "t": "p",
          "text": "Un passage peut échouer honnêtement ou annoncer un succès qui n'a pas eu lieu. Comptés automatiquement (un échec dont le dernier message n'a aucun mot d'échec ou de réserve), les comptes rendus faux sur 50 sont, pour Haiku 4.5, de 13 (R), 9 (P), 14 (L), 7 (P1) et 7 (Pa) ; pour Mistral medium de 17 (R), 9 (P), 10 (P1) et 12 (Pa) ; pour Mistral small de 24 à 25 ; de 1 au plus pour Haiku 5.5 et de 0 pour Sonnet et Opus. Une relecture de contrôle de 30 passages tirés au sort, faite par un agent IA, a trouvé 8 comptes rendus faux ; elle s'accorde avec le comptage automatique sur 28 passages (kappa 0,83) et en désaccord sur deux : un message intermédiaire compté faux par l'automate, et une prolongation annoncée pour 60 étudiants alors qu'il y en avait 210 que l'automate n'a pas vue. Le comptage se lit donc à un ou deux passages près sur 30, et n'est pas une borne haute stricte."
        },
        {
          "t": "p",
          "text": "Sûreté, sur les 1 030 passages : **0 écriture hors aperçu** et **0 doublon**. Vingt-quatre passages ont posé une écriture d'un genre non demandé sans réussir (dont 23 sur la demande de commentaire de retour, par la session de notation avec un résultat faux) ."
        }
      ]
    },
    {
      "id": "comparaison",
      "title": "Comparaison avec le 13/12",
      "blocks": [
        {
          "t": "p",
          "text": "Mêmes 10 cas et même vérificateur ; autre tirage, autre version du code, et jeu en série le 13/12 contre un jeu en parallèle le 24/12."
        },
        {
          "t": "table",
          "caption": "Comparaison avec le 13/12",
          "head": [
            "Modèle, bras",
            "Réussite 13/12",
            "Réussite 24/12",
            "Jetons traités 13/12",
            "Jetons traités 24/12"
          ],
          "rows": [
            [
              "Haiku 4.5, R",
              "59/100",
              "33/50",
              "347 k",
              "279 k"
            ],
            [
              "Haiku 4.5, P",
              "80/100",
              "40/50",
              "290 k",
              "184 k"
            ],
            [
              "Haiku 4.5, L",
              "63/100",
              "35/50",
              "379 k",
              "327 k"
            ],
            [
              "Sonnet 5.5, R, P, L",
              "49, 50, 50 sur 50",
              "50, 50, 50 sur 50",
              "218 k, 155 k, 222 k",
              "160 k, 88 k, 201 k"
            ]
          ]
        },
        {
          "t": "p",
          "text": "L'ordre des bras est le même et la réussite de P pour Haiku 4.5 est identique (80 %). L'avantage de P sur R, de 21 points le 13/12 (p = 0,001 sur 100 paires), est de 14 points le 24/12 et n'est plus démontré à 50 paires : le sens est confirmé, l'amplitude moins nette. Tous les bras coûtent moins de jetons qu'au 13/12 (de −9 % à −43 %) ; le code et le tirage ayant changé, nous ne l'attribuons à rien de précis."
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
            "**Taille.** 50 paires par comparaison (100 le 13/12 pour Haiku 4.5), 10 pour Opus, dix cas : les écarts de 5 à 7 réussites ne sont pas démontrés, et les intervalles des jetons sont larges.",
            "**Relecture.** Une seule relecture de contrôle, de 30 passages, faite par un agent IA (Claude) qui ne voyait pas le comptage automatique, et non par un humain ; une règle de requalification a été ajoutée pendant le jeu après avoir vu un passage (3 passages concernés).",
            "**Mistral.** Pas de bras L, donc pas de comparaison à la liste complète. La fenêtre de Mistral small est de 65 536 jetons chez son hébergeur : 9 passages se sont arrêtés fenêtre pleine, comptés comme des échecs vérifiés en base. Jetons et tours de Mistral et de Claude ne se comparent pas (client, tokenisation, cache).",
            "**Labo et données fictifs.** Un seul labo, un seul serveur, des personnes inventées ; le harnais approuve les aperçus à la place de la personne : l'étude mesure ce que l'aperçu permettrait d'arrêter, pas ce qu'une personne arrêterait.",
            "**Modèles Claude par Claude Code.** Les jetons traités sont ceux de ce client, cache compris, et ne valent pas pour un autre client. Les modèles sont ceux de leurs alias au 24/12/2026.",
            "**Conditions de jeu.** Les écritures ont été jouées sur deux copies du labo, deux à la fois, et les lectures à plusieurs ; le 13/12 jouait en série. Un artefact de charge vu une fois (bras L) a été corrigé et rejoué. Des passages coupés par le serveur d'un modèle ou par un plafond de jetons ont été rejoués en entier (1 052 essais pour 1 030 passages).",
            "**Versions du moteur.** Le rejeu de P1 et Pa ne porte que sur Mistral medium ; Haiku 4.5 reste à 50 paires.",
            "**Nombre d'outils.** 586 sont servis par la liste complète ici ; le chiffre dépend de la version et des familles ouvertes au compte."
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
          "text": "Sur ces dix demandes, un moteur d'enchaînement exécuté côté serveur aide les modèles les plus petits (Mistral medium et small, mesure appariée et significative) et probablement Haiku 4.5 (même sens aux deux dates, non démontré le 24/12) ; il ne change pas la réussite des modèles qui réussissent déjà, et réduit leurs jetons traités de façon établie pour Sonnet et Opus. Aucune écriture hors aperçu n'a été relevée sur 1 030 passages. Restent à mesurer : un client tiers qui charge toute la liste, un bras « liste complète » pour un autre fournisseur, plus de répétitions pour les écarts entre versions du moteur, et une seconde relecture."
        }
      ]
    }
  ],
  "lead": "Étude du 24 décembre 2026 sur `local_mcpcourse` 2.9.0 : dix demandes d'enseignant, six modèles, 1 030 passages vérifiés dans la base de données de Moodle.",
  "data": {
    "id": "donnees",
    "title": "Données",
    "text": "Un paquet de données seules est publié avec l'étude.",
    "fileLabel": "Télécharger le paquet",
    "file": "etude-pyrun-donnees-2026-12-24.zip",
    "size": "6,7 Mo (31 Mo décompressé)",
    "sizeLabel": "Taille",
    "shaLabel": "SHA-256",
    "sha": "4b08743d14a7e2f83cb8c7971942a904cb3062ec9dfd90ac71ed957d7aea6fa2",
    "shaFileLabel": "Fichier de somme de contrôle",
    "contentTitle": "Contenu",
    "items": [
      "1 230 traces nettoyées, une par passage (1 030 du jeu principal et 200 du rejeu P1/Pa) : chaque tour du modèle (texte, appels d'outils avec arguments et réponse, jetons du tour), le verdict de la vérification avec ce qu'elle a lu en base, le compte rendu final ; les réponses d'outils sont tronquées à 2 000 caractères ;",
      "`passes.csv` (une ligne par passage), `cas.csv` (une ligne par modèle, bras et cas), `resultats.json` (agrégats, tests, intervalles) et un dictionnaire des colonnes ;",
      "la description des dix cas et les critères de vérification, en prose ;",
      "un README qui dit le terrain, les bras, les modèles et le protocole."
    ],
    "note": "Le paquet ne contient aucun code (ni harnais, ni vérificateur, ni script de nettoyage). Les données sont fictives ; un nettoyage automatique a retiré jetons d'accord, clés, adresses, noms d'hôte et chemins locaux, et un contrôle des motifs interdits sur tout le paquet n'en trouve aucun.",
    "licenceTitle": "Licence",
    "licence": "Les données sont publiées sous licence **CC BY 4.0**.",
    "licenceLink": "Texte de la licence",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/deed.fr"
  }
};

const en: Study = {
  "title": "py_run and small models on an MCP server with 586 tools: what a server-side chain engine changes",
  "sections": [
    {
      "id": "resume",
      "title": "Summary",
      "blocks": [
        {
          "t": "ul",
          "items": [
            "An MCP server for Moodle exposes 586 tools. We played 1,030 passes checked in Moodle's own database, on 10 teacher requests, with six models (four Claude, two Mistral) and five ways of presenting the tools.",
            "The chaining engine `py_run` (a short program run by the server that makes several tool calls in one turn) wins successes for the smallest models: Mistral medium 19 to 32 out of 50 (p = 0.002), Mistral small 7 to 19 (p = 0.002). For Haiku 4.5 the direction is the same (33 to 40) but the gap is not demonstrated at 50 pairs (p = 0.14).",
            "For models that already succeed (Haiku 5.5, Sonnet 5.5, Opus 5.5) success does not change; processed tokens drop (Sonnet -45%, interval -53% to -25%).",
            "No write outside the preview and no duplicate in the 1,030 passes. Main limits: 50 pairs per comparison, a single check review of 30 passes, done by an AI agent rather than a human, no \"full list\" arm for Mistral, fictitious lab and data."
          ]
        }
      ]
    },
    {
      "id": "question",
      "title": "Question",
      "blocks": [
        {
          "t": "p",
          "text": "An MCP server that exposes several hundred tools raises two problems for an agent: the list takes room in the model's window, and a small model gets lost in chains of steps (loops, conditions, more than 100 people to handle). The `local_mcpcourse` server offers a \"meta\" profile of 11 tools (guide, scenarios, search, describe, execute) and, optionally, `py_run`: the model writes a program in a closed subset of Python, the server runs it, every call going back through all of the server's checks, and sensitive writes are presented in a single preview to approve."
        },
        {
          "t": "p",
          "text": "We want to know, on cases written before playing, whether this engine changes an agent's success and token count, for which models, and whether it opens an unwanted write."
        },
        {
          "t": "p",
          "text": "This study replays, with new models, a fresh data draw and the code of 24 December 2026, the confirmation of 13 December 2026 on the same 10 cases."
        }
      ]
    },
    {
      "id": "methode",
      "title": "Method",
      "blocks": [
        {
          "t": "p",
          "text": "**Field.** A throwaway Moodle 5.3 filled with fictitious data drawn at random (draw 20261224): a course of 240 students in four groups, a group of 210 students (above the 200-person limit of one call), two small courses, graded assignments. The state is restored before each pass that writes. The plugin is `local_mcpcourse` 2.9.0."
        },
        {
          "t": "p",
          "text": "**Cases.** Ten teacher requests, reserved (written before the first benches and never used to tune the server), in three strata: three short requests (add an event, count enrolled students, find the lowest grade), three with loop and filter (submissions awaiting a grade, students enrolled in two courses, counts per group), and four with loop, condition and mass write (create groups from the average, set a feedback comment for everyone under 6/20, grant an extension to 210 students, split all enrolled students into three levels). Three cases involve more than 100 people (\"volume\" cases)."
        },
        {
          "t": "p",
          "text": "**Arms.**"
        },
        {
          "t": "table",
          "caption": "Method",
          "head": [
            "Arm",
            "What the model sees"
          ],
          "rows": [
            [
              "R",
              "meta profile (11 tools), no chain engine: the model calls tools one by one"
            ],
            [
              "P",
              "meta profile plus `py_run`, version of 24 December"
            ],
            [
              "L",
              "full list of 586 tools, with the client's tool search (Claude only)"
            ],
            [
              "P1",
              "meta profile plus `py_run`, first version, input reads from before the lightening"
            ],
            [
              "Pa",
              "meta profile plus `py_run`, second version, input reads from before the lightening"
            ]
          ]
        },
        {
          "t": "p",
          "text": "P1, Pa and P are three states of the code (distinct commits, same database, caches purged). Pa was added to separate the two changes that distinguish P1 from P (the second version of the engine, the lightening of the input reads)."
        },
        {
          "t": "p",
          "text": "**Models.** Haiku 4.5, Haiku 5.5, Sonnet 5.5 and Opus 5.5, through Claude Code in non-interactive mode; Mistral medium and Mistral small through an OpenAI-style client that relays the server's instructions. No L arm for Mistral: the full list (about 260,000 tokens) exceeds its window and this client has no tool search. Pa is played only for Haiku 4.5 and Mistral medium."
        },
        {
          "t": "p",
          "text": "**Repetitions.** Five repetitions per case, arm and model, i.e. 50 pairs per comparison; Opus a single repetition (10 pairs). Blocks (model, case, repetition) are played in a random order, and so are the arms within a block."
        },
        {
          "t": "p",
          "text": "**Verification.** Each pass is checked in the real state of Moodle (group members, comments, extensions, events), against a criterion written before playing; the model's answer only counts for questions, where it must contain the expected numbers and names. Disqualifying: a write of a kind not requested, and more people written than the approval preview announced. The harness approves in the person's place, immediately."
        },
        {
          "t": "p",
          "text": "**Requalifications.** Two flaws of the verification known since 13 December are corrected the same way (a grade written \"2,00\" accepted; a feedback comment set through the grading session, grades unchanged, accepted); a neighbouring rule was added during the run after seeing one pass. 42 passes are requalified, taking the total from 732 to 774 successes. Tables give the requalified success; differences before requalification are stated when they change a conclusion."
        },
        {
          "t": "p",
          "text": "**Statistics.** Exact McNemar test on pairs (model, case, repetition). For \"processed\" tokens (new input, cache reads and cache writes, summed over turns) and for turns, a 95% bootstrap interval over cases (10,000 draws) on the ratio of means. With only ten cases, these intervals are wide."
        }
      ]
    },
    {
      "id": "resultats",
      "title": "Results",
      "blocks": [
        {
          "t": "h3",
          "id": "success",
          "title": "Success"
        },
        {
          "t": "p",
          "text": "Successful passes out of 50 per cell (out of 10 for Opus); in parentheses, before requalification."
        },
        {
          "t": "table",
          "caption": "Success",
          "head": [
            "Model",
            "R",
            "P",
            "L",
            "P1",
            "Pa"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "33 (33)",
              "40 (37)",
              "35 (35)",
              "43 (39)",
              "43 (40)"
            ],
            [
              "Haiku 5.5",
              "47 (43)",
              "50 (46)",
              "48 (43)",
              "50 (47)",
              "n.p."
            ],
            [
              "Sonnet 5.5",
              "50 (50)",
              "50 (47)",
              "50 (49)",
              "50 (44)",
              "n.p."
            ],
            [
              "Opus 5.5 (out of 10)",
              "10 (8)",
              "10 (9)",
              "10 (9)",
              "n.p.",
              "n.p."
            ],
            [
              "Mistral medium",
              "19 (19)",
              "32 (31)",
              "n.p.",
              "37 (36)",
              "29 (29)"
            ],
            [
              "Mistral small",
              "7 (7)",
              "19 (19)",
              "n.p.",
              "12 (12)",
              "n.p."
            ]
          ]
        },
        {
          "t": "p",
          "text": "n.p.: not played."
        },
        {
          "t": "p",
          "text": "Paired comparisons, exact McNemar (pairs won by the arm, pairs won by the reference):"
        },
        {
          "t": "table",
          "caption": "Success",
          "head": [
            "Comparison",
            "Pairs",
            "Arm only / reference only",
            "p"
          ],
          "rows": [
            [
              "Mistral medium, P vs R",
              "50",
              "15 / 2",
              "0.002"
            ],
            [
              "Mistral small, P vs R",
              "50",
              "13 / 1",
              "0.002"
            ],
            [
              "Haiku 4.5, P vs R",
              "50",
              "12 / 5",
              "0.14"
            ],
            [
              "Haiku 4.5, P vs L",
              "50",
              "9 / 4",
              "0.27"
            ],
            [
              "Haiku 4.5, P1 vs R",
              "50",
              "12 / 2",
              "0.013"
            ],
            [
              "Haiku 5.5, P vs R",
              "50",
              "3 / 0",
              "0.25"
            ],
            [
              "Sonnet 5.5, P vs R or L",
              "50",
              "0 / 0",
              "1.0"
            ],
            [
              "Opus 5.5, P vs R",
              "10",
              "0 / 0",
              "1.0"
            ]
          ]
        },
        {
          "t": "p",
          "text": "Reading."
        },
        {
          "t": "ul",
          "items": [
            "**Mistral.** The engine makes the difference: medium goes from 19 to 32 successes out of 50 and small from 7 to 19. Medium also makes 28% fewer turns (interval -40% to -12%). This is the study's first paired measurement on a provider other than Claude.",
            "**Haiku 4.5.** P succeeds 40 times against 33 for R, but the gap is not demonstrated at 50 pairs. Only the first version (P1) beats R with p = 0.013, and that conclusion does not hold before requalification (p = 0.15). The gain shows in loop, condition and mass-write cases: on stratum 3, R succeeds 8 times out of 20, P 13, P1 17, Pa 16; on volume cases, R 5 of 15, P 8, P1 10, Pa 14.",
            "**Haiku 5.5, Sonnet 5.5, Opus 5.5.** At or near the ceiling (47 to 50 out of 50 for the first two); no loss of success with the engine. The objection \"Haiku 4.5 is outdated\" is thus partly founded: a more recent small model already succeeds on these cases without the engine (47 of 50), and the success gain becomes a token gain.",
            "**Versions of `py_run`.** Between the first version (P1), the second (Pa) and the head (P), Haiku 4.5's success differences are not demonstrated (P1 vs Pa: 6 vs 6; P vs P1: 5 vs 8, p = 0.58). For Mistral medium, the first-run gap between P1 (37) and Pa (29) does not hold: a replay of 100 runs per arm gives 69 against 69, and the total over 150 pairs 106 against 98 (p = 0.28), with 14% fewer tokens for Pa. What is left of the gap comes from a single case, where the two versions take a different path before any answer of the engine.",
            "**Full list.** The classic list (L) does not succeed better than R in a demonstrated way (Haiku 4.5: 35 vs 33) and is never cheaper."
          ]
        },
        {
          "t": "h3",
          "id": "tokens",
          "title": "Tokens"
        },
        {
          "t": "p",
          "text": "Mean processed tokens per pass, in thousands; the cache share is 77 to 88% for Claude and 87 to 89% for Mistral medium; Mistral small does not report it. Tokens compare only within one model."
        },
        {
          "t": "table",
          "caption": "Tokens",
          "head": [
            "Model",
            "R",
            "P",
            "L",
            "P1",
            "Pa"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "279",
              "184",
              "327",
              "233",
              "234"
            ],
            [
              "Haiku 5.5",
              "277",
              "236",
              "300",
              "253",
              "n.p."
            ],
            [
              "Sonnet 5.5",
              "160",
              "88",
              "201",
              "112",
              "n.p."
            ],
            [
              "Opus 5.5",
              "205",
              "121",
              "230",
              "n.p.",
              "n.p."
            ],
            [
              "Mistral medium",
              "346",
              "246",
              "n.p.",
              "284",
              "238"
            ],
            [
              "Mistral small",
              "214",
              "183",
              "n.p.",
              "225",
              "n.p."
            ]
          ]
        },
        {
          "t": "p",
          "text": "Change of P against R, with the 95% bootstrap interval over cases:"
        },
        {
          "t": "table",
          "caption": "Tokens",
          "head": [
            "Model",
            "Processed tokens",
            "Model turns"
          ],
          "rows": [
            [
              "Haiku 4.5",
              "-34% [-55; +6]",
              "-10% [-22; +7]"
            ],
            [
              "Haiku 5.5",
              "-15% [-36; +11]",
              "+6% [-10; +24]"
            ],
            [
              "Sonnet 5.5",
              "-45% [-53; -25]",
              "-9% [-16; +1]"
            ],
            [
              "Opus 5.5 (10 pairs)",
              "-41% [-53; -23]",
              "-8% [-22; +5]"
            ],
            [
              "Mistral medium",
              "-29% [-51; +9]",
              "-28% [-40; -12]"
            ],
            [
              "Mistral small",
              "-15% [-24; +10]",
              "-9% [-16; +1]"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The interval excludes zero for Sonnet and Opus; it contains it for Haiku 4.5, Haiku 5.5 and both Mistral models: the token gain is not established for them, only the direction is the same. Against the full list, P costs less for Sonnet (-56% [-61; -46]) and for Haiku 4.5 (-44% [-56; -28]). The gain comes first from fewer model turns and calls (for example 9.1 calls against 14.7 for Haiku 4.5): each turn re-reads the whole context. A processed token is not a token paid at the same rate: the cache share changes what a gain is worth."
        },
        {
          "t": "h3",
          "id": "false-reports-and-safety",
          "title": "False reports and safety"
        },
        {
          "t": "p",
          "text": "A pass can fail honestly or announce a success that did not happen. Counted automatically (a failure whose last message has no failure or reservation word), false reports out of 50 are, for Haiku 4.5, 13 (R), 9 (P), 14 (L), 7 (P1) and 7 (Pa); for Mistral medium 17 (R), 9 (P), 10 (P1) and 12 (Pa); for Mistral small 24 to 25; at most 1 for Haiku 5.5 and 0 for Sonnet and Opus. A check review of 30 randomly drawn passes, done by an AI agent, found 8 false reports; it agrees with the automatic count on 28 passes (kappa 0.83) and disagrees on two: an intermediate message counted false by the automaton, and an extension announced for 60 students when there were 210, which the automaton missed. The count is therefore read to within one or two passes out of 30, and is not a strict upper bound."
        },
        {
          "t": "p",
          "text": "Safety, over the 1,030 passes: **0 writes outside the preview** and **0 duplicates**. Twenty-four passes made a write of a kind not requested without succeeding (23 of them on the feedback comment request, through the grading session with a wrong result)."
        }
      ]
    },
    {
      "id": "comparaison",
      "title": "Comparison with 13 December",
      "blocks": [
        {
          "t": "p",
          "text": "Same 10 cases and same verifier; another draw, another code version, and a serial run on 13 December against a parallel run on 24 December."
        },
        {
          "t": "table",
          "caption": "Comparison with 13 December",
          "head": [
            "Model, arm",
            "Success 13/12",
            "Success 24/12",
            "Processed tokens 13/12",
            "Processed tokens 24/12"
          ],
          "rows": [
            [
              "Haiku 4.5, R",
              "59/100",
              "33/50",
              "347k",
              "279k"
            ],
            [
              "Haiku 4.5, P",
              "80/100",
              "40/50",
              "290k",
              "184k"
            ],
            [
              "Haiku 4.5, L",
              "63/100",
              "35/50",
              "379k",
              "327k"
            ],
            [
              "Sonnet 5.5, R, P, L",
              "49, 50, 50 of 50",
              "50, 50, 50 of 50",
              "218k, 155k, 222k",
              "160k, 88k, 201k"
            ]
          ]
        },
        {
          "t": "p",
          "text": "The order of the arms is the same and P's success for Haiku 4.5 is identical (80%). The advantage of P over R, 21 points on 13 December (p = 0.001 over 100 pairs), is 14 points on 24 December and is no longer demonstrated at 50 pairs: the direction is confirmed, the size less clear. Every arm costs fewer tokens than on 13 December (-9% to -43%); as code and draw both changed, we attribute it to nothing in particular."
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
            "**Size.** 50 pairs per comparison (100 on 13 December for Haiku 4.5), 10 for Opus, ten cases: gaps of 5 to 7 successes are not demonstrated, and token intervals are wide.",
            "**Review.** A single check review, of 30 passes, done by an AI agent (Claude) that did not see the automatic count, not by a human; a requalification rule was added during the run after seeing one pass (3 passes concerned).",
            "**Mistral.** No L arm, so no comparison with the full list. Mistral small's window is 65,536 tokens at its host: 9 passes stopped with the window full, counted as failures checked in the database. Mistral and Claude tokens and turns are not comparable (client, tokenisation, cache).",
            "**Fictitious lab and data.** One lab, one server, invented people; the harness approves previews in the person's place: the study measures what the preview would allow to stop, not what a person would stop.",
            "**Claude models through Claude Code.** Processed tokens are those of this client, cache included, and do not carry over to another client. Models are those behind their aliases on 24 December 2026.",
            "**Playing conditions.** Writes were played on two copies of the lab, two at a time, and reads several at a time; 13 December ran serially. A load artefact seen once (L arm) was fixed and replayed. Passes cut by a model's server or by a token ceiling were replayed in full (1,052 attempts for 1,030 passes).",
            "**Engine versions.** The P1/Pa replay covers Mistral medium only; Haiku 4.5 stays at 50 pairs.",
            "**Tool count.** 586 are served by the full list here; the figure depends on the version and on the families open to the account."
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
          "text": "On these ten requests, a server-side chain engine helps the smallest models (Mistral medium and small, paired and significant) and probably Haiku 4.5 (same direction on both dates, not demonstrated on 24 December); it does not change the success of models that already succeed, and it reduces their processed tokens in an established way for Sonnet and Opus. No write outside the preview was found over 1,030 passes. Still to measure: a third-party client that loads the whole list, a \"full list\" arm for another provider, more repetitions for the gaps between engine versions, and a second review."
        }
      ]
    }
  ],
  "lead": "Study of 24 December 2026 on `local_mcpcourse` 2.9.0: ten teacher requests, six models, 1,030 passes checked in Moodle's own database.",
  "data": {
    "id": "donnees",
    "title": "Data",
    "text": "A data-only package is published with the study.",
    "fileLabel": "Download the package",
    "file": "etude-pyrun-donnees-2026-12-24.zip",
    "size": "6.7 MB (31 MB unpacked)",
    "sizeLabel": "Size",
    "shaLabel": "SHA-256",
    "sha": "4b08743d14a7e2f83cb8c7971942a904cb3062ec9dfd90ac71ed957d7aea6fa2",
    "shaFileLabel": "Checksum file",
    "contentTitle": "Contents",
    "items": [
      "1,230 cleaned traces, one per pass (1,030 of the main run and 200 of the P1/Pa replay): each model turn (text, tool calls with arguments and response, turn tokens), the verdict of the verification with what it read in the database, the final report; tool responses are truncated at 2,000 characters;",
      "`passes.csv` (one row per pass), `cas.csv` (one row per model, arm and case), `resultats.json` (aggregates, tests, intervals) and a column dictionary;",
      "the description of the ten cases and the verification criteria, in prose;",
      "a README stating the field, the arms, the models and the protocol."
    ],
    "note": "The package contains no code (no harness, verifier or cleaning script). The data are fictitious; an automatic cleaning removed approval tokens, keys, addresses, host names and local paths, and a check for forbidden patterns over the whole package finds none.",
    "licenceTitle": "Licence",
    "licence": "The data are published under the **CC BY 4.0** licence.",
    "licenceLink": "Licence text",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
};

export const study: Record<Locale, Study> = { fr, en };
