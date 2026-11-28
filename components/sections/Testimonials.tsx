"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const [[index, dir], set] = useState<[number, number]>([0, 1]);
  if (testimonials.length === 0) return null;
  const n = testimonials.length;
  const go = (d: number) => set(([i]) => [(i + d + n) % n, d]);
  const t = testimonials[index];

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 400) go(-1);
  };

  return (
    <section id="testimonials" className="relative overflow-hidden bg-ink-2 py-28 md:py-40" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="gutter grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <div className="flex gap-4"><span className="label text-acid">(07)</span><span className="label text-mute">Kind words</span></div>
          <p className="mt-6 font-display text-[9rem] font-extrabold leading-[0.6] text-acid" aria-hidden>&ldquo;</p>
        </Reveal>
        <div className="md:col-span-9">
          <div className="relative min-h-[22rem] md:min-h-[20rem]">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={index}
                custom={dir}
                drag={n > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="cursor-grab active:cursor-grabbing"
                data-cursor={n > 1 ? "Drag" : undefined}
                aria-live="polite"
              >
                <blockquote className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  {t.photo ? (
                    <Image src={t.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line font-display font-bold text-mute">
                      {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </span>
                  )}
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="label text-mute">{t.company}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          {n > 1 && (
            <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
              <span className="label tabular-nums text-mute">
                <span className="text-fg">{String(index + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    onClick={() => go(d)}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-acid hover:bg-acid hover:text-ink"
                    aria-label={d < 0 ? "Previous testimonial" : "Next testimonial"}
                  >
                    {d < 0 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
