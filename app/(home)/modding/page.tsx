import { ArrowRight, BookOpen, Code2, Languages, MousePointerClick, PackageCheck, Terminal } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CopyCommand } from '@/components/home/copy-command';
import { Frame, FramedImage, Section, SectionHeading, frameButtonClass } from '@/components/home/frame';
import { HeroArt, heroGridClass, heroSectionClass } from '@/components/home/hero-art';
import { IntroScope, Reveal } from '@/components/home/motion';

export const metadata: Metadata = {
  title: 'Mods and DLC - Roves',
  description:
    'Let players add community mods and ship your own official DLC. Scaffold, test and package add-ons with the Roves CLI or Packmaster.',
};

const modsGuide = '/docs/integrations/mods-dlc';

const cliSteps: { command: string; text: string }[] = [
  {
    command: 'roves mod create',
    text: 'Asks what you are making and sets up a TypeScript project with build, lint and tests.',
  },
  {
    command: 'roves mod dev --game "C:/Games/MyGame"',
    text: 'Starts the game with your mod loaded from disk and already enabled.',
  },
  {
    command: 'roves mod check --game "C:/Games/MyGame"',
    text: 'Reports what would make the mod incompatible with that copy of the game.',
  },
  { command: 'roves mod pack', text: 'Writes a single .rovesmod file that players drop in the mods/ folder.' },
  {
    command: 'roves bundle -c dist --dlc ./dlc/chapter-6',
    text: 'Ships an official DLC in the dlc/ folder next to your game.',
  },
];

// What people can build. Each card names the mechanism that makes it work, so the page stays
// in step with the Mods and DLC guide.
const builds: { icon: ReactNode; title: string; who: string; text: string; tags: string[] }[] = [
  {
    icon: <Languages className="size-5" />,
    title: 'Translations and texture packs',
    who: 'Community mods, no code',
    text: 'An overrides/ folder mirrors your game paths. A mod that ships overrides/assets/backgrounds/park.png replaces your park background; new paths add files. Translations, images, sounds, story files and JSON data change this way without your game doing anything special.',
    tags: ['overrides/'],
  },
  {
    icon: <Code2 className="size-5" />,
    title: 'Scripted mods on your API',
    who: 'Community mods, with code',
    text: "Your game calls mods.loadAll(api) and every enabled mod's main module receives that api object. Expose only what modders should reach, such as adding a story label, a character or a minigame.",
    tags: ['mods.loadAll(api)', 'defineMod'],
  },
  {
    icon: <PackageCheck className="size-5" />,
    title: 'New chapters and optional add-ons',
    who: 'Official DLC, by you',
    text: 'Pack a chapter from your game project and Roves records its id, version and file fingerprint. Ship it in dlc/ next to the game, or sell it separately with an optional Steam ownership check. A changed or third-party DLC is never started.',
    tags: ['roves-dlc.json', 'roves bundle --dlc'],
  },
];

const docs = [
  {
    href: modsGuide,
    title: 'Mods and DLC guide',
    text: 'Package layout, libraries, the mods API and packaging rules.',
  },
  { href: '/docs/cli#mods-and-dlc', title: 'CLI', text: 'The roves mod commands and roves bundle --dlc.' },
  { href: '/docs/packmaster', title: 'Packmaster', text: 'The Mods & DLC workspace in the desktop GUI.' },
  { href: '/docs/roves-api', title: 'roves-api', text: 'List, enable and load mods from your game.' },
];

