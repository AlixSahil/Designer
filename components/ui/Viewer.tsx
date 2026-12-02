"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { longs, shorts, type Edit } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";
import { VideoPlayer } from "./VideoPlayer";
import { MediaFrame } from "./MediaFrame";

type Target = { kind: "short" | "long"; index: number } | null;
const Ctx = createContext<(t: Target) => void>(() => {});
/** open({ kind: "short" | "long", index }) from any card. */
export const useViewer = () => useContext(Ctx);

const pad = (n: number) => String(n).padStart(2, "0");

export function ViewerProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<Target>(null);
  const [shown, setShown] = useState<Target>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const lenis = useLenis();

  const open = useCallback((t: Target) => {
    if (t) opener.current = document.activeElement as HTMLElement;
    setTarget(t);
  }, []);

  // Mount immediately on open; on close, play the exit transition first.
  useEffect(() => {
    if (target) { setShown(target); return; }
    if (!shown || !panel.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(panel.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: reduce ? 0 : 0.7,
      ease: "expo.inOut",
      onComplete: () => { setShown(null); opener.current?.focus?.(); },
    });
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  // Entrance + page lock while open.
  useEffect(() => {
    if (!shown) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTarget(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [!!shown, lenis]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!shown || !panel.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = gsap.timeline();
    tl.fromTo(panel.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: reduce ? 0 : 0.85, ease: "expo.inOut" })
      .fromTo(panel.current.querySelectorAll("[data-in]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: reduce ? 0 : 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.35");
    panel.current.querySelector<HTMLElement>("[data-close]")?.focus();
    panel.current.scrollTop = 0;
    return () => { tl.kill(); };
  }, [shown?.kind, shown?.index]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => setTarget(null);

  return (
    <Ctx.Provider value={open}>
      {children}
      {shown && (
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={(shown.kind === "short" ? shorts : longs)[shown.index]?.title}
          data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ink"
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          {shown.kind === "short" ? (
            <ShortView index={shown.index} go={(i) => setTarget({ kind: "short", index: i })} close={close} />
          ) : (
            <ProjectView index={shown.index} go={(i) => setTarget({ kind: "long", index: i })} close={close} />
          )}
        </div>
      )}
    </Ctx.Provider>
  );
}

function TopBar({ label, close }: { label: string; close: () => void }) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between bg-ink/80 gutter py-4 backdrop-blur-md">
      <span className="label text-mute">{label}</span>
      <button
        data-close
        onClick={close}
        aria-label="Close"
        className="group flex h-11 items-center gap-2 rounded-full border border-line pl-4 pr-3 transition-colors hover:border-accent hover:text-accent"
      >
        <span className="label">Close</span>
        <X className="size-4 transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.5} />
      </button>
    </div>
  );
}

/* ───────────── Short-form viewer: vertical player with prev / next ───────────── */

function ShortView({ index, go, close }: { index: number; go: (i: number) => void; close: () => void }) {
  const s = shorts[index];
  const n = shorts.length;
  const prev = () => go((index - 1 + n) % n);
  const next = () => go((index + 1) % n);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("[role=slider], input")) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="flex min-h-full flex-col">
      <TopBar label={`Short form · ${pad(index + 1)} / ${pad(n)}`} close={close} />
      <div className="gutter grid flex-1 items-center gap-8 pb-10 md:grid-cols-12">
        <div data-in className="md:col-span-4 md:col-start-2">
          <p className="label text-accent">{s.category}</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.04em]">{s.title}</h2>
          <p className="label mt-4 text-mute">Vertical · 9:16 · {s.duration}</p>
          {s.description && <p className="mt-6 max-w-sm text-mute">{s.description}</p>}
          <div className="mt-8 hidden gap-2 md:flex">
            <NavBtn dir="prev" onClick={prev} />
            <NavBtn dir="next" onClick={next} />
          </div>
        </div>
        <div data-in className="flex justify-center md:col-span-5 md:col-start-7">
          <VideoPlayer
            key={s.id}
            media={s.media}
            title={s.title}
            vertical
            sizes="(min-width: 768px) 30vw, 80vw"
            className="h-[min(74svh,calc((100vw-2rem)*16/9))] w-auto rounded-2xl"
          />
        </div>
        <div className="flex justify-center gap-2 md:hidden">
          <NavBtn dir="prev" onClick={prev} />
          <NavBtn dir="next" onClick={next} />
        </div>
      </div>
    </div>
  );
}

