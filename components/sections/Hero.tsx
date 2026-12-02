"use client";

import { useEffect, useState } from "react";
import { profile, services, showreel, tools } from "@/content/site";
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

/**
 * First screen = who + what + the reel. Everything a recruiter needs before scrolling:
 * name, role, one-line pitch, skills, availability, contact and the playable showreel.
 */
export function Hero() {
  const [l1, l2] = profile.headline;
  const reelMeta = [showreel.year, showreel.duration, "1920 × 1080"].filter(Boolean).join(" · ");

  return (
    <section id="top" className="relative overflow-hidden pt-24 md:pt-28" aria-label="Introduction">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="drift absolute -right-[15%] -top-[30%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-acid)_8%,transparent),transparent)]" />
      </div>

      <div className="gutter grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Who + what */}
        <div className="lg:col-span-5">
          <p className="rise label text-accent" style={{ ["--d" as string]: "0.05s" }}>{profile.roleLabel}</p>
          <h1 className="mt-5 font-display font-bold leading-[0.92] tracking-[-0.05em]">
            <span className="sr-only">{profile.headline.join(" ")}</span>
            <span aria-hidden className="line text-[clamp(2.9rem,5.6vw,5.75rem)]"><Chars text={l1} /></span>
            <span aria-hidden className="line text-[clamp(2.9rem,5.6vw,5.75rem)]">
              <Chars text={l2.replace(/\.$/, "")} start={l1.length} />
              {l2.endsWith(".") && <span className="char text-accent" style={{ ["--i" as string]: l1.length + l2.length }}>.</span>}
            </span>
          </h1>

          <div className="rise mt-7" style={{ ["--d" as string]: "0.45s" }}>
            <p className="font-display text-lg font-bold uppercase tracking-[0.16em]">{profile.name}</p>
            <p className="mt-2 max-w-md leading-relaxed text-mute">{profile.intro}</p>
          </div>

          {/* Skills (and tools, once added) as one compact line of tags */}
          <ul className="rise mt-6 flex flex-wrap gap-1.5" style={{ ["--d" as string]: "0.55s" }} aria-label="Skills">
            {[...services.map((s) => s.title), ...tools.map((t) => t.name)].map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1.5 text-xs text-fg/85">{t}</li>
            ))}
          </ul>

          <div className="rise mt-8 flex flex-wrap items-center gap-2.5" style={{ ["--d" as string]: "0.65s" }}>
            <Button href="#short-form">Explore work</Button>
            <Button href="#contact" variant="ghost">Contact</Button>
          </div>

          <div className="rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ ["--d" as string]: "0.75s" }}>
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
