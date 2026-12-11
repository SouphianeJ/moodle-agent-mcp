# MagicMood — scènes et mascottes 3D (v4)

Cette livraison complète la série précédente sans modifier le code du site.

## Sources finales haute qualité (AVIF)
- `home/hero-book-desktop-source-1672x941.avif` : hero desktop, illustration à droite, espace disponible pour le titre à gauche.
- `home/hero-book-mobile-source-941x1672.avif` : hero mobile, espace disponible en haut pour le titre.
- `mascot/mascot-thinking-3d-source-1254x1254.avif` : réflexion, fond transparent.
- `mascot/mascot-magnifier-3d-source-1254x1254.avif` : loupe, fond transparent.
- `mascot/mascot-shield-3d-source-1254x1254.avif` : sécurité, fond transparent.
- `mascot/mascot-waving-3d-source-1254x1254.avif` : salutation, fond transparent.

## Intégration
Utiliser les sources dans les zones où les dimensions sont suffisantes ; utiliser les déclinaisons d'affichage préparées uniquement lorsque les proportions plus larges sont nécessaires. Le décor conserve l'espace de texte, les images de mascottes ont un canal alpha.

## Précision sur les dimensions
Les images sources proviennent de générations raster de 1672×941, 941×1672 et 1254×1254 px. Une version agrandie à 2560×1440 ou 1440×2560 px n'est **pas** une génération native à cette taille : le rééchantillonnage ne crée pas de nouveaux détails. Pour une véritable scène produite nativement à 1920 px ou plus de large, il faut une nouvelle génération à cette résolution. Ne pas employer `native-1920` pour ces ressources.
