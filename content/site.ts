/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to update the site.  (Guide: README.md)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every video accepts:
 *    - `video`    the full edit, opened in the player:
 *                   { type: "youtube", id: "dQw4w9WgXcQ" }   ← YouTube video id
 *                   { type: "vimeo", id: "695749188" }       ← Vimeo video id
 *                   { type: "file", mp4: "/media/full.mp4" } ← your own file
 *    - `poster`   still image, e.g. "/media/hook-in-one.jpg" (files go in public/media)
 *    - `preview`  short muted clip that plays on hover: { mp4: "/media/hook.mp4" }
 *  Without a poster or preview, a generated placeholder visual (`art`) is shown.
 *
 *  The showreel is still a placeholder: add your reel's YouTube id under `showreel`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { ArtVariant } from "@/components/ui/Artwork";

export type VideoSource =
  | { type: "file"; mp4?: string; webm?: string }
  | { type: "youtube"; id: string }
  | { type: "vimeo"; id: string; hash?: string };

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
  /** Show the email + "Copy email" in the contact area and phone menu. */
  showEmail: false,
  /** Show the "Contact" button next to "Explore work" in the hero. */
  showHeroContactButton: false,
  emailSubject: "Project enquiry", // pre-fills the subject when someone clicks your email
  /** Shown next to the availability badge in the contact area. */
  responseTime: "", // e.g. "Replies within 24h" (shown only with a way to contact you)
  /** Your photo, e.g. "/media/hrithik.jpg" (square works best). Empty = HP monogram placeholder. */
  photo: "",
  /**
   * Your CV/résumé PDF. The "Download CV" buttons show only when this is set.
   * The file is still in public/media; to bring the buttons back use:
   * resume: "/media/Hrithik-Paswan-Resume.pdf",
   */
  resume: "",
  /** Social links (hero, contact area, phone menu). Remove the // to show one again. */
  socials: [
    // { label: "Instagram", href: "https://www.instagram.com/motion_by_hritix/", icon: "instagram" },
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/hrithik-paswan", icon: "linkedin" },
    // { label: "YouTube", href: "https://www.youtube.com/@hrithikpaswan5738", icon: "youtube" },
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
    video: { type: "youtube", id: "-E7et3C70xY" },
    // poster: "/media/showreel.jpg",
    // preview: { mp4: "/media/showreel-preview.mp4" },
    art: { variant: "lines", tint: "#8B7BFF", label: "REEL" },
  },
};

/* ─────────────────────── SHORT FORM (vertical 9:16) ────────────────────── */

export const shorts: Edit[] = [
  // Titles are used by screen readers and the browser; durations show as a badge on the card ("" hides it).
  { id: "s1", title: "Short edit 01", category: "Short form", duration: "", media: { video: { type: "youtube", id: "uP9OUuYt6Yc" }, art: { variant: "rings", tint: "#8B7BFF" } } },
  { id: "s2", title: "Short edit 02", category: "Short form", duration: "", media: { video: { type: "youtube", id: "81YRNJDttxg" }, art: { variant: "type", tint: "#F4F1EA" } } },
  { id: "s3", title: "Short edit 03", category: "Short form", duration: "", media: { video: { type: "youtube", id: "OwveCQ-lb0c" }, art: { variant: "orb", tint: "#C9A2FF" } } },
  { id: "s4", title: "Short edit 04", category: "Short form", duration: "", media: { video: { type: "youtube", id: "mTuw5wDQ4Cw" }, art: { variant: "bars", tint: "#9AD0FF" } } },
];

/* ─────────────────────── LONG FORM (horizontal 16:9) ───────────────────── */

export const longs: Edit[] = [
  { id: "l1", title: "Long edit 01", category: "Long form", duration: "", media: { video: { type: "youtube", id: "AE5QFntFOxE" }, art: { variant: "frame", tint: "#FF8A8A" } } },
  { id: "l2", title: "Long edit 02", category: "Long form", duration: "", media: { video: { type: "youtube", id: "gTvWlOpGB1Q" }, art: { variant: "bars", tint: "#9AD0FF" } } },
  { id: "l3", title: "Long edit 03", category: "Long form", duration: "", media: { video: { type: "youtube", id: "oEt054VFoPY" }, art: { variant: "lines", tint: "#8B7BFF" } } },
  { id: "l4", title: "Long edit 04", category: "Long form", duration: "", media: { video: { type: "youtube", id: "d-X2PLBM2l8" }, art: { variant: "type", tint: "#F4F1EA" } } },
];

/* ───────────────────────────── 3D WORKS (16:9) ──────────────────────────── */
/**
 * "3D Works" section below Long Form: a 2-column grid. `category` is the caption
 * shown under each video. A video without `video` shows a "coming soon" frame.
 */
export const animations: Edit[] = [
  { id: "a1", title: "3D Animation", category: "3D Animation", duration: "", media: { video: { type: "vimeo", id: "695749188" }, art: { variant: "orb", tint: "#8B7BFF" } } },
  { id: "a2", title: "3D Camera Tracking", category: "3D Camera Tracking", duration: "", media: { video: { type: "youtube", id: "9YnvKNr4DLA" }, art: { variant: "frame", tint: "#9AD0FF" } } },
  { id: "a3", title: "3D Modelling, Texturing 01", category: "3D Modelling, Texturing", duration: "", media: { video: { type: "youtube", id: "uvH_nGulxjM" }, art: { variant: "grid", tint: "#FFB86B" } } },
  // A still render: `poster` with no `video` shows as a picture (click or the corner button opens it full window).
  { id: "a4", title: "3D Modelling, Texturing 02", category: "3D Modelling, Texturing", duration: "", media: { poster: "/media/3d/modelling-texturing-02.jpg", art: { variant: "rings", tint: "#C9A2FF" } } },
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
 * icon: "sparkle" | "burst" | "star" | "play" | "heart" | "bolt" | "cube"
 */
export type CapIconName = "sparkle" | "burst" | "star" | "play" | "heart" | "bolt" | "cube";
export const capabilities: { title: string; icon: CapIconName }[] = [
  { title: "Motion Design", icon: "sparkle" },
  { title: "Video Editing", icon: "burst" },
  { title: "Short-form Content", icon: "star" },
  { title: "Long-form Editing", icon: "play" },
  { title: "Visual Storytelling", icon: "heart" },
  { title: "3D Modelling", icon: "cube" },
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
  { name: "Autodesk Maya", level: 80, fill: "#BDEBF2" },
  { name: "3DEqualizer", level: 80, fill: "#FFE2A8" },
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
  { name: "Autodesk Maya", logo: "/media/tools/maya.svg", short: "Ma", bg: "#0B2A33", fg: "#37A5CC" },
  { name: "3DEqualizer", short: "3DE", bg: "#1B1F2A", fg: "#F5A524" }, // no official logo available: lettered tile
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

