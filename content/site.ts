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
  email: "hrithikpaswan973@gmail.com",
  emailSubject: "Project enquiry", // pre-fills the subject when someone clicks your email
  /** Shown next to the availability badge in the contact area. */
  responseTime: "Replies within 24h",
  /** Your photo, e.g. "/media/hrithik.jpg" (square works best). Empty = HP monogram placeholder. */
  photo: "",
  /** Your CV/résumé PDF, e.g. "/media/Hrithik-Paswan-CV.pdf". The "Download CV" buttons appear once this is set. */
  resume: "/media/Hrithik-Paswan-Resume.pdf",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/motion_by_hritix/", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hrithik-paswan", icon: "linkedin" },
    { label: "YouTube", href: "https://www.youtube.com/@hrithikpaswan5738", icon: "youtube" },
    // { label: "Behance", href: "https://www.behance.net/your-profile", icon: "behance" },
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
    art: { variant: "lines", tint: "#8B7BFF", label: "REEL" },
  },
};

/* ─────────────────────── SHORT FORM (vertical 9:16) ────────────────────── */

export const shorts: Edit[] = [
  { id: "s1", title: "Hook in One", category: "Reel", duration: "0:12", media: { art: { variant: "rings", tint: "#8B7BFF", label: "01" } } },
  { id: "s2", title: "Type Drop", category: "Kinetic Type", duration: "0:09", media: { art: { variant: "type", tint: "#F4F1EA", label: "02" } } },
  { id: "s3", title: "Product Spin", category: "Product", duration: "0:15", media: { art: { variant: "orb", tint: "#C9A2FF", label: "03" } } },
  { id: "s4", title: "Cut to Beat", category: "Edit", duration: "0:20", media: { art: { variant: "bars", tint: "#9AD0FF", label: "04" } } },
  { id: "s5", title: "Loop Study", category: "Motion", duration: "0:08", media: { art: { variant: "grid", tint: "#FFB86B", label: "05" } } },
];

/* ─────────────────────── LONG FORM (horizontal 16:9) ───────────────────── */

export const longs: Edit[] = [
  { id: "l1", title: "Launch Film", category: "Brand Film", duration: "2:10", year: "2026", media: { art: { variant: "frame", tint: "#FF8A8A", label: "LF" } } },
  { id: "l2", title: "The Making Of", category: "Documentary Edit", duration: "6:40", year: "2025", media: { art: { variant: "bars", tint: "#9AD0FF", label: "MO" } } },
  { id: "l3", title: "Company Story", category: "Corporate", duration: "3:15", year: "2025", media: { art: { variant: "lines", tint: "#8B7BFF", label: "CS" } } },
  { id: "l4", title: "Season Promo", category: "Promo", duration: "1:30", year: "2024", media: { art: { variant: "type", tint: "#F4F1EA", label: "SP" } } },
];

/* ───────────────────────────── STORY (about) ───────────────────────────── */
/** A short "about" next to your capabilities. Keep it to 2–3 sentences, in your own voice. */
export const story = {
  /** Wrap words in **double stars** to make them bold; the rest is set light. */
  heading: "Behind every frame, there's a **story.**",
  text:
    "I'm Hrithik, a motion designer and video editor. I build every video like a story: a hook that earns the next second, a rhythm that carries you through, and an ending that lands. Timing, transitions and sound are where I sweat the details, and every project pushes my craft a little further.",
};

/* ───────────────────────────── CAPABILITIES ────────────────────────────── */
/**
 * The pill list under "My capabilities". Keep only what you actually offer.
 * icon: "sparkle" | "burst" | "star" | "play" | "heart" | "bolt"
 */
export type CapIconName = "sparkle" | "burst" | "star" | "play" | "heart" | "bolt";
export const capabilities: { title: string; icon: CapIconName }[] = [
  { title: "Motion Design", icon: "sparkle" },
  { title: "Video Editing", icon: "burst" },
  { title: "Short-form Content", icon: "star" },
  { title: "Long-form Editing", icon: "play" },
  { title: "Visual Storytelling", icon: "heart" },
  // { title: "Kinetic Typography", icon: "bolt" },
  // { title: "Product Animation", icon: "sparkle" },
  // { title: "Graphic Design", icon: "star" },
];

/* ───────────────────────────── SKILL BARS ─────────────────────────────── */
/** Proficiency bars in the About section. `level` is 0–100; `fill` is the bar colour. */
export const skills: { name: string; level: number; fill: string }[] = [
  { name: "Photoshop", level: 90, fill: "#BFE3FF" },
  { name: "Illustrator", level: 80, fill: "#FFD9A8" },
  { name: "Premiere Pro", level: 90, fill: "#D9CCFF" },
  { name: "After Effects", level: 80, fill: "#FFCFE6" },
];

/* ──────────────────────────── TOOLS (moving banner) ────────────────────── */
/**
 * The software shown in the moving banner under the first screen.
 * `logo` is the official logo (SVG/PNG in public/media/tools/). If a tool has no logo,
 * a 2-letter tile is drawn instead from `short`, `bg` and `fg`.
 * Add a line to add a tool, delete a line to remove one, delete all to hide the banner.
 */
export const tools: { name: string; logo?: string; short: string; bg: string; fg: string }[] = [
  { name: "Adobe Photoshop", logo: "/media/tools/photoshop.svg", short: "Ps", bg: "#001E36", fg: "#31A8FF" },
  { name: "Adobe Illustrator", logo: "/media/tools/illustrator.svg", short: "Ai", bg: "#330000", fg: "#FF9A00" },
  { name: "Adobe Premiere Pro", logo: "/media/tools/premiere-pro.svg", short: "Pr", bg: "#00005B", fg: "#9999FF" },
  { name: "Adobe After Effects", logo: "/media/tools/after-effects.svg", short: "Ae", bg: "#00005B", fg: "#9999FF" },
  { name: "Claude", logo: "/media/tools/claude.svg", short: "Cl", bg: "#2A1810", fg: "#E8825A" },
  { name: "Gemini", logo: "/media/tools/gemini.svg", short: "Ge", bg: "#0E1A33", fg: "#8AB4F8" },
  { name: "Kling AI", logo: "/media/tools/kling.svg", short: "Kl", bg: "#10251C", fg: "#4ADE9B" },
  { name: "Seedance", logo: "/media/tools/seedance.svg", short: "Sd", bg: "#0B2230", fg: "#3FD0E0" },
  { name: "Higgsfield", logo: "/media/tools/higgsfield.svg", short: "Hf", bg: "#1E1A08", fg: "#E8E15A" },
];

/* ───────────────────────────── TESTIMONIALS ────────────────────────────── */
/** Only genuine quotes. While empty nothing shows; the first quote appears in the contact area. */
export const testimonials: { quote: string; name: string; company: string; project?: string }[] = [];

/* ──────────────────────────────── CONTACT ──────────────────────────────── */

export const contact = {
  heading: "Let's make it **move.**", // **bold** words, the rest light
  copy: "Have an idea, a project, or a story worth bringing to life? Let's create something memorable.",
  tagline: "Made with intention. Designed to move.",
};

