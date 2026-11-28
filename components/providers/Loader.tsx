"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/content/site";

const KEY = "loader-seen";

/**
 * First-visit intro: a frame counter runs to 100 while fonts and the first
 * paint settle, then the curtain lifts. Shown once per browser session.
 * Dispatches `loader:done` so the hero can start its entrance.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      (window as Window & { __loaderDone?: boolean }).__loaderDone = true;
      window.dispatchEvent(new Event("loader:done"));
    };
    if (seen || reduce) {
      setShow(false);
      finish();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const state = { v: 0 };
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const tl = gsap.timeline({ paused: true });
    tl.to(state, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => setCount(Math.round(state.v)) })
      .to(".loader-bar", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
      .to(".loader-meta", { autoAlpha: 0, y: -12, duration: 0.4, ease: "power2.in" }, "+=0.15")
      .add(() => { document.documentElement.style.overflow = ""; finish(); })
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "<")
      .add(() => setShow(false));
    fonts.then(() => tl.play());

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink gutter py-8"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      role="status"
      aria-label="Loading"
    >
      <div className="loader-meta flex justify-between label text-mute">
        <span>{profile.name}</span>
        <span>Showreel · {new Date().getFullYear()}</span>
      </div>
      <div className="loader-meta">
        <div className="flex items-end justify-between">
          <span className="font-display text-[clamp(4rem,16vw,14rem)] font-extrabold leading-[0.8] tracking-tighter tabular-nums">
            {String(count).padStart(3, "0")}
          </span>
          <span className="label mb-3 text-mute">Loading frames</span>
        </div>
        <div className="mt-6 h-px w-full bg-line">
          <div className="loader-bar h-px w-full origin-left scale-x-0 bg-acid" />
        </div>
      </div>
    </div>
  );
}
