import type { CapIconName } from "@/content/site";

/** Small two-tone icons for the capability pills (pastel fill, dark outline). */
const fills: Record<CapIconName, string> = {
  sparkle: "#FFD66B",
  burst: "#9AD0FF",
  star: "#C6F68D",
  play: "#C9A2FF",
  heart: "#FFB3C7",
  bolt: "#FFB86B",
  cube: "#BDEBF2",
};

export function CapIcon({ name, className = "size-5" }: { name: CapIconName; className?: string }) {
  const p = { fill: fills[name], stroke: "#141416", strokeWidth: 1.3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {name === "sparkle" && <path {...p} d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z M18.5 15.5c.25 1.6 1 2.35 2.5 2.5-1.5.25-2.25 1-2.5 2.5-.25-1.5-1-2.25-2.5-2.5 1.5-.15 2.25-.9 2.5-2.5Z" />}
      {name === "burst" && <path {...p} d="m12 2.5 2.4 4.3 4.9-.5-2 4.5 2.9 4-4.8 1-1.4 4.7L12 17.4l-4 3.1-1.4-4.7-4.8-1 2.9-4-2-4.5 4.9.5Z" />}
      {name === "star" && <path {...p} d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7l-5.4 2.9 1.1-6-4.5-4.2 6.1-.8Z" />}
      {name === "play" && <><circle {...p} cx="12" cy="12" r="9" /><path {...p} fill="#141416" d="m10 8.5 5.5 3.5-5.5 3.5Z" /></>}
      {name === "heart" && <path {...p} d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />}
      {name === "bolt" && <path {...p} d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6Z" />}
      {name === "cube" && (
        <>
          <path {...p} d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2Z" />
          <path {...p} fill="#FFFFFF" d="M12 2.8 20 7.2 12 11.6 4 7.2Z" />
          <path {...p} fill="none" d="M12 11.6v9.6" />
        </>
      )}
    </svg>
  );
}
