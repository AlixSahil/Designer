"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { youtubeEmbed } from "@/lib/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Artwork } from "@/components/ui/Artwork";

export function ProjectHero({ project }: { project: Project }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".ph-frame", { clipPath: "inset(18% 6% 0% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: true } });
        gsap.fromTo(".ph-media", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="mt-12 md:mt-16">
      <div className="ph-frame relative h-[60svh] overflow-hidden md:h-[88svh]">
        <div className="ph-media absolute -inset-[8%]">
          <MediaFrame media={project.media} playing priority sizes="100vw" />
        </div>
      </div>
    </div>
  );
}

/** Inline film player: click-to-load so iframes/videos don't cost anything up front. */
export function ProjectVideo({ project }: { project: Project }) {
  const [on, setOn] = useState(false);
  const v = project.media.video;
  const playable = v && (v.type === "youtube" ? v.id : v.mp4 || v.webm);

  return (
    <div className="relative aspect-video overflow-hidden bg-ink-2">
      {on && v?.type === "youtube" ? (
        <iframe src={youtubeEmbed(v.id)} title={project.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : on && v?.type === "file" ? (
        <video controls autoPlay playsInline poster={project.media.poster} className="absolute inset-0 h-full w-full bg-black object-contain">
          {v.webm && <source src={v.webm} type="video/webm" />}
          {v.mp4 && <source src={v.mp4} type="video/mp4" />}
        </video>
      ) : (
        <button onClick={() => playable && setOn(true)} className="group absolute inset-0 block w-full" data-cursor={playable ? "Play film" : undefined} aria-label={playable ? `Play ${project.title}` : "Video coming soon"}>
          {project.media.poster ? <MediaFrame media={project.media} /> : <Artwork {...project.media.art} variant="frame" />}
          <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-acid text-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-110">
            <Play className="size-7 translate-x-0.5" strokeWidth={1.5} />
          </span>
          {!playable && <span className="label absolute inset-x-0 bottom-6 text-center text-mute">Add this film in content/site.ts (MP4, WebM or YouTube)</span>}
        </button>
      )}
    </div>
  );
}
