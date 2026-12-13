import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  Globe,
  Monitor,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  type SimpleIcon,
  siAndroid,
  siApple,
  siBabylondotjs,
  siIos,
  siLinux,
  siPlaycanvas,
  siRust,
  siThreedotjs,
  siWgpu,
} from 'simple-icons';
import { Contributing } from '@/components/contributing';
import { BrandIcon } from '@/components/home/brand-icon';
import { CopyCommand } from '@/components/home/copy-command';
import { Frame, FramedImage, Section, SectionHeading, frameButtonClass } from '@/components/home/frame';
import { IntroScope, Reveal } from '@/components/home/motion';
import { type StackTab, StackTabs } from '@/components/home/stack-tabs';
import { PackmasterVersion } from '@/components/home/packmaster-version';
import { PlatformDownloadButton } from '@/components/platform-download-button';
import { productTitle, tagline } from '@/lib/shared';

export const metadata: Metadata = {
  title: productTitle,
  description: tagline,
};

const cliInstall = 'npm install -g @drincs/roves-cli';
const pixiVnUrl = 'https://pixi-vn.com/';

// Examples of what runs in Roves. Icons come from simple-icons; engines that are not in
// simple-icons use their official logos served from public/showcase.
const gameTools: { name: string; href: string; icon?: SimpleIcon; image?: string }[] = [
  { name: 'PixiJS', href: 'https://pixijs.com/', image: '/showcase/pixijs.png' },
  { name: 'Three.js', href: 'https://threejs.org/', icon: siThreedotjs },
  { name: 'Phaser', href: 'https://phaser.io/', image: '/showcase/phaser.png' },
  { name: 'Excalibur.js', href: 'https://excaliburjs.com/', image: '/showcase/excalibur.png' },
  { name: 'KAPLAY', href: 'https://kaplayjs.com/', image: '/showcase/kaplay.png' },
  { name: 'Babylon.js', href: 'https://www.babylonjs.com/', icon: siBabylondotjs },
  { name: 'PlayCanvas', href: 'https://playcanvas.com/', icon: siPlaycanvas },
  { name: 'GDevelop', href: 'https://gdevelop.io/', image: '/showcase/gdevelop.png' },
];

const platforms: {
  title: string;
  status: string;
  href: string;
  image: string;
  icon: ReactNode;
  text: string;
  rows: { name: string; detail: string; icon?: SimpleIcon }[];
}[] = [
  {
    title: 'Desktop',
    status: 'Chromium through CEF',
    href: '/docs/player',
    image: '/showcase/desktop.webp',
    icon: <Monitor className="size-5" />,
    text: 'The same web build runs in the same Chromium engine on every desktop platform.',
    rows: [
      { name: 'Windows x64', detail: 'Direct3D 12' },
      { name: 'macOS arm64', detail: 'Metal', icon: siApple },
      { name: 'Linux x64', detail: 'Vulkan', icon: siLinux },
    ],
  },
  {
    title: 'Mobile',
    status: 'System WebView',
    href: '/docs/mobile',
    image: '/showcase/mobile.webp',
    icon: <Smartphone className="size-5" />,
    text: 'Uses the system WebView instead of bundling CEF, for a smaller app package.',
    rows: [
      { name: 'Android', detail: 'Android WebView (Chromium)', icon: siAndroid },
      { name: 'iOS', detail: 'WKWebView (WebKit)', icon: siIos },
    ],
  },
  {
    title: 'Console',
    status: 'Feasibility stage',
    href: '/docs/console',
    image: '/showcase/console.webp',
    icon: <Gamepad2 className="size-5" />,
    text: 'The goal is to reuse the web game build with a console-compatible runtime. Console builds are not available yet.',
    rows: [],
  },
];

const stackTabs: StackTab[] = [
  {
    id: 'chromium',
    label: 'Chromium / CEF',
    icon: <Globe aria-hidden="true" className="size-4" />,
    content: (
      <StackPanel
        title="Chromium through the Chromium Embedded Framework"
        href="https://bitbucket.org/chromiumembedded/cef"
      >
        Chromium renders and runs your game with its own V8, so familiar web APIs such as Canvas, WebGL and Web Audio
        behave the same on Windows, macOS and Linux. Chromium&apos;s sandbox keeps the game walled off from the rest of
        the system, as it isolates a tab in Chrome.
      </StackPanel>
    ),
  },
  {
    id: 'rust',
    label: 'Rust',
    icon: <BrandIcon icon={siRust} className="size-4" />,
    content: (
      <StackPanel title="Written in Rust" href="https://www.rust-lang.org/">
        The desktop player is written in Rust and built on maintained libraries. Roves ships it prebuilt, so packaging a
        game needs no Rust or C toolchain.
      </StackPanel>
    ),
  },
  {
    id: 'sdl3',
    label: 'SDL3',
    icon: <Gamepad2 aria-hidden="true" className="size-4" />,
    content: (
      <StackPanel title="SDL3 for windows and input" href="https://www.libsdl.org/">
        SDL3 opens the game window and handles keyboard, mouse and other input before Roves hands the events to
        Chromium.
      </StackPanel>
    ),
  },
  {
    id: 'wgpu',
    label: 'wgpu',
    icon: <BrandIcon icon={siWgpu} className="size-4" />,
    content: (
      <StackPanel title="wgpu to present frames on the GPU" href="https://wgpu.rs/">
        wgpu presents Chromium&apos;s frames on your graphics card through each platform&apos;s backend: Direct3D 12 on
        Windows, Metal on macOS and Vulkan on Linux.
      </StackPanel>
    ),
  },
];

