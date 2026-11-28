"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, profile } from "@/content/site";
import { useLenis, useScrollTo } from "@/components/providers/SmoothScroll";

export function Availability({ className = "" }: { className?: string }) {
  if (!profile.available) return null;
  return (
    <span className={`label inline-flex items-center gap-2 text-mute ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse-dot" />
      {profile.availabilityLabel}
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const [active, setActive] = useState<string>(isHome ? "home" : "work");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section tracking: whichever section crosses the viewport's middle.
  useEffect(() => {
    if (!isHome) { setActive("work"); return; }
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (open) lenis?.stop(); else lenis?.start();
  }, [open, lenis]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (isHome && scrollTo(id)) {
      e.preventDefault();
      history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${
          scrolled ? "border-b border-line-soft bg-ink/70 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav className="gutter flex h-16 items-center justify-between md:h-20" aria-label="Primary">
          <Link href="/" onClick={go("home")} className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fg font-display text-sm font-extrabold text-ink transition-colors duration-500 group-hover:bg-acid">
              {profile.wordmark}
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight sm:block">{profile.name}</span>
          </Link>

          <div className="flex items-center gap-8">
            <Availability className="hidden lg:inline-flex" />
            <ul className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link
                    href={n.id === "home" ? "/" : `/#${n.id}`}
                    onClick={go(n.id)}
                    className={`relative block px-4 py-2 label transition-colors duration-300 ${active === n.id ? "text-fg" : "text-mute hover:text-fg"}`}
                    aria-current={active === n.id ? "true" : undefined}
                  >
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full border border-line"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button
              className="relative flex h-10 w-10 items-center justify-center md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-6 bg-fg transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-6 bg-fg transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink gutter pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {nav.map((n, i) => (
                <li key={n.id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={n.id === "home" ? "/" : `/#${n.id}`}
                      onClick={go(n.id)}
                      className={`flex items-baseline gap-4 font-display text-6xl font-extrabold tracking-tighter ${active === n.id ? "text-acid" : ""}`}
                    >
                      <span className="label text-mute">0{i + 1}</span>
                      {n.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="space-y-4">
              <Availability />
              <a href={`mailto:${profile.email}`} className="block text-lg">{profile.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
