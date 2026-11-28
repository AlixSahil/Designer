# Motion Designer Portfolio

A dark, cinematic portfolio for a motion designer and video editor.
Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Motion, Lenis, React Hook Form and Zod.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Make it yours

**All content lives in [`content/site.ts`](content/site.ts):** profile, about, services, toolbox, testimonials, projects and short-form pieces.
Everything that ships is placeholder copy. Replace it with real details. Don't publish made-up clients, numbers or testimonials.
If you leave `testimonials` as an empty array, that section is hidden.

### Media
Every project or short takes a `media` object:

| field | what it does |
| --- | --- |
| `poster` | Still image (`/media/...` in `public/`, or a Cloudinary URL) |
| `preview` | `{ mp4, webm }`: short muted loop that plays on hover |
| `video` | `{ type: "file", mp4, webm }` or `{ type: "youtube", id }`: the full piece (modal and project page) |
| `art` | Generated SVG visual used when no poster or preview is set |

Previews load lazily the first time they are hovered. The hero showreel lives in `profile.showreel`.
With no showreel set, the hero uses a generative canvas.

### Contact form
Validated with Zod (shared schema in `lib/contact-schema.ts`). To deliver email server-side, copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
Without those, the form opens the visitor's mail client with the message already filled in (mailto fallback).

## Structure

```
app/
  layout.tsx            fonts, providers, nav, footer, grain
  template.tsx          route transition (curtain)
  page.tsx              home: section order
  work/[slug]/          project detail pages (statically generated)
  api/contact/route.ts  optional Resend integration
components/
  providers/            SmoothScroll (Lenis ↔ GSAP ticker), Cursor, Loader
  sections/             Nav, Hero, Marquee, SelectedWork, ShortForm, LongForm, About, Services, Toolbox, Testimonials, Contact, Footer
  ui/                   Button, Magnetic, Reveal, MediaFrame, VideoModal, Artwork, HeroCanvas, Timecode
content/site.ts         ← edit me
```

## Motion notes
- Lenis runs on GSAP's ticker and feeds `ScrollTrigger.update`, so scroll animations share one clock.
- All GSAP work goes through `useGSAP` and `gsap.matchMedia`, so it is cleaned up on unmount and switched off under `prefers-reduced-motion`.
- The custom cursor and magnetic effects only run on fine-pointer, hover-capable devices.
- The long-form section scrubs sideways while pinned, on large screens only. It follows native scroll and never takes over the wheel.
- The loader shows once per browser session.

## Deploy

**Netlify:** import the repo at app.netlify.com → Add new site → Import an existing project. `netlify.toml` already sets the build command, publish directory and Node version. Add any environment variables under Site configuration → Environment variables.

**Vercel:** Push to GitHub and import the repo in Vercel. No configuration is needed. Add the Resend env vars there if you use them, and set `NEXT_PUBLIC_SITE_URL` for correct Open Graph URLs.
