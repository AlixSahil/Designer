"use client";

import { animations } from "@/content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Sparkle } from "@/components/ui/Doodles";
import { useViewer } from "@/components/ui/Viewer";

/**
 * 3D Works: a 2-column grid, each video captioned with its kind of work
 * (3D Animation, Camera Tracking, Modelling & Texturing…). Videos play in place;
 * the corner button opens the full-window view.
 */
export function Animation3D() {
  const open = useViewer();
  if (animations.length === 0) return null;
  return (
    <section id="animation-3d-section" className="gutter pt-20 md:pt-28" aria-labelledby="animation-3d">
      <SectionHead
        id="animation-3d"
        label="3D works · 16:9"
        title="3D **works**"
        doodle={<span className="bob absolute left-[calc(100%+0.75rem)] top-[-0.25rem] block w-max" style={{ ["--r" as string]: "-8deg" }}><Sparkle className="size-9 text-fg" fill="#C9A2FF" /></span>}
      />
      <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-2">
        {animations.map((a, i) => (
          <figure key={a.id} data-mask style={{ ["--d" as string]: `${(i % 2) * 0.1}s` }}>
            <div>
              <VideoPlayer
                media={a.media}
                title={a.title}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="rounded-lg"
                onExpand={() => open({ kind: "anim", index: i })}
              />
            </div>
            <figcaption className="mt-4 flex items-baseline gap-3">
              <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-lg font-medium tracking-[-0.02em] md:text-xl">{a.category}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
