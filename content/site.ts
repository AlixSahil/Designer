/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL CONTENT CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything personal on the site lives in this file: name, bio, links,
 *  projects, services, tools and testimonials.
 *
 *  Everything below is PLACEHOLDER content written to show the layout.
 *  Swap in your real details before you publish. Don't publish made-up
 *  clients, numbers or testimonials.
 *
 *  Media: every project, short and long-form piece accepts
 *    - `poster`   an image URL (local `/media/...` or Cloudinary)
 *    - `preview`  a short, muted, looping clip (mp4 and/or webm) played on hover
 *    - `video`    the full piece: a local/Cloudinary file or a YouTube id
 *  With no media set, the site draws a generated "artwork" (see `art`), so
 *  the layout still looks finished while you gather assets.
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
  /** Generated fallback visual used when no poster/preview is supplied. */
  art: { variant: ArtVariant; tint: string; label?: string };
};

export const categories = [
  "Motion Design",
  "Video Editing",
  "Brand Films",
  "Social Media Campaigns",
  "3D Animation",
  "Product Animation",
] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  year: string;
  client: string;
  /** One line used on cards. */
  summary: string;
  /** Shown in Selected Work. */
  featured?: boolean;
  /** Shown in "Stories in Motion" (long-form). */
  longForm?: boolean;
  duration?: string;
  media: Media;
  overview: string;
  services: string[];
  software: string[];
  process: { title: string; body: string }[];
  outcome: string;
};

export type Short = {
  id: string;
  title: string;
  category: string;
  duration: string;
  media: Media;
};

/* ──────────────────────────────── PROFILE ──────────────────────────────── */

export const profile = {
  name: "Your Name",
  /** Short wordmark used in the nav and footer. */
  wordmark: "YN",
  role: "Independent Motion Designer & Video Editor",
  location: "City, Country",
  timezone: "Asia/Kolkata",
  available: true,
  availabilityLabel: "Available for projects",
  email: "hello@yourdomain.com",
  phone: "", // optional, e.g. "+00 00000 00000"
  intro:
    "I design motion and cut film for brands that want to be felt, not just seen. Every frame is choreographed so the story lands on beat.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
  /** Hero background showreel. Leave empty to use the generated canvas visual. */
  showreel: {
    preview: undefined as { mp4?: string; webm?: string } | undefined,
    video: undefined as VideoSource | undefined,
  },
};

/* ───────────────────────────────── ABOUT ───────────────────────────────── */

export const about = {
  portrait: "", // e.g. "/media/portrait.jpg". Leave empty for a placeholder frame
  heading: "Beyond the Frames.",
  lead:
    "Placeholder: a two-sentence introduction in your own voice. Who you are, what you make, and what you care about when you make it.",
  journey:
    "Placeholder: your creative journey. Where you started, what pulled you into motion and editing, and how your practice has grown. Keep it honest and specific.",
  philosophy:
    "Placeholder: your design philosophy. For example: motion should carry meaning; rhythm is a design tool; restraint makes the bold moments hit harder.",
  /** Keep these factual. Delete any line you can't back up. */
  facts: [
    { label: "Based in", value: "City, Country" },
    { label: "Experience", value: "X+ years" },
    { label: "Focus", value: "Motion · Edit · Story" },
    { label: "Working", value: "Remote, worldwide" },
  ],
  interests: ["Film photography", "Type design", "Ambient music"],
};

/* ──────────────────────────────── SERVICES ─────────────────────────────── */

