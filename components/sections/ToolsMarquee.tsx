"use client";

import { useRef } from "react";
import { tools } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ToolTile } from "@/components/ui/ToolTile";

/**
 * Tools banner with scroll-linked motion:
 *  - drifts slowly on its own (SPEED below, in px per second),
 *  - speeds up in the direction you scroll (down = left, up = right), then eases back,
 *  - and the whole strip shifts sideways as the page scrolls past (parallax).
 * Two identical tracks loop seamlessly. Static for reduced motion. Hidden if `tools` is empty.
 */
export function ToolsMarquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const shift = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = track.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Base drift: a calm, constant 40 px per second, however many tools are listed.
      const SPEED = 40;
      const loop = gsap.fromTo(el, { xPercent: 0 }, { xPercent: -50, duration: el.scrollWidth / 2 / SPEED, ease: "none", repeat: -1 });
      // Start deep into the timeline so scrolling up (reverse) never runs out of loop.
      loop.totalTime(loop.duration() * 1000);
      let dir = 1;
      let settle: gsap.core.Tween | null = null;

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity(); // px per second
          if (Math.abs(v) < 5) return;
          dir = v > 0 ? 1 : -1;
          const boost = gsap.utils.clamp(1, 8, 1 + Math.abs(v) / 300);
          settle?.kill();
          gsap.to(loop, { timeScale: dir * boost, duration: 0.3, ease: "power2.out", overwrite: true });
          settle = gsap.to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out", delay: 0.3 });
        },
      });

      // Parallax: the strip slides sideways as it passes through the viewport.
      gsap.fromTo(shift.current, { xPercent: 4 }, {
        xPercent: -4, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });

      return () => { st.kill(); settle?.kill(); };
    });
    return () => mm.revert();
  }, { scope: root });

  if (tools.length === 0) return null;
  // Repeat short lists so one track is always wider than the screen.
  const reps = Math.max(2, Math.ceil(10 / tools.length));
  const items = Array.from({ length: reps }).flatMap(() => tools);

  const Track = ({ hidden }: { hidden?: boolean }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-4 px-7 md:gap-5 md:px-10">
          {t.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- small static SVG logos
            <img src={t.logo} alt="" width={52} height={52} loading="eager" decoding="async" className="h-[52px] w-[52px] shrink-0 object-contain" />
          ) : (
            <ToolTile short={t.short} bg={t.bg} fg={t.fg} />
          )}
          <span className="whitespace-nowrap font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{t.name}</span>
          <span className="ml-7 text-accent md:ml-10" aria-hidden>✳</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={root} aria-label={`Tools: ${tools.map((t) => t.name).join(", ")}`} className="mt-16 border-y border-line py-6 md:mt-20 md:py-7">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div ref={shift} className="will-change-transform">
          <div ref={track} className="flex w-max will-change-transform">
            <Track />
            <Track hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
