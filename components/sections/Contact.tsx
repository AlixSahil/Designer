"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Clock, Download } from "lucide-react";
import { contact, profile, testimonials } from "@/content/site";
import { Words } from "@/components/ui/Words";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PaperPlane, Sparkle } from "@/components/ui/Doodles";

/** Contact + footer in one compact band. */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  const quote = testimonials[0];

  return (
    <footer id="contact" className="dark-card relative isolate mx-3 mb-3 mt-20 overflow-hidden rounded-[28px] border border-line bg-ink text-fg md:mx-6 md:mb-6 md:mt-28" aria-labelledby="contact-title">
      {/* Soft violet glow in the corner */}
      <div aria-hidden className="pointer-events-none absolute -right-[10%] -top-[40%] -z-10 h-[90%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.55),transparent)] blur-2xl" />
      <div className="gutter grid gap-10 py-14 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-7">
          <div data-reveal><Pill>Contact</Pill></div>
          <h2 id="contact-title" data-words className="relative mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.055em]">
            <Words text={contact.heading} />
            <span aria-hidden className="bob absolute -top-10 right-[4%] hidden sm:block" style={{ ["--r" as string]: "-8deg" }}><PaperPlane className="w-20 text-fg md:w-24" /></span>
            <span aria-hidden className="bob absolute -bottom-2 left-[52%] hidden md:block" style={{ ["--r" as string]: "12deg", ["--bd" as string]: "1.5s" }}><Sparkle className="size-8 text-fg" fill="#FFD66B" /></span>
          </h2>
          <p data-reveal className="mt-5 max-w-md leading-relaxed text-mute">{contact.copy}</p>
          <div data-reveal className="mt-7 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "0.1s" }}>
            <Magnetic strength={0.15}>
              <a href={mailto} data-cursor="Email" className="group inline-flex items-center gap-2 font-display text-[clamp(1.4rem,3vw,2.5rem)] font-bold tracking-[-0.03em]">
                <span className="relative">
                  {profile.email}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-line" />
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                </span>
                <ArrowUpRight className="size-[0.8em] transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
              </a>
            </Magnetic>
            <button onClick={copy} className="label inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-mute transition-colors hover:border-fg hover:text-fg" aria-live="polite">
              {copied ? <Check className="size-3.5 text-accent" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy email"}
            </button>
            {profile.resume && (
              <Button href={profile.resume} variant="ghost" download icon={<Download className="size-4" />}>Download CV</Button>
            )}
          </div>
        </div>

        <div data-reveal className="md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
          {quote && (
            <figure className="mb-8">
              <blockquote className="font-display text-xl font-medium leading-snug">&ldquo;{quote.quote}&rdquo;</blockquote>
              <figcaption className="label mt-3 text-mute">{quote.name} · {quote.company}</figcaption>
            </figure>
          )}
          <p className="label mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-fg">
            {profile.available && (
              <span className="inline-flex items-center gap-2"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" /> {profile.availabilityLabel}</span>
            )}
            {profile.responseTime && (
              <span className="inline-flex items-center gap-2 text-mute"><Clock className="size-3.5" /> {profile.responseTime}</span>
            )}
          </p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-full border border-line px-4 py-3 text-sm transition-colors hover:border-acid hover:bg-acid hover:text-on-acid">
                  <span className="flex items-center gap-2.5"><SocialIcon icon={s.icon} /> {s.label}</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gutter flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-mute">
        <span>© {new Date().getFullYear()} {profile.name} · {contact.tagline}</span>
        <a href="#top" className="label inline-flex items-center gap-2 transition-colors hover:text-fg">Back to top <ArrowUp className="size-3.5" /></a>
      </div>
    </footer>
  );
}
