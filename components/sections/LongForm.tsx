"use client";

import { longs, type Edit } from "@/content/site";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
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

/** Plays in place; the corner button opens the full-window project view. */
function Project({ p, i }: { p: Edit; i: number }) {
  const open = useViewer();
  return (
    <article data-mask style={{ ["--d" as string]: `${(i % 2) * 0.1}s` }}>
      <div>
        <VideoPlayer
          media={p.media}
          title={p.title}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="rounded-lg"
          onExpand={() => open({ kind: "long", index: i })}
        />
      </div>
    </article>
  );
}
