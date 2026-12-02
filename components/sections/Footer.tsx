"use client";

import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { contact, profile } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { Magnetic } from "@/components/ui/Magnetic";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".ft-char", { yPercent: 100 }, {
        yPercent: 0, ease: "expo.out", duration: 1.2, stagger: 0.03,
        scrollTrigger: { trigger: ".ft-word", start: "top 95%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  const year = new Date().getFullYear();
  return (
    <footer ref={root} className="relative mt-28 overflow-hidden border-t border-line pt-14 md:mt-44">
      <div className="gutter flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p className="max-w-xs font-display text-xl font-medium leading-snug">{contact.tagline}</p>
        <nav aria-label="Footer" className="flex gap-12">
          <ul className="space-y-2 text-sm">
            {["work", "about", "process", "contact"].map((id) => (
              <li key={id}><a href={`#${id}`} className="capitalize text-mute transition-colors hover:text-fg">{id}</a></li>
            ))}
          </ul>
          <ul className="space-y-2 text-sm">
            {profile.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-mute transition-colors hover:text-fg">{s.label}</a></li>
            ))}
          </ul>
        </nav>
        <Magnetic>
          <a href="#top" aria-label="Back to top" className="group flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-full border border-line transition-colors duration-500 hover:border-acid hover:bg-acid hover:text-on-acid">
            <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
            <span className="label text-[9px]">Top</span>
          </a>
        </Magnetic>
      </div>

      <p aria-label={profile.name} className="ft-word gutter mt-16 flex overflow-hidden whitespace-nowrap font-display text-[clamp(2.6rem,12.3vw,17rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em] md:mt-24">
        {Array.from(profile.name).map((c, i) => (
          <span key={i} aria-hidden className="ft-char inline-block">{c === " " ? " " : c}</span>
        ))}
      </p>

      <div className="gutter mt-6 flex flex-col justify-between gap-2 border-t border-line py-5 text-sm text-mute sm:flex-row">
        <span>© {year} {profile.name}</span>
        <span>{profile.role}</span>
      </div>
    </footer>
  );
}
