import type { ComponentProps, ReactNode } from 'react';

type FrameProps = ComponentProps<'div'> & {
  /** `hero` for the large lit panels, `sm` for compact cards. */
  size?: 'default' | 'hero' | 'sm';
};

/** A chamfered Roves frame (see app/roves-theme.css). Content keeps its own padding. */
export function Frame({ size = 'default', className = '', ...props }: FrameProps) {
  const classes = ['roves-frame', size === 'hero' && 'roves-frame--hero', size === 'sm' && 'roves-frame--sm', className]
    .filter(Boolean)
    .join(' ');
  return <div className={classes} {...props} />;
}

/**
 * A screenshot or artwork from public/, framed, with an optional caption. With `lightSrc`,
 * `src` is the dark-theme image and `lightSrc` the light-theme one: both sit in the same frame
 * and the inactive one is `display: none`, so only the visible image is exposed to assistive tech.
 */
export function FramedImage({
  src,
  lightSrc,
  alt,
  caption,
  priority = false,
  className = '',
}: {
  src: string;
  lightSrc?: string;
  alt: string;
  caption?: ReactNode;
  priority?: boolean;
  className?: string;
}) {
  const imgProps = {
    alt,
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : undefined,
    decoding: 'async',
  } as const;
  const media = 'roves-cut roves-frame-media h-auto w-full bg-fd-muted';
  return (
    <figure className={className}>
      <Frame className="p-2 sm:p-2.5">
        {/* Plain <img>: the site is a static export with unoptimized images, and the media
            sizes come from public/showcase, so the image keeps its own aspect ratio. */}
        {lightSrc ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightSrc} {...imgProps} className={`${media} block dark:hidden`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} {...imgProps} className={`${media} hidden dark:block`} />
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} {...imgProps} className={`${media} block`} />
        )}
      </Frame>
      {caption && <figcaption className="mt-3 text-center text-sm text-fd-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Shared class list for links and buttons drawn as small frames. */
export function frameButtonClass(variant: 'primary' | 'secondary' = 'secondary') {
  return [
    'roves-frame roves-frame--sm roves-frame--interactive',
    variant === 'primary' && 'roves-frame--primary',
    'not-prose inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium no-underline',
  ]
    .filter(Boolean)
    .join(' ');
}

export function SectionHeading({
  id,
  title,
  children,
  align = 'left',
}: {
  id: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <h2 id={id} className="text-3xl text-fd-foreground sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-3 text-fd-muted-foreground">{children}</p>}
    </div>
  );
}

/**
 * A home page section with consistent width and spacing, labelled by its heading. A page can
 * widen its sections by setting `--roves-section-max` and `--roves-section-gutter` on an
 * ancestor; without them the section keeps the default `max-w-6xl` and `px-6`.
 */
export function Section({ labelledBy, className = '', ...props }: ComponentProps<'section'> & { labelledBy: string }) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`mx-auto w-full max-w-[var(--roves-section-max,72rem)] px-[var(--roves-section-gutter,1.5rem)] py-16 sm:py-20 ${className}`}
      {...props}
    />
  );
}
