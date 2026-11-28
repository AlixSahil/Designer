"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis drives the scroll position, and GSAP's ticker drives Lenis, so
 * ScrollTrigger and smooth scrolling share one clock (no jitter, no double rAF).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // New route: jump to top (or to the hash target) and re-measure triggers.
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    if (target) {
      requestAnimationFrame(() => (lenis ? lenis.scrollTo(target as HTMLElement, { immediate: true }) : target.scrollIntoView()));
    } else {
      lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    }
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to an element id (or top) through Lenis if available. */
export function useScrollTo() {
  const lenis = useLenis();
  return (id: string) => {
    const el = id === "home" ? 0 : document.getElementById(id);
    if (el === null) return false;
    if (lenis) lenis.scrollTo(el as HTMLElement | number, { offset: 0, duration: 1.4 });
    else if (el === 0) window.scrollTo({ top: 0, behavior: "smooth" });
    else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
    return true;
  };
}
