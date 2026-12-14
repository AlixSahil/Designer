"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Poster image. YouTube thumbnails load straight from YouTube (already optimised),
 * and if the high-res version doesn't exist (common for Shorts) it falls back to
 * the standard one instead of showing a broken image.
 */
export function Thumb({ src, sizes, priority = false }: { src: string; sizes: string; priority?: boolean }) {
  const [current, setCurrent] = useState(src);
  const isYouTube = current.includes("i.ytimg.com");
  return (
    <Image
      src={current}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isYouTube}
      onError={() => {
        if (current.includes("maxresdefault")) setCurrent(current.replace("maxresdefault", "hqdefault"));
      }}
      className="object-cover"
    />
  );
}
