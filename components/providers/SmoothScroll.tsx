"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Scroll to an element id (or "top") through Lenis when available. */
export function scrollToId(lenis: Lenis | null, id: string) {
  const el = id === "top" ? 0 : document.getElementById(id);
  if (el === null) return;
  if (lenis) lenis.scrollTo(el as HTMLElement | number, { duration: 1.4 });
  else if (el === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

/**
 * Lenis runs on GSAP's ticker and feeds ScrollTrigger, so smooth scrolling and
 * scroll animations share one clock. Also: one IntersectionObserver reveals every
 * [data-reveal] / [data-mask] / [data-words] element, and in-page "#links" scroll smoothly.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let instance: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    if (!reduce) {
      instance = new Lenis({ lerp: 0.11, smoothWheel: true });
      instance.on("scroll", ScrollTrigger.update);
      tick = (t: number) => instance!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal],[data-mask],[data-words],[data-bars]").forEach((el) => io.observe(el));

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href^='#']");
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || (id !== "top" && !document.getElementById(id))) return;
      e.preventDefault();
      scrollToId(instance, id);
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    };
    document.addEventListener("click", onClick);
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(refresh);
      document.removeEventListener("click", onClick);
      io.disconnect();
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
