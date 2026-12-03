import type { SimpleIcon } from 'simple-icons';

/** Renders a simple-icons glyph. Decorative by default: the visible label names the brand. */
export function BrandIcon({
  icon,
  className = 'size-5',
  colored = false,
}: {
  icon: SimpleIcon;
  className?: string;
  /** Use the brand's own color instead of currentColor. */
  colored?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill={colored ? `#${icon.hex}` : 'currentColor'}
    >
      <path d={icon.path} />
    </svg>
  );
}
