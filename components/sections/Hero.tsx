"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Download } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Clapper, CurlyArrow, MotionLines, PenTool, Sparkle, Sticker } from "@/components/ui/Doodles";
import { profile, showreel } from "@/content/site";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";

/** Characters for the CSS entrance; `start` offsets the stagger across lines. */
function Chars({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, wi, arr) => {
        const before = arr.slice(0, wi).join(" ").length + (wi ? 1 : 0);
        return (
          <span key={wi} className="inline-block whitespace-nowrap">
            {Array.from(word).map((c, ci) => (
              <span key={ci} className="char" style={{ ["--i" as string]: start + before + ci }}>{c}</span>
            ))}
            {wi < arr.length - 1 && " "}
          </span>
        );
      })}
    </>
  );
}

/** Running SMPTE-style timecode at 24 fps. */
function Timecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const t0 = performance.now();
    const id = setInterval(() => {
      const f = Math.floor(((performance.now() - t0) / 1000) * 24);
      setTc([Math.floor(f / 86400), Math.floor(f / 1440) % 60, Math.floor(f / 24) % 60, f % 24].map((n) => String(n).padStart(2, "0")).join(":"));
    }, 1000 / 12);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums text-fg">{tc}</span>;
}

/** One floating doodle: bobs gently, follows the mouse by `depth`, scrolls at its own speed. */
function Doodle({ children, className = "", depth = 1, r = 0, delay = 1 }: { children: ReactNode; className?: string; depth?: number; r?: number; delay?: number }) {
  return (
    <div data-depth={depth} className={`doodle absolute ${className}`}>
      <div
        className="pop-in"
        style={{ ["--d" as string]: `${delay}s`, translate: `calc(var(--mx, 0) * ${depth * 10}px) calc(var(--my, 0) * ${depth * 10}px)`, transition: "translate 0.6s var(--ease-expo)" }}
      >
        <div className="bob" style={{ ["--r" as string]: `${r}deg`, ["--bd" as string]: `${(depth * 1.7) % 2}s` }}>{children}</div>
      </div>
    </div>
  );
}

/** Small scissors glyph for the "Video Editing" sticker. */
function Scissors() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
      <circle cx="6" cy="6" r="3" fill="#9AD0FF" /><circle cx="6" cy="18" r="3" fill="#9AD0FF" /><path d="M8.5 7.5 20 18M8.5 16.5 20 6" />
    </svg>
  );
}

