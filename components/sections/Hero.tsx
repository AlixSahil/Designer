"use client";

import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitChars } from "@/lib/split";
import { HeroCanvas } from "@/components/ui/HeroCanvas";
import { Timecode, LocalTime } from "@/components/ui/Timecode";
import { Button } from "@/components/ui/Button";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { useVideoModal } from "@/components/ui/VideoModal";
import { hasPlayable } from "@/lib/media";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();
  const openVideo = useVideoModal();
  const reel = profile.showreel;
  const hasReelVideo = !!(reel.preview?.mp4 || reel.preview?.webm);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chars = ".hero-title .split-char, .hero-char";
        gsap.set(chars, { yPercent: 115 });
        gsap.set(".hero-fade", { autoAlpha: 0, y: 24 });
        gsap.set(".hero-rule", { scaleX: 0 });
        gsap.set(".hero-bg", { scale: 1.15, autoAlpha: 0 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        tl.to(".hero-bg", { scale: 1, autoAlpha: 1, duration: 2.4, ease: "power2.out" }, 0)
          .to(chars, { yPercent: 0, duration: 1.3, stagger: { each: 0.035 } }, 0.1)
          .to(".hero-rule", { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 0.5)
          .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.7);

        const start = () => tl.play();
        if ((window as Window & { __loaderDone?: boolean }).__loaderDone) start();
        else window.addEventListener("loader:done", start, { once: true });

        // Scroll-out: headline drifts up and the backdrop sinks, so the hero hands off to the marquee.
        gsap.to(".hero-title", {
          yPercent: -18,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-bg-wrap", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => window.removeEventListener("loader:done", start);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28" aria-label="Introduction">
      {/* Backdrop */}
      <div className="hero-bg-wrap pointer-events-none absolute inset-0">
        <div className="hero-bg absolute inset-0">
          {hasReelVideo ? (
            <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-50">
              {reel.preview?.webm && <source src={reel.preview.webm} type="video/webm" />}
              {reel.preview?.mp4 && <source src={reel.preview.mp4} type="video/mp4" />}
            </video>
          ) : (
            <HeroCanvas />
          )}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_0%,rgba(9,9,9,0.6)_60%,#090909_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      {/* Meta row */}
      <div className="gutter relative flex items-start justify-between gap-6">
        <p className="hero-fade label max-w-[16rem] text-fg">{profile.role}</p>
        <div className="hero-fade label hidden text-right text-mute sm:block">
          <p className="flex items-center justify-end gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d4d]" /> REC <Timecode className="text-fg" />
          </p>
          <p className="mt-1">24 FPS · 4K · 2.39:1</p>
        </div>
      </div>

      {/* Headline */}
      <div className="gutter relative flex flex-1 flex-col justify-center py-10">
        <h1 className="hero-title font-display font-extrabold leading-[0.86] tracking-[-0.055em]">
          <span className="sr-only">Turning ideas into motion.</span>
          <span aria-hidden className="block text-[clamp(3rem,8.4vw,10.5rem)]">
            <SplitChars text="Turning Ideas" className="hero-line" />
          </span>
          <span aria-hidden className="flex flex-wrap items-end gap-x-[0.18em] text-[clamp(3rem,8.4vw,10.5rem)] md:pl-[14vw]">
            <span className="text-outline">
              <SplitChars text="Into" />
            </span>
            <span className="relative inline-flex">
              <SplitChars text="Motion" />
              <span className="split-line">
                <span className="hero-char inline-block text-acid">.</span>
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* Footer row */}
      <div className="gutter relative pb-8 md:pb-10">
        <div className="hero-rule mb-8 h-px origin-left bg-line" />
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="hero-fade md:col-span-5">
            <p className="label mb-3 text-acid">{profile.name}</p>
            <p className="max-w-md text-base leading-relaxed text-mute md:text-lg">{profile.intro}</p>
          </div>
          <div className="hero-fade label space-y-1 text-mute md:col-span-3">
            <p>Based in <span className="text-fg">{profile.location}</span></p>
            <p>Local time <LocalTime timeZone={profile.timezone} className="text-fg" /></p>
          </div>
          <div className="hero-fade flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Button onClick={() => scrollTo("work")} icon={false}>Explore my work</Button>
            <Button variant="ghost" onClick={() => scrollTo("contact")}>Let&apos;s collaborate</Button>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <button onClick={() => scrollTo("work")} className="hero-fade label group flex items-center gap-3 text-mute hover:text-fg" aria-label="Scroll to work">
            <span className="relative flex h-10 w-6 justify-center rounded-full border border-line">
              <span className="mt-2 h-2 w-px animate-bounce bg-acid" />
            </span>
            Scroll
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-1" />
          </button>
          {hasPlayable(reel.video) && (
            <button
              onClick={() => openVideo({ title: "Showreel", meta: String(new Date().getFullYear()), media: { video: reel.video, art: { variant: "frame", tint: "#C6FF3D" } } })}
              className="hero-fade label text-mute hover:text-acid"
              data-cursor="Play reel"
            >
              ▶ Watch showreel
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
