# MagicMood — exports hero pour l'affichage

Deux exports AVIF haute qualité sont inclus :

| Fichier | Format de sortie | Résolution du visuel source |
|---|---:|---:|
| `home/hero-book-desktop-display-upscaled-2560x1440.avif` | 2560×1440 | 1672×941 |
| `home/hero-book-mobile-display-upscaled-1440x2560.avif` | 1440×2560 | 941×1672 |

Ces déclinaisons ont été rééchantillonnées avec filtrage Lanczos et renforcement doux de netteté. Il ne faut **pas** les présenter comme des images nativement générées à ces dimensions, et elles n'ajoutent pas de détail réel par rapport aux fichiers `*-source-*`. Le site peut utiliser l'une ou l'autre version selon la taille de rendu et les contraintes de poids. Le texte doit rester hors des images.

Aucun composant applicatif n'a été modifié.
