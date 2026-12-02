/**
 * Hand-drawn doodles used as background accents. Outlines use currentColor so
 * they follow the theme; fills are soft pastels. Purely decorative (aria-hidden).
 */
import type { CSSProperties, ReactNode } from "react";

const ink = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Sparkle({ className = "", fill = "#FFD66B" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path {...ink} fill={fill} d="M14 3c.8 6.2 3.8 9.2 10 10-6.2.8-9.2 3.8-10 10-.8-6.2-3.8-9.2-10-10 6.2-.8 9.2-3.8 10-10Z" />
      <path {...ink} fill={fill} d="M25.5 20c.35 2.2 1.3 3.15 3.5 3.5-2.2.35-3.15 1.3-3.5 3.5-.35-2.2-1.3-3.15-3.5-3.5 2.2-.35 3.15-1.3 3.5-3.5Z" />
    </svg>
  );
}

export function PenTool({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <path {...ink} d="M8 22C20 6 44 6 56 22" />
      <path {...ink} strokeDasharray="2 4" d="M8 22 22 12M56 22 42 12" />
      <rect {...ink} x="5" y="19" width="6" height="6" fill="currentColor" />
      <rect {...ink} x="53" y="19" width="6" height="6" fill="currentColor" />
      <circle {...ink} cx="22" cy="12" r="2.5" fill="currentColor" />
      <circle {...ink} cx="42" cy="12" r="2.5" fill="currentColor" />
      <path {...ink} fill="#FFFFFF" d="M32 18 24 36l3 14h10l3-14Z" />
      <path {...ink} fill="#FFB3C7" d="M27 50h10v6H27z" />
      <path {...ink} d="M32 18v14" />
      <circle {...ink} cx="32" cy="34" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function Clapper({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <rect {...ink} x="8" y="26" width="48" height="30" rx="3" fill="#FFFFFF" />
      <path {...ink} fill="#F4F1EA" d="m6.5 14 46-8 1.8 10.5-46 8Z" />
      <path {...ink} d="m14 13 6 9M24 11.3l6 9M34 9.6l6 9M44 7.9l6 9" />
      <path {...ink} d="M8 34h48" />
      <path {...ink} fill="#C9A2FF" d="M28 40v10l8-5Z" />
    </svg>
  );
}

export function MotionLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none">
      <path {...ink} d="M6 14 20 6M8 22l22-6M12 32l16-4" />
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 16" className={className} aria-hidden fill="none" preserveAspectRatio="none">
      <path {...ink} strokeWidth={2.2} d="M2 10c8-8 14 6 22-1s14 6 22-1 14 6 22-1 14 6 22-1 14 6 22-1 6 3 6 3" />
    </svg>
  );
}

export function PaperPlane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden fill="none">
      <path {...ink} fill="#FFFFFF" d="M4 22 60 4 44 42 32 30Z" />
      <path {...ink} fill="#9AD0FF" d="M32 30 60 4 26 38Z" />
      <path {...ink} strokeDasharray="1 5" d="M2 40c6 2 12 2 18-2" />
    </svg>
  );
}

export function CurlyArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" className={className} aria-hidden fill="none">
      <path {...ink} d="M4 8c22-6 40 4 30 18-6 9-16 2-9-6 9-10 30-2 40 22" />
      <path {...ink} d="m58 33 8 10 3-12" />
    </svg>
  );
}

/** Tilted "sticker" pill with an optional little icon. */
export function Sticker({ children, icon, rotate = -8, className = "" }: { children: ReactNode; icon?: ReactNode; rotate?: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-fg bg-ink px-3.5 py-1.5 font-display text-[13px] font-medium text-fg shadow-[2px_3px_0_0_var(--color-fg)] md:text-sm ${className}`}
      style={{ rotate: `${rotate}deg` } as CSSProperties}
    >
      {icon}
      {children}
    </span>
  );
}
