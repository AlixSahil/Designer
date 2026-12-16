# Hrithik Paswan: Portfolio

How to update your own site: videos, text, links and look.
You don't need to know how to code. Almost every change happens in **one file**.

---

## Quick answer: which file do I change?

| I want to change… | File |
| --- | --- |
| Name, headline, intro, email, location, social links | `content/site.ts` → `profile` |
| Showreel, short-form and long-form **videos** | `content/site.ts` → `showreel`, `shorts`, `longs` |
| Project details (description, objective, tools, extra frames) | `content/site.ts` → `longs` |
| Tools banner, short story, skill bars, capabilities, testimonial, contact text | `content/site.ts` → `tools`, `story`, `skills`, `capabilities`, `testimonials`, `contact` |
| Photo, CV download, "Replies within 24h" | `content/site.ts` → `profile.photo`, `profile.resume`, `profile.responseTime` |
| Video files and thumbnails | put them in `public/media/` |
| Section headings ("Short Form", "Long Form") | the matching file in `components/sections/` (see below) |
| Colours | `app/globals.css` |
| Fonts | `app/layout.tsx` |
| Logo (top left, and the avatar until you add a photo) | replace `public/media/logo.png` (square PNG, transparent background) |
| Background doodles (stickers, sparkles, pen tool…) | positions in `components/sections/Hero.tsx`; drawings in `components/ui/Doodles.tsx` |
| Tools banner speed | `SPEED` in `components/sections/ToolsMarquee.tsx` (pixels per second) |
| Browser-tab icon and phone home-screen icon | `app/favicon.ico`, `app/icon.png` (192×192) and `app/apple-icon.png` (180×180) |

> **Rule of thumb:** open `content/site.ts` first. Almost every update is there.

> ⚠️ **Placeholders to replace before sharing the site:** all video titles/durations/years. They are examples, not real work. Add your real videos in `content/site.ts`.

## How your changes go live

The site is hosted on **Netlify** and connected to the **`main`** branch on GitHub.
**Every time you save a change to `main`, Netlify rebuilds the site automatically** (about 1–3 minutes).

### Option A: edit on the GitHub website (easiest, no setup)

1. Go to your repository: `github.com/AlixSahil/Designer`.
2. Make sure the branch dropdown (top left) says **`main`**.
3. Click the file you want, e.g. `content` → `site.ts`.
4. Click the **pencil icon** (Edit this file).
5. Make your change.
6. Click **Commit changes…** → keep "Commit directly to the `main` branch" → **Commit changes**.
7. Wait 1–3 minutes, then refresh your live site.