function StackPanel({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <>
      <h3 className="text-2xl text-fd-foreground">{title}</h3>
      <p className="mt-3 max-w-3xl text-fd-muted-foreground">{children}</p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fd-primary hover:underline"
      >
        Project website <ArrowRight aria-hidden="true" className="size-4" />
      </a>
    </>
  );
}

export default function HomePage() {
  return (
    // The landing page is wider than the other home routes: the hero up to 90rem (1440px), the
    // other sections up to 80rem (1280px) through Section's custom properties, with 2rem
    // gutters from lg. Phones keep the default 1.5rem gutters; the shared header (SiteHeader)
    // matches the hero's 90rem width and 2rem lg gutters.
    <main className="flex flex-1 flex-col [--roves-section-max:80rem] lg:[--roves-section-gutter:2rem]">
      {/* Hero: an open editorial layout. Copy, downloads and the docs CTAs sit on the page
          itself (no frame around them); the artwork is its own composition on the right, and
          below lg it follows the copy so the downloads stay near the top on a phone. On wide
          screens the artwork takes the extra width while the copy keeps its max-w-xl measure.
          data-intro steps follow the reading order (see IntroScope). */}
      <section
        aria-labelledby="hero-title"
        className="mx-auto w-full max-w-[90rem] px-6 pt-8 pb-10 sm:pt-14 lg:px-8 lg:pt-20"
      >
        <IntroScope className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-x-20">
          <div className="min-w-0">
            <p data-intro="0" className="roves-wordmark text-6xl sm:text-7xl lg:text-8xl">
              Roves
            </p>
            <h1
              id="hero-title"
              data-intro="1"
              className="mt-5 max-w-xl text-3xl text-fd-foreground sm:mt-6 sm:text-4xl lg:text-5xl"
            >
              Cross-Platform Shell for Web Games
            </h1>
            <p data-intro="1" className="mt-4 max-w-xl text-base text-fd-muted-foreground sm:text-lg">
              Roves embeds your web game in a native app. Use the same web build and a shared packaging workflow
              to distribute it on Windows, macOS, Linux, Android, and iOS.
            </p>

            <div data-intro="2" className="mt-7 min-w-0 sm:mt-8">
              <p className="text-sm font-medium text-fd-foreground">Download Packmaster, the desktop GUI</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {(['windows', 'macos', 'linux'] as const).map((platform) => (
                  <PlatformDownloadButton key={platform} platform={platform} className={frameButtonClass('primary')} />
                ))}
                <PackmasterVersion className="text-sm font-medium text-fd-muted-foreground tabular-nums no-underline hover:text-fd-foreground" />
              </div>
              <p className="mt-5 text-sm font-medium text-fd-foreground sm:mt-6">Or install the CLI globally</p>
              <div className="mt-3 max-w-md min-w-0">
                <CopyCommand command={cliInstall} label="Install the Roves CLI" />
              </div>
            </div>
            <div data-intro="3" className="mt-6 flex flex-wrap gap-3">
              <Link href="/docs" className={frameButtonClass()}>
                <BookOpen aria-hidden="true" className="size-4" />
                Read the docs
              </Link>
              <Link href="/docs/action" className={frameButtonClass()}>
                <Workflow aria-hidden="true" className="size-4" />
                GitHub Action
              </Link>
            </div>
          </div>

          <figure data-intro="2" className="roves-hero-art">
            <div className="roves-hero-art__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/showcase/hero-game.webp"
                alt="A cloaked traveler leaps between basalt platforms in a volcanic gorge"
                fetchPriority="high"
                decoding="async"
                width={1280}
                height={720}
                className="block aspect-video h-auto w-full object-cover"
              />
            </div>
            <figcaption className="roves-hero-art__caption">Illustrative game artwork</figcaption>
          </figure>
        </IntroScope>
      </section>

      <Section labelledBy="gui" className="grid items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <SectionHeading id="gui" title="Package with a GUI">
            Packmaster is a desktop GUI over the same packaging options as the CLI: platforms, Steam, icons, mods and
            DLC. Pick your build, configure the release and generate.
          </SectionHeading>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/docs/packmaster" className={frameButtonClass('primary')}>
              Packmaster guide <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
        <Reveal>
          <FramedImage
            src="/showcase/packmaster.webp"
            lightSrc="/showcase/packmaster-light.webp"
            alt="Roves Packmaster's game folder picker"
          />
        </Reveal>
      </Section>

      {/* Heading and logo grid share the left column, the artwork sits on the right from lg;
          below lg everything stacks in reading order. Compact tiles: 2 columns on phones, 4 from sm. */}
      <Section labelledBy="tools" className="grid items-center gap-10 lg:grid-cols-2">
        <div className="min-w-0">
          <SectionHeading id="tools" title="Works with the tools you use">
            Use your preferred web game engine or rendering library. You can also use a framework like React for menus,
            overlays or the rest of the interface.
          </SectionHeading>
          <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {gameTools.map((tool) => (
              <li key={tool.name} className="min-w-0">
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="roves-frame roves-frame--sm roves-frame--interactive roves-frame--tile flex h-full flex-col items-center gap-1.5 px-2 py-2.5 text-center text-sm font-medium text-fd-foreground"
                >
                  <span aria-hidden="true" className="flex size-14 items-center justify-center sm:size-16">
                    {tool.icon && <BrandIcon icon={tool.icon} className="size-12 sm:size-14" />}
                    {tool.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={tool.image}
                        alt=""
                        width={64}
                        height={64}
                        loading="lazy"
                        className="size-14 rounded-sm object-contain sm:size-16"
                      />
                    )}
                  </span>
                  <span className="max-w-full break-words leading-tight">{tool.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Reveal>
          <FramedImage
            src="/showcase/game.webp"
            alt="Pixel-art adventurer overlooking a volcanic valley"
          />
        </Reveal>
      </Section>

      <Section labelledBy="platforms">
        <SectionHeading id="platforms" title="Desktop today, more to come" />
        <Reveal items=":scope > ul > li">
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {platforms.map((platform) => (
              <li key={platform.title}>
                <Frame className="flex h-full flex-col p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={platform.image}
                    alt=""
                    width={720}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="roves-cut roves-frame-media aspect-[3/2] h-auto w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col px-3.5 pt-4 pb-3.5">
                    <h3 className="flex items-center gap-2 text-2xl text-fd-foreground">
                      <span aria-hidden="true" className="text-[var(--roves-edge-alt)]">
                        {platform.icon}
                      </span>
                      {platform.title}
                    </h3>
                    <p className="roves-status mt-1">{platform.status}</p>
                    <p className="mt-3 text-sm text-fd-muted-foreground">{platform.text}</p>
                    {platform.rows.length > 0 && (
                      <dl className="mt-4 grid gap-2 text-sm">
                        {platform.rows.map((row) => (
                          <div key={row.name} className="flex items-center gap-2 border-t border-fd-border pt-2">
                            {row.icon && (
                              <BrandIcon icon={row.icon} className="size-4 shrink-0 text-fd-muted-foreground" />
                            )}
                            <dt className="font-medium text-fd-foreground">{row.name}</dt>
                            <dd className="ms-auto text-end text-fd-muted-foreground">{row.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <Link
                      href={platform.href}
                      className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-fd-primary hover:underline"
                    >
                      {platform.title} docs <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </Frame>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section labelledBy="stack">
        <SectionHeading id="stack" title="Built from maintained libraries">
          None of this needs attention from you, but here is what runs your game.
        </SectionHeading>
        <div className="mt-8">
          <StackTabs tabs={stackTabs} label="Roves technology stack" />
        </div>
      </Section>

      {/* Community and the Pixi'VN spotlight read as one block: their facing paddings add up
          to 2rem on phones and 2.5rem from sm. The `!` overrides are needed because Section's
          own `py-16 sm:py-20` would otherwise win at sm and above. */}
      <Section labelledBy="community" className="pb-4! sm:pb-5!">
        <Contributing />
      </Section>

      <Section labelledBy="spotlight" className="pt-4! pb-24! sm:pt-5!">
        <Frame size="hero" className="grid items-center gap-8 p-8 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)]">
          <a href={pixiVnUrl} target="_blank" rel="noreferrer noopener" className="mx-auto block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/pixivn-icon.png"
              alt="Pixi'VN"
              width={128}
              height={128}
              loading="lazy"
              className="size-28 rounded-2xl sm:size-32"
            />
          </a>
          <div>
            <h2 id="spotlight" className="text-3xl text-fd-foreground">
              Pixi&apos;VN
            </h2>
            <p className="mt-3 text-fd-muted-foreground">
              Pixi&apos;VN is a visual novel engine built on PixiJS. Pixi&apos;VN games package with Roves, and the
              player&apos;s AI bridge understands them: it reads their PixiJS scene, and their testing bridge lets an
              agent read the dialogue and advance the story.
            </p>
            <a
              href={pixiVnUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fd-primary hover:underline"
            >
              Visit Pixi&apos;VN <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </Frame>
      </Section>
    </main>
  );
}
