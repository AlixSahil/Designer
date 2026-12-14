"use client";

import { useEffect, useState } from "react";
import { useBuildPosters } from "@/components/providers/Posters";
import type { Media, VideoSource } from "@/content/site";

export function youtubeEmbed(id: string, autoplay = true) {
  const p = new URLSearchParams({ autoplay: autoplay ? "1" : "0", rel: "0", modestbranding: "1", playsinline: "1" });
  return `https://www.youtube-nocookie.com/embed/${id}?${p}`;
}

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

/** Vimeo player URL. `dnt` turns off Vimeo's tracking cookies. */
export function vimeoEmbed(id: string, hash?: string, autoplay = true) {
  const p = new URLSearchParams({ autoplay: autoplay ? "1" : "0", dnt: "1", title: "0", byline: "0", portrait: "0", playsinline: "1" });
  if (hash) p.set("h", hash);
  return `https://player.vimeo.com/video/${id}?${p}`;
}

/**
 * Vimeo has no fixed thumbnail URL, so ask Vimeo's public oEmbed API (in the
 * visitor's browser) for the video's thumbnail. Returns undefined until it arrives.
 */
export function useVimeoThumb(v?: VideoSource) {
  const id = v?.type === "vimeo" ? v.id : undefined;
  const built = useBuildPosters();
  const [thumb, setThumb] = useState<string>();
  useEffect(() => {
    if (!id || built[id]) return;
    let alive = true;
    fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=1920`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (alive && d?.thumbnail_url) setThumb(d.thumbnail_url as string); })
      .catch(() => {});
    return () => { alive = false; };
  }, [id, built]);
  return (id && built[id]) || thumb;
}

/** Best poster for a video: your own poster → YouTube thumbnail → Vimeo thumbnail. */
export function usePoster(media: Media) {
  const vimeo = useVimeoThumb(media.video);
  if (media.poster) return media.poster;
  if (media.video?.type === "youtube") return youtubeThumb(media.video.id);
  return vimeo;
}

export function hasPlayable(v?: VideoSource) {
  if (!v) return false;
  if (v.type === "file") return !!(v.mp4 || v.webm);
  return !!v.id;
}