**To upload a video or image file:** open the `public/media` folder on GitHub → **Add file** → **Upload files** → drag your file in → **Commit changes**.
(If `public/media` doesn't exist yet, open `public`, then choose Add file → Upload files, and type `media/` before the file name.)

### Option B: edit on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer) and Git.

```bash
git clone https://github.com/AlixSahil/Designer.git
```

```bash
cd Designer
```

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. The page updates as soon as you save a file.
When you're happy, check that it builds, then push:

```bash
npm run build
```

```bash
git add -A
```

```bash
git commit -m "Update videos"
```

```bash
git push origin main
```

---

## Changing your details (`content/site.ts` → `profile`)

```ts
export const profile = {
  name: "Hrithik Paswan",
  firstName: "Hrithik",
  lastName: "Paswan",
  role: "Motion Designer & Video Editor",
  roleLabel: "Motion Designer / Video Editor",      // small green label at the top of the hero
  headline: ["Turning ideas", "into motion."],      // big hero headline, one line per item
  intro: "I edit and animate short-form and long-form video…",
  location: "",                                     // e.g. "Delhi, India". Leave "" to hide it
  available: true,                                  // false hides every "Available for work" badge
  availabilityLabel: "Available for work",
  email: "hello@yourdomain.com",                    // ← put your real email here
  emailSubject: "Project enquiry",                  // pre-filled subject when someone clicks your email
  socials: [
    { label: "LinkedIn",  href: "https://www.linkedin.com/in/your-profile", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/your-handle",    icon: "instagram" },
    { label: "Behance",   href: "https://www.behance.net/your-profile",     icon: "behance" },
    { label: "YouTube",   href: "https://www.youtube.com/@your-channel",    icon: "youtube" },
  ] as Social[],
};
```

- **Your photo:** put a square photo in `public/media/` (e.g. `hrithik.jpg`) and set `photo: "/media/hrithik.jpg"`. Until then the round avatar next to your name shows the HP monogram.
- **Your CV:** it lives at `public/media/Hrithik-Paswan-Resume.pdf`. To update it, upload a new PDF with the **same name** (it replaces the old one), or upload a different file and change `resume:` to match. Set `resume: ""` to hide the Download CV buttons.
- **`responseTime`**: the "Replies within 24h" line in the contact area. Set it to `""` to hide it.
- **Hidden for now (turn back on in `profile`):**
  - email + Copy email → `showEmail: true`
  - Contact button in the hero → `showHeroContactButton: true`
  - Download CV buttons → `resume: "/media/Hrithik-Paswan-Resume.pdf"` (the file is still there)
  - social links → remove the `//` in front of each line in `socials`
  - "Replies within 24h" → `responseTime: "Replies within 24h"`
- **Remove a social link:** delete its whole line. `icon` must be one of `linkedin`, `instagram`, `behance`, `youtube`.
- Social links appear in the hero, the mobile menu, the contact section and the footer automatically.

## Changing videos

There are two lists in `content/site.ts`:

- **`shorts`**: vertical 9:16 edits (Reels / Shorts / TikTok). Best with 4–5 items.
- **`longs`**: horizontal 16:9 films. Best with an even number (2, 4, 6) so the grid stays balanced.

**The order in the file is the order on the site.** Move a line up or down to reorder.

### One video entry, explained

```ts
{
  id: "s1",                      // any unique short name, no spaces
  title: "Hook in One",          // shown on the card
  category: "Reel",              // small green label
  duration: "0:12",              // shown in the corner badge
  year: "2025",                  // optional, shown on long-form cards
  media: {
    video: { type: "youtube", id: "abc123XYZ" },   // what plays when clicked
    poster: "/media/hook-in-one.jpg",              // optional thumbnail
    preview: { mp4: "/media/hook-in-one-preview.mp4" }, // optional hover clip
    art: { variant: "rings", tint: "#C6FF3D" },    // placeholder if no poster
  },
},
```

### Way 1: YouTube (recommended: fastest, no big files)

1. Upload your edit to YouTube (Unlisted is fine).
2. Copy the **video ID** from the link:
   - `https://www.youtube.com/watch?v=`**`abc123XYZ`**
   - `https://youtu.be/`**`abc123XYZ`**
   - `https://www.youtube.com/shorts/`**`abc123XYZ`** (works for Shorts too)
3. Put it in the entry:

```ts
media: {
  video: { type: "youtube", id: "abc123XYZ" },
  art: { variant: "rings", tint: "#C6FF3D" },
},
```

With a YouTube video and no `poster`, **the card uses YouTube's thumbnail automatically.**

### Way 2: your own video file

1. Export an **MP4 (H.264)**. Aim for under ~20 MB per file (GitHub refuses files over 100 MB).
2. Upload it to `public/media/` (see "How your changes go live" above).
3. Reference it starting with `/media/`:

```ts
media: {
  video: { type: "file", mp4: "/media/launch-film.mp4" },
  poster: "/media/launch-film.jpg",
  art: { variant: "frame", tint: "#FF8A8A" },
},
```

> ⚠️ File names are **case-sensitive** and must match exactly. `Launch-Film.MP4` ≠ `launch-film.mp4`.
> Use lowercase letters, numbers and dashes only, with no spaces.

### Thumbnail (`poster`), optional but recommended

- A JPG or WebP still frame, ideally **under 200 KB**.
- Shorts: **1080×1920** (9:16). Long form: **1920×1080** (16:9).
- Upload to `public/media/`, then add `poster: "/media/your-image.jpg",`.

### Hover preview (`preview`), optional

A short silent loop that plays when someone hovers over the card (desktop only).
Keep it **3–6 seconds, muted, under ~2 MB**, e.g. `preview: { mp4: "/media/hook-preview.mp4" },`.
Skip it if you like; the card still works.

### Placeholder visual (`art`)

Shown only when there's no poster and no YouTube video. Leave it as it is, or change:
- `variant`: one of `"rings"`, `"bars"`, `"grid"`, `"orb"`, `"lines"`, `"frame"`, `"stack"`, `"type"`
- `tint`: any colour code, e.g. `"#C6FF3D"`

### Add a video

Copy an existing entry, from `{` to the matching `},`, paste it where you want it in the list, then change the `id` (must be unique), title and media.

### Remove a video

Delete its entry, from `{` to the matching `},`.


## Your showreel (`content/site.ts` → `showreel`)

The 16:9 player on the right of the first screen (below the intro on phones). Export your reel at **1920×1080** so it fills the frame exactly.

```ts
export const showreel: Edit = {
  id: "showreel",
  title: "Showreel",
  category: "Showreel",
  duration: "1:30",            // shown bottom-right of the frame and next to the heading
  year: "2026",
  media: {
    video: { type: "youtube", id: "YOUR_VIDEO_ID" },   // or { type: "file", mp4: "/media/showreel.mp4" }
    poster: "/media/showreel.jpg",                     // optional, 1920×1080 still frame
    preview: { mp4: "/media/showreel-preview.mp4" },   // optional silent loop that plays in the frame
    art: { variant: "lines", tint: "#D9FF3F", label: "REEL" },
  },
};
```

- In the file, the `video`, `poster` and `preview` lines start with `//`, which switches them off. **Delete the `//`** at the start of a line to switch it on, then put in your own ID or file name.
- Until a `video` is added, the frame shows "Showreel coming soon · 1920 × 1080".
- Clicking play loads the reel **inside the frame**. Your own MP4 gets the site's custom controls (play/pause, seek bar, time, mute, fullscreen; keyboard: space, ←/→, M, F). A YouTube reel uses YouTube's player.
- A `preview` plays silently in the frame until someone presses play. Keep it short (5–10 s) and small (under ~3 MB).

---

## 3D Works (`content/site.ts` → `animations`)

The "3D works" section below Long Form: a 2-column grid with a caption under each video. The caption is the entry's `category`:

```ts
{ id: "a2", title: "3D Camera Tracking", category: "3D Camera Tracking", duration: "",
  media: { video: { type: "youtube", id: "9YnvKNr4DLA" }, art: { variant: "frame", tint: "#9AD0FF" } } },
```

- Vimeo works too: `video: { type: "vimeo", id: "695749188" }` (the number in the Vimeo link). For an unlisted Vimeo link like `vimeo.com/123456/abcdef`, add `hash: "abcdef"`.
- **A still image** (a render) instead of a video: put the image in `public/media/3d/` and give the entry a `poster` but no `video`, e.g. `media: { poster: "/media/3d/my-render.jpg", art: {…} }`. It shows as a picture, and clicking it opens it full window. Use 16:9 images (e.g. 1920×1080).
- An entry with neither `video` nor `poster` shows a "coming soon" frame.
- Vimeo thumbnails are fetched automatically. If one doesn't show (e.g. because of privacy settings), add your own image as `poster: "/media/your-image.jpg"`.
---

## Project details (long form)

Clicking a long-form project opens a full-screen project view. It always shows the title, category, year, duration, the video and related projects.
These optional fields add a case study. **Only fill in what's true; anything left out is simply not shown:**

```ts
{
  id: "l1", title: "Launch Film", category: "Brand Film", duration: "2:10", year: "2026",
  client: "Client name",                      // optional
  description: "What the project is.",       // "Overview"
  objective: "What it needed to achieve.",   // "Creative objective"
  contribution: "What you did on it.",       // "My contribution"
  approach: "How you edited / animated it.", // "Editing & motion approach"
  tools: ["Premiere Pro", "After Effects"],
  frames: ["/media/launch-01.jpg", "/media/launch-02.jpg"],   // extra stills (16:9)
  media: { video: { type: "youtube", id: "…" }, art: { variant: "frame", tint: "#FF8A8A" } },
},
```

---

## Tools banner, story, skill bars, capabilities, testimonial, contact text

All in `content/site.ts`:

- **`tools`**: the **moving banner** under the first screen. Each tool is `{ name, logo, short, bg, fg }`: `logo` is the official logo file in `public/media/tools/` (see the README there for sources); without a logo, a 2-letter tile is drawn from `short`, `bg` and `fg`. It lists Photoshop, Illustrator, Premiere Pro, After Effects, Claude, Gemini, Kling AI, Seedance and Higgsfield. Add a line to add a tool, delete a line to remove one, or delete every line to hide the banner.
- **`story`**: the short "About" text (`heading` + 2–3 sentences). Rewrite it in your own voice.
- **`skills`**: the proficiency bars under the About text. Each is `{ name, level, fill }`: `level` is 0–100 and `fill` is the bar colour.
- **Bold words in headings:** in `story.heading` and `contact.heading`, wrap words in double stars to make them bold, e.g. `"Let's make it **move.**"`; the other words are set light. Section titles work the same way (`title="Short **form**"` in `components/sections/ShortForm.tsx`).
- **`capabilities`**: the "My capabilities" pills. Each is `{ title, icon }`, with `icon` one of `sparkle`, `burst`, `star`, `play`, `heart`, `bolt`.
- **`testimonials`**: **hidden while empty.** Add a genuine quote (`{ quote: "…", name: "…", company: "…" }`) and the first one appears in the contact area.
- **`contact`**: the "Let's make it move." heading, the line under it, and the footer tagline.

---
## Changing section headings

| Heading on the site | File |
| --- | --- |
| Hero headline ("Turning ideas into motion.") | `content/site.ts` → `profile.headline` |
| Short Form | `components/sections/ShortForm.tsx` |
| Long Form | `components/sections/LongForm.tsx` |
| Let's make it move. | `content/site.ts` → `contact.heading` |
| My capabilities | `components/sections/Story.tsx` |
| Nav links (Reel / Short form / Long form / 3D / About / Contact) | `components/sections/Nav.tsx` |

## Changing colours (`app/globals.css`)

At the top of the file (the **light** palette, which is the default look):

```css
--color-ink: #f7f6f2;     /* page background */
--color-ink-2: #eeece6;   /* cards, media wells */
--color-fg: #121214;      /* text */
--color-mute: #6b6b70;    /* secondary text */
--color-acid: #6d4aff;    /* accent fill (buttons, dots): electric violet */
--color-accent: #5b3df5;  /* accent text */
--color-mark: #d9d0ff;    /* lavender highlighter behind "motion." */
```

The **night** colours are just below, under `[data-theme="night"]`. They're used when a visitor switches to night mode. To change the accent colour, change `--color-acid`, `--color-accent` and `--color-mark` in **both** blocks.

### Day / night mode

The site **always opens in light mode**. The moon button in the top bar switches to night mode for the rest of that visit only; the next visit opens light again.

## Avoiding mistakes

The site won't build if the file's punctuation breaks. Check:

- Every text value is inside **double quotes**: `"like this"`.
- Every entry and line ends with a **comma**: `},` and `"0:12",`.
- **Apostrophes are fine inside double quotes**: `"Let's go"` works.
- **Never put a double quote inside a value.** `"My "best" edit"` breaks; use `"My 'best' edit"` instead.
- Don't delete the `[` `]` around lists or the `{` `}` around entries.

**If the live site doesn't update:**
1. Open Netlify → your site → **Deploys**.
2. A red "Failed" deploy means the build broke. Click it and scroll to the error; it names the file and line.
3. Your previous version stays live until a deploy succeeds, so nothing breaks for visitors.
4. Fix the line on GitHub (usually a missing comma or quote) and commit again.

---

## Keeping the site fast

- Host full-length films on **YouTube**, not as files.
- Keep thumbnails under ~200 KB and hover previews under ~2 MB.
- Nothing loads a video until someone hovers over it or clicks it, so many cards don't slow the first load.

---

## Project structure (for reference)

```
content/site.ts             ← your content (edit this)
public/media/               ← your video files, thumbnails and portrait
app/page.tsx                ← order of the sections
app/layout.tsx              ← fonts, page title, theme start-up
app/globals.css             ← colours, animations
components/sections/        ← Nav, Hero (intro + showreel), ToolsMarquee, ShortForm, LongForm, Story (about + capabilities), Contact (contact + footer)
components/ui/VideoPlayer   ← the video player with custom controls
components/ui/Viewer        ← full-screen short-form viewer and project view
components/providers/       ← smooth scrolling and custom cursor
netlify.toml                ← Netlify build settings (no need to touch)
```
