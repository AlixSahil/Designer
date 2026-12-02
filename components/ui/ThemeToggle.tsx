"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Day / night switch. The icon is chosen by CSS from <html data-theme>,
 * so it is correct on first paint with no flicker. The choice is saved in localStorage.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "day" ? "night" : "day";
    root.dataset.theme = next;
    try { localStorage.setItem("theme-v2", next); } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent"
    >
      <Sun className="size-4 day:hidden" strokeWidth={1.75} aria-hidden />
      <Moon className="hidden size-4 day:block" strokeWidth={1.75} aria-hidden />
      <span className="sr-only day:hidden">Switch to day mode</span>
      <span className="sr-only hidden day:inline">Switch to night mode</span>
    </button>
  );
}
