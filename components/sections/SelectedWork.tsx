"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { projects, type Project } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Asymmetric editorial placements, cycled through the featured list. */
const layout = [
  { wrap: "md:col-span-7", aspect: "aspect-[4/3]" },
  { wrap: "md:col-start-9 md:col-span-4 md:mt-48", aspect: "aspect-[3/4]" },
  { wrap: "md:col-start-2 md:col-span-4 md:-mt-10", aspect: "aspect-[3/4]" },
  { wrap: "md:col-start-7 md:col-span-6 md:mt-32", aspect: "aspect-[16/11]" },
  { wrap: "md:col-span-12 md:mt-10", aspect: "aspect-[16/10] md:aspect-[21/9]" },
];

export function SelectedWork() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="work" className="gutter relative py-28 md:py-44" aria-labelledby="work-title">
      <SectionHeading id="work-title" index="(01)" eyebrow="Portfolio" title="Selected Work" sub="Some things I've brought to life." />
      <div className="mt-20 grid gap-x-8 gap-y-20 md:mt-32 md:grid-cols-12 md:gap-y-28">
        {featured.map((p, i) => (
          <WorkCard key={p.slug} project={p} index={i} {...layout[i % layout.length]} />
        ))}
      </div>
    </section>
  );
}

function WorkCard({ project, index, wrap, aspect }: { project: Project; index: number; wrap: string; aspect: string }) {
  const root = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Image reveal: the frame wipes open from the bottom as it enters.
        gsap.fromTo(
          ".work-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: root.current, start: "top 85%", once: true } },
        );
        gsap.fromTo(".work-meta > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.06, ease: "expo.out", delay: 0.5, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
        // Parallax: media drifts inside its frame while scrolling.
        gsap.fromTo(".work-parallax", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Subtle pointer displacement of the media inside the frame.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !inner.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(inner.current, { x: x * -24, y: y * -24, rotate: x * 0.6, duration: 0.8, ease: "power3.out" });
  };
  const onLeave = () => {
    setHover(false);
    if (inner.current) gsap.to(inner.current, { x: 0, y: 0, rotate: 0, duration: 1, ease: "power3.out" });
  };

  return (
    <article ref={root} className={wrap}>
      <Link
        href={`/work/${project.slug}`}
        data-cursor="View project"
        className="group block"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={onLeave}
        onPointerMove={onMove}
        onFocus={() => setHover(true)}
        onBlur={onLeave}
        aria-label={`${project.title}, ${project.category}, ${project.year}. View project`}
      >
        <div className={`work-frame relative overflow-hidden bg-ink-2 ${aspect}`}>
          <div className="work-parallax absolute -inset-[10%]">
            <div ref={inner} className="h-full w-full will-change-transform">
              <div className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.06]">
                <MediaFrame media={project.media} playing={hover} sizes="(min-width: 768px) 60vw, 100vw" priority={index === 0} />
              </div>
            </div>
          </div>
          {/* Hover metadata overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between gap-6 p-5 opacity-0 transition-all duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:p-7">
            <p className="max-w-sm text-sm text-fg/90">{project.summary}</p>
            <p className="label shrink-0 text-mute">Client <span className="text-fg">{project.client}</span></p>
          </div>
          <span className="label absolute left-5 top-5 rounded-full border border-white/20 bg-ink/40 px-3 py-1.5 backdrop-blur-sm md:left-7 md:top-7">
            {project.duration}
          </span>
        </div>
        <div className="work-meta mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-baseline gap-4">
            <span className="label text-acid">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-2xl font-bold tracking-tight transition-colors duration-500 group-hover:text-acid md:text-3xl">{project.title}</h3>
          </div>
          <p className="label shrink-0 text-right text-mute">
            {project.category} <span className="mx-1.5 text-dim">/</span> {project.year}
          </p>
        </div>
      </Link>
    </article>
  );
}
