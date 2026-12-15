import type { ReactNode } from 'react';

export function MobileNavigation({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="mobile-menu">
      <summary className="menu-trigger">
        <span className="sr-only">{label}</span>
        <span className="menu-icon" aria-hidden="true"><span /><span /></span>
      </summary>
      {children}
    </details>
  );
}
