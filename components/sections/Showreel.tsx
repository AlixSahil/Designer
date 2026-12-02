"use client";

import { useRef } from "react";
import { showreel } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { SectionHead } from "@/components/ui/SectionHead";

/** The reel opens up from a letterboxed frame to full width as it scrolls into view. */
export function Showreel() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".reel-frame",
        { clipPath: "inset(10% 8% 10% 8% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none", scrollTrigger: { trigger: ".reel-frame", start: "top 95%", end: "top 25%", scrub: true } });
      gsap.fromTo(".reel-inner", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".reel-frame", start: "top 95%", end: "top 25%", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const meta = [showreel.year, showreel.duration, "1920 × 1080"].filter(Boolean).join(" · ");

  return (
    <section ref={root} className="gutter pt-24 md:pt-36" aria-labelledby="showreel">
      <SectionHead id="showreel" index="(01)" label="Work" title="Showreel" note={meta} />
      <div className="reel-frame mx-auto mt-10 w-full max-w-[min(100%,calc((100svh-7rem)*16/9))] overflow-hidden rounded-xl md:mt-14">
        <div className="reel-inner">
          <VideoPlayer media={showreel.media} title={`${showreel.title} ${showreel.year ?? ""}`.trim()} placeholderNote="Showreel coming soon · 1920 × 1080" />
        </div>
      </div>
    </section>
  );
}
