import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";

/** Magnetic pill link with a rolling label on hover. */
export function Button({ href, children, variant = "solid", icon, cursor, external, download }: {
  href: string; children: ReactNode; variant?: "solid" | "ghost"; icon?: ReactNode; cursor?: string; external?: boolean; download?: boolean;
}) {
  const styles = variant === "solid"
    ? "bg-acid text-on-acid hover:bg-fg hover:text-ink"
    : "border border-line text-fg hover:border-fg";
  return (
    <Magnetic>
      <a
        href={href}
        data-cursor={cursor}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
        className={`group label relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full px-6 transition-colors duration-500 ${styles}`}
      >
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{children}</span>
          <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">{children}</span>
        </span>
        {icon ?? <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.75} />}
      </a>
    </Magnetic>
  );
}
