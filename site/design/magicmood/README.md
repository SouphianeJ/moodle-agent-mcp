# MagicMood — identité visuelle (kit source)

**Direction retenue :** planche 2, mascotte diplômée munie de la baguette étoilée de la planche 1. Les éléments sont des ressources autonomes et non une capture de planche.

Le logo principal est **M/**, avec le mot-symbole **Magic** blanc sur fond sombre (violet profond sur fond clair) et **Mood** orange. La barre oblique reçoit un dégradé orange → rose → violet.

## Structure

- `logos/` — logos SVG à contours vectoriels (aucune police nécessaire pour le logo), versions clair/sombre, monochromes, pictogramme, icônes d'application et favicon.
- `illustrations/` — mascotte diplômée avec baguette, variantes, ordinateur portable, pile de livres, mortier ; chaque illustration est indépendante.
- `decor/` — nuages, étoiles, trajectoire lumineuse, lueur et ombre d'ambiance sur fonds transparents.
- `backgrounds/` — fonds de hero sombres et doux, sans contenu de page.
- `icons/` — pictogrammes individuels SVG pour les fonctionnalités.
- `tokens/` — palette et variables CSS de référence.
- `examples/` — maquettes HTML de référence, non branchées à l'application.
- `docs/` — charte et instructions de reprise.

## Usage prioritaire

| Contexte | Fichier |
| --- | --- |
| En-tête sombre | `logos/lockup-light.svg` |
| En-tête clair | `logos/lockup-dark.svg` |
| Favicon | `logos/favicon.svg` |
| Icône produit | `logos/app-icon-purple.svg` |
| Assistant / aide | `illustrations/mascot-graduate-wand.svg` |
| Visuel du hero | `illustrations/laptop-books-cap.svg` |
| Décoration d'arrière-plan | `decor/starfield.svg` + `decor/clouds-bottom.svg` |
| CSS | `tokens/brand.css` |

Les versions SVG sont **éditables par calques/groupes nommés**, redimensionnables et exploitables sans fichiers externes. Le logo M/ et le mot-symbole ne dépendent d'aucune police installée.

**Périmètre :** kit graphique uniquement. Aucun composant ni fichier applicatif existant n'a été remplacé. Les compositions sont des propositions : l'intégration finale peut déplacer ou masquer chaque élément.

**Marque Moodle :** les illustrations utilisent un espace de cours générique ; si le logo officiel Moodle doit figurer dans l'intégration, ajouter l'actif officiel non modifié selon ses règles de marque. MagicMood est un produit distinct et ne doit pas laisser entendre qu'il est officiel.
