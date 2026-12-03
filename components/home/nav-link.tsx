'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Matches `/docs` and everything below it; other routes match exactly. */
function isActive(pathname: string, href: string, nested: boolean) {
  const path = pathname.replace(/\/$/, '') || '/';
  if (nested) return path === href || path.startsWith(`${href}/`);
  return path === href;
}

/** Top-nav link for the home routes, with an accessible active state (aria-current). */
export function HomeNavLink({
  href,
  children,
  nested = false,
}: {
  href: string;
  children: ReactNode;
  nested?: boolean;
}) {
  const active = isActive(usePathname(), href, nested);
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className="relative inline-flex items-center px-2 py-2 text-sm text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring aria-[current=page]:font-medium aria-[current=page]:text-fd-primary aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 aria-[current=page]:after:-bottom-px aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-fd-primary"
    >
      {children}
    </Link>
  );
}