export default function ModdingPage() {
  return (
    // Same widths as the home page: the open hero up to 90rem, the following sections up to
    // 80rem through Section's custom properties, with 2rem gutters from lg.
    <main className="flex flex-1 flex-col [--roves-section-max:80rem] lg:[--roves-section-gutter:2rem]">
      <section aria-labelledby="modding-title" className={heroSectionClass}>
        <IntroScope className={heroGridClass}>
          <div className="min-w-0">
            <h1 id="modding-title" data-intro="0" className="max-w-xl text-4xl text-fd-foreground sm:text-5xl lg:text-6xl">
              Modding &amp; official DLC
            </h1>
            <p data-intro="1" className="mt-5 max-w-xl text-lg text-fd-foreground sm:text-xl">
              Make your game easy to extend, for your players and for you.
            </p>
            <p data-intro="1" className="mt-4 max-w-xl text-base text-fd-muted-foreground sm:text-lg">
              Community mods and your official DLC share one workflow: scaffold, test and pack a single .rovesmod file
              with the Roves CLI or Packmaster. You register each DLC, and the player loads it only when it matches the
              list recorded in your packaged game. Community mods need no individual registration: once enabled, every
              compatible mod loads.
            </p>
            <p data-intro="1" className="mt-3 max-w-xl text-sm text-fd-muted-foreground">
              Desktop only (Windows, macOS, Linux): player v0.9.2+, @drincs/roves-cli 0.6+ and @drincs/roves-api 0.11+.
            </p>
            <div data-intro="3" className="mt-7 flex flex-wrap gap-3">
              <Link href={modsGuide} className={frameButtonClass('primary')}>
                <BookOpen aria-hidden="true" className="size-4" />
                Read the guide
              </Link>
            </div>
          </div>

          <HeroArt
            src="/showcase/modding-hero.webp"
            alt="A cloaked adventurer assembles a modular sword from interchangeable rune-etched parts in a volcanic workshop"
          />
        </IntroScope>
      </section>

      <Section labelledBy="build">
        <SectionHeading id="build" title="What people can build">
          Each add-on has an id, a name, a description, a cover image and its own version, and says which versions of
          your game it works with. Your game lists them through roves-api and lets the player turn them on and off.
        </SectionHeading>
        <Reveal items=":scope > ul > li">
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {builds.map((item) => (
              <li key={item.title}>
                <Frame className="flex h-full flex-col p-6">
                  <span aria-hidden="true" className="text-[var(--roves-edge-alt)]">
                    {item.icon}
                  </span>
                  <h3 className="mt-3 text-xl text-fd-foreground">{item.title}</h3>
                  <p className="roves-status mt-1">{item.who}</p>
                  <p className="mt-3 text-sm text-fd-muted-foreground">{item.text}</p>
                  <ul aria-label="Where it happens" className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <code className="rounded-sm border border-fd-border bg-fd-muted px-1.5 py-0.5 text-xs text-fd-foreground">
                          {tag}
                        </code>
                      </li>
                    ))}
                  </ul>
                </Frame>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section labelledBy="workflows-title" id="workflows" className="scroll-mt-20">
        <SectionHeading id="workflows-title" title="From the terminal or the GUI" />
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-2xl text-fd-foreground">
              <Terminal aria-hidden="true" className="size-5 text-[var(--roves-edge-alt)]" />
              Roves CLI
            </h3>
            <p className="mt-2 text-sm text-fd-muted-foreground">Install it globally, then:</p>
            <div className="mt-3">
              <CopyCommand command="npm install -g @drincs/roves-cli" label="Install the Roves CLI" />
            </div>
            <ol className="mt-5 grid gap-4">
              {cliSteps.map((step) => (
                <li key={step.command}>
                  <CopyCommand command={step.command} />
                  <p className="mt-1.5 text-sm text-fd-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-2xl text-fd-foreground">
              <MousePointerClick aria-hidden="true" className="size-5 text-[var(--roves-edge-alt)]" />
              Packmaster
            </h3>
            <p className="mt-2 text-sm text-fd-muted-foreground">
              The Game / Mods &amp; DLC switch opens a workspace that creates a mod or DLC project, opens an existing
              one, checks it against a packaged game, packs the .rovesmod and starts the game with it for a quick try.
            </p>
            <FramedImage
              src="/showcase/packmaster-mods.webp"
              alt="The Mods & DLC workspace in Roves Packmaster"
              className="mt-5"
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="modding-docs" className="pb-24">
        <SectionHeading id="modding-docs" title="Go deeper" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {docs.map((doc) => (
            <li key={doc.href}>
              <Link href={doc.href} className="roves-frame roves-frame--interactive flex h-full flex-col p-5">
                <span className="flex items-center justify-between font-heading text-xl text-fd-foreground">
                  {doc.title}
                  <ArrowRight aria-hidden="true" className="size-4 text-fd-primary" />
                </span>
                <span className="mt-2 text-sm text-fd-muted-foreground">{doc.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
