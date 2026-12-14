"use client";

import { shorts, type Edit } from "@/content/site";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { SectionHead } from "@/components/ui/SectionHead";
import { Sparkle } from "@/components/ui/Doodles";
import { useViewer } from "@/components/ui/Viewer";

/** Desktop: equal cards on one aligned row. Phones: swipeable row. Videos play in place. */
export function ShortForm() {
  return (
    <section id="short-form-section" className="pt-20 md:pt-28" aria-labelledby="short-form">
      <div className="gutter">
        <SectionHead id="short-form" label="Short form · 9:16" title="Short **form**" doodle={<span className="bob absolute left-[calc(100%+0.5rem)] top-[-0.25rem] block w-max" style={{ ["--r" as string]: "8deg" }}><Sparkle className="size-9 text-fg" /></span>} />
      </div>
      <div className="gutter mt-10 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto pb-6 [scrollbar-width:none] md:grid md:gap-5 md:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))] md:overflow-visible md:pb-0" data-lenis-prevent-touch style={{ ["--cols" as string]: Math.min(Math.max(shorts.length, 3), 5) }}>
        {shorts.map((s, i) => (
          <div key={s.id} className="w-[66vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
            <div data-mask style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <ShortCard s={s} i={i} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Plays in place; the corner button opens the full-window viewer. */
function ShortCard({ s, i }: { s: Edit; i: number }) {
  const open = useViewer();
  return (
    <article className="relative">
      <VideoPlayer
        media={s.media}
        title={s.title}
        vertical
        sizes="(min-width: 768px) 25vw, 66vw"
        className="rounded-xl"
        onExpand={() => open({ kind: "short", index: i })}
      />
    </article>
  );
}
