import { animations, longs, shorts, showreel, type Edit } from "@/content/site";

/**
 * Runs while the site is built (on Netlify): asks Vimeo's public oEmbed API for the
 * thumbnail of every Vimeo video that has no poster, so it ships with the page.
 * Failures are ignored; the browser then tries the same lookup itself.
 */
export async function getVimeoPosters(): Promise<Record<string, string>> {
  const all: Edit[] = [showreel, ...shorts, ...longs, ...animations];
  const ids = [...new Set(all.flatMap((e) => (e.media.video?.type === "vimeo" && !e.media.poster ? [e.media.video.id] : [])))];
  const out: Record<string, string> = {};
  await Promise.all(
    ids.map(async (id) => {
      try {
        const res = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=1920`, {
          signal: AbortSignal.timeout(6000),
        });
        if (!res.ok) return;
        const d = (await res.json()) as { thumbnail_url?: string };
        if (d.thumbnail_url) out[id] = d.thumbnail_url;
      } catch {}
    }),
  );
  return out;
}
