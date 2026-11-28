"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Edit } from "@/content/site";
import { youtubeEmbed, youtubeThumb } from "@/lib/media";
import { Artwork } from "./Artwork";

/**
 * 16:9 (1920×1080) showreel frame. Shows the poster (or a muted looping preview);
 * clicking loads the full reel in place. Nothing heavy loads until then.
 */
export function Showreel({ reel }: { reel: Edit }) {
  const [playing, setPlaying] = useState(false);
  const { media } = reel;
  const v = media.video;
  const playable = !!v && (v.type === "youtube" ? !!v.id : !!(v.mp4 || v.webm));
  const poster = media.poster ?? (v?.type === "youtube" ? youtubeThumb(v.id) : undefined);
  const hasPreview = !!(media.preview?.mp4 || media.preview?.webm);

  return (
    <div className="relative mx-auto aspect-video w-full max-w-[min(100%,calc((100svh-8rem)*16/9))] overflow-hidden rounded-xl bg-ink-2">
      {playing && v?.type === "youtube" ? (
        <iframe
          src={youtubeEmbed(v.id)}
          title={reel.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : playing && v?.type === "file" ? (
        <video controls autoPlay playsInline poster={poster} className="absolute inset-0 h-full w-full bg-black object-contain">
          {v.webm && <source src={v.webm} type="video/webm" />}
          {v.mp4 && <source src={v.mp4} type="video/mp4" />}
        </video>
      ) : (
        <button
          onClick={() => playable && setPlaying(true)}
          aria-label={playable ? `Play ${reel.title}` : "Showreel coming soon"}
          className={`group absolute inset-0 block w-full ${playable ? "" : "cursor-default"}`}
        >
          {hasPreview ? (
            <video autoPlay muted loop playsInline preload="metadata" poster={poster} className="absolute inset-0 h-full w-full object-cover">
              {media.preview?.webm && <source src={media.preview.webm} type="video/webm" />}
              {media.preview?.mp4 && <source src={media.preview.mp4} type="video/mp4" />}
            </video>
          ) : poster ? (
            <Image src={poster} alt="" fill sizes="100vw" priority className="object-cover" />
          ) : (
            <Artwork {...media.art} />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-acid group-hover:bg-acid group-hover:text-on-acid md:h-24 md:w-24">
            <Play className="size-7 translate-x-0.5" strokeWidth={1.5} />
          </span>
          <span className="label absolute bottom-4 left-4 text-white/85 md:bottom-6 md:left-6">
            {playable ? `Play ${reel.title.toLowerCase()}` : "1920 × 1080 · Showreel coming soon"}
          </span>
          {reel.duration && <span className="label absolute bottom-4 right-4 text-white/85 md:bottom-6 md:right-6">{reel.duration}</span>}
        </button>
      )}
    </div>
  );
}
