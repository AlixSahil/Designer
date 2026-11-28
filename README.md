# Hrithik Paswan: Portfolio

A fast, single-page video portfolio: intro → short-form edits → long-form films → contact.
Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. The page is prerendered as static HTML; the only client-side JavaScript is the video cards and the player.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Update the content

Everything is in [`content/site.ts`](content/site.ts):

- `profile`: name, role, intro, email, location, social links
- `shorts`: vertical (9:16) edits
- `longs`: horizontal (16:9) films

Each video takes a `media` object:

| field | what it does |
| --- | --- |
| `poster` | Thumbnail image, e.g. `/media/my-edit.jpg` (file in `public/media/`) |
| `preview` | `{ mp4 }`: short muted loop that plays on hover (desktop) |
| `video` | `{ type: "youtube", id }` or `{ type: "file", mp4 }`: opens in the player |

With a YouTube `video` and no `poster`, the YouTube thumbnail is used automatically.

**Keep it fast:** use compressed JPG/WebP posters (~200 KB), keep hover previews to 3–6 s and under ~2 MB, and host full-length films on YouTube. Nothing loads a video until someone hovers or clicks it.

## Deploy (Netlify)

Netlify builds from the `main` branch using `netlify.toml`. Every push to `main` updates the live site.
Set `NEXT_PUBLIC_SITE_URL` to the live address under Site configuration → Environment variables for correct link previews.
