"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Day / night switch. The site always opens in light (day) mode; switching to
 * night lasts for the current visit only (sessionStorage), so every new visit
 * starts light again. The icon is picked by CSS from <html data-theme>, so it is
 * right on first paint.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "night" ? "day" : "night";
    root.dataset.theme = next;
    try { sessionStorage.setItem("theme", next); } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent"
    >
      <Moon className="size-4 night:hidden" strokeWidth={1.75} aria-hidden />
      <Sun className="hidden size-4 night:block" strokeWidth={1.75} aria-hidden />
      <span className="sr-only night:hidden">Switch to night mode</span>
      <span className="sr-only hidden night:inline">Switch to day mode</span>
    </button>
  );
}
