import { Heart } from 'lucide-react';
import { Frame, frameButtonClass } from '@/components/home/frame';
import { KofiIcon } from '@/components/ui/icons';
import { fetchAllContributors } from '@/lib/get-contributors';
import { contributorRepos, gitConfig, kofiUrl } from '@/lib/shared';

const featuredCount = 6;

/** Ko-fi support and the contributors of every Roves repository, fetched at build time. */
export async function Contributing() {
  const contributors = await fetchAllContributors(gitConfig.user, contributorRepos);
  const totalContributions = contributors.reduce((sum, c) => sum + c.contributions, 0);
  const featured = contributors.slice(0, featuredCount);
  const others = contributors.slice(featuredCount);

  const stats = [
    { value: contributors.length, label: 'Contributors' },
    { value: totalContributions.toLocaleString('en-US'), label: 'Contributions' },
    { value: contributorRepos.length, label: 'Repositories' },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Frame size="hero" className="flex flex-col items-start gap-4 p-8 sm:p-10">
        <Heart aria-hidden="true" fill="currentColor" className="size-7 text-[var(--roves-edge)]" />
        <h2 id="community" className="text-3xl text-fd-foreground sm:text-4xl">
          Made possible by you
        </h2>
        <p className="text-fd-muted-foreground">
          Roves is open source and powered by its community. Support development on Ko-fi, or contribute on GitHub.
        </p>
        <a href={kofiUrl} target="_blank" rel="noreferrer noopener" className={frameButtonClass('primary')}>
          <KofiIcon aria-hidden="true" className="h-5 w-auto" />
          Support on Ko-fi
        </a>
      </Frame>

      {contributors.length > 0 && (
        <div className="flex flex-col gap-6">
          <dl className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <Frame key={stat.label} size="sm" className="flex flex-col-reverse px-4 py-3">
                <dt className="text-xs text-fd-muted-foreground">{stat.label}</dt>
                <dd className="font-heading text-2xl text-fd-foreground sm:text-3xl">{stat.value}</dd>
              </Frame>
            ))}
          </dl>

          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {featured.map((contributor) => (
              <li key={contributor.login}>
                <a
                  href={`https://github.com/${contributor.login}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="roves-frame roves-frame--sm roves-frame--interactive flex items-center gap-3 px-3 py-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote avatar, static export */}
                  <img
                    src={`${contributor.avatar_url}&s=96`}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="size-10 shrink-0 rounded-full"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-fd-foreground">{contributor.login}</span>
                    <span className="block text-xs text-fd-muted-foreground">
                      {contributor.contributions.toLocaleString('en-US')} contributions
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {others.length > 0 && (
            <ul aria-label="More contributors" className="flex flex-wrap gap-2">
              {others.map((contributor) => (
                <li key={contributor.login}>
                  <a
                    href={`https://github.com/${contributor.login}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={contributor.login}
                    className="block size-9 overflow-hidden rounded-full border border-fd-border transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote avatar, static export */}
                    <img
                      src={`${contributor.avatar_url}&s=72`}
                      alt={contributor.login}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className="size-full"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
