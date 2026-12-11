/**
 * The visual of a page head, beside its title: an illustration of the MagicMood kit v3 (public/brand/magicmood/sections), or a
 * 3D pose of the mascot (public/brand/magicmood/mascot-*-3d.avif). Decorative (empty alt), sized by the CSS (.page-art), never
 * a second hero.
 */
export function PageHead({ art, mascot, children }: { art?: string; mascot?: string; children: React.ReactNode }) {
  const src = mascot ? `/brand/magicmood/mascot-${mascot}-3d.avif` : `/brand/magicmood/sections/section-${art}-illustration.svg`;
  return (
    <div className="container page-head-art">
      <div className="page-head-text">{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={mascot ? 'page-art page-art-mascot' : 'page-art'}
        src={src}
        alt=""
        width={mascot ? 640 : 700}
        height={mascot ? 640 : 520}
      />
    </div>
  );
}
