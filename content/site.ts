/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update the site.  (Guide: README.md)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every video accepts:
 *    - `video`    the full edit, opened in the player:
 *                   { type: "youtube", id: "dQw4w9WgXcQ" }   ← YouTube video id
 *                   { type: "file", mp4: "/media/full.mp4" } ← your own file
 *    - `poster`   still image, e.g. "/media/hook-in-one.jpg" (files go in public/media)
 *    - `preview`  short muted clip that plays on hover: { mp4: "/media/hook.mp4" }
 *  Without a poster or preview, a generated placeholder visual (`art`) is shown.
 *
 *  ⚠️ PLACEHOLDERS: the video titles, durations and years below, the email and
 *  the social links are placeholders. Replace them with your real work and details.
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
  year?: string;
  client?: string;
  media: Media;
  /* Optional case-study fields (long form). Leave out anything you can't back up;
     the project view only shows the parts you fill in. */
  description?: string;
  objective?: string;
  contribution?: string;
  approach?: string;
  tools?: string[];
  /** Extra still frames, e.g. ["/media/launch-01.jpg", "/media/launch-02.jpg"] */
  frames?: string[];
};

export type Social = { label: string; href: string; icon: "linkedin" | "instagram" | "behance" | "youtube" };

/* ──────────────────────────────── PROFILE ──────────────────────────────── */

export const profile = {
  name: "Hrithik Paswan",
  firstName: "Hrithik",
  lastName: "Paswan",
  role: "Motion Designer & Video Editor",
  roleLabel: "Motion Designer / Video Editor",
  /** Hero headline, one string per line. */
  headline: ["Turning ideas", "into motion."],
  intro:
    "I edit and animate short-form and long-form video that holds attention, from the first frame to the last.",
  location: "", // e.g. "Delhi, India". Leave empty to hide
  available: true,
  availabilityLabel: "Available for work",
  email: "hello@yourdomain.com", // ← PLACEHOLDER: replace with your email
  emailSubject: "Project enquiry", // pre-fills the subject when someone clicks your email
  socials: [
    // ← PLACEHOLDERS: replace each href with your own profile link. Delete a line to hide it.
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
    { label: "Behance", href: "https://www.behance.net/", icon: "behance" },
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
  ] as Social[],
};

/* ─────────────────────────── SHOWREEL (16:9, 1920×1080) ────────────────── */
/**
 * Your main reel. Export it at 1920×1080. Add `video` to make it playable.
 * A `preview` (short muted loop) also plays in the hero window and the reel frame.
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
    art: { variant: "lines", tint: "#D9FF3F", label: "REEL" },
  },
};

/* ─────────────────────── SHORT FORM (vertical 9:16) ────────────────────── */

export const shorts: Edit[] = [
  { id: "s1", title: "Hook in One", category: "Reel", duration: "0:12", media: { art: { variant: "rings", tint: "#D9FF3F", label: "01" } } },
  { id: "s2", title: "Type Drop", category: "Kinetic Type", duration: "0:09", media: { art: { variant: "type", tint: "#F4F1EA", label: "02" } } },
  { id: "s3", title: "Product Spin", category: "Product", duration: "0:15", media: { art: { variant: "orb", tint: "#C9A2FF", label: "03" } } },
  { id: "s4", title: "Cut to Beat", category: "Edit", duration: "0:20", media: { art: { variant: "bars", tint: "#9AD0FF", label: "04" } } },
  { id: "s5", title: "Loop Study", category: "Motion", duration: "0:08", media: { art: { variant: "grid", tint: "#FFB86B", label: "05" } } },
];

/* ─────────────────────── LONG FORM (horizontal 16:9) ───────────────────── */

export const longs: Edit[] = [
  { id: "l1", title: "Launch Film", category: "Brand Film", duration: "2:10", year: "2026", media: { art: { variant: "frame", tint: "#FF8A8A", label: "LF" } } },
  { id: "l2", title: "The Making Of", category: "Documentary Edit", duration: "6:40", year: "2025", media: { art: { variant: "bars", tint: "#9AD0FF", label: "MO" } } },
  { id: "l3", title: "Company Story", category: "Corporate", duration: "3:15", year: "2025", media: { art: { variant: "lines", tint: "#D9FF3F", label: "CS" } } },
  { id: "l4", title: "Season Promo", category: "Promo", duration: "1:30", year: "2024", media: { art: { variant: "type", tint: "#F4F1EA", label: "SP" } } },
];

