"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Play } from "lucide-react";
import { profile, showreel } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MediaFrame } from "@/components/ui/MediaFrame";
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

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [l1, l2] = profile.headline;

  // Kinetic scroll-out: the two headline lines slide apart, the reel window drifts up.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".h-l1", { xPercent: -8, ease: "none", scrollTrigger: st });
      gsap.to(".h-l2", { xPercent: 6, ease: "none", scrollTrigger: st });
      gsap.to(".h-window", { yPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to(".h-glow", { opacity: 0, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-24" aria-label="Introduction">
      {/* Ambient layer: editorial column guides + one slow, faint light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="gutter absolute inset-0 hidden grid-cols-6 md:grid">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="border-l border-line/50 last:border-r" />)}
        </div>
        <div className="h-glow drift absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-acid)_9%,transparent),transparent)]" />
      </div>

      {/* Metadata row */}
      <div className="gutter flex items-start justify-between gap-6">
        <p className="rise label text-accent" style={{ ["--d" as string]: "0.1s" }}>{profile.roleLabel}</p>
        <div className="rise label hidden text-right text-mute sm:block" style={{ ["--d" as string]: "0.2s" }}>
          <p className="flex items-center justify-end gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#ff4d4d]" /> REC <Timecode /></p>
          <p className="mt-1.5">24 FPS · 1920 × 1080 · {showreel.year}</p>
        </div>
      </div>

      {/* Headline + reel window (layered) */}
      <div className="gutter relative flex flex-1 flex-col justify-center py-10 md:py-6">
        <h1 className="relative z-10 font-display font-bold leading-[0.9] tracking-[-0.055em]">
          <span className="sr-only">{profile.headline.join(" ")}</span>
          <span aria-hidden className="h-l1 line text-[clamp(3.1rem,9.4vw,10.5rem)]"><Chars text={l1} /></span>
          <span aria-hidden className="h-l2 line text-[clamp(3.1rem,9.4vw,10.5rem)] md:pl-[7vw]">
            <Chars text={l2.replace(/\.$/, "")} start={l1.length} />
            {l2.endsWith(".") && <span className="char text-accent" style={{ ["--i" as string]: l1.length + l2.length }}>.</span>}
          </span>
        </h1>

        <a
          href="#showreel"
          data-cursor="Watch"
          className="h-window wipe group relative mt-8 block aspect-video w-full overflow-hidden rounded-lg md:absolute md:right-[clamp(1rem,4vw,3.5rem)] md:top-1/2 md:mt-0 md:w-[30vw] md:max-w-[520px] md:-translate-y-[62%]"
          style={{ ["--d" as string]: "0.55s" }}
          aria-label="Watch the showreel"
        >
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-105">
            <MediaFrame media={showreel.media} playing sizes="(min-width: 768px) 30vw, 100vw" priority />
          </div>
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          <span className="label absolute left-3 top-3 flex items-center gap-2 text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-acid" /> Showreel {showreel.year}
          </span>
          <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
            <span className="label text-white/80">{showreel.duration || "1920 × 1080"}</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-acid text-on-acid transition-transform duration-500 group-hover:scale-110">
              <Play className="size-4 translate-x-px" fill="currentColor" />
            </span>
          </span>
        </a>
      </div>

      {/* Name, intro, CTAs */}
      <div className="gutter relative pb-8">
        <div className="wipe mb-8 h-px bg-line" style={{ ["--d" as string]: "0.5s" }} />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="rise lg:col-span-5" style={{ ["--d" as string]: "0.6s" }}>
            <p className="font-display text-xl font-bold uppercase tracking-[0.18em]">{profile.name}</p>
            <p className="mt-3 max-w-md leading-relaxed text-mute">{profile.intro}</p>
          </div>
          <div className="rise flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-3" style={{ ["--d" as string]: "0.7s" }}>
            {profile.available && (
              <span className="label inline-flex items-center gap-2 text-fg">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" /> {profile.availabilityLabel}
              </span>
            )}
            {profile.location && <span className="label text-mute">{profile.location}</span>}
            <span className="flex gap-1.5">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-fg hover:text-fg">
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </span>
          </div>
          <div className="rise flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end" style={{ ["--d" as string]: "0.8s" }}>
            <Button href="#showreel" icon={<Play className="size-3.5" fill="currentColor" />}>Watch showreel</Button>
            <Button href="#short-form" variant="ghost">Explore work</Button>
            <Button href="#contact" variant="ghost">Contact</Button>
          </div>
        </div>
        <a href="#showreel" className="rise label mt-8 inline-flex items-center gap-3 text-mute hover:text-fg" style={{ ["--d" as string]: "1s" }}>
          <span className="relative block h-9 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/3 bg-accent [animation:scroll-cue_2.2s_var(--ease-quart)_infinite]" />
          </span>
          Scroll <ArrowDown className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