/**
 * First screen = who + what + the reel. Everything a recruiter needs before scrolling:
 * name, role, one-line pitch, skills, availability, contact and the playable showreel.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [l1, l2] = profile.headline;
  const l2Words = l2.split(" ");
  const l2Last = l2Words.pop() ?? "";
  const l2Lead = l2Words.join(" ");

  // Doodles drift with the mouse (desktop) and at different speeds on scroll.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 2));
        el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 2));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".doodle").forEach((d) => {
        gsap.to(d, { y: Number(d.dataset.depth ?? 1) * -60, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });
  const reelMeta = [showreel.year, showreel.duration, "1920 × 1080"].filter(Boolean).join(" · ");

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden pb-6 pt-24 md:pt-28" aria-label="Introduction">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="drift absolute -right-[15%] -top-[30%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-acid)_22%,transparent),transparent)]" />
      </div>

      {/* Doodle layer: sits above the background, below the content's clickable bits */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
        <Doodle depth={1.4} r={-9} className="left-[40%] top-[24%] hidden lg:block" delay={1.0}>
          <Sticker rotate={0} icon={<Sparkle className="size-4" />}>Motion Design</Sticker>
        </Doodle>
        <Doodle depth={1.1} r={7} className="bottom-[10%] right-[2.5%] hidden sm:block" delay={1.15}>
          <Sticker rotate={0} icon={<Scissors />}>Video Editing</Sticker>
        </Doodle>
        <Doodle depth={0.8} r={-6} className="right-[6%] top-[12%] lg:left-[30%] lg:right-auto lg:top-[16%]" delay={1.25}>
          <Sparkle className="size-7 md:size-9" fill="#B9A8FF" />
        </Doodle>
        <Doodle depth={1.8} r={-14} className="bottom-[0%] left-[33%] hidden lg:block" delay={1.3}>
          <PenTool className="size-16 text-fg" />
        </Doodle>
        <Doodle depth={1.2} r={-10} className="bottom-[1%] left-[41%] hidden lg:block" delay={1.35}>
          <Clapper className="size-14 text-fg" />
        </Doodle>
        <Doodle depth={0.6} r={0} className="left-[37.5%] top-[46%] hidden lg:block" delay={1.4}>
          <MotionLines className="size-10 -scale-x-100 text-fg" />
        </Doodle>
        <Doodle depth={1} r={-4} className="right-[33%] top-[10%] hidden lg:flex items-end gap-1" delay={1.5}>
          <span className="font-hand text-2xl leading-none text-fg">watch this!</span>
          <CurlyArrow className="mb-[-26px] h-10 w-14 rotate-[25deg] text-fg" />
        </Doodle>
      </div>

      <div className="gutter grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Who + what */}
        <div className="lg:col-span-5">
          <p className="rise label text-accent" style={{ ["--d" as string]: "0.05s" }}>{profile.roleLabel}</p>
          <h1 className="mt-5 font-display font-bold leading-[0.92] tracking-[-0.05em]">
            <span className="sr-only">{profile.headline.join(" ")}</span>
            <span aria-hidden className="line text-[clamp(2.9rem,5.6vw,5.75rem)]"><Chars text={l1} /></span>
            <span aria-hidden className="line text-[clamp(2.9rem,5.6vw,5.75rem)]">
              <Chars text={l2Lead} start={l1.length} />
              {l2Lead && "\u00A0"}
              {/* Last word sits on a lime highlighter stroke */}
              <span className="relative isolate inline-block">
                <span className="wipe absolute inset-x-[-0.08em] bottom-[0.1em] -z-10 h-[0.36em] -rotate-1 rounded-sm bg-mark" style={{ ["--d" as string]: "0.9s" }} />
                <Chars text={l2Last} start={l1.length + l2Lead.length + 1} />
              </span>
            </span>
          </h1>

          <div className="rise mt-7" style={{ ["--d" as string]: "0.45s" }}>
            <div className="flex items-center gap-3.5">
              <Avatar size={64} />
              <div>
                <p className="font-display text-lg font-bold uppercase leading-tight tracking-[0.16em]">{profile.name}</p>
                <p className="label mt-1 text-mute">{profile.role}</p>
              </div>
            </div>
            <p className="mt-2 max-w-md leading-relaxed text-mute">{profile.intro}</p>
          </div>


          <div className="rise mt-8 flex flex-wrap items-center gap-2.5" style={{ ["--d" as string]: "0.55s" }}>
            <Button href="#short-form">Explore work</Button>
            {profile.resume && <Button href={profile.resume} variant="ghost" download icon={<Download className="size-4" />}>Download CV</Button>}
            {profile.showHeroContactButton && <Button href="#contact" variant="ghost">Contact</Button>}
          </div>

          <div className="rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ ["--d" as string]: "0.75s" }}>
            {profile.available && (
              <span className="label inline-flex items-center gap-2 text-fg">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" /> {profile.availabilityLabel}
              </span>
            )}
            {profile.location && <span className="label text-mute">{profile.location}</span>}
            {profile.socials.length > 0 && (
            <span className="flex gap-1.5">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-fg hover:text-fg">
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </span>
            )}
          </div>
        </div>

        {/* The reel */}
        <div id="showreel" className="lg:col-span-7">
          <div className="rise mb-3 flex items-center justify-between gap-4" style={{ ["--d" as string]: "0.3s" }}>
            <p className="label flex items-center gap-2 text-fg"><span className="h-1.5 w-1.5 rounded-full bg-[#ff4d4d]" /> Showreel</p>
            <p className="label hidden text-mute sm:block">REC <Timecode /> · {reelMeta}</p>
            <p className="label text-mute sm:hidden">{reelMeta}</p>
          </div>
          <div className="wipe overflow-hidden rounded-xl" style={{ ["--d" as string]: "0.35s" }}>
            <VideoPlayer
              media={showreel.media}
              title={`${showreel.title} ${showreel.year ?? ""}`.trim()}
              sizes="(min-width: 1024px) 58vw, 100vw"
              placeholderNote="Showreel coming soon · 1920 × 1080"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
