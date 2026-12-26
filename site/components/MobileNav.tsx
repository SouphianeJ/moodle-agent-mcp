'use client';

import { useEffect, useRef } from 'react';
import type { NavGroup } from '@/lib/nav';
import { MenuIcon } from './Icons';
import { NavLinks, type NavItem } from './NavLinks';

/** The menu of small screens: a disclosure that closes once a link is followed, Escape is pressed, or one touches or tabs out of it. */
export function MobileNav({ label, home, groups }: { label: string; home: NavItem; groups: NavGroup[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute('open');
  useEffect(() => {
    const outside = (e: Event) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  return (
    <details
      className="mobile-nav"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          close();
          ref.current?.querySelector('summary')?.focus();
        }
      }}
    >
      <summary className="icon-btn" aria-label={label} title={label}>
        <MenuIcon />
      </summary>
      <nav className="mobile-panel" aria-label={label} onClick={close}>
        <NavLinks items={[home]} />
        {groups.map((g) => (
          <div key={g.label} className="mobile-group">
            <p>{g.label}</p>
            <NavLinks items={g.items} />
          </div>
        ))}
      </nav>
    </details>
  );
}
