"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { longs, type Edit } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHead } from "@/components/ui/SectionHead";
import { useViewer } from "@/components/ui/Viewer";

/**
 * Editorial compositions, cycled: a full-bleed feature, an offset pair,
 * then a wide frame with its caption beside it.
 */
const compositions = [
  { frame: "md:col-span-12", caption: "md:col-span-12", side: false },
  { frame: "md:col-span-7", caption: "md:col-span-7", side: false },
  { frame: "md:col-span-5 md:mt-[14vw]", caption: "md:col-span-5", side: false },
  { frame: "md:col-span-8 md:col-start-5", caption: "md:col-span-3 md:col-start-1 md:row-start-1", side: true },
];

export function LongForm() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".lf-par").forEach((el) => {
        gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="gutter pt-28 md:pt-40" aria-labelledby="long-form">
      <SectionHead id="long-form" index="(03)" label="Landscape · 16:9" title="Long Form" note={`${longs.length} films · Brand / Promo / Documentary`} />
      <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-28">
        {longs.map((p, i) => {
          const c = compositions[i % compositions.length];
          return c.side ? (
            <div key={p.id} className="grid gap-6 md:col-span-12 md:grid-cols-12 md:items-end md:gap-8">
              <Project p={p} i={i} frameClass={c.frame} captionClass={c.caption} side />
            </div>
          ) : (
            <div key={p.id} className={c.frame}>
              <Project p={p} i={i} feature={i % compositions.length === 0} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Project({ p, i, feature, side, frameClass = "", captionClass = "" }: {
  p: Edit; i: number; feature?: boolean; side?: boolean; frameClass?: string; captionClass?: string;
}) {
  const [hover, setHover] = useState(false);
  const open = useViewer();
  const num = String(i + 1).padStart(2, "0");
  const meta = [p.category, p.year].filter(Boolean).join(" · ");

  const frame = (
    <button
      onClick={() => open({ kind: "long", index: i })}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      data-cursor="View"
      aria-label={`${p.title}, ${meta}. Open project`}
      className={`group block w-full text-left ${side ? frameClass : ""}`}
    >
      <div data-mask className="relative aspect-video overflow-hidden rounded-lg bg-ink-2">
        <div className="lf-par absolute -inset-[8%]">
          <div className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.05]">
            <MediaFrame media={p.media} playing={hover} sizes={feature ? "100vw" : "(min-width: 768px) 60vw, 100vw"} priority={feature} />
          </div>
        </div>
        {/* Letterbox bars close in on hover */}
        <span className="absolute inset-x-0 top-0 h-0 bg-black transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
        <span className="absolute inset-x-0 bottom-0 h-0 bg-black transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
        <span className="label absolute bottom-4 right-4 rounded-full bg-black/45 px-2.5 py-1 text-white/90 backdrop-blur-sm">{p.duration}</span>
        {feature && (
          <span aria-hidden className="pointer-events-none absolute bottom-2 left-4 font-display text-[clamp(4rem,14vw,13rem)] font-bold leading-none tracking-[-0.06em] text-white/90 mix-blend-overlay md:left-8">{num}</span>
        )}
      </div>
    </button>
  );

  const caption = (
    <div data-reveal className={`flex items-start justify-between gap-6 ${side ? `${captionClass} flex-col md:pb-2` : "mt-5"}`}>
      <div className="flex items-baseline gap-4">
        {!feature && <span className="label text-accent">{num}</span>}
        <div>
          <h3 className={`font-display font-bold tracking-[-0.03em] ${feature ? "text-[clamp(2rem,4.5vw,3.75rem)] leading-none" : "text-2xl md:text-3xl"}`}>{p.title}</h3>
          <p className="label mt-2.5 text-mute">{meta} · {p.duration}</p>
        </div>
      </div>
      <button onClick={() => open({ kind: "long", index: i })} className="label group/v inline-flex shrink-0 items-center gap-1.5 text-mute transition-colors hover:text-accent">
        View project <ArrowUpRight className="size-3.5 transition-transform group-hover/v:rotate-45" />
      </button>
    </div>
  );

  return side ? <>{caption}{frame}</> : <>{frame}{caption}</>;
}
