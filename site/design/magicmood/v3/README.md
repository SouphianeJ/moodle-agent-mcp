# MagicMood — bibliothèque de visuels v3

Branche de design uniquement. Aucune modification du site ni de ses composants.

## Nom et destination
Chaque fichier porte son contexte d'usage :
- `home/hero-home-desktop-2560x1440.svg` — accueil, hero large, zone calme à gauche;
- `home/hero-home-mobile-1440x2560.svg` — accueil, hero mobile;
- `social/og-share-magicmood-1200x630.svg` — partage des liens;
- `avatars/avatar-home-conversation-assistant-{64,128}.svg` — bulle de conversation;
- `mascot-states/mascot-*-site.svg` — repères pour états assistant, pages et vidéos;
- `scenario-icons/*-{light,dark}.svg` — pictogrammes des sept familles complémentaires;
- `sections/section-*-illustration.svg` — visuel de section correspondant au nom de la page;
- `video/video-outro-background-2560x1440.svg` — cartons de fin.

## Continuité graphique
Les grandes scènes et les états de mascotte réutilisent les images 3D de la v2, embarquées dans des SVG autonomes. Le rendu reste violet profond, lumière orange, formes arrondies. Ni nom ni logo Moodle n'ont été ajoutés dans les nouveaux dessins; le visuel du livre a été privilégié. Logo MagicMood seul autorisé.

## Notes de livraison
Les formats demandés (AVIF, PNG) restent des exports à produire à partir de ces sources SVG. Les résolutions des scènes sont celles du canevas SVG, **pas** une preuve de résolution native des images 3D intégrées (v2 1279×720 environ). Les huit `mascot-states` sont des mises en scène de la mascotte v2 avec accessoires et non des poses 3D redessinées. Garder les vraies poses du travail en cours pour une éventuelle substitution.

Les illustrations de section sont des SVG en couches, indépendants du site. Les variantes d'icônes clair/sombre incluent leurs propres fonds; elles sont autonomes sans dépendance de police. Respecter les guides v1/v2 pour les logos et les couleurs.
