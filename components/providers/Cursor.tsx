"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Subtle desktop cursor: a small dot and a trailing ring. Over elements with
 * data-cursor="Label" the ring grows into a labelled disc. Off on touch screens
 * and for reduced motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const u = () => setOn(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);

  useEffect(() => {
    if (!on || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    let shown = false;
    let last = { x: -1, y: -1 };
    const evaluate = (target: Element | null) => {
      const t = (target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, input, textarea");
      setLabel(t?.dataset.cursor ?? null);
      setHot(!!t);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Over an embedded player (YouTube/Vimeo) the page can't track the mouse,
      // so step aside and let the player's own cursor show.
      if ((e.target as HTMLElement | null)?.tagName === "IFRAME") {
        if (shown) { gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 }); shown = false; }
        return;
      }
      if (!shown) { gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 }); shown = true; }
      last = { x: e.clientX, y: e.clientY };
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      evaluate(e.target as Element);
    };
    // After a click the page under the pointer may change (pop-ups opening/closing).
    const check = () => {
      if (last.x < 0) return;
      const el = document.elementFromPoint(last.x, last.y);
      if (el?.tagName === "IFRAME") { gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 }); shown = false; return; }
      evaluate(el);
    };
    // Check again once pop-ups have finished animating in or out.
    const reeval = () => { setTimeout(check, 120); setTimeout(check, 1000); };
    window.addEventListener("click", reeval);
    // Scrolling moves the page under a still pointer, so re-check what's under it.
    let scrollTick = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollTick);
      scrollTick = requestAnimationFrame(() => last.x >= 0 && evaluate(document.elementFromPoint(last.x, last.y)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const leave = () => { gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 }); shown = false; };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", reeval);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(scrollTick);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[95] opacity-0">
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-500 ease-[var(--ease-expo)] ${
            label ? "h-24 w-24 bg-acid" : hot ? "h-12 w-12 border border-accent" : "h-8 w-8 border border-fg/30"
          }`}
        >
          <span className={`label text-[10px] text-on-acid transition-opacity duration-300 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
        </div>
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[96] opacity-0">
        <div className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg transition-transform duration-300 ${label ? "scale-0" : ""}`} />
      </div>
    </>
  );
}
