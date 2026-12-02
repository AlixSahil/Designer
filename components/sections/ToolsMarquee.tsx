import { tools } from "@/content/site";
import { ToolTile } from "@/components/ui/ToolTile";

/**
 * Moving banner of the tools in use. Two identical tracks translate by -50%,
 * so the loop never jumps; it pauses while hovered. Hidden if `tools` is empty.
 */
export function ToolsMarquee() {
  if (tools.length === 0) return null;
  // Repeat short lists so one track is always wider than the screen.
  const reps = Math.max(2, Math.ceil(10 / tools.length));
  const items = Array.from({ length: reps }).flatMap(() => tools);

  const Track = ({ hidden }: { hidden?: boolean }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-4 px-7 md:gap-5 md:px-10">
          <ToolTile short={t.short} bg={t.bg} fg={t.fg} />
          <span className="whitespace-nowrap font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{t.name}</span>
          <span className="ml-7 text-accent md:ml-10" aria-hidden>✳</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={`Tools: ${tools.map((t) => t.name).join(", ")}`} className="group mt-16 border-y border-line py-6 md:mt-20 md:py-7">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee flex w-max will-change-transform group-hover:[animation-play-state:paused]">
          <Track />
          <Track hidden />
        </div>
      </div>
    </section>
  );
}
