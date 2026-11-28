"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { nav, profile } from "@/content/site";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { LocalTime } from "@/components/ui/Timecode";
import { Magnetic } from "@/components/ui/Magnetic";
import { Availability } from "./Nav";

export function Footer() {
  const scrollTo = useScrollTo();
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="gutter grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Availability />
          <a href={`mailto:${profile.email}`} className="mt-6 block font-display text-2xl font-bold hover:text-acid md:text-4xl">{profile.email}</a>
        </div>
        <nav className="md:col-span-2 md:col-start-7" aria-label="Footer">
          <p className="label mb-4 text-mute">Index</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.id}><Link href={n.id === "home" ? "/" : `/#${n.id}`} className="hover:text-acid">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="label mb-4 text-mute">Social</p>
          <ul className="space-y-2">
            {profile.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-acid">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="flex md:col-span-2 md:justify-end">
          <Magnetic>
            <button
              onClick={() => scrollTo("home")}
              className="group flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-full border border-line transition-colors duration-500 hover:border-acid hover:bg-acid hover:text-ink"
              aria-label="Back to top"
            >
              <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
              <span className="label text-[9px]">Top</span>
            </button>
          </Magnetic>
        </div>
      </div>

      <div className="gutter mt-20">
        <p className="select-none font-display text-[clamp(4rem,19vw,22rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.06em] text-fg" aria-hidden>
          {profile.name.split(" ")[0]}<span className="text-acid">.</span>
        </p>
      </div>
      <div className="gutter flex flex-col justify-between gap-3 border-t border-line py-6 label text-mute sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>{profile.location} · <LocalTime timeZone={profile.timezone} className="text-fg" /></span>
      </div>
    </footer>
  );
}
