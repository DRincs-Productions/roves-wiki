'use client';

import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import type { IconItemType } from 'fumadocs-ui/layouts/shared';
import { Ellipsis } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LogoImg from '@/app/icon.png';
import { appName } from '@/lib/shared';

/** The three home routes. The docs are reached from the page CTAs, not from this bar. */
const routes = [
  { text: 'Home', href: '/' },
  { text: 'Modding', href: '/modding' },
  { text: 'Agents', href: '/agents' },
];

function normalize(pathname: string) {
  return pathname.replace(/\/$/, '') || '/';
}

/**
 * Header of the home routes, passed to Fumadocs' HomeLayout as `nav.component`. It keeps
 * Fumadocs' own search trigger and theme switch (from the layout slots) and the social links
 * from the shared layout options; only the arrangement and the route navigation are Roves'.
 */
export function SiteHeader() {
  const { navItems, slots } = useHomeLayout();
  const pathname = normalize(usePathname());
  const socials = navItems.filter((item): item is IconItemType => item.type === 'icon');
  const SearchFull = slots.searchTrigger ? slots.searchTrigger.full : null;
  const SearchSmall = slots.searchTrigger ? slots.searchTrigger.sm : null;
  const ThemeSwitch = slots.themeSwitch || null;

  return (
    <MotionConfig reducedMotion="user">
      <header id="nd-nav" className="roves-header sticky top-0 z-40">
        <div className="mx-auto grid max-w-[90rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:h-14 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="roves-header__brand inline-flex h-12 items-center gap-2 justify-self-start sm:h-auto"
            aria-label={`${appName} home`}
          >
            <Image src={LogoImg} alt="" width={34} height={34} priority className="size-8.5" />
            <span aria-hidden="true" className="roves-wordmark text-2xl">
              {appName}
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="col-span-2 row-start-2 justify-self-center pb-2.5 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:pb-0"
          >
            <ul className="roves-nav">
              {routes.map((route) => {
                const active = pathname === route.href;
                return (
                  <li key={route.href} className="relative">
                    {active && (
                      <motion.span
                        layoutId="roves-nav-marker"
                        aria-hidden="true"
                        className="roves-nav__marker"
                        transition={{ type: 'spring', bounce: 0.12, duration: 0.4 }}
                      />
                    )}
                    <Link
                      href={route.href}
                      aria-current={active ? 'page' : undefined}
                      className="roves-nav__link"
                    >
                      {route.text}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="col-start-2 row-start-1 flex items-center justify-end gap-1.5 sm:col-start-3">
            {SearchFull && (
              <SearchFull hideIfDisabled className="w-full max-w-[200px] rounded-md ps-2.5 max-lg:hidden" />
            )}
            {SearchSmall && <SearchSmall hideIfDisabled className="p-2 lg:hidden" />}
            {ThemeSwitch && <ThemeSwitch className="max-lg:hidden" />}
            {socials.length > 0 && (
              <ul className="flex items-center max-lg:hidden">
                {socials.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={item.label ?? String(item.text)}
                      className="roves-header__icon"
                    >
                      {item.icon}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Popover>
              <PopoverTrigger aria-label="More links and theme" className="roves-header__icon lg:hidden">
                <Ellipsis aria-hidden="true" className="size-5" />
              </PopoverTrigger>
              <PopoverContent align="end" className="flex w-56 flex-col gap-1 p-2">
                {socials.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-3 rounded-md px-2.5 py-2 text-sm text-fd-popover-foreground transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-fd-ring [&_svg]:size-4.5"
                  >
                    <span aria-hidden="true" className="inline-flex w-5 justify-center">
                      {item.icon}
                    </span>
                    {item.label ?? item.text}
                  </a>
                ))}
                {ThemeSwitch && (
                  <div className="mt-1 flex items-center justify-between border-t border-fd-border px-2.5 pt-2.5 pb-1 text-sm text-fd-muted-foreground">
                    Theme
                    <ThemeSwitch />
                  </div>
                )}
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}
