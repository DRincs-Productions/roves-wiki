/*
 * The open hero shared by the landing-style routes (/modding, /agents): the same 90rem width,
 * 2rem lg gutters and two-column grid as the home hero, with the copy on the page itself and
 * the artwork as its own angular composition (see .roves-hero-art in app/roves-theme.css).
 * Pair these with a <main> that sets the home's Section custom properties, so the following
 * sections stay at 80rem.
 */

/** Classes for the hero <section>: matches the home hero's width, gutters and spacing. */
export const heroSectionClass = 'mx-auto w-full max-w-[90rem] px-6 pt-8 pb-10 sm:pt-14 lg:px-8 lg:pt-20';

/** Classes for the hero's IntroScope grid: copy on the left, artwork on the right from lg. */
export const heroGridClass =
  'grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-x-20';

/** Landscape hero artwork (16:9) from public/showcase, loaded eagerly as the page's main image. */
export function HeroArt({ src, alt, caption = 'Illustrative artwork' }: { src: string; alt: string; caption?: string }) {
  return (
    <figure data-intro="2" className="roves-hero-art">
      <div className="roves-hero-art__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          fetchPriority="high"
          decoding="async"
          width={1280}
          height={720}
          className="block aspect-video h-auto w-full object-cover"
        />
      </div>
      <figcaption className="roves-hero-art__caption">{caption}</figcaption>
    </figure>
  );
}
