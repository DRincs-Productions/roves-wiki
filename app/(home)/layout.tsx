import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { LinkItemType } from 'fumadocs-ui/layouts/shared';
import { HomeNavLink } from '@/components/home/nav-link';
import { baseOptions } from '@/lib/layout.shared';

// Top navigation of the home routes: Roves, Modding, Agents and the docs. On the desktop bar
// they are custom links that set aria-current on the active route; the mobile menu uses
// Fumadocs' own items, which close the menu on navigation and mark the active one.
const homeRoutes = [
  { text: 'Roves', url: '/', nested: false },
  { text: 'Modding', url: '/modding', nested: false },
  { text: 'Agents', url: '/agents', nested: false },
  { text: 'Docs', url: '/docs', nested: true },
];

const homeLinks: LinkItemType[] = homeRoutes.flatMap(({ text, url, nested }): LinkItemType[] => [
  {
    type: 'custom',
    on: 'nav',
    children: (
      <HomeNavLink href={url} nested={nested}>
        {text}
      </HomeNavLink>
    ),
  },
  { type: 'main', on: 'menu', text, url, active: nested ? 'nested-url' : 'url' },
]);

export default function Layout({ children }: { children: ReactNode }) {
  const options = baseOptions();
  return (
    <HomeLayout {...options} links={[...homeLinks, ...(options.links ?? [])]}>
      {children}
    </HomeLayout>
  );
}