/* ───────────────────────────────── ABOUT ───────────────────────────────── */
/**
 * Written from your own intro line. Rewrite it in your voice and add real details
 * (where you're based, how you started) when you're ready. No facts are invented here.
 */
export const about = {
  heading: "Behind every frame, there's a story.",
  portrait: "", // e.g. "/media/portrait.jpg". Leave empty for the typographic layout
  lead:
    "I'm Hrithik Paswan, a motion designer and video editor. I build videos the way a story is told: a hook that earns the next second, a rhythm that carries you through, and an ending that lands.",
  paragraphs: [
    "Editing and motion are where I think best. A cut on the right beat, a transition that hides its seams, type that moves with the music: these small decisions are what make people keep watching.",
    "I care about the details most people only feel: timing, pacing, sound and the frame-to-frame flow. Every project is a chance to sharpen that craft, and I'm always learning new tools and techniques to make the next edit better than the last.",
  ],
  details: [
    { label: "Role", value: "Motion Designer & Video Editor" },
    { label: "Formats", value: "Short-form · Long-form" },
    { label: "Focus", value: "Timing · Transitions · Story" },
  ],
};

/* ──────────────────────────────── PROCESS ──────────────────────────────── */

export const process = [
  { title: "Discover", body: "Understand the brief, audience, and creative direction." },
  { title: "Concept", body: "Develop the visual approach and storytelling idea." },
  { title: "Create", body: "Bring the concept to life through editing, animation, and motion design." },
  { title: "Refine", body: "Polish timing, transitions, sound, and visual details." },
  { title: "Deliver", body: "Prepare the final creative output for the intended platform." },
];

/* ────────────────────────────── CAPABILITIES ───────────────────────────── */
/** Keep only what you actually offer. Add more from the commented list below. */
export const services: { title: string; description: string }[] = [
  { title: "Motion Design", description: "Animated graphics, titles and transitions that give a video its energy." },
  { title: "Video Editing", description: "Story-first cuts with pacing, rhythm and sound that keep people watching." },
  { title: "Short-form Content", description: "Vertical edits for Reels, Shorts and TikTok, built around the first second." },
  { title: "Long-form Editing", description: "Brand films, promos and documentary edits with a clear story arc." },
  { title: "Visual Storytelling", description: "Shaping footage, type and sound into one clear message." },
  // { title: "Kinetic Typography", description: "…" },
  // { title: "Product Animation", description: "…" },
  // { title: "Promotional Videos", description: "…" },
];

/* ──────────────────────────────── TOOLBOX ──────────────────────────────── */
/**
 * Hidden until you list the tools you actually use. Uncomment the ones you use.
 * (`short` is the 2-letter tile shown as the icon.)
 */
export const tools: { name: string; short: string; color: string }[] = [
  // { name: "After Effects", short: "Ae", color: "#9999FF" },
  // { name: "Premiere Pro", short: "Pr", color: "#9999FF" },
  // { name: "Photoshop", short: "Ps", color: "#31A8FF" },
  // { name: "Illustrator", short: "Ai", color: "#FF9A00" },
  // { name: "Blender", short: "Bl", color: "#F5792A" },
  // { name: "Cinema 4D", short: "C4", color: "#5B8CFF" },
  // { name: "DaVinci Resolve", short: "Dv", color: "#E9E9E9" },
];

/* ───────────────────────────── TESTIMONIALS ────────────────────────────── */
/** Only genuine quotes. The section stays hidden while this list is empty. */
export const testimonials: { quote: string; name: string; company: string; project?: string }[] = [];

/* ──────────────────────────────── CONTACT ──────────────────────────────── */

export const contact = {
  heading: "Let's make it move.",
  copy: "Have an idea, a project, or a story worth bringing to life? Let's create something memorable.",
  tagline: "Made with intention. Designed to move.",
};

export const marquee = ["Motion Design", "Video Editing", "Short Form", "Long Form", "Visual Storytelling"];
