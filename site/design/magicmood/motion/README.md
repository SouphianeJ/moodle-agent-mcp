# MagicMood — les illustrations animées

Rien n'est redessiné : un moteur déforme les illustrations existantes (tête, pompon, bras, cape, paupières) et ajoute des
étincelles. Le même code anime le site et rend le teaser.

| Fichier | Rôle |
| --- | --- |
| `site/lib/motion/engine.ts` | le moteur : articulations, pose à chaque instant, étincelles. Tout est fonction du temps, en boucle de 6 s |
| `site/lib/motion/play.ts` | la lecture sur le site : 30 images par seconde (24 au plus pour les poses), une seule demande d'image à l'écran par image dessinée, arrêt hors de l'écran, en pause et si le visiteur demande moins de mouvement |
| `site/lib/motion/pause.ts`, `site/components/MotionPause.tsx` | le bouton pause (WCAG 2.2.2, RGAA 13.8) : dans un coin de l'animation, il arrête et relance toutes celles de la page ; le choix est gardé dans le navigateur (localStorage) |
| `site/components/MascotMotion.tsx` | une pose vivante, posée sur son image fixe (têtes de page, page d'erreur) ; WebGL dessine dans le canvas de la page, sans recopie dans un canvas 2D (la recopie relisait l'image du GPU à chaque image) |
| `site/components/HeroSparkles.tsx` | l'accueil : les étincelles seules, le personnage ne bouge pas ; une étincelle s'estompe en approchant des lignes du texte, des boutons et des chiffres, et disparaît avant de les toucher (à toutes les largeurs) |
| `masks.py` | dessine les masques (`site/public/brand/magicmood/motion/`, `masks/`) et relève les étoiles (`site/data/hero-stars.json`) |
| `teaser.js` | le teaser de 30 s : les textes dans `TEXT`, le minutage dans `SCENES` |
| `render.mjs`, `render.html` | le rendu en fichiers |
| `plug/` | la scène des câbles : image sans logo, logos, image finale |
| `teaser/` | le teaser rendu, en paysage et en vertical, sans son |

## Refaire

Il faut ffmpeg, `npm ci` dans `site/`, Playwright avec son Chromium (voir l'en-tête de `render.mjs`), et Pillow et numpy pour les masques.

```bash
python3 masks.py             # après un changement de masque
node render.mjs preview      # le teaser en direct sur http://localhost:8130/ (?tall pour le vertical)
node render.mjs sheet        # une planche de contrôle, out/sheet.jpg (sheet 9 16 pour le vertical)
node render.mjs teaser       # teaser/*.mp4
node render.mjs still        # plug/plug-logos-1672x941.webp
node render.mjs gif          # out/teaser.gif
node render.mjs loops        # out/ : l'accueil en MP4, les poses en WebP animé sur fond transparent
```

`out/` n'est pas versionné. Les nombres de scénarios et d'outils du teaser viennent de `site/data/scenarios.json` : refaire le
rendu après une mise à jour du plugin.

## Corriger

- **Un texte, une durée** : `TEXT` et `SCENES` dans `teaser.js`.
- **Un geste trop fort ou trop faible** : la fonction `pose` de `engine.ts` (angles en degrés).
- **Une nouvelle pose** : ses articulations dans `POSES` (`engine.ts`), ses masques dans `masks.py`, mêmes coordonnées (pixels de
  l'image vue en 1400 × 788), puis son cadrage dans `MascotMotion.tsx`.

## Les logos

L'image de `plug/plug-blank-1672x941.webp` a été générée par IA, tuiles et écran vides : aucun logo n'y est dessiné. Les logos sont posés par
le code, à partir des tracés de [Simple Icons](https://simpleicons.org) (Claude, Mistral AI, Moodle : version 16.42.0 ; OpenAI : version 13.21.0).
Ils appartiennent à leurs propriétaires, ne sont pas couverts par la licence de ce dépôt, et ne servent qu'à nommer les produits
compatibles ; le teaser dit que le projet est indépendant. Pour les retirer, vider `TILES` et l'appel qui pose `A.brands[3]` dans `teaser.js`.
