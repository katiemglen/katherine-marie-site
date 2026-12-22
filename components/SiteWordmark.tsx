/**
 * Text lockup replacing the old "Katherine Marie / ADVENTURE MEMORIES" logo image
 * in the site header and footer. Matches the old two-line lockup: a serif name
 * with a small, widely spaced uppercase subtitle.
 */
export default function SiteWordmark({
  size = 'md',
  color,
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}) {
  const dims = {
    sm: { name: 22, sub: 7.5, gap: 2, track: '0.34em' },
    md: { name: 30, sub: 9.5, gap: 3, track: '0.36em' },
    lg: { name: 38, sub: 11.5, gap: 4, track: '0.38em' },
  }[size];
  return (
    <span
      role="img"
      aria-label="Chad and Katie Adventures"
      className={`inline-flex flex-col items-center leading-none whitespace-nowrap select-none ${className}`}
      style={{ color: color ?? 'var(--heading-color)' }}
    >
      <span
        aria-hidden="true"
        className="font-[family-name:var(--font-playfair)]"
        style={{ fontSize: dims.name, lineHeight: 1.05, letterSpacing: '0.005em' }}
      >
        Chad and Katie
      </span>
      <span
        aria-hidden="true"
        className="font-[family-name:var(--font-inter)] uppercase"
        style={{
          fontSize: dims.sub,
          marginTop: dims.gap,
          letterSpacing: dims.track,
          paddingLeft: dims.track,
          opacity: 0.9,
        }}
      >
        Adventures
      </span>
    </span>
  );
}
