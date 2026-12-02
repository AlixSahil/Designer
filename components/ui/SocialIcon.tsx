import type { Social } from "@/content/site";

/** Simple outline glyphs for the social platforms (no third-party icon pack). */
export function SocialIcon({ icon, className = "size-4" }: { icon: Social["icon"]; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (icon) {
    case "linkedin":
      return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1.9 2.1 2.6V16" /></svg>);
    case "instagram":
      return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.7v.1" /></svg>);
    case "behance":
      return (<svg {...common}><path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.75 2.75 0 0 1 0 5.5H3z" /><path d="M14.5 14h6.5a3.25 3.25 0 1 0-1 2.4M15 7.5h4.5" /></svg>);
    case "youtube":
      return (<svg {...common}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg>);
  }
}
