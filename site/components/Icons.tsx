import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export const Sun = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
export const Moon = (p: P) => (<svg {...base} {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>);
export const Pause = (p: P) => (<svg {...base} {...p}><path d="M9 5v14M15 5v14" /></svg>);
export const Play = (p: P) => (<svg {...base} {...p}><path d="M8 5.5v13l10.5-6.5z" /></svg>);
export const MenuIcon = (p: P) => (<svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const Arrow = (p: P) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const Check = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.6 2.5L16 9.5" /></svg>);
export const Shield = (p: P) => (<svg {...base} {...p}><path d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6z" /><path d="m9 12 2 2 4-4" /></svg>);
export const Info = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
export const Download = (p: P) => (<svg {...base} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const External = (p: P) => (<svg {...base} {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>);

// Pictograms of the MagicMood kit (site/design/magicmood/icons), drawn on a 64 grid in the current colour.
const kit = { viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

const families: Record<string, (p: P) => React.JSX.Element> = {
  build: (p) => (<svg {...kit} {...p}><path d="M32 10 59 24 32 39 5 24ZM6 35l26 15 26-15M6 45l26 15 26-15" /></svg>),
  assess: (p) => (<svg {...kit} {...p}><path d="M4 23 32 8l28 15-28 16ZM14 31v14q18 13 36 0V31M60 23v22" /></svg>),
  follow: (p) => (<svg {...kit} {...p}><path d="M9 55V35h11v20ZM27 55V23h12v32ZM46 55V11h12v44Z" fill="currentColor" stroke="none" /></svg>),
  talk: (p) => (
    <svg {...kit} {...p}>
      <path d="M8 11h49v34H32L19 57V45H8Z" />
      <circle cx="21" cy="29" r="3" fill="currentColor" stroke="none" />
      <circle cx="33" cy="29" r="3" fill="currentColor" stroke="none" />
      <circle cx="45" cy="29" r="3" fill="currentColor" stroke="none" />
    </svg>
  ),
  rights: (p) => (<svg {...kit} {...p}><circle cx="25" cy="22" r="10" /><path d="M7 56v-5q0-13 18-13t18 13v5M46 15q11 0 11 10t-11 10M49 40q12 1 12 13" /></svg>),
  time: (p) => (<svg {...kit} {...p}><path d="M36 5 12 37h17l-4 24 29-34H37Z" /></svg>),
};

// Pictograms of the MagicMood kit v3 (public/brand/magicmood/icons): tiles with their own background, one for the light
// theme and one for the dark theme, the CSS showing the one of the current theme (.on-light, .on-dark).
const tiles: Record<string, string> = {
  grade: 'corriger-noter',
  maintain: 'maintenir-nettoyer',
  undo: 'annuler',
  game: 'jeu',
  plan: 'accord',
  admin: 'administration-site',
};

export function FamilyIcon({ name, ...p }: P & { name: string }) {
  const Icon = families[name];
  if (Icon) return <Icon {...p} />;
  const tile = tiles[name] ?? tiles.plan;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tile-ico on-light" src={`/brand/magicmood/icons/${tile}-light.svg`} alt="" width={44} height={44} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tile-ico on-dark" src={`/brand/magicmood/icons/${tile}-dark.svg`} alt="" width={44} height={44} />
    </>
  );
}
