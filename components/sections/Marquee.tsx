import { marquee } from "@/content/site";

/** Two identical tracks translate by -50%, so the loop never jumps. */
export function Marquee() {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {marquee.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={`px-5 font-display text-[clamp(2.25rem,6vw,5.5rem)] font-bold uppercase leading-none tracking-[-0.04em] md:px-8 ${i % 2 ? "text-outline" : "text-fg"}`}>{w}</span>
          <span className="text-[clamp(1.25rem,2.5vw,2rem)] text-accent">✳</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-line py-6 md:py-8" aria-label={marquee.join(", ")}>
      <div className="marquee flex w-max will-change-transform">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
