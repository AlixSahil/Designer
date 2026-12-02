"use client";

import Image from "next/image";
import { useRef } from "react";
import { about, profile } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Logo } from "@/components/ui/Logo";

/** The headline "reads itself": words light up from dim to full as you scroll. */
export function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".ab-word", { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ".ab-head", start: "top 80%", end: "bottom 45%", scrub: true },
      });
      gsap.fromTo(".ab-visual", { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".ab-mark", { rotate: -8, scale: 0.9 }, { rotate: 4, scale: 1.05, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="about" className="gutter pt-28 md:pt-44" aria-labelledby="about-title">
      <div data-reveal className="flex gap-4"><span className="label text-accent">(04)</span><span className="label text-mute">About</span></div>
      <h2 id="about-title" className="ab-head mt-6 max-w-[14ch] font-display text-[clamp(2.75rem,7.6vw,7.25rem)] font-bold leading-[0.92] tracking-[-0.05em]">
        {about.heading.split(" ").map((w, i) => (
          <span key={i} className={`ab-word ${w.startsWith("story") ? "text-accent" : ""}`}>{w} </span>
        ))}
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
        {/* Visual: portrait if supplied, otherwise a typographic frame built from the monogram */}
        <div className="md:col-span-5">
          <div data-mask className="ab-visual relative aspect-[4/5] overflow-hidden rounded-lg bg-ink-2">
            {about.portrait ? (
              <Image src={about.portrait} alt={`Portrait of ${profile.name}`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-7">
                <div className="flex justify-between label text-mute"><span>HP — 001</span><span>Motion · Edit</span></div>
                <div className="flex justify-center"><Logo size={220} className="ab-mark text-fg" /></div>
                <div className="flex items-end justify-between">
                  <span className="font-display text-2xl font-bold leading-none tracking-tight">{profile.firstName}<br />{profile.lastName}</span>
                  <span className="label text-mute">{profile.role.replace(" & ", " / ")}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Text, set asymmetrically */}
        <div className="md:col-span-6 md:col-start-7 md:pt-16">
          <p data-reveal className="font-display text-2xl font-medium leading-snug tracking-[-0.01em] md:text-[2rem] md:leading-[1.25]">{about.lead}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {about.paragraphs.map((t, i) => (
              <p key={i} data-reveal style={{ ["--d" as string]: `${0.1 + i * 0.1}s` }} className="leading-relaxed text-mute">{t}</p>
            ))}
          </div>
          <dl data-reveal className="mt-12 border-t border-line">
            {about.details.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="label text-mute">{d.label}</dt>
                <dd className="text-right font-display font-medium">{d.value}</dd>
              </div>
            ))}
            {profile.location && (
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="label text-mute">Based in</dt>
                <dd className="text-right font-display font-medium">{profile.location}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
