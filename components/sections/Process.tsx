"use client";

import { useRef } from "react";
import { process } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SectionHead } from "@/components/ui/SectionHead";

/**
 * Horizontal timeline on desktop, vertical on mobile. The line fills with scroll
 * progress (no pinning, so scrolling stays normal) and each step lights up as it's reached.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const steps = gsap.utils.toArray<HTMLElement>(".pr-step");
    const fill = root.current!.querySelectorAll<HTMLElement>(".pr-fill");
    const st = ScrollTrigger.create({
      trigger: ".pr-track",
      start: "top 75%",
      end: "bottom 55%",
      scrub: true,
      onUpdate: (s) => {
        fill.forEach((f) => (f.style.setProperty("--p", String(s.progress))));
        steps.forEach((el, i) => el.classList.toggle("is-on", s.progress >= i / steps.length + 0.02 || s.progress === 1));
      },
    });
    return () => st.kill();
  }, { scope: root });

  return (
    <section ref={root} id="process" className="gutter pt-28 md:pt-44" aria-labelledby="process-title">
      <SectionHead id="process-title" index="(05)" label="Process" title="How a frame comes to life." note="From brief to final export" />
      <ol className="pr-track relative mt-14 grid gap-10 pl-8 md:mt-20 md:grid-cols-5 md:gap-6 md:pl-0 md:pt-10">
        {/* track lines: vertical (mobile) / horizontal (desktop) */}
        <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line md:hidden" />
        <span aria-hidden className="pr-fill absolute left-[5px] top-2 h-[calc((100%-1rem)*var(--p,0))] w-px bg-accent md:hidden" />
        <span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line md:block" />
        <span aria-hidden className="pr-fill absolute left-0 top-[5px] hidden h-px w-[calc(100%*var(--p,0))] bg-accent md:block" />
        {process.map((s, i) => (
          <li key={s.title} className="pr-step group relative">
            <span aria-hidden className="absolute -left-8 top-1.5 h-[11px] w-[11px] -translate-x-0 rounded-full border border-line bg-ink transition-colors duration-500 group-[.is-on]:border-acid group-[.is-on]:bg-acid md:-top-10 md:left-0" />
            <span className="label text-mute transition-colors duration-500 group-[.is-on]:text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] opacity-40 transition-opacity duration-700 group-[.is-on]:opacity-100 md:text-[clamp(1.5rem,2.4vw,2.25rem)]">{s.title}</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-mute">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
