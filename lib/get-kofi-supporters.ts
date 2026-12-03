export interface KofiSupporter {
  name: string;
  /** Avatar URL, only when it is a valid HTTPS URL. */
  icon?: string;
  /** Profile URL, only when it is a valid HTTPS URL. */
  link?: string;
  /** Coffees bought, from the API's `coffees` field; only when it is a finite non-negative number. */
  coffees?: number;
}

function nonNegativeNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined;
}

function safeHttpsUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || value === '') return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Public Ko-fi supporters list (shared with the Pixi'VN wiki); an empty list on any failure. */
export async function fetchKofiSupporters(endpoint: string): Promise<KofiSupporter[]> {
  try {
    const response = await fetch(endpoint, { next: { revalidate: 60 * 60 * 24 } });
    if (!response.ok) return [];

    const data: unknown = await response.json();
    const list = (data as { supporters?: unknown } | null)?.supporters;
    if (!Array.isArray(list)) return [];

    const supporters: KofiSupporter[] = [];
    for (const entry of list) {
      if (typeof entry !== 'object' || entry === null) continue;
      const { name, icon, link, coffees } = entry as Record<string, unknown>;
      if (typeof name !== 'string' || name.trim() === '') continue;
      supporters.push({
        name: name.trim(),
        icon: safeHttpsUrl(icon),
        link: safeHttpsUrl(link),
        coffees: nonNegativeNumber(coffees),
      });
    }
    return supporters;
  } catch {
    return [];
  }
}
