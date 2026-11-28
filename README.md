# Hrithik Paswan: Portfolio

How to update your own site: videos, text, links and look.
You don't need to know how to code. Almost every change happens in **one file**.

---

## Quick answer: which file do I change?

| I want to change… | File |
| --- | --- |
| My name, role, intro text, email, location, social links | `content/site.ts` |
| Add, remove, reorder or replace **videos** | `content/site.ts` |
| Video files and thumbnail images | put them in `public/media/` |
| Section headings ("Short Form", "Long Form", "Let's make it move.") and the small text next to them | `app/page.tsx` |
| Colours (the green accent, background) | `app/globals.css` |
| Fonts | `app/layout.tsx` |
| Logo (top left) | `components/ui/Logo.tsx` |
| Browser-tab icon (favicon) and phone home-screen icon | `app/icon1.svg`, `app/icon2.png`, `app/apple-icon.png` |

> **Rule of thumb:** open `content/site.ts` first. 90% of updates are there.

---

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

Near the top of the file you'll find this block. Change the text **inside the quotes** only:

```ts
export const profile = {
  name: "Hrithik Paswan",
  firstName: "Hrithik",             // shown on the first line of the big heading
  role: "Motion Designer & Video Editor",
  tagline: "Turning ideas into motion.",
  intro: "I edit and animate short-form and long-form video…",
  location: "",                     // e.g. "Delhi, India". Leave "" to hide it
  available: true,                  // false hides the green "Available for work" dot
  availabilityLabel: "Available for work",
  email: "hello@yourdomain.com",    // ← put your real email here
  socials: [
    { label: "LinkedIn",  href: "https://www.linkedin.com/in/your-profile" },
    { label: "Instagram", href: "https://www.instagram.com/your-handle" },
    { label: "Behance",   href: "https://www.behance.net/your-profile" },
    { label: "YouTube",   href: "https://www.youtube.com/@your-channel" },
  ],
};
```

- **Remove a social link:** delete its whole line, `{ label: … },`.
- **Add one:** copy a line and change the label and link, e.g. `{ label: "Vimeo", href: "https://vimeo.com/you" },`.
- The browser tab title and link previews use `name`, `role` and `intro` automatically.

---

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

The big 16:9 frame above the short-form videos. Export your reel at **1920×1080** so it fills the frame exactly.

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
    art: { variant: "lines", tint: "#C6FF3D", label: "REEL" },
  },
};
```

- In the file, the `video`, `poster` and `preview` lines start with `//`, which switches them off. **Delete the `//`** at the start of a line to switch it on, then put in your own ID or file name.
- Until a `video` is added, the frame shows "1920 × 1080 · Showreel coming soon".
- Clicking play loads the reel **inside the frame**, so visitors stay on the page.
- A `preview` makes the frame feel alive, but keep it short (5–10 s) and small (under ~3 MB). Without one, the poster (or YouTube thumbnail) is shown.
- The hero's **Watch my work** button scrolls to the showreel.

---

## Changing section headings (`app/page.tsx`)

Search the file (Ctrl/Cmd + F) for the text you see on the site and change it:

| On the site | Search for |
| --- | --- |
| Showreel | `title="Showreel"` |
| Short Form | `title="Short Form"` |
| 5 vertical edits · Reels / Shorts / TikTok | `vertical edits` |
| Long Form | `title="Long Form"` |
| 4 films · Brand / Promo / Documentary | `films ·` |
| Let's make it move. | `make it` |
| Watch my work / Contact buttons | `Watch my work` |

The numbers ("5 vertical edits", "4 films") update by themselves when you add or remove videos.

---

## Changing colours (`app/globals.css`)

At the top of the file:

```css
--color-ink: #090909;    /* page background */
--color-ink-2: #111111;  /* card background */
--color-fg: #f5f5f5;     /* main text */
--color-mute: #929292;   /* grey text */
--color-acid: #c6ff3d;   /* green accent */
```

Those are the **night** colours. The **day** colours are a little further down in the same file, under `[data-theme="day"]` (and repeated under `prefers-color-scheme: light`, which applies when a visitor hasn't picked a mode). Change both copies the same way.
`--color-accent` is the green used for text; it's darker in day mode so it stays readable on the light background.

### Day / night mode

The sun/moon button in the top bar switches modes. On a first visit the site follows the visitor's device setting; after they click, their choice is remembered in their browser.
The toggle button lives in `components/ui/ThemeToggle.tsx`.

---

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
content/site.ts      ← your content (edit this)
public/media/        ← your video files and images
app/page.tsx         ← page layout and section headings
app/globals.css      ← colours and styles
app/layout.tsx       ← fonts and page title
app/icon1.svg        ← favicon (plus icon2.png and apple-icon.png as image versions)
components/ui/       ← video card, player and placeholder visuals
netlify.toml         ← Netlify build settings (no need to touch)
```
