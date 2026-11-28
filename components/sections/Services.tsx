"use client";

import { useRef, useState } from "react";
import { services } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Artwork } from "@/components/ui/Artwork";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Index-style list. On desktop a preview card trails the cursor and swaps
 * to the hovered service's visual; on touch the visual sits inline.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const movers = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      if (!preview.current) return;
      movers.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.7, ease: "power3" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.7, ease: "power3" }),
      };
    },
    { scope: root },
  );

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    movers.current?.x(e.clientX - r.left);
    movers.current?.y(e.clientY - r.top);
  };

  return (
    <section ref={root} id="services" className="gutter relative py-28 md:py-44" onPointerMove={onMove} onPointerLeave={() => setActive(null)} aria-labelledby="services-title">
      <SectionHeading id="services-title" index="(05)" eyebrow="Expertise" title="What I do." sub="A focused set of crafts, used together or on their own." />

      <ul className="mt-16 border-t border-line md:mt-24">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal y={20} start="top 92%">
              <div
                className="group grid cursor-default grid-cols-12 items-center gap-4 border-b border-line py-6 md:py-8"
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              >
                <span className="label col-span-2 text-mute transition-colors group-hover:text-acid md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="col-span-10 font-display text-3xl font-bold tracking-tight transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 md:col-span-5 md:text-5xl">
                  {s.title}
                </h3>
                <p className="col-span-9 col-start-3 text-mute md:col-span-4 md:col-start-8">{s.description}</p>
                <div className="col-span-3 aspect-square overflow-hidden rounded-md md:hidden">
                  <Artwork {...s.art} playing={false} />
                </div>
                <span className="hidden justify-self-end text-2xl text-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-acid md:col-span-1 md:block" aria-hidden>
                  +
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop) */}
      <div ref={preview} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block" aria-hidden>
        <div
          className={`-translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-500 ease-[var(--ease-expo)] ${active === null ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
        >
          <div className="relative h-56 w-44 overflow-hidden rounded-lg border border-line">
            {services.map((s, i) => (
              <div key={s.title} className={`absolute inset-0 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}>
                <Artwork {...s.art} playing={active === i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
