import Link from 'next/link';
import type { Dict } from '@/content/types';
import { href, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

export function Footer({ lang, t, nav }: { lang: Locale; t: Dict['footer']; nav: Dict['nav'] }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            {/* The lockup for light backgrounds, and the one for dark backgrounds under the dark theme (globals.css). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="footer-logo on-light" src="/brand/lockup-dark.svg" alt="MagicMood" width={188} height={28} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="footer-logo on-dark" src="/brand/lockup-light.svg" alt="MagicMood" width={188} height={28} />
            <p className="footer-product">{t.product}</p>
            <p style={{ margin: '4px 0 0' }}>{t.tagline}</p>
          </div>
          <nav aria-label={t.label}>
            <Link href={href(lang, 'about')}>{nav.about}</Link>
            <Link href={href(lang, 'faq')}>{nav.faq}</Link>
            <Link href={href(lang, 'privacy')}>{nav.privacy}</Link>
            <Link href={href(lang, 'plugins')}>{nav.plugins}</Link>
            <Link href={href(lang, 'legal')}>{nav.legal}</Link>
            <a href={`mailto:${site.contact}`}>{t.contact}</a>
            <a href={site.repo} rel="noopener">{t.source}</a>
          </nav>
        </div>
        <p className="footer-small">
          {t.licence} · {t.noCookies}
        </p>
      </div>
    </footer>
  );
}
