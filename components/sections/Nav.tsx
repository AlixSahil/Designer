"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { useLenis } from "@/components/providers/SmoothScroll";

const links = [
  { id: "showreel", label: "Reel" },
  { id: "short-form-section", label: "Short form" },
  { id: "long-form-section", label: "Long form" },
  { id: "animation-3d-section", label: "3D" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Active section = the one crossing the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id); }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  // Slide the indicator under the active link.
  useLayoutEffect(() => {
    const measure = () => {
      const el = active && list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    if (open) lenis?.stop(); else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${scrolled && !open ? "border-b border-line bg-ink/70 backdrop-blur-md" : "border-b border-transparent"}`}>
        <nav className="gutter flex h-[4.5rem] items-center justify-between gap-6" aria-label="Primary">
          <a href="#top" className="group flex items-center gap-2.5" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
            <Logo size={52} className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-rotate-12" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-bold tracking-tight">{profile.name}</span>
              <span className="mt-1 text-[0.6875rem] tracking-[0.04em] text-mute">motion_by_Hritix</span>
            </span>
          </a>

          <ul ref={list} className="relative hidden items-center rounded-full border border-line p-1 md:flex">
            <span
              aria-hidden
              className="absolute top-1 bottom-1 rounded-full bg-fg transition-[transform,width,opacity] duration-500 ease-[var(--ease-expo)]"
              style={{ transform: `translateX(${pill?.x ?? 0}px)`, width: pill?.w ?? 0, opacity: pill ? 1 : 0, left: 0 }}
            />
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  data-id={l.id}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`label relative block rounded-full px-4 py-2 transition-colors duration-300 ${active === l.id ? "text-ink" : "text-mute hover:text-fg"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {profile.available && (
              <span className="label mr-2 hidden items-center gap-2 text-mute lg:inline-flex">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" />
                {profile.availabilityLabel}
              </span>
            )}
            <ThemeToggle />
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line md:hidden"
            >
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink gutter pb-10 pt-24 transition-[clip-path] duration-700 ease-[var(--ease-quart)] md:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul className="space-y-1">
          {links.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                href={`#${l.id}`}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-baseline gap-4 font-display text-[3.4rem] font-bold leading-[1.05] tracking-[-0.04em] transition-transform duration-700 ease-[var(--ease-expo)] ${open ? "translate-y-0" : "translate-y-full"} ${active === l.id ? "text-accent" : ""}`}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                <span className="label text-mute">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-5">
          {profile.showEmail && <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} className="block font-display text-xl">{profile.email}</a>}
          {profile.available && (
            <span className="label inline-flex items-center gap-2 text-mute"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-acid" /> {profile.availabilityLabel}</span>
          )}
          {profile.socials.length > 0 && <div className="flex gap-2">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-line">
                <SocialIcon icon={s.icon} />
              </a>
            ))}
          </div>}
        </div>
      </div>
    </>
  );
}