function NavBtn({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous video" : "Next video"}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-acid hover:bg-acid hover:text-on-acid"
    >
      {dir === "prev" ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
    </button>
  );
}

/* ───────────── Long-form project view ───────────── */

function ProjectView({ index, go, close }: { index: number; go: (i: number) => void; close: () => void }) {
  const p: Edit = longs[index];
  const n = longs.length;
  const related = longs.map((l, i) => ({ l, i })).filter((x) => x.i !== index).slice(0, 3);
  const facts = [
    { label: "Category", value: p.category },
    { label: "Year", value: p.year },
    { label: "Duration", value: p.duration },
    { label: "Client", value: p.client },
  ].filter((f) => f.value);
  const story = [
    { label: "Overview", value: p.description },
    { label: "Creative objective", value: p.objective },
    { label: "My contribution", value: p.contribution },
    { label: "Editing & motion approach", value: p.approach },
  ].filter((s) => s.value);

  return (
    <div>
      <TopBar label={`Project ${pad(index + 1)} / ${pad(n)}`} close={close} />

      <header className="gutter pb-10 pt-6 md:pb-14">
        <div data-in className="flex items-baseline gap-4">
          <span className="label text-accent">{pad(index + 1)}</span>
          <span className="label text-mute">{p.category}</span>
        </div>
        <h2 data-in className="mt-4 font-display text-[clamp(3rem,10vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.05em]">{p.title}</h2>
        <dl data-in className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="label text-mute">{f.label}</dt>
              <dd className="mt-2 font-display text-lg font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div data-in className="gutter">
        <VideoPlayer key={p.id} media={p.media} title={p.title} sizes="100vw" className="rounded-lg" />
      </div>

      {(story.length > 0 || (p.tools && p.tools.length > 0)) && (
        <section className="gutter grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="space-y-12 md:col-span-7">
            {story.map((s) => (
              <div key={s.label}>
                <p className="label text-accent">{s.label}</p>
                <p className="mt-4 text-xl leading-relaxed md:text-2xl">{s.value}</p>
              </div>
            ))}
          </div>
          {p.tools && p.tools.length > 0 && (
            <div className="md:col-span-4 md:col-start-9">
              <p className="label text-mute">Tools</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tools.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1.5 text-sm">{t}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}

      {p.frames && p.frames.length > 0 && (
        <section className="gutter grid gap-4 pb-20 sm:grid-cols-2">
          {p.frames.map((f, i) => (
            <div key={f} className={`relative aspect-video overflow-hidden rounded-lg bg-ink-2 ${i % 3 === 0 ? "sm:col-span-2" : ""}`}>
              <Image src={f} alt={`${p.title}, frame ${i + 1}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </section>
      )}

      <section className="mt-16 border-t border-line gutter py-14 md:mt-24">
        <div className="flex items-end justify-between gap-6">
          <h3 className="font-display text-3xl font-bold tracking-tight md:text-5xl">More stories</h3>
          <div className="flex gap-2">
            <NavBtn dir="prev" onClick={() => go((index - 1 + n) % n)} />
            <NavBtn dir="next" onClick={() => go((index + 1) % n)} />
          </div>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {related.map(({ l, i }) => (
            <li key={l.id}>
              <button onClick={() => go(i)} data-cursor="View" className="group block w-full text-left">
                <div className="relative aspect-video overflow-hidden rounded-md bg-ink-2">
                  <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105">
                    <MediaFrame media={l.media} sizes="(min-width: 768px) 33vw, 100vw" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-bold transition-colors group-hover:text-accent">{l.title}</span>
                  <span className="label text-mute">{[l.category, l.year].filter(Boolean).join(" · ")}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
