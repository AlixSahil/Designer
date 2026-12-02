"use client";

import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import { shorts, type Edit } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHead } from "@/components/ui/SectionHead";
import { useViewer } from "@/components/ui/Viewer";

/* Desktop: a staggered row of different widths and heights that drift at different speeds. */
const layout = [
  { w: "md:w-[19%]", mt: "md:mt-0", speed: -3 },
  { w: "md:w-[19%]", mt: "md:mt-8", speed: 3 },
  { w: "md:w-[19%]", mt: "md:mt-0", speed: -2 },
  { w: "md:w-[19%]", mt: "md:mt-8", speed: 3 },
  { w: "md:w-[19%]", mt: "md:mt-0", speed: -3 },
];

export function ShortForm() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".sf-item").forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.speed), ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="short-form-section" className="pt-20 md:pt-28" aria-labelledby="short-form">
      <div className="gutter">
        <SectionHead id="short-form" index="(01)" label="Vertical · 9:16" title="Short Form" note={`${shorts.length} edits · Reels / Shorts / TikTok`} />
      </div>
      <div className="gutter mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 [scrollbar-width:none] md:mt-10 md:justify-between md:gap-0 md:overflow-visible md:pb-8" data-lenis-prevent-touch>
        {shorts.map((s, i) => (
          <div key={s.id} data-speed={layout[i % layout.length].speed} className={`sf-item w-[66vw] shrink-0 snap-start sm:w-[40vw] ${layout[i % layout.length].w} ${layout[i % layout.length].mt}`}>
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
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/0 to-black/30" />
        <span className="label absolute left-3 top-3 text-white/70">{String(i + 1).padStart(2, "0")}</span>
        <span className="label absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-white/90 backdrop-blur-sm">{s.duration}</span>
        {/* Details overlay: title always, extra line slides in on hover */}
        <span className="absolute inset-x-0 bottom-0 p-4 text-white">
          <span className="label block text-acid">{s.category}</span>
          <span className="mt-1.5 block font-display text-lg font-bold leading-tight md:text-xl">{s.title}</span>
          <span className="label mt-2 flex items-center gap-2 text-white/70 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-acid text-on-acid"><Play className="size-3 translate-x-px" fill="currentColor" /></span>
            Watch · 9:16
          </span>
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
