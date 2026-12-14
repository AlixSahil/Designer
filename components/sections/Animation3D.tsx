"use client";

import { animations } from "@/content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Sparkle } from "@/components/ui/Doodles";

/** 3D Animation: one video plays large in place; more than one sits in a 2-column grid. */
export function Animation3D() {
  if (animations.length === 0) return null;
  const single = animations.length === 1;
  return (
    <section id="animation-3d-section" className="gutter pt-20 md:pt-28" aria-labelledby="animation-3d">
      <SectionHead
        id="animation-3d"
        label="3D animation · 16:9"
        title="3D **animation**"
        doodle={<span className="bob absolute left-[calc(100%+0.75rem)] top-[-0.25rem] block w-max" style={{ ["--r" as string]: "-8deg" }}><Sparkle className="size-9 text-fg" fill="#C9A2FF" /></span>}
      />
      <div className={`mt-8 grid gap-6 md:mt-10 ${single ? "" : "md:grid-cols-2"}`}>
        {animations.map((a, i) => (
          <div key={a.id} data-mask style={{ ["--d" as string]: `${(i % 2) * 0.1}s` }}>
            <div className={single ? "mx-auto w-full max-w-[min(100%,calc((100svh-9rem)*16/9))]" : ""}>
              <VideoPlayer media={a.media} title={a.title} sizes={single ? "100vw" : "(min-width: 768px) 50vw, 100vw"} className="rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
