/**
 * The illustration of a page of the MagicMood kit v3 (public/brand/magicmood/sections), beside the title of the page head:
 * decorative (empty alt), sized by the CSS (.page-art), never a second hero.
 */
export function PageHead({ art, children }: { art: string; children: React.ReactNode }) {
  return (
    <div className="container page-head-art">
      <div className="page-head-text">{children}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="page-art" src={`/brand/magicmood/sections/section-${art}-illustration.svg`} alt="" width={700} height={520} />
    </div>
  );
}
