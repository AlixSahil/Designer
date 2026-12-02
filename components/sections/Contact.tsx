"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, profile } from "@/content/site";
import { Words } from "@/components/ui/Words";
import { Magnetic } from "@/components/ui/Magnetic";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <section id="contact" className="gutter pt-28 md:pt-44" aria-labelledby="contact-title">
      <div data-reveal className="flex gap-4"><span className="label text-accent">(07)</span><span className="label text-mute">Contact</span></div>
      <h2 id="contact-title" data-words className="mt-6 font-display text-[clamp(3.25rem,11.5vw,11.5rem)] font-bold leading-[0.86] tracking-[-0.06em]">
        <Words text={contact.heading} accentLast />
      </h2>

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p data-reveal className="max-w-md text-lg leading-relaxed text-mute">{contact.copy}</p>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "0.1s" }}>
            <Magnetic strength={0.15}>
              <a href={mailto} data-cursor="Email" className="group inline-flex items-center gap-3 font-display text-[clamp(1.5rem,3.6vw,3rem)] font-bold tracking-[-0.03em]">
                <span className="relative">
                  {profile.email}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-100 bg-line" />
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                </span>
                <ArrowUpRight className="size-[0.8em] transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
              </a>
            </Magnetic>
            <button onClick={copy} className="label inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-mute transition-colors hover:border-fg hover:text-fg" aria-live="polite">
              {copied ? <Check className="size-3.5 text-accent" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </div>
        <div data-reveal className="md:col-span-5" style={{ ["--d" as string]: "0.2s" }}>
          {profile.available && (
            <p className="label mb-5 inline-flex items-center gap-2 text-fg md:float-right md:mb-6">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" /> {profile.availabilityLabel}
            </p>
          )}
          <ul className="clear-both grid grid-cols-2 gap-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-full border border-line px-4 py-3 transition-colors hover:border-acid hover:bg-acid hover:text-on-acid">
                  <span className="flex items-center gap-2.5"><SocialIcon icon={s.icon} /> {s.label}</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
