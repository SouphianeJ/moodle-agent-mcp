# Handoff développeur — MagicMood

## Objectif

Reconstruire librement la planche 2 à partir de **couches indépendantes**, sans copier la planche comme une image monolithique. Ce kit ne modifie pas l'application.

## Priorités d'intégration

1. Utiliser `logos/lockup-light.svg` dans le header sombre et `logos/lockup-dark.svg` dans les zones blanches.
2. Remplacer le favicon par `logos/favicon.svg` après validation.
3. Importer `tokens/brand.css` dans le design system, en évitant les collisions avec le CSS existant.
4. Composer le hero avec `backgrounds/hero-night.svg`, `decor/clouds-bottom.svg`, `illustrations/laptop-books-cap.svg` et `illustrations/mascot-graduate-wand.svg`.
5. Recycler les pictogrammes `icons/` pour les blocs fonctionnels et cartes.
6. Vérifier contrastes, responsive, performance, et alt des images contextuelles. Pour les décors purement ornementaux, `alt=""`.

## Notes techniques

- SVG indépendants, viewBox, dimensions fixes et groupes nommés ; utilisables avec `<img>` ou inlinés.
- Les logos texte sont vectorisés ; ne pas substituer de police ni modifier les proportions.
- Les assets ne doivent pas être recadrés dans leur boîte d'origine ; préférer `object-fit:contain`.
- CSS fourni à titre de référence : importer de manière sélective.
- Sans script, pas de dépendance runtime, pas de paquet supplémentaire.
- Éviter la transparence sur les zones qui servent de fond au texte : le contraste prime.
- Les exemples HTML sont des références de positionnement uniquement, pas du code de production.
- Ne pas remplacer un logo Moodle officiel par une imitation ; l'illustration d'ordinateur est volontairement neutre.
- Toutes les couleurs sont nommées dans `tokens/brand-tokens.json`.

## Livrables verrouillés / variables

**Verrouillés :** forme du M/, combinaison de couleurs du mot-symbole, caractère diplômé avec baguette, contraste violet/orange, proportions du logo.

**Variables :** placement, taille, intensité des nuages/étoiles/lueurs, sélection des illustrations, contenu éditorial des sections, organisation de la page, responsive.

## Contrôle visuel final

- Le slash n'est pas confondu avec la barre d'une lettre.
- Les faces de mascotte restent lisibles à 64 px ; en dessous utiliser le signe M/.
- Les étoiles restent très secondaires autour des textes.
- Le logo fonctionne sur un fond blanc et un fond violet.
- Aucune marque tierce ne paraît coéditer le produit.
