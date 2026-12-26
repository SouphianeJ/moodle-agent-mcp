import Link from 'next/link';
import type { Dict } from '@/content/types';
import { href, type Locale } from '@/lib/i18n';
import { navGroups } from '@/lib/nav';
import { LangSwitch } from './LangSwitch';
import { MobileNav } from './MobileNav';
import { NavMenus } from './NavMenus';
import { ThemeToggle } from './ThemeToggle';

export function Header({ lang, t }: { lang: Locale; t: Dict['nav'] }) {
  const groups = navGroups(lang, t);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={href(lang)} className="brand" aria-label={`MagicMood, ${t.home}`}>
          {/* The kit lockup for dark backgrounds: the header is always on the night violet. */}
          {/* Under 360 px the lockup would fall below its smallest size (180 px): the mark alone stands in. */}
          <picture>
            <source media="(max-width: 359px)" srcSet="/brand/mark-light.svg" />
            <img src="/brand/lockup-light.svg" alt="MagicMood" width={188} height={28} />
          </picture>
        </Link>
        <nav className="nav" aria-label={t.menu}>
          <NavMenus groups={groups} />
          <Link className="btn btn-primary nav-cta" href={href(lang, 'install')}>
            {t.install}
          </Link>
        </nav>
        <div className="tools">
          <LangSwitch lang={lang} text={t.otherLang} label={t.otherLangLabel} />
          <ThemeToggle label={t.theme} />
          <MobileNav label={t.menu} home={{ href: href(lang), label: t.home }} groups={groups} />
        </div>
      </div>
    </header>
  );
}
