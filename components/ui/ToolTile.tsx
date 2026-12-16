/** App-style tile (rounded square, two letters) for a creative tool. */
export function ToolTile({ short, bg, fg, size = 52 }: { short: string; bg: string; fg: string; size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center font-display font-bold tracking-[-0.02em]"
      style={{ width: size, height: size, borderRadius: size * 0.22, background: bg, color: fg, fontSize: size * (short.length > 2 ? 0.33 : 0.42), boxShadow: `inset 0 0 0 1.5px ${fg}55` }}
    >
      {short}
    </span>
  );
}
