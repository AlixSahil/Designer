"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { useVideoModal } from "@/components/ui/VideoModal";
import { SplitWords } from "@/lib/split";
import { Reveal } from "@/components/ui/Reveal";

/**
 * On large screens the track scrolls sideways while the section is pinned.
 * Native scroll still drives it (scrubbed), so it never hijacks the wheel.
 * Small screens and reduced motion get a plain vertical stack.
 */
export function LongForm() {
  const items = projects.filter((p) => p.longForm);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (s) => gsap.set(progress.current, { scaleX: s.progress }),
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="stories" className="relative overflow-hidden py-28 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-8 lg:pt-24" aria-labelledby="stories-title">
      <div className="gutter flex items-end justify-between gap-6">
        <div>
          <Reveal className="flex gap-4"><span className="label text-acid">(03)</span><span className="label text-mute">Long Form</span></Reveal>
          <Reveal as="h2" id="stories-title" className="mt-4 font-display text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            <SplitWords text="Stories in Motion." />
          </Reveal>
        </div>
        <p className="label hidden max-w-[14rem] text-right text-mute md:block">Brand films, promos, corporate and storytelling edits.</p>
      </div>

      <div ref={track} className="mt-14 flex flex-col gap-14 gutter lg:mt-10 lg:w-max lg:flex-row lg:gap-10 lg:pr-[12vw]">
        {items.map((p, i) => (
          <LongCard key={p.slug} project={p} index={i} />
        ))}
      </div>

      <div className="gutter mt-8 hidden lg:block">
        <div className="h-px w-full bg-line">
          <div ref={progress} className="h-px origin-left scale-x-0 bg-acid" />
        </div>
      </div>
    </section>
  );
}

function LongCard({ project, index }: { project: Project; index: number }) {
  const [hover, setHover] = useState(false);
  const open = useVideoModal();
  return (
    <article className="group lg:w-[min(62vw,calc((100svh-24rem)*1.7778))] lg:max-w-[1100px]" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      <button
        onClick={() => open({ title: project.title, meta: `${project.category} · ${project.client} · ${project.year}`, media: project.media })}
        data-cursor="Play film"
        className="relative block aspect-video w-full overflow-hidden bg-ink-2"
        aria-label={`Play ${project.title}`}
      >
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]">
          <MediaFrame media={project.media} playing={hover} sizes="(min-width: 1024px) 62vw, 100vw" />
        </div>
        {/* Letterbox bars close in on hover for a cinematic beat */}
        <span className="absolute inset-x-0 top-0 h-0 bg-ink transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
        <span className="absolute inset-x-0 bottom-0 h-0 bg-ink transition-[height] duration-700 ease-[var(--ease-expo)] group-hover:h-[7%]" />
        <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/30 backdrop-blur-md transition-all duration-700 ease-[var(--ease-expo)] group-hover:scale-110 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
          <Play className="size-6 translate-x-0.5" strokeWidth={1.5} />
        </span>
        <span className="label absolute bottom-5 right-5 text-fg/80">{project.duration}</span>
      </button>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="flex items-baseline gap-4">
          <span className="label text-acid">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{project.title}</h3>
            <p className="label mt-2 text-mute">{project.category} · {project.client} · {project.year}</p>
          </div>
        </div>
        <Link href={`/work/${project.slug}`} className="label group/link inline-flex shrink-0 items-center gap-1.5 text-mute hover:text-acid" data-cursor="Case study">
          Case study <ArrowUpRight className="size-3.5 transition-transform group-hover/link:rotate-45" />
        </Link>
      </div>
    </article>
  );
}
