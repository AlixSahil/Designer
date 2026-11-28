import { toolbox } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Toolbox() {
  return (
    <section id="toolbox" className="gutter relative py-28 md:py-40" aria-labelledby="toolbox-title">
      <SectionHeading id="toolbox-title" index="(06)" eyebrow="Toolbox" title="Creative Toolbox." sub="The software behind the frames." />
      <ul className="mt-16 grid grid-cols-2 border-l border-t border-line md:mt-24 md:grid-cols-4">
        {toolbox.map((t, i) => (
          <li key={t.name} className="border-b border-r border-line">
            <Reveal delay={(i % 4) * 0.06} y={24} className="group relative flex h-full flex-col justify-between gap-12 overflow-hidden p-5 md:p-8">
              <span
                className="absolute inset-0 origin-bottom scale-y-0 bg-ink-2 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
                aria-hidden
              />
              <div className="relative flex items-start justify-between">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-xl border font-display text-lg font-extrabold transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-110 md:h-16 md:w-16 md:text-xl"
                  style={{ borderColor: `${t.color}66`, color: t.color, background: `${t.color}12` }}
                  aria-hidden
                >
                  {t.short}
                </span>
                <span className="label text-dim">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative">
                <p className="font-display text-lg font-bold md:text-xl">{t.name}</p>
                <p className="label mt-2 text-mute">{t.use}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
