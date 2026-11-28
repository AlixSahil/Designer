"use client";

import Image from "next/image";
import { useRef } from "react";
import { about, profile } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitWords } from "@/lib/split";
import { Reveal } from "@/components/ui/Reveal";
import { Artwork } from "@/components/ui/Artwork";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".about-portrait", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".about-portrait", start: "top 80%", once: true } });
        gsap.fromTo(".about-portrait-img", { yPercent: -10, scale: 1.15 }, { yPercent: 10, scale: 1, ease: "none", scrollTrigger: { trigger: ".about-portrait", start: "top bottom", end: "bottom top", scrub: true } });
        // The "signature" stroke draws itself as you scroll past.
        const path = root.current!.querySelector<SVGPathElement>(".about-sign path");
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".about-sign", start: "top 90%", end: "top 40%", scrub: 1 } });
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="gutter relative py-28 md:py-44" aria-labelledby="about-title">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        {/* Portrait column */}
        <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
          <div className="about-portrait relative aspect-[4/5] overflow-hidden bg-ink-2">
            <div className="about-portrait-img absolute inset-0">
              {about.portrait ? (
                <Image src={about.portrait} alt={`Portrait of ${profile.name}`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover grayscale" />
              ) : (
                <Artwork variant="rings" tint="#C6FF3D" label={profile.wordmark} />
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <span className="label text-fg/80">{profile.name}</span>
              <span className="label text-fg/60">{profile.location}</span>
            </div>
            {!about.portrait && <span className="label absolute left-5 top-5 text-mute">Portrait placeholder</span>}
          </div>
          <svg className="about-sign mt-8 h-16 w-56 text-acid" viewBox="0 0 240 64" fill="none" aria-hidden>
            <path
              d="M6 44c14-22 26-34 34-30 9 5-10 34-2 36 9 2 18-36 30-34 10 2-4 30 6 30 10 0 16-22 26-22s4 20 14 20c12 0 18-26 30-26 9 0 0 22 10 22 9 0 14-10 22-14 8-3 14 4 24 0 8-4 14-10 26-12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Text column */}
        <div className="md:col-span-6 md:col-start-7">
          <Reveal className="flex gap-4"><span className="label text-acid">(04)</span><span className="label text-mute">About</span></Reveal>
          <Reveal as="h2" id="about-title" className="mt-6 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            <SplitWords text={"Beyond\nthe Frames."} />
          </Reveal>
          <Reveal as="p" className="mt-10 text-2xl leading-snug text-fg md:text-3xl" delay={0.1}>
            {about.lead}
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <p className="label mb-4 text-acid">The journey</p>
              <p className="leading-relaxed text-mute">{about.journey}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="label mb-4 text-acid">Philosophy</p>
              <p className="leading-relaxed text-mute">{about.philosophy}</p>
            </Reveal>
          </div>

          <Reveal className="mt-14 border-t border-line">
            <dl>
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="label text-mute">{f.label}</dt>
                  <dd className="font-display text-lg font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {about.interests.length > 0 && (
            <Reveal className="mt-10">
              <p className="label mb-4 text-mute">Off the timeline</p>
              <ul className="flex flex-wrap gap-2">
                {about.interests.map((i) => (
                  <li key={i} className="rounded-full border border-line px-4 py-2 text-sm text-fg/80">{i}</li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
