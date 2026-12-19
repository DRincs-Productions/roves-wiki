'use client';

import { useEffect, useState } from 'react';
import { packmasterRepoUrl } from '@/lib/shared';

const LATEST_API = 'https://api.github.com/repos/DRincs-Productions/roves-packmaster/releases/latest';
const VERSION_TAG = /^v\d+\.\d+\.\d+$/;

/** The tag of the latest published Packmaster release, read in the browser (the site is a
 * static export). Renders nothing until a version-style tag arrives, so a failed or rate-limited
 * request leaves only the download buttons, which use GitHub's `latest` redirect anyway. */
export function PackmasterVersion({ className }: { className?: string }) {
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(LATEST_API, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((release: { tag_name?: unknown } | null) => {
        const name = release?.tag_name;
        if (typeof name === 'string' && VERSION_TAG.test(name)) setTag(name);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!tag) return null;
  return (
    <a
      href={`${packmasterRepoUrl}/releases/tag/${tag}`}
      className={className}
      aria-label={`Latest Packmaster release: ${tag}`}
    >
      {tag}
    </a>
  );
}
