import { SplitWords } from "@/lib/split";
import { Reveal } from "./Reveal";

export function SectionHeading({ id, index, eyebrow, title, sub, className = "" }: { id?: string; index: string; eyebrow: string; title: string; sub?: string; className?: string }) {
  return (
    <div className={`grid gap-8 md:grid-cols-12 ${className}`}>
      <Reveal className="md:col-span-3 flex items-start gap-4 pt-3">
        <span className="label text-acid">{index}</span>
        <span className="label text-mute">{eyebrow}</span>
      </Reveal>
      <div className="md:col-span-9">
        <Reveal as="h2" id={id} className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
          <SplitWords text={title} />
        </Reveal>
        {sub && (
          <Reveal delay={0.2} className="mt-6 max-w-md text-lg text-mute">
            {sub}
          </Reveal>
        )}
      </div>
    </div>
  );
}