export const services: { title: string; description: string; art: Media["art"] }[] = [
  { title: "Motion Design", description: "Kinetic systems, title sequences and animated identities built to move with purpose.", art: { variant: "rings", tint: "#C6FF3D" } },
  { title: "Video Editing", description: "Story-first edits with pace, rhythm and sound design that keep people watching.", art: { variant: "bars", tint: "#9AD0FF" } },
  { title: "2D Animation", description: "Frame-by-frame and vector animation for explainers, characters and UI.", art: { variant: "grid", tint: "#FFB86B" } },
  { title: "3D Animation", description: "Product shots, abstract loops and stylised 3D worlds lit like film.", art: { variant: "orb", tint: "#C9A2FF" } },
  { title: "Visual Storytelling", description: "Boards, animatics and narrative structure, from first idea to final frame.", art: { variant: "lines", tint: "#C6FF3D" } },
  { title: "Brand Films", description: "Manifesto films and launch pieces that make a brand's point of view visible.", art: { variant: "frame", tint: "#FF8A8A" } },
  { title: "Social Media Content", description: "Vertical-first campaigns built for the first second and the replay.", art: { variant: "stack", tint: "#7CF2D3" } },
  { title: "Graphic Design", description: "Key visuals, typography and layout systems that hold up in motion.", art: { variant: "type", tint: "#F5F5F5" } },
];

/* ──────────────────────────────── TOOLBOX ──────────────────────────────── */

export const toolbox: { name: string; short: string; use: string; color: string }[] = [
  { name: "After Effects", short: "Ae", use: "Motion & compositing", color: "#9999FF" },
  { name: "Premiere Pro", short: "Pr", use: "Editing & finishing", color: "#9999FF" },
  { name: "Photoshop", short: "Ps", use: "Image & matte work", color: "#31A8FF" },
  { name: "Illustrator", short: "Ai", use: "Vector & type", color: "#FF9A00" },
  { name: "Blender", short: "Bl", use: "3D & rendering", color: "#F5792A" },
  { name: "Cinema 4D", short: "C4D", use: "3D motion", color: "#5B8CFF" },
  { name: "DaVinci Resolve", short: "Dv", use: "Colour grading", color: "#E9E9E9" },
  { name: "Figma", short: "Fg", use: "Boards & layout", color: "#A259FF" },
];

/* ───────────────────────────── TESTIMONIALS ────────────────────────────── */
/**
 * Only use genuine testimonials. These entries are visible placeholders.
 * Replace them with real quotes, or empty the array (`[]`) to hide the section.
 */
export const testimonials: { quote: string; name: string; company: string; photo?: string }[] = [
  {
    quote: "Placeholder: replace with a genuine testimonial from a client. Two or three sentences on the work and what it was like to collaborate.",
    name: "Client Name",
    company: "Role, Company",
  },
  {
    quote: "Placeholder: a second real quote. Specific is better than glowing: mention the project, the problem, and the result.",
    name: "Client Name",
    company: "Role, Company",
  },
  {
    quote: "Placeholder: a third real quote. If you only have one or two, delete the rest. The slider adapts.",
    name: "Client Name",
    company: "Role, Company",
  },
];

/* ──────────────────────────────── PROJECTS ─────────────────────────────── */

const defaultProcess = [
  { title: "Discovery", body: "Placeholder: the brief, the audience and the one thing the piece had to make people feel." },
  { title: "Direction", body: "Placeholder: references, boards and the visual language. Type, palette, pacing." },
  { title: "Production", body: "Placeholder: animation, edit and sound. Key decisions and what changed along the way." },
  { title: "Delivery", body: "Placeholder: final formats, cut-downs and how the piece was rolled out." },
];

