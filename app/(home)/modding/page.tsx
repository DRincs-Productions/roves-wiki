import { ArrowRight, BookOpen, Code2, FileStack, MousePointerClick, PackageCheck, Terminal } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyCommand } from '@/components/home/copy-command';
import { IntroScope } from '@/components/home/motion';
import { Frame, FramedImage, Section, SectionHeading, frameButtonClass } from '@/components/home/frame';

export const metadata: Metadata = {
  title: 'Mods and DLC - Roves',
  description:
    'Let players add community mods and ship your own official DLC. Scaffold, test and package add-ons with the Roves CLI or Packmaster.',
};

const modsGuide = '/docs/integrations/mods-dlc';

const comparison: { label: string; mod: string; dlc: string }[] = [
  { label: 'Made by', mod: 'Anyone', dlc: 'You, the game developer' },
  {
    label: 'Where it lives',
    mod: "mods/ next to the game, or the player's profile folder",
    dlc: 'dlc/ next to the game',
  },
  { label: 'Shipped in your package', mod: 'No, the player adds it', dlc: 'Yes, with roves bundle --dlc' },
  { label: 'File name', mod: '<id>-<version>.rovesmod', dlc: '<id>.rovesmod' },
  {
    label: 'Loads when',
    mod: 'Always, unless mods are turned off',
    dlc: 'It matches one of your recorded official DLC',
  },
  { label: 'Steam ownership check', mod: 'No', dlc: 'Optional (steamAppId)' },
];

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

const abilities = [
  {
    icon: <FileStack className="size-5" />,
    title: 'Replace or add files',
    text: 'An overrides/ folder mirrors your game paths: images, sounds, translations, story files and JSON data, with no code.',
  },
  {
    icon: <Code2 className="size-5" />,
    title: 'Run code',
    text: "A mod's main module receives the api object your game passes to mods.loadAll(api). You choose what modders can reach.",
  },
  {
    icon: <PackageCheck className="size-5" />,
    title: 'Only your DLC load',
    text: 'Roves records each official DLC with a fingerprint of the exact file. A changed or third-party DLC is never started.',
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
    <main className="flex flex-1 flex-col">
      <section aria-labelledby="modding-title" className="mx-auto w-full max-w-6xl px-6 pt-10 pb-8 sm:pt-14">
        <Frame size="hero" className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 p-6 sm:p-10 md:grid-cols-2 lg:p-12">
          <IntroScope className="min-w-0">
            <h1 id="modding-title" data-intro="0" className="text-4xl text-fd-foreground sm:text-5xl">
              Mods and official DLC
            </h1>
            <p data-intro="1" className="mt-4 text-lg text-fd-muted-foreground">
              Roves lets you create community mods and official DLC for your game. Use the Roves CLI or Packmaster to
              scaffold, test and package add-ons. Mods can add or override game content, and you can bundle official DLC
              with your game.
            </p>
            <p data-intro="1" className="mt-3 text-sm text-fd-muted-foreground">
              Desktop only (Windows, macOS, Linux): player v0.9.2+, @drincs/roves-cli 0.6+ and @drincs/roves-api 0.11+.
            </p>
            <div data-intro="2" className="mt-6 flex flex-wrap gap-3">
              <Link href={modsGuide} className={frameButtonClass('primary')}>
                <BookOpen aria-hidden="true" className="size-4" />
                Read the guide
              </Link>
              <a href="#workflows" className={frameButtonClass()}>
                CLI and GUI workflows
              </a>
            </div>
          </IntroScope>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/showcase/modding.webp"
            alt="Roves modding artwork"
            fetchPriority="high"
            decoding="async"
            className="roves-cut roves-frame-media h-auto w-full"
          />
        </Frame>
      </section>

      <Section labelledBy="compare">
        <SectionHeading id="compare" title="Mods vs official DLC">
          Each add-on has an id, a name, a description, a cover image and its own version, and says which versions of
          your game it works with. Your game lists them through roves-api and lets the player turn them on and off.
        </SectionHeading>
        <Frame className="mt-8 overflow-x-auto p-2 sm:p-4">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">Differences between mods and official DLC</caption>
            <thead>
              <tr className="border-b border-fd-border">
                <th scope="col" className="p-3 font-medium text-fd-muted-foreground">
                  <span className="sr-only">Property</span>
                </th>
                <th scope="col" className="p-3 font-heading text-lg text-fd-foreground">
                  Mod
                </th>
                <th scope="col" className="p-3 font-heading text-lg text-fd-foreground">
                  DLC
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-fd-border last:border-0">
                  <th scope="row" className="p-3 font-medium text-fd-foreground">
                    {row.label}
                  </th>
                  <td className="p-3 text-fd-muted-foreground">{row.mod}</td>
                  <td className="p-3 text-fd-muted-foreground">{row.dlc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Frame>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {abilities.map((item) => (
            <li key={item.title}>
              <Frame className="h-full p-6">
                <span aria-hidden="true" className="text-[var(--roves-edge-alt)]">
                  {item.icon}
                </span>
                <h3 className="mt-3 text-xl text-fd-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-fd-muted-foreground">{item.text}</p>
              </Frame>
            </li>
          ))}
        </ul>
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
