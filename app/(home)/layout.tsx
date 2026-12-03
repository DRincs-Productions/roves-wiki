import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { SiteHeader } from '@/components/home/site-header';
import { baseOptions } from '@/lib/layout.shared';

// The home routes (Roves, Modding, Agents) share one header. Fumadocs renders it through
// `nav.component`, inside HomeLayout's context, so it reuses Fumadocs' search trigger, theme
// switch and the social links from baseOptions(); the docs keep Fumadocs' own navbar.
export default function Layout({ children }: { children: ReactNode }) {
  const options = baseOptions();
  return (
    <HomeLayout {...options} nav={{ ...options.nav, component: <SiteHeader /> }}>
      {children}
    </HomeLayout>
  );
}