export const projects: Project[] = [
  {
    slug: "kinetic-identity",
    title: "Kinetic Identity",
    category: "Motion Design",
    year: "2026",
    client: "Client Name",
    summary: "An animated identity system: logo reveals, type motion and transitions.",
    featured: true,
    duration: "0:45",
    media: { art: { variant: "rings", tint: "#C6FF3D", label: "KI" } },
    overview: "Placeholder: describe the project in two or three sentences. What was it, who was it for, and why did it need motion?",
    services: ["Motion Design", "Art Direction", "Sound Design"],
    software: ["After Effects", "Illustrator"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome. Use real, verifiable results only, or describe the deliverables.",
  },
  {
    slug: "launch-film",
    title: "Launch Film",
    category: "Brand Films",
    year: "2026",
    client: "Client Name",
    summary: "A cinematic launch film cut to a custom score.",
    featured: true,
    longForm: true,
    duration: "2:10",
    media: { art: { variant: "frame", tint: "#FF8A8A", label: "LF" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["Editing", "Colour", "Motion Graphics"],
    software: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "product-in-orbit",
    title: "Product in Orbit",
    category: "Product Animation",
    year: "2025",
    client: "Client Name",
    summary: "Hero product animation with studio lighting and macro detail.",
    featured: true,
    duration: "0:30",
    media: { art: { variant: "orb", tint: "#C9A2FF", label: "PO" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["3D Animation", "Lighting", "Compositing"],
    software: ["Blender", "After Effects"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "signal-campaign",
    title: "Signal Campaign",
    category: "Social Media Campaigns",
    year: "2025",
    client: "Client Name",
    summary: "A vertical-first campaign of twelve loops across three platforms.",
    featured: true,
    duration: "12 × 0:15",
    media: { art: { variant: "stack", tint: "#7CF2D3", label: "SC" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["Motion Design", "Editing", "Campaign System"],
    software: ["After Effects", "Premiere Pro", "Figma"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "abstract-worlds",
    title: "Abstract Worlds",
    category: "3D Animation",
    year: "2025",
    client: "Personal",
    summary: "A series of looping 3D studies on light, mass and rhythm.",
    featured: true,
    duration: "1:20",
    media: { art: { variant: "grid", tint: "#FFB86B", label: "AW" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["3D Animation", "Look Development"],
    software: ["Cinema 4D", "Blender"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "the-making-of",
    title: "The Making Of",
    category: "Video Editing",
    year: "2024",
    client: "Client Name",
    summary: "A documentary-style edit built from forty hours of footage.",
    longForm: true,
    duration: "6:40",
    media: { art: { variant: "bars", tint: "#9AD0FF", label: "MO" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["Editing", "Story", "Sound"],
    software: ["Premiere Pro", "DaVinci Resolve"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "company-story",
    title: "Company Story",
    category: "Brand Films",
    year: "2024",
    client: "Client Name",
    summary: "A corporate film that sounds like people, not a press release.",
    longForm: true,
    duration: "3:15",
    media: { art: { variant: "lines", tint: "#C6FF3D", label: "CS" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["Editing", "Motion Graphics", "Colour"],
    software: ["Premiere Pro", "After Effects"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
  {
    slug: "season-promo",
    title: "Season Promo",
    category: "Video Editing",
    year: "2024",
    client: "Client Name",
    summary: "A trailer-paced promotional edit with kinetic typography.",
    longForm: true,
    duration: "1:30",
    media: { art: { variant: "type", tint: "#F5F5F5", label: "SP" } },
    overview: "Placeholder: describe the project in two or three sentences.",
    services: ["Editing", "Typography", "Sound Design"],
    software: ["Premiere Pro", "After Effects"],
    process: defaultProcess,
    outcome: "Placeholder: the outcome.",
  },
];

/* ─────────────────────────────── SHORT FORM ────────────────────────────── */

export const shorts: Short[] = [
  { id: "s1", title: "Hook in One", category: "Reel", duration: "0:12", media: { art: { variant: "rings", tint: "#C6FF3D", label: "01" } } },
  { id: "s2", title: "Type Drop", category: "Kinetic Type", duration: "0:09", media: { art: { variant: "type", tint: "#F5F5F5", label: "02" } } },
  { id: "s3", title: "Product Spin", category: "Product", duration: "0:15", media: { art: { variant: "orb", tint: "#C9A2FF", label: "03" } } },
  { id: "s4", title: "Cut to Beat", category: "Edit", duration: "0:20", media: { art: { variant: "bars", tint: "#9AD0FF", label: "04" } } },
  { id: "s5", title: "Loop Study", category: "Motion", duration: "0:08", media: { art: { variant: "grid", tint: "#FFB86B", label: "05" } } },
];

/* ──────────────────────────────── MARQUEE ──────────────────────────────── */

export const marqueeWords = [
  "Motion Design",
  "Video Editing",
  "Visual Storytelling",
  "Creative Direction",
  "Animation",
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const projectTypes = [
  "Motion Design",
  "Video Editing",
  "Brand Film",
  "Social Content",
  "3D / Product",
  "Something else",
] as const;

export const budgets = ["< $2k", "$2k – $5k", "$5k – $10k", "$10k +", "Not sure yet"] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
