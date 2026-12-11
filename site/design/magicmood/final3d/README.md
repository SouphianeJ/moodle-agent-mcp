# MagicMood — final 3D assets & corrected icons

This is a **design-only** delivery. No application source or site `public/` file has been changed. The new branch inherits the complete v1/v2/v3 kit.

## Final ready-to-use image files

| Placement | File | Resolution / transparency |
| --- | --- | --- |
| Home hero, desktop | `home/hero-home-book-desktop-2560x1440.avif` | 2560 × 1440, opaque; calm area for HTML text on the left |
| Home hero, mobile | `home/hero-home-book-mobile-1440x2560.avif` | 1440 × 2560, opaque; text space on top |
| Assistant waiting / empty states | `mascot/mascot-reflechit-3d-transparent.avif` | 1254 × 1254, alpha |
| FAQ / analysis demo | `mascot/mascot-loupe-3d-transparent.avif` | 1254 × 1254, alpha |
| Security page | `mascot/mascot-securite-3d-transparent.avif` | 1254 × 1254, alpha |
| Welcome / demos / video outro | `mascot/mascot-salue-3d-transparent.avif` | 1254 × 1254, alpha |
| Preview for art review | `preview-final3d.webp` | 1800 × 1150 |
| Browser tab | `favicon/favicon-tab-16.png`, `favicon/favicon-tab-32.png`, `favicon/favicon-magicmood.ico` | compact fixed-size exports |
| Tab icon as vector | `favicon/favicon-tab-scalable.svg` | reusable SVG |

The four mascot poses are **separate genuine glossy 3D illustrations**, not merely SVG overlays placed on a single pose. They have transparent alpha backgrounds.

### Resolution provenance — important

The original rendered book scenes were generated at **1672 × 941** (desktop) and **941 × 1672** (mobile). The 2560 × 1440 and 1440 × 2560 assets here are high-quality Lanczos **exports enlarged from those originals**, not natively generated at that higher resolution. A distinct native 1920+ generation is still needed if strictly required. Never claim these to be native 2560/1440 generations.

### Repairs to inherited v3 source SVGs

These paths have been revised in place on this branch:
- `v3/sections/section-editeurs-plugins-illustration.svg` — mathematically matching jigsaw tab/socket.
- `v3/sections/section-installer-illustration.svg` — recognizable orange plug outside the rack with continuous power cable.
- `v3/sections/section-essais-modeles-illustration.svg` — proper beam, chains and suspended bowls.
- `v3/sections/section-skills-illustration.svg` — star no longer covering card content.
- `v3/scenario-icons/annuler-light.svg` and `annuler-dark.svg` — attached loop-and-arrow.
- `v3/scenario-icons/maintenir-nettoyer-light.svg` and `maintenir-nettoyer-dark.svg` — broom shaft connected to brush.

### Integration notes

The original MagicMood logo lockups in `logos/` remain canonical. No official Moodle logo or word was drawn inside the new images. These are source assets; the implementing developer should choose placements, CSS, responsive crops, accessibility alt texts, and copy approved resources into `site/public/` as appropriate. For the favicon, test real browser rendering at **16 and 32 px** rather than scaling the full wordmark.

No application code was changed.
