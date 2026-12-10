# MagicMood — Kit illustré v2

## Référence artistique

La planche approuvée reste l'autorité visuelle. L'identité doit garder les volumes 3D, la lumière violet/orange, le mortier carré orange et violet, la baguette réellement tenue entre les doigts, les nuages lumineux et le livre ouvert.

## Nouveaux visuels prêts à intégrer

Tous les éléments de ce dossier sont en AVIF optimisé. Les logos SVG du kit v1 sont toujours la référence définitive : ne pas les recréer.

| Chemin | Usage | Type |
| --- | --- | --- |
| `images/hero-book-desktop-ready.avif` | Grand hero desktop avec espace calme à gauche pour titres et CTAs | Scène prête à l'emploi |
| `images/hero-book-mobile-ready.avif` | Scène verticale avec espace libre en haut | Scène prête à l'emploi |
| `images/hero-product-desktop-ready.avif` | Fond étoilé + ordinateur, livres et mortier intégrés | Scène prête à l'emploi |
| `images/hero-mascot-mobile-ready.avif` | Fond étoilé + mascotte seule en bas | Scène prête à l'emploi |
| `images/hero-sky-clouds-3d.avif` | Fond plein sans personnage, nuages et étoiles inclus | Background |
| `images/mascot-graduate-wand-3d.avif` | Mascotte 3D avec baguette, détourage transparent | Layer transparent |
| `images/laptop-books-cap-3d.avif` | Ordinateur, mortier posé sur le coin supérieur droit, livres | Layer transparent |

## Choix d'assemblage

**Option recommandée :** utiliser directement une composition ready, en image d'arrière-plan du bloc hero (`background-size: cover`) et poser le contenu HTML au-dessus. Aucune reconstruction de la mascotte, du livre ou des ombres n'est nécessaire.

**Option modulaire :** utiliser `hero-sky-clouds-3d.avif` en fond, puis placer l'illustration `mascot-graduate-wand-3d.avif` et/ou `laptop-books-cap-3d.avif` par-dessus avec `object-fit: contain` et `position: absolute`. Attention aux chevauchements sur 375px de largeur.

**Fallback :** garder les illustrations SVG du kit v1 pour les clients sans support AVIF. Les scènes ready sont des backgrounds décoratifs ; mettre les textes, liens et boutons dans le DOM (jamais intégrés à l'image).

## Accès aux fichiers depuis Next.js

Les fichiers sont livrés dans le kit source `site/design/magicmood/v2/` pour validation. Copier uniquement les fichiers validés dans `site/public/brand/magicmood/` au moment de l'intégration. Conserver une source de vérité dans le dossier design.

## Réglage recommandé

```css
.mm-hero {
  position: relative;
  isolation: isolate;
  background: #210846 url('/brand/magicmood/hero-book-desktop-ready.avif') center / cover no-repeat;
  color: #fff;
}
@media (max-width: 760px) {
  .mm-hero {background-image: url('/brand/magicmood/hero-book-mobile-ready.avif');}
}
```

Sur mobile, prévoir suffisamment de hauteur pour le texte. Les grandes scènes ont été pensées pour garder les surfaces calmes, mais le placement des textes doit être vérifié à 320/375/430 px.

## Points de contrôle

- La baguette est à l'intérieur des doigts, sans flottement visuel.
- Mortier posé physiquement sur l'ordinateur, pas une forme indépendante qui flotte.
- Aucune perte de contraste du logo Magic blanc / Mood orange.
- Ne pas aplatir les ombres lumineuses ni remplacer les images 3D par les formes SVG simplifiées.
- Le logo M/ est celui du kit v1.
- Les scènes complètes sont des images, les éléments autonomes sont transparents.

## Droits et dénomination

MagicMood est une identité indépendante. Le mot Moodle dans une illustration ne remplace pas l'utilisation du logo officiel Moodle. Vérifier les règles de marque applicables lors de l'intégration publique.