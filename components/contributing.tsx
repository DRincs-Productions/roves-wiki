import type { ReactNode } from 'react';
import { Heart } from 'lucide-react';
import { Frame, frameButtonClass } from '@/components/home/frame';
import { KofiIcon } from '@/components/ui/icons';
import { fetchAllContributors } from '@/lib/get-contributors';
import { fetchKofiSupporters } from '@/lib/get-kofi-supporters';
import { contributorRepos, gitConfig, kofiSupportersEndpoint, kofiUrl } from '@/lib/shared';

const personClass =
  'flex min-w-0 items-center gap-3 rounded-lg border border-fd-border bg-fd-card px-3 py-2 text-sm text-fd-foreground';
const personLinkClass = `${personClass} transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-fd-ring motion-reduce:transition-none`;

function plural(count: number, singular: string, pluralForm: string) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

function Person({
  href,
  avatar,
  name,
  detail,
}: {
  href?: string;
  avatar: ReactNode;
  name: string;
  detail?: ReactNode;
}) {
  const content = (
    <>
      {avatar}
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{name}</span>
        {detail && (
          <span className="flex items-center gap-1 truncate text-xs text-fd-muted-foreground">{detail}</span>
        )}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer noopener" className={personLinkClass}>
          {content}
        </a>
      ) : (
        <div className={personClass}>{content}</div>
      )}
    </li>
  );
}

function Avatar({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote avatar, static export
    <img
      src={src}
      alt=""
      width={32}
      height={32}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="size-8 shrink-0 rounded-full bg-fd-muted"
    />
  );
}

/** Ko-fi support, the contributors of every Roves repository and the Ko-fi supporters, fetched at build time. */
export async function Contributing() {
  const [contributors, supporters] = await Promise.all([
    fetchAllContributors(gitConfig.user, contributorRepos),
    fetchKofiSupporters(kofiSupportersEndpoint),
  ]);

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

      {(contributors.length > 0 || supporters.length > 0) && (
        <ul aria-labelledby="community" className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {contributors.map((contributor) => (
            <Person
              key={`github-${contributor.login}`}
              href={`https://github.com/${contributor.login}`}
              name={contributor.login}
              detail={plural(contributor.contributions, 'commit', 'commits')}
              avatar={<Avatar src={`${contributor.avatar_url}&s=64`} />}
            />
          ))}

          {supporters.map((supporter, index) => (
            <Person
              key={`kofi-${index}-${supporter.name}`}
              href={supporter.link}
              name={supporter.name}
              detail={
                supporter.coffees !== undefined && (
                  <>
                    <KofiIcon aria-hidden="true" className="h-3 w-auto shrink-0" />
                    <span className="truncate">{plural(supporter.coffees, 'coffee', 'coffees')}</span>
                  </>
                )
              }
              avatar={
                supporter.icon ? (
                  <Avatar src={supporter.icon} />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-fd-muted"
                  >
                    <KofiIcon className="h-4 w-auto" />
                  </span>
                )
              }
            />
          ))}
        </ul>
      )}
    </div>
  );
}
