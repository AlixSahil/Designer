"use client";

import { useState } from "react";
import { Pause, Play, Maximize2 } from "lucide-react";
import { shorts, type Short } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useVideoModal } from "@/components/ui/VideoModal";

const offsets = ["md:mt-0", "md:mt-24", "md:mt-8", "md:mt-32", "md:mt-12"];

export function ShortForm() {
  return (
    <section id="shorts" className="relative overflow-hidden bg-ink-2 py-28 md:py-44" aria-labelledby="shorts-title">
      <div className="gutter">
        <SectionHeading id="shorts-title" index="(02)" eyebrow="Short Form" title="Short Form. Big Impact." sub="Vertical-first edits and loops built for the first second, and the replay." />
      </div>
      <div className="mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto gutter pb-6 [scrollbar-width:none] md:mt-24 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0" data-lenis-prevent-touch>
        {shorts.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} className={`w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-auto ${offsets[i % offsets.length]}`}>
            <ShortCard short={s} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ShortCard({ short }: { short: Short }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false); // tap-to-play on touch
  const open = useVideoModal();
  const playing = hover || pinned;

  return (
    <div
      className="group relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <button
        onClick={() => open({ title: short.title, meta: `${short.category} · ${short.duration}`, media: short.media, vertical: true })}
        data-cursor="Play"
        className="relative block aspect-[9/16] w-full overflow-hidden rounded-[18px] border border-line bg-ink text-left"
        aria-label={`Open ${short.title}`}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-105">
          <MediaFrame media={short.media} playing={playing} sizes="(min-width: 768px) 20vw, 70vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="label text-fg/80">{short.duration}</span>
          <Maximize2 className="size-3.5 text-fg/60 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="label text-acid">{short.category}</p>
          <p className="mt-1 font-display text-lg font-bold leading-tight">{short.title}</p>
          {/* Progress hint */}
          <div className="mt-3 h-px w-full bg-white/15">
            <div className={`h-px bg-acid transition-[width] ease-linear ${playing ? "w-full duration-[8s]" : "w-0 duration-300"}`} />
          </div>
        </div>
      </button>
      <button
        onClick={() => setPinned((p) => !p)}
        className="absolute right-3 top-12 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-ink/50 backdrop-blur-sm transition-colors hover:border-acid hover:text-acid"
        aria-label={playing ? `Pause preview of ${short.title}` : `Play preview of ${short.title}`}
        aria-pressed={playing}
      >
        {playing ? <Pause className="size-4" strokeWidth={1.5} /> : <Play className="size-4" strokeWidth={1.5} />}
      </button>
    </div>
  );
}
