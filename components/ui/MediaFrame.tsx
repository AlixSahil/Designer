"use client";

import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/site";
import { usePoster } from "@/lib/media";
import { Artwork } from "./Artwork";
import { Thumb } from "./Thumb";

/**
 * Poster + hover preview. Priority: preview clip → poster image → YouTube
 * thumbnail → generated artwork. The preview video is only loaded once the
 * frame is first played, so grids stay light.
 */
export function MediaFrame({
  media,
  playing = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
}: {
  media: Media;
  playing?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const poster = usePoster(media);
  const hasPreview = !!(media.preview?.mp4 || media.preview?.webm);

  useEffect(() => {
    if (playing && hasPreview) setArmed(true);
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, hasPreview, armed]);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-ink-2 ${className}`}>
      {poster && !thumbFailed ? (
        <Thumb src={poster} sizes={sizes} priority={priority} onFail={() => setThumbFailed(true)} />
      ) : (
        <Artwork {...media.art} playing={playing} />
      )}
      {hasPreview && armed && (
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready && playing ? "opacity-100" : "opacity-0"}`}
        >
          {media.preview?.webm && <source src={media.preview.webm} type="video/webm" />}
          {media.preview?.mp4 && <source src={media.preview.mp4} type="video/mp4" />}
        </video>
      )}
      {hasPreview && armed && playing && !ready && (
        <div className="absolute bottom-4 right-4 h-4 w-4 animate-spin rounded-full border border-white/30 border-t-acid" aria-label="Loading preview" />
      )}
    </div>
  );
}
