"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { longs, type Edit } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHead } from "@/components/ui/SectionHead";
import { useViewer } from "@/components/ui/Viewer";

/** Compact 2×2 grid; the second column sits slightly lower for an editorial rhythm. */
export function LongForm() {
  return (
    <section id="long-form-section" className="gutter pt-20 md:pt-28" aria-labelledby="long-form">
      <SectionHead id="long-form" index="(02)" label="Landscape · 16:9" title="Long Form" note={`${longs.length} films · Brand / Promo / Documentary`} />
      <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-2">
        {longs.map((p, i) => (
          <div key={p.id} className={i % 2 ? "md:translate-y-10" : ""}>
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
  const num = String(i + 1).padStart(2, "0");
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
            <span className="label absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-white/90 backdrop-blur-sm">{p.duration}</span>
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="label text-accent">{num}</span>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-accent md:text-2xl">{p.title}</h3>
          </div>
          <span className="label inline-flex shrink-0 items-center gap-1 text-mute">
            {meta} <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
      </button>
    </article>
  );
}
