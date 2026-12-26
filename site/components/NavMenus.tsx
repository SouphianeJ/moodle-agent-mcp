'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { NavGroup } from '@/lib/nav';
import { NavLinks } from './NavLinks';

/** The groups of the bar: native disclosures, one open at a time, closed by a link, by Escape, or by a touch or a tab outside. */
export function NavMenus({ groups }: { groups: NavGroup[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
  useEffect(() => {
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  return (
    <div
      className="nav-menus"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        const summary = ref.current?.querySelector<HTMLElement>('details[open] > summary');
        close();
        summary?.focus();
      }}
    >
      {groups.map((g) => (
        <details key={g.label} name="nav" className={g.items.some((i) => i.href === pathname) ? 'nav-menu here' : 'nav-menu'}>
          <summary>{g.label}</summary>
          <div className="nav-drop" onClick={close}>
            <NavLinks items={g.items} />
          </div>
        </details>
      ))}
    </div>
  );
}
