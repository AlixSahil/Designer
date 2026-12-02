import { useId, type CSSProperties } from "react";

export type ArtVariant = "rings" | "bars" | "grid" | "orb" | "lines" | "frame" | "stack" | "type";

type Props = {
  variant: ArtVariant;
  tint: string;
  label?: string;
  /** When false, animations are paused (used for hover-to-play previews). */
  playing?: boolean;
  className?: string;
};

const box: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/**
 * Generated placeholder visual. It stands in for a poster or preview clip until
 * real media is added in `content/site.ts`. Pure SVG + CSS, so it costs very little.
 */
export function Artwork({ variant, tint, label, playing = true, className = "" }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      className={`art h-full w-full ${playing ? "" : "art-paused"} ${className}`}
      aria-hidden
    >
      <defs>
        <radialGradient id={`g${id}`} cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor={tint} stopOpacity="0.28" />
          <stop offset="55%" stopColor={tint} stopOpacity="0.05" />
          <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`l${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={tint} stopOpacity="0" />
          <stop offset="0.5" stopColor={tint} stopOpacity="0.9" />
          <stop offset="1" stopColor={tint} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="#0d0d0d" />
      <rect width="400" height="400" fill={`url(#g${id})`} />
      <Variant variant={variant} tint={tint} id={id} />
      {label && (
        <text
          x="200"
          y="214"
          textAnchor="middle"
          fontFamily="var(--font-grotesk)"
          fontWeight="700"
          fontSize="64"
          fill="#f5f5f5"
          opacity="0.08"
          letterSpacing="-2"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

function Variant({ variant, tint, id }: { variant: ArtVariant; tint: string; id: string }) {
  switch (variant) {
    case "rings":
      return (
        <g fill="none" stroke={tint}>
          {[150, 120, 90, 60, 30].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              strokeOpacity={0.15 + i * 0.12}
              strokeDasharray={`${r / 2} ${r / 5}`}
              style={{ ...box, animation: `art-spin ${14 - i * 2}s linear infinite ${i % 2 ? "reverse" : ""}` }}
            />
          ))}
          <circle cx="200" cy="200" r="6" fill={tint} stroke="none" />
        </g>
      );
    case "bars":
      return (
        <g fill={tint}>
          {Array.from({ length: 22 }).map((_, i) => (
            <rect
              key={i}
              x={46 + i * 14}
              y={110}
              width="6"
              height="180"
              rx="3"
              opacity={0.25 + ((i * 7) % 10) / 14}
              style={{ ...box, animation: `art-bar ${0.9 + ((i * 13) % 7) / 6}s ease-in-out infinite ${(i % 5) * -0.2}s` }}
            />
          ))}
        </g>
      );
    case "grid":
      return (
        <g>
          {Array.from({ length: 64 }).map((_, i) => {
            const x = i % 8;
            const y = Math.floor(i / 8);
            return (
              <rect
                key={i}
                x={72 + x * 32}
                y={72 + y * 32}
                width="20"
                height="20"
                fill={tint}
                style={{ animation: `art-blink ${2 + ((x + y) % 4) * 0.5}s ease-in-out infinite ${(x + y) * -0.18}s`, opacity: 0.2 }}
              />
            );
          })}
        </g>
      );
    case "orb":
      return (
        <g>
          <ellipse cx="200" cy="318" rx="120" ry="14" fill="#000" opacity="0.6" />
          <g style={{ ...box, animation: "art-float 5s ease-in-out infinite" }}>
            <circle cx="200" cy="190" r="96" fill={tint} opacity="0.16" />
            <circle cx="200" cy="190" r="96" fill="none" stroke={tint} strokeOpacity="0.6" />
            <ellipse cx="200" cy="190" rx="96" ry="26" fill="none" stroke={tint} strokeOpacity="0.35" style={{ ...box, animation: "art-spin 9s linear infinite" }} />
            <ellipse cx="200" cy="190" rx="26" ry="96" fill="none" stroke={tint} strokeOpacity="0.25" style={{ ...box, animation: "art-spin 12s linear infinite reverse" }} />
            <circle cx="168" cy="152" r="18" fill="#fff" opacity="0.18" />
          </g>
        </g>
      );
    case "lines":
      return (
        <g fill="none" stroke={tint} strokeWidth="1.2">
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M -20 ${90 + i * 16} C 100 ${40 + i * 18}, 300 ${200 + i * 6}, 420 ${110 + i * 15}`}
              strokeOpacity={0.12 + i * 0.05}
              style={{ ...box, animation: `art-float ${4 + (i % 4)}s ease-in-out infinite ${i * -0.3}s` }}
            />
          ))}
        </g>
      );
    case "frame":
      return (
        <g>
          <rect x="60" y="110" width="280" height="180" fill="none" stroke="#f5f5f5" strokeOpacity="0.25" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={["M60 130V110h20", "M320 110h20v20", "M340 270v20h-20", "M80 290H60v-20"][i]} stroke={tint} strokeWidth="2" fill="none" />
          ))}
          <clipPath id={`c${id}`}><rect x="60" y="110" width="280" height="180" /></clipPath>
          <g clipPath={`url(#c${id})`}>
            <rect x="60" y="196" width="280" height="2" fill={`url(#l${id})`} style={{ ...box, animation: "art-sweep 3.2s ease-in-out infinite" }} />
          </g>
          <circle cx="82" cy="132" r="4" fill="#ff4d4d" style={{ animation: "art-blink 1.4s steps(2) infinite" }} />
          <text x="94" y="136" fontFamily="var(--font-grotesk)" fontSize="10" fill="#f5f5f5" opacity="0.6">REC</text>
          <text x="318" y="282" textAnchor="end" fontFamily="var(--font-grotesk)" fontSize="10" fill="#f5f5f5" opacity="0.5">2.39:1</text>
        </g>
      );
    case "stack":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={150 + (i - 1) * 46}
              y={88 + Math.abs(i - 1) * 22}
              width="100"
              height="178"
              rx="10"
              fill="#121212"
              stroke={tint}
              strokeOpacity={i === 1 ? 0.8 : 0.3}
              style={{ ...box, animation: `art-float ${4 + i}s ease-in-out infinite ${i * -0.8}s` }}
            />
          ))}
          <rect x="164" y="236" width="72" height="4" rx="2" fill={tint} opacity="0.7" />
        </g>
      );
    case "type":
      return (
        <g fontFamily="var(--font-grotesk)" fontWeight="700" fill="none" stroke={tint}>
          {["MOVE", "MOVE", "MOVE", "MOVE", "MOVE"].map((w, i) => (
            <text
              key={i}
              x="200"
              y={110 + i * 56}
              textAnchor="middle"
              fontSize="62"
              strokeOpacity={i === 2 ? 1 : 0.22}
              fill={i === 2 ? tint : "none"}
              style={{ ...box, animation: `art-float ${3 + i * 0.4}s ease-in-out infinite ${i * -0.25}s` }}
            >
              {w}
            </text>
          ))}
        </g>
      );
  }
}
