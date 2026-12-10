# Charte graphique MagicMood

## ADN

MagicMood relie la précision d'un outil MCP à la chaleur du monde éducatif. À l'écran : **produit professionnel, touches de magie contrôlées**.

- Symbole permanent : M/ sobre (pas d'orbite dans le logo).
- Mascotte : petit assistant blanc/violet, visage sombre avec yeux lumineux, mortier carré violet à pompon orange, cape violette et baguette dorée étoilée dans la main levée.
- Langage : panneaux aux angles arrondis, lueurs discrètes, nuages en fin de hero, petites étoiles éparses.
- Interdits : château, chapeau pointu de sorcier sur la version finale, gradients sur la forme du M, faux logo Moodle, trop de paillettes dans le texte.

## Logo

Le signe M/ est autonome. Toujours utiliser `logos/mark-*.svg` ou `logos/lockup-*.svg`, sans recréer un M typographique.
- Sur violet : `lockup-light.svg` — Magic blanc, Mood orange.
- Sur clair : `lockup-dark.svg` — Magic violet, Mood orange.
- Taille mini recommandée : lockup à 180 px de large ; signe M/ à 24 px ; favicon à 16 px.
- Laisser un espace minimal équivalent à l'épaisseur de la barre oblique sur tout le périmètre.

## Palette

| Usage | Hex |
| --- | --- |
| Fond nuit | #210846 |
| Logo texte sur clair | #32105F |
| Violet action | #793AFF |
| Lilas secondaire | #C49AFF |
| Orange signature / Mood | #FF8A00 |
| Or étincelle | #FFC043 |
| Fond doux | #F5EEFF |
| Texte sombre | #241247 |

Utiliser l'orange comme ponctuation et CTA principal ; réserver le violet saturé aux états actifs. Ne pas utiliser de texte orange de petite taille sur blanc sans vérifier le contraste.

## Typographie

UI : **Inter**. Titres : **Inter Display** ou Inter gras. Les logos fournis sont convertis en tracés ; aucun chargement de police externe n'est requis pour leur affichage. Hiérarchie suggérée : h1 56–72/1.05, h2 32–44/1.12, corps 16–18/1.55.

## Composition hero

1. Fond `backgrounds/hero-night.svg` ou un gradient CSS `--mm-gradient-night`.
2. Nuages `decor/clouds-bottom.svg` ancrés en bas.
3. Illustrations ordinateur + livres + mortier à droite, avec masque de débordement.
4. Mascotte devant l'illustration, sur une profondeur distincte.
5. Le logo et le titre restent dans une zone calme, à gauche.
6. Étoiles et orbite en calques séparés, non bloquants pour le texte.

Sur mobile, réduire l'illustration et jamais le logo au-dessous de sa taille minimale. Toujours conserver une zone de lecture lisible.

## Ton du produit

Courtois, clair, rapide à utiliser. Le vocabulaire peut évoquer un petit effet magique, mais les actions et capacités sont expliquées de façon précise. L'interface reste fonctionnelle sans aucune illustration.
