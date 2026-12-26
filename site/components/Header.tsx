import Link from 'next/link';
import type { Dict } from '@/content/types';
import { href, type Locale } from '@/lib/i18n';
import { LangSwitch } from './LangSwitch';
import { MobileNav } from './MobileNav';
import { NavLinks, type NavItem } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

export function Header({ lang, t }: { lang: Locale; t: Dict['nav'] }) {
  const items: NavItem[] = [
    { href: href(lang, 'examples'), label: t.examples },
    { href: href(lang, 'demos'), label: t.demos },
    { href: href(lang, 'scenarios'), label: t.scenarios },
    { href: href(lang, 'security'), label: t.security },
    { href: href(lang, 'approval'), label: t.approval },
    { href: href(lang, 'privacy'), label: t.privacy },
    { href: href(lang, 'install'), label: t.install },
    { href: href(lang, 'skills'), label: t.skills },
    { href: href(lang, 'model-tests'), label: t.tests },
    { href: href(lang, 'study'), label: t.study },
    { href: href(lang, 'faq'), label: t.faq },
  ];
  // The bar has no room for these two: they stay in the menu of small screens and in the footer.
  const more: NavItem[] = [{ href: href(lang, 'about'), label: t.about }, { href: href(lang, 'plugins'), label: t.plugins }];
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={href(lang)} className="brand" aria-label={`MagicMood, ${t.home}`}>
          {/* The kit lockup for dark backgrounds: the header is always on the night violet. */}
          {/* Under 360 px the lockup would fall below its smallest size (180 px): the mark alone stands in. */}
          <picture>
            <source media="(max-width: 359px)" srcSet="/brand/mark-light.svg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lockup-light.svg" alt="MagicMood" width={188} height={28} />
          </picture>
        </Link>
        <nav className="nav" aria-label={t.menu}>
          <NavLinks items={items} />
        </nav>
        <div className="tools">
          <LangSwitch lang={lang} text={t.otherLang} label={t.otherLangLabel} />
          <ThemeToggle label={t.theme} />
          <MobileNav label={t.menu} items={[{ href: href(lang), label: t.home }, ...items, ...more]} />
        </div>
      </div>
    </header>
  );
}
