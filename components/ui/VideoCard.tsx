"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Edit } from "@/content/site";
import { MediaFrame } from "./MediaFrame";
import { usePlayer } from "./Player";

/** Thumbnail that previews on hover (desktop) and opens the player on click/tap. */
export function VideoCard({ edit, vertical = false, sizes }: { edit: Edit; vertical?: boolean; sizes: string }) {
  const [hover, setHover] = useState(false);
  const open = usePlayer();
  const meta = [edit.category, edit.year].filter(Boolean).join(" · ");

  return (
    <article
      className="group"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <button
        onClick={() => open(edit, vertical)}
        aria-label={`Play ${edit.title}`}
        className={`relative block w-full overflow-hidden bg-ink-2 ${vertical ? "aspect-[9/16] rounded-2xl" : "aspect-video rounded-xl"}`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]">
          <MediaFrame media={edit.media} playing={hover} sizes={sizes} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <span className="label absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-white/90 backdrop-blur-sm">{edit.duration}</span>
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-acid group-hover:bg-acid group-hover:text-on-acid">
          <Play className="size-5 translate-x-px" strokeWidth={1.75} />
        </span>
        {vertical && (
          <span className="absolute inset-x-0 bottom-0 p-4 text-left">
            <span className="label block text-acid">{edit.category}</span>
            <span className="mt-1 block font-display text-lg font-bold leading-tight text-white">{edit.title}</span>
          </span>
        )}
      </button>
      {!vertical && (
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{edit.title}</h3>
          <p className="label shrink-0 text-mute">{meta}</p>
        </div>
      )}
    </article>
  );
}
