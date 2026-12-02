import type { ReactNode } from "react";
import { Words } from "./Words";

/** Compact section header: "(01) Label" eyebrow, word-by-word title, note on the right. */
export function SectionHead({ id, index, label, title, note, doodle }: {
  id?: string; index: string; label: string; title: string; note?: string; doodle?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line pb-5">
      <div className="relative">
        {doodle && <span aria-hidden data-reveal className="pointer-events-none absolute inset-0" style={{ ["--d" as string]: "0.5s" }}>{doodle}</span>}
        <div data-reveal className="flex gap-3"><span className="label text-accent">{index}</span><span className="label text-mute">{label}</span></div>
        <h2 id={id} data-words className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <Words text={title} />
        </h2>
      </div>
      {note && <p data-reveal className="label text-mute" style={{ ["--d" as string]: "0.15s" }}>{note}</p>}
    </div>
  );
}
