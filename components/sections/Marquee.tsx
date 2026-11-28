"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { marqueeWords } from "@/content/site";

/**
 * Two identical tracks translate by -50%, so the loop is seamless.
 * Scroll velocity briefly speeds it up and skews it; it eases back after.
 */
export function Marquee({ words = marqueeWords, reverse = false }: { words?: string[]; reverse?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const loop = gsap.to(el, { xPercent: reverse ? 0 : -50, startAt: { xPercent: reverse ? -50 : 0 }, duration: 38, ease: "none", repeat: -1 });
        const skew = gsap.quickTo(el, "skewX", { duration: 0.5, ease: "power3" });
        let last = window.scrollY, lastT = performance.now(), settle: ReturnType<typeof setTimeout>;
        const onScroll = () => {
          const now = performance.now();
          const v = (window.scrollY - last) / Math.max(1, now - lastT);
          last = window.scrollY; lastT = now;
          loop.timeScale(1 + Math.min(4, Math.abs(v) * 3));
          skew(gsap.utils.clamp(-8, 8, -v * 4));
          clearTimeout(settle);
          settle = setTimeout(() => { gsap.to(loop, { timeScale: 1, duration: 0.8 }); skew(0); }, 120);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => { window.removeEventListener("scroll", onScroll); clearTimeout(settle); };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={`px-6 font-display text-[clamp(2.5rem,7vw,6.5rem)] font-extrabold uppercase leading-none tracking-[-0.03em] md:px-10 ${i % 2 ? "text-outline" : i % 4 === 0 ? "text-fg" : "text-acid"}`}>
            {w}
          </span>
          <span className="text-[clamp(1.5rem,3vw,2.5rem)] text-acid">✳</span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className="relative overflow-hidden border-y border-line py-8 md:py-10" aria-label={words.join(", ")}>
      <div ref={track} className="flex w-max will-change-transform">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
