import { MascotMotion } from './MascotMotion';

/**
 * The visual of a page head, beside its title: an illustration of the MagicMood kit v3 (public/brand/magicmood/sections), or a
 * 3D pose of the mascot (public/brand/magicmood/mascot-*-3d.avif). The pose is
 * animated (MascotMotion). Decorative (empty alt), sized by the CSS (.page-art), never a second hero.
 */
export function PageHead({ art, mascot, children }: { art?: string; mascot?: string; children: React.ReactNode }) {
  return (
    <div className="container page-head-art">
      <div className="page-head-text">{children}</div>
      {mascot ? (
        <MascotMotion pose={mascot} className="page-art page-art-mascot" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="page-art" src={`/brand/magicmood/sections/section-${art}-illustration.svg`} alt="" width={700} height={520} />
      )}
    </div>
  );
}
