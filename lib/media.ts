import type { VideoSource } from "@/content/site";

export function youtubeEmbed(id: string, autoplay = true) {
  const p = new URLSearchParams({ autoplay: autoplay ? "1" : "0", rel: "0", modestbranding: "1", playsinline: "1" });
  return `https://www.youtube-nocookie.com/embed/${id}?${p}`;
}

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

export function hasPlayable(v?: VideoSource) {
  if (!v) return false;
  return v.type === "youtube" ? !!v.id : !!(v.mp4 || v.webm);
}
