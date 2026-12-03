import {
  Activity,
  ArrowRight,
  BookOpen,
  Camera,
  Code2,
  Keyboard,
  Layers,
  ShieldAlert,
  SquareMousePointer,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { siClaude } from 'simple-icons';
import { BrandIcon } from '@/components/home/brand-icon';
import { CopyCommand } from '@/components/home/copy-command';
import { Frame, Section, SectionHeading, frameButtonClass } from '@/components/home/frame';
import { HeroArt, heroGridClass, heroSectionClass } from '@/components/home/hero-art';
import { IntroScope } from '@/components/home/motion';

export const metadata: Metadata = {
  title: 'AI agents - Roves',
  description:
    'Let an AI agent playtest your Roves game through the optional, development-only MCP bridge, and teach coding agents Roves with Agent Skills.',
};

const skillsRepo = 'https://github.com/DRincs-Productions/roves/tree/main/skills';

const capabilities: { icon: ReactNode; title: string; tools: string[]; text: string }[] = [
  {
    icon: <Camera className="size-5" />,
    title: 'Screenshots',
    tools: ['screenshot', 'watch'],
    text: 'See what the window shows, canvas included, or a short sequence of frames right after a click or key to catch an animation.',
  },
  {
    icon: <Keyboard className="size-5" />,
    title: 'Controls and input',
    tools: ['click', 'press_key', 'type_text'],
    text: 'Play through the same input path as a real mouse and keyboard, so the game receives normal trusted events.',
  },
  {
    icon: <SquareMousePointer className="size-5" />,
    title: 'DOM and CSS',
    tools: ['page_snapshot', 'inspect_element'],
    text: 'Read visible text and clickable controls with their positions, or an element’s markup, computed styles and matching CSS rules.',
  },
  {
    icon: <Layers className="size-5" />,
    title: 'Canvas and PixiJS scenes',
    tools: ['screenshot', 'pixi_scene'],
    text: 'Screenshots include the canvas. pixi_scene lists the PixiJS scene when the game calls initDevtools({ app }) or sets __PIXI_APP__.',
  },
  {
    icon: <Activity className="size-5" />,
    title: 'Diagnostics',
    tools: ['get_state', 'get_processes'],
    text: 'Loading and startup state, window size and frame counters without running page code, plus CPU, memory and GPU memory per process.',
  },
  {
    icon: <Code2 className="size-5" />,
    title: 'Console and JavaScript',
    tools: ['get_state', 'evaluate_script'],
    text: 'Read the last console lines, or run synchronous JavaScript in the page and get a JSON result back.',
  },
];

const skillInstalls: { agent: string; icon?: ReactNode; command: string }[] = [
  {
    agent: 'Codex',
    icon: (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/showcase/openai-black.svg"
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="size-4 dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/showcase/openai-white.svg"
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="hidden size-4 dark:block"
        />
      </>
    ),
    command: "npx skills@latest add DRincs-Productions/roves --skill '*' --agent codex -g -y",
  },
  {
    agent: 'Claude Code',
    icon: <BrandIcon icon={siClaude} className="size-4" />,
    command: "npx skills@latest add DRincs-Productions/roves --skill '*' --agent claude-code -g -y",
  },
  {
    agent: 'Other agents (Universal)',
    command: "npx skills@latest add DRincs-Productions/roves --skill '*' --agent universal -g -y",
  },
];

const skills: { name: string; folder: string; text: string }[] = [
  { name: 'roves', folder: 'core', text: 'Package a web game with the Roves CLI.' },
  { name: 'roves-mods', folder: 'mods', text: 'Create, test, and ship mods and DLC.' },
  {
    name: 'roves-github-action',
    folder: 'github-action',
    text: 'Build and publish game packages with GitHub Actions.',
  },
  { name: 'roves-playtest', folder: 'playtest', text: 'Play and inspect a running game through MCP.' },
  { name: 'roves-diagnostics', folder: 'diagnostics', text: 'Diagnose startup, input, and performance issues.' },
];

const guides = [
  {
    href: '/docs/mcp-diagnostics',
    title: 'AI playtesting guide',
    text: 'What an agent can do, PixiJS scenes and Pixi’VN games.',
  },
  {
    href: '/docs/player#local-ai-bridge-mcp-off-by-default',
    title: 'Connect a client',
    text: 'Register mcp/server.mjs in your MCP client, and how the bridge is protected.',
  },
  { href: '/docs/cli', title: 'CLI', text: 'roves bundle --enable-mcp and the other packaging options.' },
  { href: '/docs/action', title: 'GitHub Action', text: "enable-mcp: 'true' for development packages in CI." },
];

export default function AgentsPage() {
  return (
    // Same widths as the home page: the open hero up to 90rem, the following sections up to
    // 80rem through Section's custom properties, with 2rem gutters from lg.
    <main className="flex flex-1 flex-col [--roves-section-max:80rem] lg:[--roves-section-gutter:2rem]">
      <section aria-labelledby="agents-title" className={heroSectionClass}>
        <IntroScope className={heroGridClass}>
          <div className="min-w-0">
            <h1 id="agents-title" data-intro="0" className="max-w-xl text-4xl text-fd-foreground sm:text-5xl lg:text-6xl">
              Let an AI agent playtest your game
            </h1>
            <p data-intro="1" className="mt-5 max-w-xl text-base text-fd-muted-foreground sm:text-lg">
              Enable the optional MCP bridge to let an AI agent playtest your Roves game locally. Like a browser
              automation tool, it can see the game through screenshots, inspect its interface, and interact directly by
              clicking, pressing keys, and typing.
            </p>
            <div data-intro="3" className="mt-7 flex flex-wrap gap-3">
              <Link href="/docs/mcp-diagnostics" className={frameButtonClass('primary')}>
                <BookOpen aria-hidden="true" className="size-4" />
                AI playtesting guide
              </Link>
              <a href="#skills" className={frameButtonClass()}>
                Agent Skills
              </a>
            </div>
          </div>

          <HeroArt
            src="/showcase/agents-hero.webp"
            alt="A hovering AI drone scans a game level, tracing wireframe paths toward a character crossing basalt platforms"
          />
        </IntroScope>
      </section>

      <Section labelledBy="setup">
        <SectionHeading id="setup" title="Set up the bridge">
          Package a development build with the bridge, then register its mcp/server.mjs in your MCP client.
        </SectionHeading>
        <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2">
          <li className="min-w-0">
            <p className="mb-2 text-sm font-medium text-fd-foreground">Install the CLI globally</p>
            <CopyCommand command="npm install -g @drincs/roves-cli" label="Install the Roves CLI" />
          </li>
          <li className="min-w-0">
            <p className="mb-2 text-sm font-medium text-fd-foreground">Package a development build with the bridge</p>
            <CopyCommand command="roves bundle -c dist --enable-mcp" label="Package an MCP-enabled build" />
          </li>
        </ol>
        <p className="mt-5 text-sm text-fd-muted-foreground">
          Or use Packmaster&apos;s <strong className="text-fd-foreground">AI interaction (MCP)</strong> option, or{' '}
          <code>enable-mcp: &apos;true&apos;</code> in the GitHub Action.
        </p>

        <Frame size="sm" role="note" className="mt-6 flex items-start gap-3 p-4 text-sm">
          <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--roves-edge)]" />
          <p className="text-fd-muted-foreground">
            <strong className="text-fd-foreground">Development only.</strong> Any program running as your user account
            can control the game through the bridge. Never ship an MCP-enabled build to players; standard and Steam
            packages never contain it.
          </p>
        </Frame>
      </Section>

      <Section labelledBy="capabilities">
        <SectionHeading id="capabilities" title="See, play and inspect">
          Text costs an AI model far fewer tokens than images, so a good agent reads first and looks when it matters.
        </SectionHeading>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <li key={item.title}>
              <Frame className="flex h-full flex-col p-6">
                <span aria-hidden="true" className="text-[var(--roves-edge-alt)]">
                  {item.icon}
                </span>
                <h3 className="mt-3 text-xl text-fd-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-fd-muted-foreground">{item.text}</p>
                <ul aria-label="MCP tools" className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tools.map((tool) => (
                    <li key={tool}>
                      <code className="rounded-sm border border-fd-border bg-fd-muted px-1.5 py-0.5 text-xs text-fd-foreground">
                        {tool}
                      </code>
                    </li>
                  ))}
                </ul>
              </Frame>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="skills-title" id="skills" className="scroll-mt-20">
        <SectionHeading id="skills-title" title="Teach your coding agent Roves">
          Roves provides Agent Skills that teach AI coding assistants how to package, extend, and playtest a Roves game.
          Install all of them globally for your agent:
        </SectionHeading>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2">
          <ul className="grid min-w-0 gap-5">
            {skillInstalls.map((install) => (
              <li key={install.agent}>
                <p className="mb-2 flex items-center gap-2 text-sm font-medium text-fd-foreground">
                  {install.icon}
                  {install.agent}
                </p>
                <CopyCommand command={install.command} label={`Install the Roves skills for ${install.agent}`} />
              </li>
            ))}
          </ul>
          <Frame className="min-w-0 overflow-x-auto p-2 sm:p-4">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Roves Agent Skills</caption>
              <thead>
                <tr className="border-b border-fd-border">
                  <th scope="col" className="p-3 font-medium text-fd-muted-foreground">
                    Skill
                  </th>
                  <th scope="col" className="p-3 font-medium text-fd-muted-foreground">
                    What it covers
                  </th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.name} className="border-b border-fd-border last:border-0">
                    <th scope="row" className="p-3 font-normal">
                      <a
                        href={`${skillsRepo}/${skill.folder}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-mono text-fd-primary [overflow-wrap:anywhere] hover:underline"
                      >
                        {skill.name}
                      </a>
                    </th>
                    <td className="p-3 text-fd-muted-foreground">{skill.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Frame>
        </div>
      </Section>

      <Section labelledBy="agent-guides" className="pb-24">
        <SectionHeading id="agent-guides" title="Guides" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href} className="roves-frame roves-frame--interactive flex h-full flex-col p-5">
                <span className="flex items-center justify-between font-heading text-xl text-fd-foreground">
                  {guide.title}
                  <ArrowRight aria-hidden="true" className="size-4 text-fd-primary" />
                </span>
                <span className="mt-2 text-sm text-fd-muted-foreground">{guide.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
