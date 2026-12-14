"use client";

import { useState } from "react";
import { Play, Pause } from "lucide-react";
import { shorts, type Edit } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHead } from "@/components/ui/SectionHead";
import { Sparkle } from "@/components/ui/Doodles";
import { useViewer } from "@/components/ui/Viewer";

/** Desktop: five equal cards on one aligned row. Phones: swipeable row. */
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

function ShortCard({ s, i }: { s: Edit; i: number }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false); // tap-to-preview on touch
  const open = useViewer();
  const playing = hover || pinned;
  const hasPreview = !!(s.media.preview?.mp4 || s.media.preview?.webm);

  return (
    <article
      className="group relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <button
        onClick={() => open({ kind: "short", index: i })}
        data-cursor="Play"
        aria-label={`Play ${s.title}`}
        className="relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-ink-2 text-left"
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.06]">
          <MediaFrame media={s.media} playing={playing} sizes="(min-width: 768px) 22vw, 66vw" />
        </div>
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/30" />
        <span className="label absolute left-3 top-3 text-white/70">{String(i + 1).padStart(2, "0")}</span>
        {s.duration && <span className="label absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-white/90 backdrop-blur-sm">{s.duration}</span>}
        <span className="absolute bottom-4 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-acid text-on-acid transition-all duration-500 ease-[var(--ease-expo)] md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <Play className="size-4 translate-x-px" fill="currentColor" />
        </span>
      </button>
      {hasPreview && (
        <button
          onClick={() => setPinned((p) => !p)}
          aria-pressed={pinned}
          aria-label={pinned ? `Pause preview of ${s.title}` : `Preview ${s.title}`}
          className="absolute right-3 top-12 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm md:hidden"
        >
          {pinned ? <Pause className="size-3.5" /> : <Play className="size-3.5 translate-x-px" />}
        </button>
      )}
    </article>
  );
}
