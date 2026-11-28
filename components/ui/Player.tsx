"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import type { Edit } from "@/content/site";
import { youtubeEmbed } from "@/lib/media";
import { Artwork } from "./Artwork";

type Open = (edit: Edit, vertical: boolean) => void;
const Ctx = createContext<Open>(() => {});
export const usePlayer = () => useContext(Ctx);

/** One shared video player. Nothing loads until a video is opened. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<{ edit: Edit; vertical: boolean } | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback<Open>((edit, vertical) => {
    opener.current = document.activeElement as HTMLElement;
    setItem({ edit, vertical });
  }, []);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    closeBtn.current?.focus();
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener.current?.focus?.();
    };
  }, [item, close]);

  const e = item?.edit;
  const v = e?.media.video;

  return (
    <Ctx.Provider value={open}>
      {children}
      {item && e && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={e.title}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm [animation:fade-in_.25s_ease-out] md:p-10"
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gutter py-5">
            <div>
              <p className="font-display text-lg font-bold">{e.title}</p>
              <p className="label mt-1 text-mute">{[e.category, e.duration].join(" · ")}</p>
            </div>
            <button
              ref={closeBtn}
              onClick={close}
              aria-label="Close video"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <div
            onClick={(ev) => ev.stopPropagation()}
            className={`relative overflow-hidden bg-black [animation:pop-in_.4s_var(--ease-expo)] ${
              item.vertical ? "aspect-[9/16] h-[min(78svh,calc((100vw-2rem)*16/9))]" : "aspect-video w-full max-w-6xl"
            }`}
          >
            {v?.type === "youtube" ? (
              <iframe
                src={youtubeEmbed(v.id)}
                title={e.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : v?.type === "file" && (v.mp4 || v.webm) ? (
              <video controls autoPlay playsInline poster={e.media.poster} className="absolute inset-0 h-full w-full object-contain">
                {v.webm && <source src={v.webm} type="video/webm" />}
                {v.mp4 && <source src={v.mp4} type="video/mp4" />}
              </video>
            ) : (
              <div className="absolute inset-0">
                <Artwork {...e.media.art} />
                <p className="label absolute inset-x-0 bottom-6 text-center text-mute">Video coming soon</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
