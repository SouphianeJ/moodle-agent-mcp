# MagicMood — sources graphiques du site

Ce dossier garde les sources des visuels servis par le site (`site/public/brand/`, `site/public/favicon*`). Les fichiers du
site sont des versions web dérivées de ces sources (AVIF, tailles réduites).

| Dossier | Contenu | Sert à |
| --- | --- | --- |
| `logos/` | logo « M/ », lockups clair et sombre, icône d'application | en-tête, pied de page, icônes |
| `favicon/` | favicon d'onglet 16 et 32 px, version vectorielle, .ico | `site/public/favicon*` |
| `icons/` | pictogrammes au trait | `site/components/Icons.tsx` |
| `tokens/` | couleurs, polices, rayons, ombres | `site/app/globals.css` (préfixe `--mm-`) |
| `docs/CHARTE.md` | charte : palette, typographies, usage du logo | référence |
| `v6/home/` | scène du livre de l'accueil, 3840 × 2160 et mobile 1440 × 2560 (WebP sans perte, taille d'origine) | hero de l'accueil |
| `v6/mascot/` | poses 3D de la mascotte sur fond transparent : salue, loupe, bouclier, réfléchit (2560 × 1440) | pages Démos, FAQ, Sécurité, Scénarios, erreur, vidéos |
| `motion/` | animation des illustrations et teaser vidéo ([mode d'emploi](motion/README.md), [marques citées](motion/LOGOS.md)) | poses animées, étincelles de l'accueil, réseaux |

Les pictogrammes de familles et les illustrations de section servis par le site sont dans
`site/public/brand/magicmood/icons/` et `sections/`, qui en sont la source.

Règles : aucun texte incrusté hors du logo ; jamais le mot ni le logo Moodle dessinés dans une image ; pour une nouvelle version,
garder la source à sa taille d'origine ici et ne servir au site que des dérivés allégés.
Les logos des assistants et de Moodle ne sont montrés nulle part, teaser compris : voir `motion/LOGOS.md`.
