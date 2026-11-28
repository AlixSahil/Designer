"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll-triggered reveal. Animates `.split-word` children if present
 * (word stagger), otherwise fades/lifts the block itself.
 */
export function Reveal({
  children,
  as: Tag = "div",
  id,
  className = "",
  delay = 0,
  y = 40,
  stagger = 0.05,
  start = "top 85%",
}: {
  children: ReactNode;
  as?: ElementType;
  id?: string;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = el.querySelectorAll(".split-word");
        gsap.set(el, { opacity: 1 });
        if (words.length) {
          gsap.fromTo(
            words,
            { yPercent: 110, rotate: 4 },
            { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger, delay, scrollTrigger: { trigger: el, start, once: true } },
          );
        } else {
          gsap.fromTo(el, { y, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay, scrollTrigger: { trigger: el, start, once: true } });
        }
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(el, { opacity: 1 }); });
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-reveal className={className}>
      {children}
    </Tag>
  );
}
