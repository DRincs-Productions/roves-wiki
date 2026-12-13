export const appName = "Roves";
export const productTitle = "Roves - Cross-Platform Shell for Web Games";
export const tagline =
  "Turn a built web game — any framework, Vite included — into a native desktop app for Windows, macOS and Linux, running on Chromium through CEF.";

export const gitConfig = {
  user: "DRincs-Productions",
  repo: "roves",
};

export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
export const rovesApiRepoUrl = `https://github.com/${gitConfig.user}/roves-api`;
export const rovesActionRepoUrl = `https://github.com/${gitConfig.user}/roves-action`;
export const rovesWikiRepoUrl = `https://github.com/${gitConfig.user}/roves-wiki`;
export const packmasterRepoUrl = `https://github.com/${gitConfig.user}/roves-packmaster`;
export const servoWikiUrl = "https://servo.org";
export const rovesCliNpmUrl = "https://www.npmjs.com/package/@drincs/roves-cli";

// Status badges shown under the home page cover, in this order (same as the root README).
export const homeBadges = [
  {
    href: `${githubUrl}/releases/latest`,
    src: `https://img.shields.io/github/v/release/${gitConfig.user}/${gitConfig.repo}?label=Roves`,
    alt: "Latest stable Roves release",
  },
  {
    href: rovesCliNpmUrl,
    src: "https://img.shields.io/npm/v/@drincs/roves-cli?label=CLI",
    alt: "@drincs/roves-cli version on npm",
  },
  {
    href: "https://discord.gg/E95FZWakzp",
    src: "https://img.shields.io/discord/1263071210011496501?color=7289da&label=discord",
    alt: "Discord",
  },
];

// Shared across all DRincs-Productions projects (pixi-vn included) — one Discord
// server and one Ko-fi page, not a Roves-specific one.
export const discordUrl = "https://discord.gg/E95FZWakzp";
export const kofiUrl = "https://ko-fi.com/pixivn";
// Public supporters list of that Ko-fi page, served by the Pixi'VN wiki and
// shown on the home page's "Made Possible by You" section.
export const kofiSupportersEndpoint = "https://kofi.pixi-vn.com/api/supporters?sort=recent&limit=50&offset=0";

// Repos whose GitHub contributors are shown on the home page's "Made Possible
// by You" section (components/contributing.tsx) — every repo under the Roves
// umbrella, not just the engine itself.
export const contributorRepos = ["roves", "roves-wiki", "roves-packmaster", "roves-action", "roves-api"];

// Where the per-page raw markdown used by llms.txt/llms-full.txt is served from —
// see app/llms.mdx/docs/[[...slug]]/route.ts.
export const docsContentRoute = "/llms.mdx/docs";

// Filled in once Discussions + the giscus GitHub App are enabled on the
// `roves` repo — see https://giscus.app, which generates these two IDs from
// the repo/category you pick. Comments are simply not rendered (see
// components/giscus-comments.tsx) until both are set to real values.
export const giscusConfig = {
  repo: `${gitConfig.user}/roves` as `${string}/${string}`,
  repoId: "",
  category: "Docs comments",
  categoryId: "",
};
