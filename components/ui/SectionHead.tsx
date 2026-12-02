import { Words } from "./Words";

/** "(01)  Label" eyebrow + big word-by-word headline + optional note on the right. */
export function SectionHead({ id, index, label, title, note, accentLast }: {
  id?: string; index: string; label: string; title: string; note?: string; accentLast?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div data-reveal className="flex gap-4 md:col-span-12">
        <span className="label text-accent">{index}</span>
        <span className="label text-mute">{label}</span>
      </div>
      <h2 id={id} data-words className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.05em] md:col-span-8">
        <Words text={title} accentLast={accentLast} />
      </h2>
      {note && <p data-reveal className="label text-mute md:col-span-4 md:text-right" style={{ ["--d" as string]: "0.2s" }}>{note}</p>}
    </div>
  );
}
