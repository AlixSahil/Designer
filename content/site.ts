/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update the site.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Media for every video accepts:
 *    - `poster`   still image, e.g. "/media/hook-in-one.jpg" (put files in public/media)
 *    - `preview`  short muted clip that plays on hover: { mp4: "/media/hook.mp4" }
 *    - `video`    the full edit, opened in the player:
 *                   { type: "youtube", id: "dQw4w9WgXcQ" }   ← YouTube video id
 *                   { type: "file", mp4: "/media/full.mp4" } ← your own file
 *  Without a poster or preview, a generated placeholder visual (`art`) is shown.
 *
 *  Speed tip: keep `preview` clips short (3–6 s), small (under ~2 MB) and muted.
 *  Host long films on YouTube rather than as files.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ArtVariant } from "@/components/ui/Artwork";

export type VideoSource =
  | { type: "file"; mp4?: string; webm?: string }
  | { type: "youtube"; id: string };

export type Media = {
  poster?: string;
  preview?: { mp4?: string; webm?: string };
  video?: VideoSource;
  art: { variant: ArtVariant; tint: string; label?: string };
};

export type Edit = {
  id: string;
  title: string;
  category: string;
  duration: string;
  client?: string;
  year?: string;
  media: Media;
};

export const profile = {
  name: "Hrithik Paswan",
  firstName: "Hrithik",
  role: "Motion Designer & Video Editor",
  tagline: "Turning ideas into motion.",
  intro:
    "I edit and animate short-form and long-form video that holds attention, from the first frame to the last.",
  location: "", // e.g. "Delhi, India". Leave empty to hide
  available: true,
  availabilityLabel: "Available for work",
  email: "hello@yourdomain.com", // ← replace with your email
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
};

/* ─────────────────────────── SHOWREEL (16:9, 1920×1080) ────────────────── */
/**
 * Your main reel, shown big above the short-form videos.
 * Add `video` (YouTube id or file) to make it playable. An optional `preview`
 * (short muted loop) plays silently in the frame until someone clicks play.
 */
export const showreel: Edit = {
  id: "showreel",
  title: "Showreel",
  category: "Showreel",
  duration: "", // e.g. "1:30"
  year: "2026",
  media: {
    // video: { type: "youtube", id: "YOUR_VIDEO_ID" },
    // poster: "/media/showreel.jpg",
    // preview: { mp4: "/media/showreel-preview.mp4" },
    art: { variant: "lines", tint: "#C6FF3D", label: "REEL" },
  },
};

/* ─────────────────────── SHORT FORM (vertical 9:16) ────────────────────── */

export const shorts: Edit[] = [
  { id: "s1", title: "Hook in One", category: "Reel", duration: "0:12", media: { art: { variant: "rings", tint: "#C6FF3D", label: "01" } } },
  { id: "s2", title: "Type Drop", category: "Kinetic Type", duration: "0:09", media: { art: { variant: "type", tint: "#F5F5F5", label: "02" } } },
  { id: "s3", title: "Product Spin", category: "Product", duration: "0:15", media: { art: { variant: "orb", tint: "#C9A2FF", label: "03" } } },
  { id: "s4", title: "Cut to Beat", category: "Edit", duration: "0:20", media: { art: { variant: "bars", tint: "#9AD0FF", label: "04" } } },
  { id: "s5", title: "Loop Study", category: "Motion", duration: "0:08", media: { art: { variant: "grid", tint: "#FFB86B", label: "05" } } },
];

/* ─────────────────────── LONG FORM (horizontal 16:9) ───────────────────── */

export const longs: Edit[] = [
  { id: "l1", title: "Launch Film", category: "Brand Film", duration: "2:10", year: "2026", media: { art: { variant: "frame", tint: "#FF8A8A", label: "LF" } } },
  { id: "l2", title: "The Making Of", category: "Documentary Edit", duration: "6:40", year: "2025", media: { art: { variant: "bars", tint: "#9AD0FF", label: "MO" } } },
  { id: "l3", title: "Company Story", category: "Corporate", duration: "3:15", year: "2025", media: { art: { variant: "lines", tint: "#C6FF3D", label: "CS" } } },
  { id: "l4", title: "Season Promo", category: "Promo", duration: "1:30", year: "2024", media: { art: { variant: "type", tint: "#F5F5F5", label: "SP" } } },
];
