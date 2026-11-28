"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { Media } from "@/content/site";
import { youtubeEmbed } from "@/lib/media";
import { useLenis } from "@/components/providers/SmoothScroll";
import { Artwork } from "./Artwork";

type Payload = { title: string; meta?: string; media: Media; vertical?: boolean };
const Ctx = createContext<(p: Payload) => void>(() => {});
export const useVideoModal = () => useContext(Ctx);

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<Payload | null>(null);
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((p: Payload) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setItem(p);
  }, []);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    setTimeout(() => closeBtn.current?.focus(), 50);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [item, lenis, close]);

  const v = item?.media.video;

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            data-lenis-prevent
          >
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gutter py-6">
              <div>
                <p className="font-display text-xl font-bold">{item.title}</p>
                {item.meta && <p className="label mt-1 text-mute">{item.meta}</p>}
              </div>
              <button
                ref={closeBtn}
                onClick={close}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-acid hover:text-acid"
                aria-label="Close video"
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <motion.div
              className={`relative overflow-hidden bg-black ${item.vertical ? "aspect-[9/16] h-[78vh] max-w-full" : "aspect-video w-full max-w-6xl"}`}
              initial={{ clipPath: "inset(12% 12% 12% 12%)", scale: 0.96 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              exit={{ clipPath: "inset(12% 12% 12% 12%)", opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {v?.type === "youtube" ? (
                <iframe
                  src={youtubeEmbed(v.id)}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : v?.type === "file" && (v.mp4 || v.webm) ? (
                <video controls autoPlay playsInline poster={item.media.poster} className="absolute inset-0 h-full w-full bg-black object-contain">
                  {v.webm && <source src={v.webm} type="video/webm" />}
                  {v.mp4 && <source src={v.mp4} type="video/mp4" />}
                </video>
              ) : (
                <div className="absolute inset-0">
                  <Artwork {...item.media.art} />
                  <p className="label absolute inset-x-0 bottom-6 text-center text-mute">
                    Add a video for this piece in content/site.ts
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
