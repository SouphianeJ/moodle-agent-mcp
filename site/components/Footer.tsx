import Link from 'next/link';
import type { Dict } from '@/content/types';
import { href, type Locale } from '@/lib/i18n';
import { navGroups } from '@/lib/nav';
import { site } from '@/lib/site';

export function Footer({ lang, t, nav }: { lang: Locale; t: Dict['footer']; nav: Dict['nav'] }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lockup-light.svg" alt="MagicMood" width={188} height={28} />
            <p className="footer-product">{t.product}</p>
            <p style={{ margin: '4px 0 0' }}>{t.tagline}</p>
          </div>
          <nav aria-label={t.label}>
            {navGroups(lang, nav).map((g) => (
              <div key={g.label}>
                <p className="footer-title">{g.label}</p>
                {g.items.map((i) => (
                  <Link key={i.href} href={i.href} prefetch={false}>
                    {i.label}
                  </Link>
                ))}
              </div>
            ))}
            <div>
              <p className="footer-title">{t.project}</p>
              <a href={site.repo} rel="noopener">
                {t.source}
              </a>
              <a href={`mailto:${site.contact}`}>{t.contact}</a>
              <Link href={href(lang, 'legal')} prefetch={false}>
                {nav.legal}
              </Link>
            </div>
          </nav>
        </div>
        <p className="footer-small">
          {t.licence} · {t.noCookies}
        </p>
        <p className="footer-marks">{t.trademarks}</p>
      </div>
    </footer>
  );
}
