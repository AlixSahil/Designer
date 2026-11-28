import { ArrowDown, ArrowUpRight } from "lucide-react";
import { longs, profile, shorts, showreel } from "@/content/site";
import { PlayerProvider } from "@/components/ui/Player";
import { VideoCard } from "@/components/ui/VideoCard";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/ui/Logo";
import { Showreel } from "@/components/ui/Showreel";

const nav = [
  { href: "#short-form", label: "Short form" },
  { href: "#long-form", label: "Long form" },
  { href: "#contact", label: "Contact" },
];

function Availability() {
  if (!profile.available) return null;
  return (
    <span className="label inline-flex items-center gap-2 text-mute">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" />
      {profile.availabilityLabel}
    </span>
  );
}

function SectionTitle({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <h2 id={id} className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
        {title}
      </h2>
      <p className="label text-mute">{note}</p>
    </div>
  );
}

export default function Home() {
  return (
    <PlayerProvider>
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/75 backdrop-blur-md">
        <nav className="gutter flex h-16 items-center justify-between" aria-label="Primary">
          <a href="#top" className="group flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
            <Logo size={34} className="text-fg transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-rotate-6" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-bold tracking-tight">{profile.name}</span>
              <span className="mt-1 text-[0.625rem] uppercase tracking-[0.2em] text-mute">Motion · Edit</span>
            </span>
          </a>
          <div className="flex items-center gap-3 sm:gap-6">
          <ul className="flex items-center gap-3 sm:gap-7">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="label text-mute transition-colors hover:text-fg">{n.label}</a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero: who, what, and a way straight to the work */}
        <section className="gutter relative flex min-h-[78svh] flex-col justify-end pb-14 pt-28 md:min-h-[86svh] md:pb-20" aria-label="Introduction">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_20%,rgba(198,255,61,0.09),transparent_70%)]" />
          <p className="rise label text-accent" style={{ ["--d" as string]: "0.05s" }}>{profile.role}</p>
          <h1 className="rise mt-5 font-display text-[clamp(3.25rem,12.5vw,12rem)] font-extrabold leading-[0.86] tracking-[-0.055em]" style={{ ["--d" as string]: "0.12s" }}>
            {profile.firstName}
            <br />
            <span className="text-outline">{profile.name.split(" ").slice(1).join(" ")}</span>
            <span className="text-accent">.</span>
          </h1>
          <div className="rise mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:items-end" style={{ ["--d" as string]: "0.25s" }}>
            <div className="md:col-span-6">
              <p className="font-display text-2xl font-bold md:text-3xl">{profile.tagline}</p>
              <p className="mt-3 max-w-md text-mute">{profile.intro}</p>
            </div>
            <div className="flex flex-col gap-5 md:col-span-6 md:items-end">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Availability />
                {profile.location && <span className="label text-mute">{profile.location}</span>}
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#showreel" className="label inline-flex h-12 items-center gap-2 rounded-full bg-acid px-6 text-on-acid transition-colors hover:bg-fg hover:text-ink">
                  Watch my work <ArrowDown className="size-4" />
                </a>
                <a href="#contact" className="label inline-flex h-12 items-center rounded-full border border-line px-6 transition-colors hover:border-fg">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Showreel */}
        <section className="gutter pt-16 md:pt-24" aria-labelledby="showreel">
          <SectionTitle id="showreel" title="Showreel" note={[showreel.year, showreel.duration].filter(Boolean).join(" · ") || "Best of my work"} />
          <div className="mt-8 md:mt-10">
            <Showreel reel={showreel} />
          </div>
        </section>

        {/* Short form */}
        <section className="py-16 md:py-24" aria-labelledby="short-form">
          <div className="gutter">
            <SectionTitle id="short-form" title="Short Form" note={`${shorts.length} vertical edits · Reels / Shorts / TikTok`} />
          </div>
          <div className="gutter mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:mt-10 md:grid md:grid-cols-5 md:gap-5 md:overflow-visible md:pb-0">
            {shorts.map((s) => (
              <div key={s.id} className="w-[62vw] shrink-0 snap-start sm:w-[38vw] md:w-auto">
                <VideoCard edit={s} vertical sizes="(min-width: 768px) 20vw, 62vw" />
              </div>
            ))}
          </div>
        </section>

        {/* Long form */}
        <section className="gutter py-16 md:py-24" aria-labelledby="long-form">
          <SectionTitle id="long-form" title="Long Form" note={`${longs.length} films · Brand / Promo / Documentary`} />
          <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-2">
            {longs.map((l) => (
              <VideoCard key={l.id} edit={l} sizes="(min-width: 768px) 50vw, 100vw" />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="gutter border-t border-line py-16 md:py-24" aria-labelledby="contact-title">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 id="contact-title" className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
                Let&apos;s make it <span className="text-accent">move.</span>
              </h2>
              <a href={`mailto:${profile.email}`} className="mt-6 inline-block font-display text-xl font-bold underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent md:text-3xl">
                {profile.email}
              </a>
            </div>
            <ul className="flex flex-wrap gap-2 md:col-span-5 md:justify-end">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent">
                    {s.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="gutter flex flex-col justify-between gap-2 border-t border-line py-6 text-sm text-mute sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top" className="hover:text-fg">Back to top ↑</a>
      </footer>
    </PlayerProvider>
  );
}
