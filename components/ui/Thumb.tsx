"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Poster image. Images from other sites (YouTube, Vimeo, …) load straight from
 * their source. A YouTube high-res thumbnail that doesn't exist falls back to the
 * standard one; any other failure calls `onFail` so the caller can show artwork.
 */
export function Thumb({ src, sizes, priority = false, onFail }: { src: string; sizes: string; priority?: boolean; onFail?: () => void }) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  const external = /^https?:\/\//.test(current);
  return (
    <Image
      src={current}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={external}
      onError={() => {
        if (current.includes("i.ytimg.com") && current.includes("maxresdefault")) setCurrent(current.replace("maxresdefault", "hqdefault"));
        else onFail?.();
      }}
      className="object-cover"
    />
  );
}
