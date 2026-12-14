"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { longs, type Edit } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHead } from "@/components/ui/SectionHead";
import { Squiggle } from "@/components/ui/Doodles";
import { useViewer } from "@/components/ui/Viewer";

/** Compact, evenly aligned 2×2 grid. */
export function LongForm() {
  return (
    <section id="long-form-section" className="gutter pt-20 md:pt-28" aria-labelledby="long-form">
      <SectionHead id="long-form" label="Long form · 16:9" title="Long **form**" doodle={<span className="absolute left-0 top-[calc(100%+0.15rem)] block w-[min(13rem,60vw)]"><Squiggle className="h-3 w-full text-accent" /></span>} />
      <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-2">
        {longs.map((p, i) => (
          <div key={p.id}>
            <Project p={p} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Project({ p, i }: { p: Edit; i: number }) {
  const [hover, setHover] = useState(false);
  const open = useViewer();
  const meta = [p.category, p.year].filter(Boolean).join(" · ");

  return (
    <article>
      <button
        onClick={() => open({ kind: "long", index: i })}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-cursor="View"
        aria-label={`${p.title}, ${meta}. Open project`}
        className="group block w-full text-left"
      >
        <div data-mask style={{ ["--d" as string]: `${(i % 2) * 0.1}s` }}>
          <div className="relative aspect-video overflow-hidden rounded-lg bg-ink-2">
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.05]">
              <MediaFrame media={p.media} playing={hover} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            {/* Letterbox bars close in on hover */}
            <span className="absolute inset-x-0 top-0 h-0 bg-black transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
            <span className="absolute inset-x-0 bottom-0 h-0 bg-black transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-all duration-500 ease-[var(--ease-expo)] group-hover:scale-110 group-hover:border-acid group-hover:bg-acid group-hover:text-on-acid">
              <Play className="size-5 translate-x-0.5" fill="currentColor" />
            </span>
            {p.duration && <span className="label absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-white/90 backdrop-blur-sm">{p.duration}</span>}
          </div>
        </div>
      </button>
    </article>
  );
}
