'use client';

import { useEffect, useRef } from 'react';
import { MenuIcon } from './Icons';
import { NavLinks, type NavItem } from './NavLinks';

/** The menu of small screens: a disclosure that closes once a link is followed, Escape is pressed, or one touches or tabs out of it. */
export function MobileNav({ label, items }: { label: string; items: NavItem[] }) {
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
        <NavLinks items={items} />
      </nav>
    </details>
  );
}
