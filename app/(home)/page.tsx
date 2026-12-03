import {
  ArrowRight,
  BookOpen,
  Bot,
  Gamepad2,
  Globe,
  Monitor,
  Package,
  Puzzle,
  Smartphone,
  Trophy,
  Workflow,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import {
  type SimpleIcon,
  siAndroid,
  siApple,
  siBabylondotjs,
  siIos,
  siLinux,
  siPlaycanvas,
  siReact,
  siRust,
  siThreedotjs,
  siWgpu,
} from 'simple-icons';
import { Contributing } from '@/components/contributing';
import { BrandIcon } from '@/components/home/brand-icon';
import LogoImg from '@/app/icon.png';
import { CopyCommand } from '@/components/home/copy-command';
import { Frame, FramedImage, Section, SectionHeading, frameButtonClass } from '@/components/home/frame';
import { IntroScope, Reveal } from '@/components/home/motion';
import { type StackTab, StackTabs } from '@/components/home/stack-tabs';
import { PlatformDownloadButton } from '@/components/platform-download-button';
import { productTitle, tagline } from '@/lib/shared';

export const metadata: Metadata = {
  title: productTitle,
  description: tagline,
};

const cliInstall = 'npm install -g @drincs/roves-cli';
const pixiVnUrl = 'https://pixi-vn.com/';

const ships: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <Package className="size-5" />,
    title: 'Prebuilt desktop shells',
    text: 'Package your game without installing a Rust or C toolchain.',
  },
  {
    icon: <Globe className="size-5" />,
    title: 'Chromium through CEF',
    text: "Your JavaScript runs in Chromium's V8, with Canvas, WebGL and Web Audio.",
  },
  {
    icon: <Workflow className="size-5" />,
    title: 'Native features from JS',
    text: 'Reach Roves from JavaScript or TypeScript through @drincs/roves-api.',
  },
  {
    icon: <Trophy className="size-5" />,
    title: 'Steam integration',
    text: 'Achievements, stats and the overlay in Steam-enabled desktop builds.',
  },
  {
    icon: <Puzzle className="size-5" />,
    title: 'DLC and mods',
    text: 'Scaffold, test and package official DLC and community mods.',
  },
  {
    icon: <Bot className="size-5" />,
    title: 'AI playtesting',
    text: 'An optional MCP bridge lets an agent play your development builds.',
  },
];

// Examples of what runs in Roves. Icons come from simple-icons; PixiJS and Phaser are not in
// simple-icons, so their official logos are served from public/showcase.
const gameTools: { name: string; href: string; icon?: SimpleIcon; image?: string }[] = [
  { name: 'PixiJS', href: 'https://pixijs.com/', image: '/showcase/pixijs.png' },
  { name: 'Three.js', href: 'https://threejs.org/', icon: siThreedotjs },
  { name: 'Phaser', href: 'https://phaser.io/', image: '/showcase/phaser.png' },
  { name: 'Babylon.js', href: 'https://www.babylonjs.com/', icon: siBabylondotjs },
  { name: 'PlayCanvas', href: 'https://playcanvas.com/', icon: siPlaycanvas },
  { name: 'React', href: 'https://react.dev/', icon: siReact },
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
    status: 'Experimental',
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
    <main className="flex flex-1 flex-col">
      {/* Hero: an open editorial layout. Copy, downloads and the docs CTAs sit on the page
          itself (no frame around them); the artwork is its own composition on the right, and
          below lg it follows the copy so the downloads stay near the top on a phone.
          data-intro steps follow the reading order (see IntroScope). */}
      <section aria-labelledby="hero-title" className="mx-auto w-full max-w-6xl px-6 pt-8 pb-10 sm:pt-14 lg:pt-20">
        <IntroScope className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="min-w-0">
            <div data-intro="0" className="flex items-center gap-3 sm:gap-4">
              <Image
                src={LogoImg}
                alt=""
                width={72}
                height={72}
                priority
                className="size-12 shrink-0 sm:size-16 lg:size-[4.5rem]"
              />
              <p className="roves-wordmark text-6xl sm:text-7xl lg:text-8xl">Roves</p>
            </div>
            <h1
              id="hero-title"
              data-intro="1"
              className="mt-5 max-w-xl text-3xl text-fd-foreground sm:mt-6 sm:text-4xl lg:text-5xl"
            >
              Cross-Platform Shell for Web Games
            </h1>
            <p data-intro="1" className="mt-4 max-w-xl text-base text-fd-muted-foreground sm:text-lg">
              Distribute your web game as a native desktop app for Windows, macOS and Linux. Roves embeds Chromium
              through CEF, built in Rust with SDL3 and wgpu, and is tuned for games.
            </p>

            <div data-intro="2" className="mt-7 min-w-0 sm:mt-8">
              <p className="text-sm font-medium text-fd-foreground">Download Packmaster, the desktop GUI</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(['windows', 'macos', 'linux'] as const).map((platform) => (
                  <PlatformDownloadButton key={platform} platform={platform} className={frameButtonClass('primary')} />
                ))}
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

      <Section labelledBy="ships">
        <p id="ships" className="max-w-2xl text-fd-muted-foreground">
          Roves provides prebuilt desktop shells. Build your game as you already do, then package it with Packmaster,
          the CLI or GitHub Actions.
        </p>
        <Reveal items=":scope > ul > li">
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ships.map((item) => (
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
        </Reveal>
      </Section>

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
            <Link href="/docs/cli" className={frameButtonClass()}>
              CLI reference
            </Link>
          </div>
        </div>
        <Reveal>
          <FramedImage src="/showcase/packmaster.webp" alt="Roves Packmaster packaging a web game" />
        </Reveal>
      </Section>

      <Section labelledBy="tools" className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="lg:order-2">
          <FramedImage
            src="/showcase/game.webp"
            alt="Pixel-art adventurer overlooking a volcanic valley"
            caption="Illustrative game concept"
          />
        </Reveal>
        <div>
          <SectionHeading id="tools" title="Works with the tools you use">
            Use your preferred web game engine or rendering library. You can also use a framework like React for menus,
            overlays or the rest of the interface.
          </SectionHeading>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gameTools.map((tool) => (
              <li key={tool.name}>
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="roves-frame roves-frame--sm roves-frame--interactive flex items-center gap-2.5 px-4 py-3 text-sm font-medium text-fd-foreground"
                >
                  {tool.icon && <BrandIcon icon={tool.icon} className="size-5 shrink-0" />}
                  {tool.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tool.image}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className="size-5 shrink-0 rounded-sm object-contain"
                    />
                  )}
                  {tool.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-fd-muted-foreground">
            Examples: anything that runs in Chromium can be packaged.
          </p>
        </div>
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

      <Section labelledBy="spotlight">
        <Frame size="hero" className="grid items-center gap-8 p-8 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)]">
          <a href={pixiVnUrl} target="_blank" rel="noreferrer noopener" className="mx-auto block w-48 sm:w-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showcase/pixivn-light.png" alt="Pixi'VN" loading="lazy" className="h-auto w-full dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/pixivn-dark.png"
              alt="Pixi'VN"
              loading="lazy"
              className="hidden h-auto w-full dark:block"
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

      <Section labelledBy="community" className="pb-24">
        <Contributing />
      </Section>
    </main>
  );
}
