/**
 * HP monogram: H and P share a stem, the stems end in a splice cut,
 * and the P's counter is a play button. Uses currentColor plus the accent token,
 * so it follows day/night mode.
 */
export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="8 8 48 48" className={className} aria-hidden>
      <path fill="currentColor" fillRule="evenodd" d="M13 13h6v18h11V13h6v34l-6 5V36H19v11l-6 5z M36 13h4a12.5 12.5 0 0 1 0 25h-4z M40.5 21.5v9l7-4.5z" />
      <path fill="var(--color-accent)" d="M40.5 21.5v9l7-4.5z" />
    </svg>
  );
}
